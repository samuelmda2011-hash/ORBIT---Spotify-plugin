# Validação — ORBIT 0.3.0

25/11/2026. Comparação: pacote ORBIT 0.2.1. Fontes, prévia, extensão gerada, adaptadores, estilos e instruções foram atualizados. Não há repositório Git associado.

## Evidência automatizada

44 testes com Node e jsdom 31.0.1. Contagem, sessões, trecho, cliente e servidor Companion foram preservados e continuam cobertos. As novas rotas de música foram testadas contra respostas simuladas dos contratos de Spotify/Spicetify, sem usar uma conta real.

```sh
python build.py
npm run check
npm test
```

| Área | Resultado verificado |
| --- | --- |
| Navegação | Início abre primeiro; Buscar, Biblioteca, Recentes, Visualizador, Companhia, Sessão, Personalizar e Conexões são acessíveis. Player inferior permanece na estrutura. |
| Biblioteca | Rootlist com pastas, paginação, capas, cache, filtro e álbuns salvos exercitados. API de playlists da conta é alternativa quando o método nativo não está disponível. |
| Busca | Termo codificado em parâmetro, limite de 10 por tipo conforme documentação atual, quatro tipos de resultado, filtros, faixas tocáveis e entradas nulas. |
| Concorrência | Resultado antigo não substitui busca nova. Fechar impede renderizações posteriores; descarregar a extensão cancela os prazos das consultas. |
| Coleções | Metadados, duração, listas de faixas e reprodução pelo adaptador; itens indisponíveis ficam desativados. URI arbitrária é recusada. |
| Recentes | Só visitas reais no ORBIT; deduplicação, limite de 30, persistência ao reabrir e limpeza. Não há importação de histórico anterior do Spotify. |
| Erros | 401/403 exibem recusa e alternativas; 429 suspende consultas por um minuto sem alternar endpoints ou repetir automaticamente. URLs de paginação recebidas não são seguidas. |
| Camada da interface | Ciclo de criação, cancelamento e remoção de dialog modal, com reserva superior no Windows, verificado por DOM simulado. Reabertura não duplica camada, ícone ou listeners. |
| Entradas e capas | Metadados permanecem texto; esquema ativo é recusado; imagens têm capa neutra inicial e alternativa em erro. SVG importado continua sanitizado. |
| Prévia | HTML autossuficiente inicia no Início vazio. Sem faixa fictícia tocando ou tempo de audição simulado. Arquivos locais formam coleção pesquisável. |
| Efeitos | Cometa separado da revelação, preferências e movimento reduzido; cinco modos preservados. Disco e avatar dependem da área visível para animar. |
| Sessão | Tempo ouvido exclui pausas, saltos e período offline. Ranking congelado antes da revelação. Trecho de até 30 s não altera ranking; troca manual libera seu controle. |
| Companion | Autenticação/origem, fluxo OpenCode v2 e ferramentas negadas, vozes de catálogo e senha local testados com servidores de teste. |

Revisão estática da interface não apontou outros padrões além de quatro imagens inicialmente sem `src`. As quatro passaram a ter a capa neutra embutida; a capa atual é aplicada ao montar e há alternativa em caso de erro. Cor do texto dos botões se adapta à luminosidade da cor escolhida. Não se trata de validação de pixels.

## Limites da verificação

- Sem Spotify Windows real neste ambiente: playlists/álbuns da conta, respostas da versão instalada, janela nativa e reprodução de coleções ainda precisam de conferência no PC do usuário. As APIs internas podem variar entre versões.
- Sem renderização real de navegador: DOM simulado não calcula layout, sobreposição real, desenho das animações ou aparência em resoluções específicas. O bloqueio de abertura da prévia observado na etapa anterior não foi contornado.
- Sem motor de mídia real: áudio, bateria, beeps, voz, decodificação e precisão temporal do trecho não foram ouvidos ou medidos. Importação de SVG foi sanitizada em teste; rasterização e paleta precisam de navegador real.
- Scripts CMD/PowerShell revisados, sem execução Windows aqui. Instalação cria backup e pode reiniciar Spotify por meio de `spicetify apply`.
- OpenCode e Piper reais não foram conectados. Os testes HTTP usam servidores de teste, sem credenciais de provedor/modelo.
- Sem medição de FPS, RAM, CPU ou latência no Dell. 120 fps permanece meta, sujeita a tela e hardware.

