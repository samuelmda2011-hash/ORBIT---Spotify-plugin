param([ValidateSet('pt-BR', 'en-US', 'es-ES')][string]$Language)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'ORBIT-Language.ps1')
$orbitDataDir = Join-Path $env:LOCALAPPDATA 'ORBIT\runtime'
$orbitLanguageFile = Join-Path $orbitDataDir 'language.txt'
if (-not $Language) {
    $orbitPreviousLanguage = 'pt-BR'
    if (Test-Path -LiteralPath $orbitLanguageFile -PathType Leaf) {
        $orbitPreviousLanguage = [IO.File]::ReadAllText($orbitLanguageFile).Trim()
    }
    $Language = Select-OrbitLanguage -Current $orbitPreviousLanguage
}
$orbitLanguage = @{'pt-BR'='pt-BR'; 'en-US'='en-US'; 'es-ES'='es-ES'}[$Language]
$orbitMessages = Get-OrbitInstallMessages $orbitLanguage
$orbitSource = Join-Path $PSScriptRoot 'orbit.js'
if (-not (Test-Path -LiteralPath $orbitSource -PathType Leaf)) { throw $orbitMessages.extract }
$orbitBundle = [IO.File]::ReadAllText($orbitSource)
foreach ($orbitMarker in @('__ORBIT_INSTALL_KEY__', '__ORBIT_AUDIO_KEY__', '__ORBIT_INSTALL_LOCALE__')) {
    if (-not $orbitBundle.Contains($orbitMarker)) { throw $orbitMessages.bundle }
}
. (Join-Path $PSScriptRoot 'ORBIT-Spicetify.ps1')
$orbitSpicetify = Get-OrbitSpicetify -Install -Messages $orbitMessages
$orbitConfigOutput = @(& $orbitSpicetify -c)
if ($LASTEXITCODE -ne 0) { throw $orbitMessages.configPath }
$orbitConfigPath = ([string]($orbitConfigOutput | Select-Object -Last 1)).Trim()
if (-not $orbitConfigPath) { throw $orbitMessages.configEmpty }
$orbitFirstConfig = -not (Test-Path -LiteralPath $orbitConfigPath -PathType Leaf)
if ($orbitFirstConfig) {
    & $orbitSpicetify config | Out-Null
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $orbitConfigPath -PathType Leaf)) {
        throw $orbitMessages.createConfig
    }
}
$orbitDir = Join-Path (Split-Path -Parent $orbitConfigPath) 'Extensions'
$orbitTarget = Join-Path $orbitDir 'orbit.js'
$orbitStamp = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
Copy-Item -LiteralPath $orbitConfigPath -Destination "$orbitConfigPath.orbit-$orbitStamp.bak"
New-Item -ItemType Directory -Force -Path $orbitDir | Out-Null
if (Test-Path -LiteralPath $orbitTarget) { Copy-Item -LiteralPath $orbitTarget -Destination "$orbitTarget.$orbitStamp.bak" }
New-Item -ItemType Directory -Force -Path $orbitDataDir | Out-Null
$orbitKeyFile = Join-Path $orbitDataDir 'spotify-pairing.key'
$orbitInstallKey = ''
if (Test-Path -LiteralPath $orbitKeyFile) { $orbitInstallKey = [IO.File]::ReadAllText($orbitKeyFile).Trim() }
if ($orbitInstallKey -notmatch '^[A-Za-z0-9_-]{43}$') {
    $orbitKeyBytes = New-Object byte[] 32
    $orbitRandom = [Security.Cryptography.RandomNumberGenerator]::Create()
    try { $orbitRandom.GetBytes($orbitKeyBytes) } finally { $orbitRandom.Dispose() }
    $orbitInstallKey = [Convert]::ToBase64String($orbitKeyBytes).TrimEnd('=').Replace('+','-').Replace('/','_')
    [IO.File]::WriteAllText($orbitKeyFile, $orbitInstallKey)
}
$orbitAudioKey = ''
try {
    . (Join-Path $PSScriptRoot 'audio\Install-Audio.ps1')
    $orbitAudioKey = Install-OrbitAudio -Language $orbitLanguage
    Write-Host $orbitMessages.audioReady -ForegroundColor Green
} catch {
    Write-Warning ($orbitMessages.audioWarning + ' ' + $_.Exception.Message)
}
$orbitTemporaryBundle = Join-Path $orbitDir ('orbit-' + $orbitStamp + '.tmp')
try {
    [IO.File]::WriteAllText($orbitTemporaryBundle, $orbitBundle.Replace('__ORBIT_INSTALL_KEY__', $orbitInstallKey).Replace('__ORBIT_AUDIO_KEY__', $orbitAudioKey).Replace('__ORBIT_INSTALL_LOCALE__', $orbitLanguage), ([System.Text.UTF8Encoding]::new($false)))
    Move-Item -LiteralPath $orbitTemporaryBundle -Destination $orbitTarget -Force
} finally {
    Remove-Item -LiteralPath $orbitTemporaryBundle -Force -ErrorAction SilentlyContinue
}
& $orbitSpicetify config extensions orbit.js
if ($LASTEXITCODE -ne 0) { throw $orbitMessages.register }
if ($orbitFirstConfig) {
    & $orbitSpicetify backup apply
} else {
    & $orbitSpicetify apply | Tee-Object -Variable orbitApplyOutput | Out-Host
    if ($LASTEXITCODE -ne 0 -and ($orbitApplyOutput -match 'run "spicetify backup apply"')) {
        & $orbitSpicetify backup apply
    }
}
if ($LASTEXITCODE -ne 0) {
    throw $orbitMessages.apply
}
[IO.File]::WriteAllText($orbitLanguageFile, $orbitLanguage)
Write-Host $orbitMessages.done -ForegroundColor Green
