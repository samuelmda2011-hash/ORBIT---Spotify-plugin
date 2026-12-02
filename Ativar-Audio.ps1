$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'audio\Install-Audio.ps1')
Start-OrbitAudio (Get-OrbitAudioPaths)
Start-Process 'http://127.0.0.1:43822/'
Write-Host 'Audio do ORBIT aberto no navegador. Para voltar ao Spotify, use Reconectar audio.' -ForegroundColor Green