## Conferência no PC

Atualize pelo `Instalar-ORBIT.cmd`; confira Início e Biblioteca; abra e toque uma playlist; pesquise uma faixa e um artista; volte em Recentes. Confira os botões da janela durante abertura e revelação. Se uma consulta for recusada, o próprio estado de erro permite tentar de novo ou abrir a interface original. Preferências e sessão usam as chaves anteriores; o histórico de visitas é novo.

## Atualização 0.4.0

47 testes passaram. Gemini e Claude foram exercitados com respostas HTTP simuladas. O adaptador Codex foi testado com um processo de teste que lê a entrada e retorna os eventos esperados, e as três opções foram verificadas com requisições autenticadas ao Companion. O fluxo de OpenCode continua coberto pelos testes anteriores. Ficam pendentes o launcher no Windows e uma resposta com conta real de cada provedor.

## Atualização 0.4.1

48 testes passaram. Um servidor simulado confirmou que o Companion seleciona o modelo antes da mensagem, mantém a escolha em caso de falha, mostra o código recebido e omite o conteúdo bruto do erro. A conta real e o launcher PowerShell no Windows ainda precisam ser verificados. A correção do Companion pode ser usada com a extensão 0.4.0 já instalada.

## Atualização 0.5.0

51 testes passaram. Eles cobrem o código de lançamento com uso único, a troca autenticada de provedor, a proteção contra envio ao provedor errado após a troca e o fluxo de instalação e seleção de voz com respostas simuladas. A prévia foi exercitada em DOM simulado. A entrada normal `node companion/server.mjs --menu` foi aberta em loopback, com validação da página, do estado inicial, da sondagem local e das sete entradas no catálogo.

O ambiente usado para validar não conseguiu obter os pacotes Python do PyPI. A instalação completa de Piper e Kokoro, a geração de áudio com seus modelos reais, a abertura automática no Windows e o consumo no hardware do usuário ainda precisam de teste. A interface mede a memória de pico e CPU local quando uma amostra consegue ser gerada. Nenhuma medição de hardware foi estimada como resultado real.

## Atualização 0.6.0

54 testes passaram. As verificações novas exercitam a chave de pareamento por instalação, a rejeição de origens e chaves incorretas, o OpenCode gerenciado via adaptador de teste e a seleção de modelo de texto local durante um download simulado. A inicialização normal do Companion 0.6.0 foi conferida em loopback com dois modelos de texto e sete vozes no catálogo. A geração da extensão e da prévia foi conferida.

A preparação silenciosa no Windows, o encerramento de versões antigas, a preparação do Node.js e Python, o login em contas reais, os downloads dos motores e a inferência real por llama.cpp, Piper e Kokoro ainda precisam de conferência no PC. Os testes não mediram desempenho nem atestam que toda placa ou versão do Windows suporte os executáveis.

## Atualização 0.7.0

56 testes passaram na suíte completa. Os 36 testes de interface e Companion passaram novamente após refinamentos finais. O fluxo simulado verifica cadastro de gosto, recusa de sugestão sem correspondência, reprodução por URI confirmada, feedback para a próxima rodada, ausência de histórico do Spotify na requisição do mapa, deduplicação, restauração e limpeza. O teste do servidor confirma que campos de sessão e faixa atual são ignorados para recomendações, que ramos inexistentes ou marcados para evitar são descartados e que links vindos da IA são rejeitados.

O mapa foi criado a partir da descrição do usuário. O atalho Neuro·Som contém o destino no Claude Desktop e o ID de instalação, sem código ou interface exportados. A renderização do mapa, a busca nas versões reais do Spotify e a resposta do provedor configurado devem ser conferidas no PC.

## Atualização 0.8.0

