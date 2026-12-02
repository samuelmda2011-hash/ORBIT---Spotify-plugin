param([switch]$Menu)
$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'ORBIT-Runtime.ps1')
$orbitNode = Get-OrbitNode
$orbitServerPath = Join-Path $PSScriptRoot 'companion\server.mjs'
if ($Menu) {
    try { Stop-OrbitLegacyCompanion } catch { Write-Host 'Se a porta estiver ocupada, feche a janela antiga do ORBIT.' }
    & $orbitNode $orbitServerPath --menu
} else { & $orbitNode $orbitServerPath }
