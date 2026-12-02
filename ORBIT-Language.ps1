function Select-OrbitLanguage {
    param([string]$Current = 'pt-BR')

    $languages = @('pt-BR', 'en-US', 'es-ES')
    $default = [Array]::IndexOf($languages, $Current) + 1
    if ($default -lt 1) { $default = 1 }
    Write-Host ''
    Write-Host 'ORBIT | Idioma / Language / Idioma' -ForegroundColor Cyan
    Write-Host '  1  Português (Brasil)'
    Write-Host '  2  English'
    Write-Host '  3  Español'
    do {
        $choice = Read-Host "Escolha / Choose / Elige [1-3, Enter = $default]"
        if ([string]::IsNullOrWhiteSpace($choice)) { return $languages[$default - 1] }
        $choice = $choice.Trim()
        if ($choice -cmatch '^[1-3]$') { return $languages[[int]$choice - 1] }
        Write-Warning 'Use 1, 2 ou 3 / Enter 1, 2 or 3 / Elige 1, 2 o 3.'
    } while ($true)
}

function Get-OrbitInstallMessages {
    param([string]$Language)

    switch ($Language) {
        'en-US' {
            return @{
                spicetifyArchitecture = 'Bundled Spicetify requires Windows x64. Install the Spicetify release for your architecture: https://spicetify.app/docs/getting-started'
                spicetifyExtract = 'Extract the entire ORBIT ZIP, including the vendor folder.'
                spicetifyIntegrity = 'The bundled Spicetify ZIP failed its integrity check. Download ORBIT again.'
                spicetifyPreparing = 'Preparing Spicetify 2.46.7 from the ORBIT package…'
                spicetifyExecutable = 'The Spicetify ZIP does not contain the expected executable.'
                extract = 'Extract the entire ORBIT ZIP before running this installer.'
                configPath = 'Could not locate the Spicetify configuration.'
                configEmpty = 'Spicetify did not return a configuration path.'
                createConfig = 'Could not create the Spicetify configuration. Run the installer as your regular Windows user.'
                bundle = 'Use the orbit.js included in the same ZIP as this installer.'
                audioReady = 'The ORBIT audio service is ready.'
                audioWarning = 'ORBIT could not set up its local audio service. The visualizer can use Spotify analysis when available.'
                register = 'Could not register ORBIT. The previous configuration was saved in a .bak file.'
                apply = 'Could not apply ORBIT. Open Spotify for desktop, sign in, wait 60 seconds and try again.'
                done = 'ORBIT installed. Use the disc icon in the player or press Alt+Shift+O.'
            }
        }
        'es-ES' {
            return @{
                spicetifyArchitecture = 'El Spicetify incluido requiere Windows x64. Instala la versión de Spicetify para tu arquitectura: https://spicetify.app/docs/getting-started'
                spicetifyExtract = 'Extrae todo el ZIP de ORBIT, incluida la carpeta vendor.'
                spicetifyIntegrity = 'Falló la comprobación de integridad del ZIP de Spicetify. Descarga ORBIT otra vez.'
                spicetifyPreparing = 'Preparando Spicetify 2.46.7 incluido en ORBIT…'
                spicetifyExecutable = 'El ZIP de Spicetify no contiene el ejecutable esperado.'
                extract = 'Extrae todo el ZIP de ORBIT antes de ejecutar el instalador.'
                configPath = 'No se pudo localizar la configuración de Spicetify.'
                configEmpty = 'Spicetify no indicó la ruta de su configuración.'
                createConfig = 'No se pudo crear la configuración de Spicetify. Ejecuta el instalador con tu usuario habitual de Windows.'
                bundle = 'Usa el archivo orbit.js incluido en el mismo ZIP que este instalador.'
                audioReady = 'El servicio de audio de ORBIT está listo.'
                audioWarning = 'ORBIT no pudo preparar el audio local. El visualizador puede usar el análisis de Spotify cuando esté disponible.'
                register = 'No se pudo registrar ORBIT. La configuración anterior se guardó en un archivo .bak.'
                apply = 'No se pudo aplicar ORBIT. Abre Spotify para escritorio, inicia sesión, espera 60 segundos y vuelve a intentarlo.'
                done = 'ORBIT instalado. Usa el icono del disco en el reproductor o pulsa Alt+Mayús+O.'
            }
        }
        default {
            return @{
                spicetifyArchitecture = 'O Spicetify incluído requer Windows x64. Instale o Spicetify da sua arquitetura: https://spicetify.app/docs/getting-started'
                spicetifyExtract = 'Extraia o ZIP inteiro do ORBIT, incluindo a pasta vendor.'
                spicetifyIntegrity = 'O ZIP do Spicetify falhou na verificação de integridade. Baixe o ORBIT novamente.'
                spicetifyPreparing = 'Preparando o Spicetify 2.46.7 incluído no ORBIT…'
                spicetifyExecutable = 'O ZIP do Spicetify não contém o executável esperado.'
                extract = 'Extraia todo o ZIP do ORBIT antes de executar o instalador.'
                configPath = 'Não foi possível localizar a configuração do Spicetify.'
                configEmpty = 'O Spicetify não retornou o caminho da configuração.'
                createConfig = 'Não foi possível criar a configuração do Spicetify. Abra o instalador com seu usuário normal do Windows.'
                bundle = 'Use o orbit.js incluído no mesmo ZIP deste instalador.'
                audioReady = 'Áudio independente do ORBIT preparado.'
                audioWarning = 'O áudio local do ORBIT não foi preparado. O visualizador pode usar a análise do Spotify quando disponível.'
                register = 'Falha ao registrar ORBIT. A cópia anterior da configuração foi preservada em .bak.'
                apply = 'Falha ao aplicar o ORBIT. Abra o Spotify para PC, faça login, aguarde 60 segundos e tente de novo.'
                done = 'ORBIT instalado. Use o ícone de disco no player ou Alt+Shift+O.'
            }
        }
    }
}