Os 56 testes passaram. Um teste adicional em DOM simulado com renderização Canvas verificou quatro gostos, cinco faixas, a diferença entre curtidas e pontos comuns, zoom, arraste, recentralização, seleção de um ponto, foco na faixa e inatividade do mapa fora da aba. A suíte do Companion usa serviços simulados. A instalação e a reprodução pelo Spotify no Windows permanecem pendentes de conferência.

## Atualização 0.9.0

Os 59 testes passaram. Os casos novos verificam as seções retornadas pelo feed do Spotify, a leitura da lista de recentes, o carregamento de páginas adicionais sem duplicar cards, o acesso a visitas além do primeiro lote e a exibição dos cards nativos quando a consulta do feed falha. A conta real e o cliente do Spotify no Windows ainda precisam ser conferidos.

## Atualização 0.10.0

Os 62 testes passaram. Os casos novos conferem a seleção de faixa com contexto nativo de playlist ou álbum, o controle de ordem, volume e mudo e o avanço ao fim de um arquivo local após encerrar a sessão. O teste de integração do Spotify usa o adaptador simulado. Uma checagem separada com Canvas verificou o crescimento na entrada, o brilho aditivo, o movimento do cursor, a seleção, o zoom e a pausa da renderização fora da aba. Falta reproduzir a transição entre faixas no cliente Spotify instalado no Windows.

## Atualização 0.11.0

Os 65 testes passaram. As novas verificações cobrem o sinal derivado da posição da faixa, as amostras do analisador local, a troca de paleta a cada capa, a cor manual e a autenticação, exclusividade e cancelamento do fluxo local. Uma checagem com Canvas comparou os pixels dos nove visualizadores com sinais e paletas diferentes. O fluxo do Companion foi testado com captura simulada. A compilação PowerShell e a captura WASAPI em um Windows real ainda precisam ser conferidas.

## Atualização 0.11.1

Os 66 testes passaram. Um teste de interface atravessa o pareamento em andamento, o transporte autenticado de amostras e o desenho de Ondas. Ele verifica silêncio, alteração da geometria com sinal, queda da energia ao pausar e encerramento da leitura ao sair. O mesmo teste confere a ausência da capa nos quatro modos. A validação usa amostras simuladas no lugar do dispositivo físico de áudio do Windows.

## Atualização 0.12.0

Os 66 testes passaram. A suíte verifica que o Visualizador consulta somente o módulo na porta local de áudio, recebe amostras com o Companion ausente, muda o desenho e encerra as consultas na pausa ou ao sair. Um teste adicional com Canvas abriu a página independente, verificou os pixels com silêncio e som e confirmou que as consultas param ao fechar. O ZIP leva o código do executável e o instalador usa o compilador do .NET Framework presente no Windows. A compilação e a captura da saída física não foram executadas neste ambiente Linux.

## Atualização 0.13.0

Os 67 testes automatizados passaram. O teste de Canvas diferencia as linhas do Halo, os pontos da Matriz e o tráfego em Neurônios. O teste de interface confere que CD e Vinil deixam o canvas e a captura desligados e que sair da tela libera a superfície de animação. Uma checagem adicional com Canvas confirmou que a imagem de Neurônios muda conforme os sinais percorrem a rede. A árvore da extensão em repouso passou de 988 para 601 elementos num DOM simulado. No mesmo quadro simulado em modo leve, Neurônios passou de 180 para 8 operações de pintura no Canvas. Essas contagens medem o trabalho de interface. A RAM, o FPS e a captura no Windows ainda dependem da instalação real.

## Atualização 0.14.0

Os 74 testes passaram. Os novos casos cobrem recuperação do pareamento após reinício, reabertura autenticada do menu, OpenCode gerenciado indisponível antes do envio, leitura tardia da resposta sem duplicar o pedido, retentativa de sobrecarga, cancelamento e animação sincronizada com eventos de voz em DOM simulado. O Spotify no Windows e os provedores com contas reais ainda precisam ser conferidos.

## Atualização 0.15.0

Os 77 testes passaram. Novos casos cobrem a escuta acompanhada, o estudo por dados de análise, o uso de exemplos nas recomendações, a verificação no catálogo, os pedidos de tocar e enfileirar e a descoberta local durante a falha do provedor. Os testes usam player, catálogo e provedor simulados. A fila e a disponibilidade da análise no Spotify instalado ainda precisam ser conferidas.


