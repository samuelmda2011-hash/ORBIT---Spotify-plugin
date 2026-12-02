$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'ORBIT-Runtime.ps1')
$orbitNode = Get-OrbitNode
Write-Host 'Deixe o servidor OpenCode aberto em 127.0.0.1:4096.'
Write-Host 'Use a senha local exibida no terminal do OpenCode.'
$orbitPreviousProvider = $env:ORBIT_PROVIDER
$orbitPreviousModel = $env:ORBIT_OPENCODE_MODEL
$orbitPreviousPassword = $env:ORBIT_OPENCODE_PASSWORD
$orbitSecretPointer = [IntPtr]::Zero
try {
    $env:ORBIT_PROVIDER = 'opencode'
    if (-not $env:ORBIT_OPENCODE_MODEL) {
        Write-Host '1. DeepSeek V4.1 Flash Free'
        Write-Host '2. Modelo padrao do seu OpenCode'
        $orbitModelChoice = Read-Host 'Escolha 1 ou 2 (Enter usa o padrao)'
        switch ($orbitModelChoice) {
            '1' { $env:ORBIT_OPENCODE_MODEL = 'opencode/deepseek-v4.1-flash-free' }
            '2' {}
            '' {}
            default { throw 'Escolha 1 ou 2.' }
        }
    }
    if ($env:ORBIT_OPENCODE_MODEL) {
        Write-Host "Modelo: $env:ORBIT_OPENCODE_MODEL"
    }
    if (-not $env:ORBIT_OPENCODE_PASSWORD -and -not $env:ORBIT_OPENCODE_AUTH) {
        $orbitSecurePassword = Read-Host 'Senha do servidor OpenCode (entrada oculta)' -AsSecureString
        $orbitSecretPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($orbitSecurePassword)
        $env:ORBIT_OPENCODE_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($orbitSecretPointer)
        if (-not $env:ORBIT_OPENCODE_PASSWORD) { throw 'Informe a senha mostrada pelo servidor OpenCode.' }
    }
    & $orbitNode (Join-Path $PSScriptRoot 'companion\server.mjs')
} finally {
    $env:ORBIT_PROVIDER = $orbitPreviousProvider
    $env:ORBIT_OPENCODE_MODEL = $orbitPreviousModel
    $env:ORBIT_OPENCODE_PASSWORD = $orbitPreviousPassword
    if ($orbitSecretPointer -ne [IntPtr]::Zero) { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($orbitSecretPointer) }
}
