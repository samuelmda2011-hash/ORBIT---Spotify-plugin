function Get-OrbitSpicetify {
    param([switch]$Install, [hashtable]$Messages)

    $system = Get-Command spicetify -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($system) { return $system.Source }

    $runtime = Join-Path $env:LOCALAPPDATA 'ORBIT\runtime'
    $folder = Join-Path $runtime 'spicetify-2.46.7-x64'
    $executable = Join-Path $folder 'spicetify.exe'
    foreach ($candidate in @(
        (Join-Path $env:LOCALAPPDATA 'spicetify\spicetify.exe'),
        (Join-Path $env:USERPROFILE 'spicetify-cli\spicetify.exe'),
        $executable
    )) {
        if (Test-Path -LiteralPath $candidate -PathType Leaf) { return $candidate }
    }
    if (-not $Install) { throw 'Spicetify nao encontrado. Abra Instalar-ORBIT.cmd primeiro.' }

    $architecture = $env:PROCESSOR_ARCHITECTURE
    if ($env:PROCESSOR_ARCHITEW6432) { $architecture = $env:PROCESSOR_ARCHITEW6432 }
    if ($architecture -ne 'AMD64') {
        throw $Messages.spicetifyArchitecture
    }

    $archive = Join-Path $PSScriptRoot 'vendor\spicetify\spicetify-2.46.7-windows-x64.zip'
    if (-not (Test-Path -LiteralPath $archive -PathType Leaf)) { throw $Messages.spicetifyExtract }
    $expectedHash = 'c5a723d31eae529ba13f6922a7a027124238c7f3da7edd182a73eab03c447e9e'
    if ((Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash -ine $expectedHash) {
        throw $Messages.spicetifyIntegrity
    }

    Write-Host $Messages.spicetifyPreparing
    New-Item -Path $runtime -ItemType Directory -Force | Out-Null
    $staging = Join-Path $runtime ('spicetify-' + [guid]::NewGuid().ToString('N'))
    try {
        Expand-Archive -LiteralPath $archive -DestinationPath $staging
        if (-not (Test-Path -LiteralPath (Join-Path $staging 'spicetify.exe') -PathType Leaf)) {
            throw $Messages.spicetifyExecutable
        }
        try { [IO.Directory]::Move($staging, $folder) }
        catch [IO.IOException] {
            if (-not (Test-Path -LiteralPath $executable -PathType Leaf)) { throw }
        }
        return $executable
    } finally {
        Remove-Item -LiteralPath $staging -Recurse -Force -ErrorAction SilentlyContinue
    }
}