## Atualização 0.16.0

Os 80 testes passaram. A suíte cobre persistência e remoção das correções, o ajuste de Ousadia e o envio dos dois ao Companion. A prévia também foi conferida no Chrome em uma área de 1366 × 900 com seis ramos e cinco descobertas de exemplo. Falta testar a atualização no Spotify do Windows e a recomendação com um provedor real.


## Atualização 0.17.0

Os testes novos exercitam o guia com três faixas verificadas, a rejeição pelo histórico mesmo após remover um cartão, atalhos de avaliação, importação com confirmação, criação privada resumível com Spotify simulado e distinção entre um ataque breve e um pico sustentado de frequência. A validação no aparelho real ainda precisa de Spotify para Windows, conexão com o provedor e captura de áudio.

## Atualização 0.18.0

- A suíte automatizada cobre persistência dos novos ajustes, mudança do modo ativo, janela nativa aberta durante a navegação e encerramento da sessão flutuante.
- O componente de áudio e a janela do Windows compilaram com o perfil C# 5. Um teste local percorreu a conexão autenticada, envio de pixels, conversão para BGRA com alfa pré-multiplicado e fechamento da sessão.
- A renderização de Vinil, Capa, Neurônios, Órbitas, Halo e Matriz de pontos foi verificada em Canvas, com transparência nos cantos e brilho translúcido.
- A janela real sobre outros aplicativos, o arraste entre monitores e o instalador ainda precisam ser exercitados em um PC com Windows.

## Atualização 0.19.0

A suíte passou em 107 testes, com um teste mobile pulado. Foram verificados o modo de tela cheia dentro do ORBIT e a saída pelo Escape, o avanço pelo botão nativo simulado, a busca por uma definição alternativa e a espera pelo envio do quadro anterior na janela do Windows. A captura de áudio, o catálogo e a integração de tela cheia no Spotify para Windows ainda dependem de validação no cliente real.

## Atualização 0.20.0

Passaram 114 testes automatizados. Um teste da superfície mobile foi pulado. Os cenários novos cobrem a busca de dois caracteres com 429 em uma consulta de biblioteca, resultados parciais com Retry-After, a confirmação do avanço e a recuperação quando o Spotify reinicia a mesma faixa. Também foram exercitados o scroll por passos da roda, o fade ao mudar de aba e o controle de movimento. A taxa de atualização e a integração com o catálogo e o player ainda precisam de validação no Spotify para Windows com um monitor real.

## Atualização 0.21.0

- `python3 build.py` e `npm run check` concluídos. O pacote inclui o código-fonte, os três idiomas e os arquivos gerados.
- `npm test` passou com 116 testes e um ignorado. O caso da versão móvel isolada continua fora deste pacote para Spotify desktop.
- Instalação simulada no PowerShell com Spicetify e áudio simulados. Verificados os três números do menu, uma escolha inválida seguida de uma válida, Enter preservando a última opção e o parâmetro `-Language`.
- Renderização conferida no Chromium com a integração do Spotify simulada. O cometa esperou a janela visível, foi do canto inferior direito ao centro sobre fundo preto, encerrou sozinho e aceitou reprodução manual e Escape. Os testes automatizados também cobrem minimizar durante a abertura e a opção de movimento reduzido.
- A execução no Spotify para Windows e o capturador nativo de áudio dependem de validação no PC. Respostas de provedores e diagnósticos externos seguem o idioma desses serviços.


## Edição EQ + Ilha nativa (pendente de conferência no Windows)

Verificado: testes do EQ (presets, pico estimado, exportação APO), desenho e cliques da ilha em Chromium com `fetch` simulado, painel de EQ na prévia. **Não verificado:** a compilação de `OrbitAudio.cs`, `OrbitOverlay.cs` e `EqualizerLink.cs` (sem compilador C# no ambiente de desenvolvimento), a gravação no Equalizer APO, a abertura da ilha ao minimizar o Spotify real (depende de `visibilitychange` no cliente) e o arrasto entre monitores com DPI diferente.
