# Windows PowerShell 5.1 bootstrap. Installs a private Node distribution when needed.
function Get-OrbitNode {
    $systemNode = Get-Command node.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($systemNode) {
        $version = & $systemNode.Source --version
        $npm = Join-Path (Split-Path -Parent $systemNode.Source) 'node_modules\npm\bin\npm-cli.js'
        if ($version -match '^v(\d+)\.' -and [int]$Matches[1] -ge 22 -and (Test-Path -LiteralPath $npm)) {
            return $systemNode.Source
        }
    }
    if (-not [Environment]::Is64BitOperatingSystem) { throw 'O ORBIT automatico requer Windows de 64 bits.' }
    $runtime = Join-Path $env:LOCALAPPDATA 'ORBIT\runtime'
    $folder = Join-Path $runtime 'node'
    $exe = Join-Path $folder 'node.exe'
    if ((Test-Path -LiteralPath $exe) -and (Test-Path -LiteralPath (Join-Path $folder 'node_modules\npm\bin\npm-cli.js'))) { return $exe }
    New-Item -Path $runtime -ItemType Directory -Force | Out-Null
    $stage = Join-Path $runtime ('node-' + [guid]::NewGuid().ToString('N'))
    New-Item -Path $stage -ItemType Directory | Out-Null
    try {
        Write-Host 'Preparando o Node.js 22 para o ORBIT...'
        [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
        $manifest = (Invoke-WebRequest -UseBasicParsing -TimeoutSec 30 'https://nodejs.org/dist/latest-v22/SHASUMS256.txt').Content
        $line = [regex]::Match($manifest, '(?im)^([a-f0-9]{64})\s+(node-(v22\.\d+\.\d+)-win-x64\.zip)\r?$')
        if (-not $line.Success) { throw 'O servidor do Node.js nao retornou o checksum esperado.' }
        $file = $line.Groups[2].Value
        $zip = Join-Path $stage $file
        $progressBefore = $ProgressPreference
        $ProgressPreference = 'SilentlyContinue'
        try {
            Invoke-WebRequest -UseBasicParsing -TimeoutSec 180 -Uri ('https://nodejs.org/dist/' + $line.Groups[3].Value + '/' + $file) -OutFile $zip
        } finally { $ProgressPreference = $progressBefore }
        if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ine $line.Groups[1].Value) { throw 'O ZIP do Node.js falhou na verificacao de integridade.' }
        Expand-Archive -LiteralPath $zip -DestinationPath $stage -Force
        $expanded = Join-Path $stage ([IO.Path]::GetFileNameWithoutExtension($file))
        if (-not (Test-Path -LiteralPath (Join-Path $expanded 'node.exe'))) { throw 'O ZIP do Node.js nao contem o executavel esperado.' }
        if (Test-Path -LiteralPath $folder) { Remove-Item -LiteralPath $folder -Recurse -Force }
        Move-Item -LiteralPath $expanded -Destination $folder
        return $exe
    } finally {
        Remove-Item -LiteralPath $stage -Recurse -Force -ErrorAction SilentlyContinue
    }
}

function Stop-OrbitLegacyCompanion {
    # Upgrade only the exact old Companion releases for this user.
    if (-not (Get-Command Get-NetTCPConnection -ErrorAction SilentlyContinue)) { return }
    $known = @(
        '5D6DA56607490BAE09FD1E7438147508B5FEC3EA7150AD315381E34B377D91D2',
        '0CB1B99C5DCDCD947241AE36739EA633DC7ED94DEDDEE27152CBF1CE015B3FC5',
        '7D99061D3F17D2551E80B5B0D61A71425414A6564E2A58F683233192F6FB5B98',
        '6830F045881A1A014B30DFA41F80E2807A35553AABBBC91C615C6A1CDFB36E11',
        '335C63659114B3DBF09413AF73E95612B9D1A7191B1636F7C236AEB68A5A5839',
        '7F02679F216C94DCBA0BBD4B68EF4BB4BDB898AA6647B69006F800CE5F726E06',
        'D277B51A5201883941F40F2CC573F413A3E9491484EC761808B65C02C5C8E16B',
        '669E8648C8C327948411904853AC0DE1CAD3FF7B8D84BC02142217FFC664368D',
        '122297C30CBB52D1328A40ED065AB53AFA390D137117359A13F286D24BFBC25B',
        'E2F9FB02544AEC6654CF2C70713DF337FF4191DD6168C4F70984D428FCC04BDD',
        '95CA409EF22839D9D39E93D94B285DADBCDE64CD1DE859E08ED37B6E08648996',
        '4C0FF5777434CF65503BB9512D338D607B651F01566BB11A6D8E0E3A6B1FA985',
        '7F41668CE3B674E2BF7DA4526687D1503DFDD009D2EE45DB6E0E7AD6422429EC',
        'A010CE43868ACC02FB6B831F1CFE70CC942C7603EA30ED0252CEBDA26C975F54',
        '11F5A832C60AA4432808D65D845C058B58E322ECE04218EB3E3CEF04D7DC75'
    )
    $sid = [Security.Principal.WindowsIdentity]::GetCurrent().User.Value
    $listeners = @(Get-NetTCPConnection -LocalAddress '127.0.0.1' -LocalPort 43821 -State Listen -ErrorAction SilentlyContinue)
    foreach ($listener in $listeners) {
        $old = Get-CimInstance Win32_Process -Filter ('ProcessId = ' + [int]$listener.OwningProcess) -ErrorAction SilentlyContinue
        if (-not $old -or $old.Name -ine 'node.exe' -or -not $old.CommandLine) { continue }
        $match = [regex]::Match($old.CommandLine, '(?i)^(?:"[^"]+\\node\.exe"|\S+node\.exe|node(?:\.exe)?)\s+(?:"([^"]+\\companion\\server\.mjs)"|([^\s"]+\\companion\\server\.mjs))(?:\s+--menu)?\s*$')
        if (-not $match.Success) { continue }
        $oldSource = $match.Groups[1].Value + $match.Groups[2].Value
        if (-not (Test-Path -LiteralPath $oldSource -PathType Leaf)) { continue }
        $owner = Invoke-CimMethod -InputObject $old -MethodName GetOwnerSid -ErrorAction SilentlyContinue
        if ($owner.Sid -ne $sid) { continue }
        if ((Get-FileHash -LiteralPath $oldSource -Algorithm SHA256).Hash -notin $known) { continue }
        $check = Get-CimInstance Win32_Process -Filter ('ProcessId = ' + [int]$listener.OwningProcess) -ErrorAction SilentlyContinue
        if (-not $check -or $check.CreationDate -ne $old.CreationDate) { continue }
        Write-Host 'Encerrando o Companion antigo do ORBIT para concluir a atualizacao...'
        Stop-Process -Id $listener.OwningProcess -ErrorAction Stop
        Wait-Process -Id $listener.OwningProcess -Timeout 5 -ErrorAction SilentlyContinue
    }
}
