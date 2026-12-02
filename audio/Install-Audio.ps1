$orbitAudioSource = $PSScriptRoot

function Get-OrbitAudioPaths {
    $directory = Join-Path $env:LOCALAPPDATA 'ORBIT\audio'
    return @{
        Directory = $directory
        Executable = Join-Path $directory 'OrbitAudio.exe'
        Key = Join-Path $directory 'visual-audio.key'
        Startup = Join-Path ([Environment]::GetFolderPath('Startup')) 'ORBIT Audio.lnk'
    }
}

function Stop-OrbitAudio($paths) {
    $running = @(Get-Process -Name 'OrbitAudio' -ErrorAction SilentlyContinue |
        Where-Object { $_.Path -ieq $paths.Executable })
    foreach ($item in $running) {
        Stop-Process -Id $item.Id -ErrorAction Stop
        $item.WaitForExit(3000) | Out-Null
    }
}

function Start-OrbitAudio($paths) {
    if (-not (Test-Path -LiteralPath $paths.Executable -PathType Leaf)) {
        throw 'Instale o audio do ORBIT usando Instalar-ORBIT.cmd.'
    }
    $running = Get-Process -Name 'OrbitAudio' -ErrorAction SilentlyContinue |
        Where-Object { $_.Path -ieq $paths.Executable }
    if (-not $running) {
        $started = Start-Process -FilePath $paths.Executable -WorkingDirectory $paths.Directory -PassThru
        if ($started.WaitForExit(350)) {
            if ($started.ExitCode -eq 2) { throw 'A porta local 43822 do audio do ORBIT esta ocupada.' }
            throw 'O audio do ORBIT nao abriu. Execute Instalar-ORBIT.cmd outra vez.'
        }
    }
}

function Confirm-OrbitAudio($key) {
    $request = [Net.WebRequest]::Create('http://127.0.0.1:43822/v1/status')
    $request.Proxy = $null
    $request.Timeout = 2500
    $request.Headers['Authorization'] = 'Bearer ' + $key
    $response = $request.GetResponse()
    try {
        $reader = [IO.StreamReader]::new($response.GetResponseStream())
        try { $status = $reader.ReadToEnd() | ConvertFrom-Json }
        finally { $reader.Dispose() }
        if ($status.service -cne 'ORBIT Audio' -or $status.protocol -ne 1) {
            throw 'O processo local de audio respondeu com uma versao desconhecida.'
        }
    } finally { $response.Dispose() }
}

function Install-OrbitAudio {
    param([ValidateSet('pt-BR', 'en-US', 'es-ES')][string]$Language = 'pt-BR')
    $paths = Get-OrbitAudioPaths
    $compiler = @(
        (Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'),
        (Join-Path $env:WINDIR 'Microsoft.NET\Framework\v4.0.30319\csc.exe')
    ) | Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } | Select-Object -First 1
    if (-not $compiler) { throw 'O compilador do .NET Framework 4.x nao foi encontrado no Windows.' }
    New-Item -ItemType Directory -Force -Path $paths.Directory | Out-Null
    $stage = Join-Path $paths.Directory ('OrbitAudio-' + [Guid]::NewGuid().ToString('N') + '.exe')
    try {
        $server = Join-Path $orbitAudioSource 'OrbitAudio.cs'
        $loopback = Join-Path $orbitAudioSource 'AudioLoopback.cs'
        $overlay = Join-Path $orbitAudioSource "OrbitOverlay.cs"
        $equalizer = Join-Path $orbitAudioSource 'EqualizerLink.cs'
        & $compiler /nologo /target:winexe /optimize+ /platform:anycpu /reference:System.Drawing.dll /reference:System.Windows.Forms.dll "/out:$stage" $server $loopback $overlay $equalizer | Out-Host
        if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $stage -PathType Leaf)) {
            throw 'O compilador nao conseguiu preparar o audio do ORBIT.'
        }
        $key = ''
        if (Test-Path -LiteralPath $paths.Key) { $key = [IO.File]::ReadAllText($paths.Key).Trim() }
        if ($key -notmatch '^[A-Za-z0-9_-]{43}$') {
            $bytes = New-Object byte[] 32
            $random = [Security.Cryptography.RandomNumberGenerator]::Create()
            try { $random.GetBytes($bytes) } finally { $random.Dispose() }
            $key = [Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+','-').Replace('/','_')
            [IO.File]::WriteAllText($paths.Key, $key)
        }
        Stop-OrbitAudio $paths
        Move-Item -LiteralPath $stage -Destination $paths.Executable -Force
        $page = [IO.File]::ReadAllText((Join-Path $orbitAudioSource 'ORBIT-Audio.html'))
        [IO.File]::WriteAllText((Join-Path $paths.Directory 'ORBIT-Audio.html'), $page.Replace('__ORBIT_INSTALL_LOCALE__', $Language))
        Start-OrbitAudio $paths
        Confirm-OrbitAudio $key
        $shell = New-Object -ComObject WScript.Shell
        $shortcut = $shell.CreateShortcut($paths.Startup)
        $shortcut.TargetPath = $paths.Executable
        $shortcut.WorkingDirectory = $paths.Directory
        $shortcut.Description = 'Entrada de audio local do visualizador do ORBIT'
        $shortcut.Save()
        return $key
    } finally {
        Remove-Item -LiteralPath $stage -Force -ErrorAction SilentlyContinue
    }
}

function Disable-OrbitAudio {
    $paths = Get-OrbitAudioPaths
    Stop-OrbitAudio $paths
    Remove-Item -LiteralPath $paths.Startup -Force -ErrorAction SilentlyContinue
}
