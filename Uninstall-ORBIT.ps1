$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'ORBIT-Spicetify.ps1')
$orbitSpicetify = Get-OrbitSpicetify
& $orbitSpicetify config extensions orbit.js-
if ($LASTEXITCODE -ne 0) { throw 'Nao foi possivel desativar ORBIT.' }
& $orbitSpicetify apply
if ($LASTEXITCODE -ne 0) { throw 'ORBIT desativado na configuracao, mas a reaplicacao falhou. Verifique o Spicetify.' }
$audioInstaller = Join-Path $PSScriptRoot 'audio\Install-Audio.ps1'
if (Test-Path -LiteralPath $audioInstaller) {
    . $audioInstaller
    try { Disable-OrbitAudio } catch { Write-Warning $_.Exception.Message }
}
Write-Host 'ORBIT desativado. Seu tema e suas outras extensoes foram mantidos.' -ForegroundColor Green
