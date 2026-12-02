$ErrorActionPreference = 'Stop'
& (Join-Path $PSScriptRoot 'Install-ORBIT.ps1')
& (Join-Path $PSScriptRoot 'Conectar-IA.ps1')
