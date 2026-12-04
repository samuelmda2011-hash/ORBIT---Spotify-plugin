# ORBIT · 0.25.0

## Novidades desta edição: EQ no Spotify, mais perfis e ilha nativa

- **EQ que o Spotify realmente ouve.** Antes o EQ só mexia no áudio local do ORBIT. Agora, em **Configurações → Equalizador → EQ no Spotify**, o ORBIT grava o perfil em `ORBIT-EQ.txt` na pasta `config` do [Equalizer APO](https://sourceforge.net/projects/equalizerapo/) e inclui esse arquivo no `config.txt` dele (com cópia em `config.txt.orbit-backup`). Instale o Equalizer APO, marque no Configurator a saída de som que o Spotify usa, ligue **Aplicar a curva ao Spotify automaticamente** e mexa nas bandas: o som muda na hora. O APO atua em toda a saída do Windows, não só no Spotify. **Original / Com EQ** liga e desliga a curva. O pré-ganho agora vem do pico real da curva, em vez da soma de todos os realces.
- **21 perfis** em grupos: Básicos, Gêneros (rock, pop, eletrônica, hip-hop e funk, jazz, clássica, acústico), Uso (podcast e voz, noite, cinema, jogos) e Dispositivo (fones, notebook, suavizar agudos). Podcast e notebook incluem filtro passa-alta.
- **Qualidade do áudio** (player local): limitador com sobreamostragem de 4x, 2x ou desligada, e contexto de áudio com latência de reprodução. No Spotify, use Configurações → Qualidade do áudio → Muito alta e desligue Normalizar volume.
- **Ilha na área de trabalho.** O botão de destacar da ilha (e **Configurações → Janela flutuante → Ilha**) abre uma janela própria do Windows com capa, anterior, play/pause, próxima, progresso (clique para pular) e fechar. Ela não depende da janela do Spotify, então continua ao minimizá-lo, e você arrasta para qualquer monitor (a posição fica salva). **Mostrar a ilha ao minimizar o Spotify** a abre e fecha sozinha. Botão direito ou × fecha.
- Para usar a ilha nativa e o EQ no Spotify, rode **Instalar-ORBIT.cmd** de novo: o processo de áudio é recompilado com os novos arquivos (`EqualizerLink.cs` incluído).

## Painel de letras

A revisão de interface do Claude foi integrada sobre a edição com Island e EQ. Abra **Letras** no ORBIT ou veja uma faixa fictícia em **ORBIT-Letras-Preview.html**. O verso atual ganha destaque e o fundo usa tons da capa. Ajuste cores, tamanho, espaçamento e alinhamento em **Configurações → Aparência → Telas**. Use **Acompanhar** para voltar ao verso atual após rolar manualmente.


## Island, Spotify e equalizador

- A cápsula no topo abre por clique, **Seta para baixo** ou puxando para baixo. Recolha pelo clique, **Seta para cima**, **Esc** ou puxando de volta. Com a cápsula aberta, o mesmo sinal dos visualizadores alimenta a cena compacta.
- Os controles da janela pertencem à interface do ORBIT. **Minimizar** recolhe no Island, **Alternar tamanho** muda entre janela e área cheia e **Fechar** retorna ao Spotify. Em **Configurações → Aparência → Interface → Botões da janela**, escolha Discretos, Redondos ou Coloridos.
- Busque por nome, link ou URI. Em **Biblioteca → Criar playlist**, dê um nome à playlist privada e, se quiser, inclua a faixa atual. Na página de uma playlist editável, use **Adicionar faixa atual**. Em caso de limitação do Spotify, os resultados já lidos continuam disponíveis quando houver correspondências.
- Abra **ORBIT-Preview.html** no PC ou **ORBIT-Mobile-Web.html** no navegador do celular. Adicione áudios locais pela Biblioteca e vá a **Configurações → Equalizador**. O modo simples tem três grupos e presets. O modo paramétrico tem dez bandas editáveis, curva dos filtros e espectro do áudio em reprodução.
- **Original / Com EQ** alterna a cadeia de filtros. **Igualar nível A/B** aproxima o volume por RMS durante a reprodução. A proteção de pico usa um limitador suave de amostra. O pré-ganho efetivo aparece abaixo da curva.
- Salve perfis por fone, artista ou gênero. Para alternar ao mudar de artista no player local, salve um perfil com o nome do artista e ligue essa opção. Com a Companhia conectada, peça uma curva. A proposta aparece em lilás e entra em uso quando você clica em **Aplicar curva proposta**.
- No Spotify para PC, use **Exportar para Equalizer APO** para obter `ORBIT-EQ.txt`. Depois de configurar o APO na saída de áudio do Windows, você pode incluir o arquivo na configuração do APO com `Include: ORBIT-EQ.txt`. O perfil vale para a saída selecionada no APO. Os testes desta versão cobrem a geração do arquivo e o motor local. A aplicação via APO depende da sua instalação do Windows.
- A importação aceita JSON do ORBIT e perfis paramétricos de até dez filtros em texto, incluindo os filtros APO e AutoEq compatíveis. O APK Android é uma versão separada. Esta atualização inclui a versão Mobile Web.

> **Novo na 0.23.0.** Clique no símbolo do ORBIT na barra lateral para trocar de forma e ver o quique. Em **Configurações → Aparência** você pode ajustar as formas, os temas, as telas e o CSS.

## Aparência no PC

- **Símbolo** abre a galeria com 12 formas. Escolha sequência, sorteio ou forma fixa. Ajuste tamanho, paleta, brilho, altura, duração e estilo do quique. Uma imagem PNG, JPG, WebP ou SVG pode entrar na rotação.
- **Interface** reúne os novos temas com prévias e as paletas clássicas. Escolha entre Dunas Rosadas, Eclipse, Onyx, Candy Blue, Hora Dourada, Pixel Grid e Linha do Céu. As cores e a tipografia que você ajustou manualmente têm prioridade. Desmarque **Usar a cor de destaque do tema** para usar seu destaque preferido.
- No **Início**, o cartão **Tocando agora** dá mais espaço à capa. As capas das coleções se levantam de leve ao focar ou passar o mouse, e a amostra do tema faz uma revelação curta quando selecionada. Esses movimentos acompanham o Modo leve e a preferência de movimento reduzido.
- **Telas** traz papel de parede local, cores e tipografia das letras, escala e brilho do visualizador, avatar, abertura e revelação da sessão.
- **Avançado** aceita CSS local do ORBIT. **Alt + Shift + Backspace** desliga o CSS caso uma regra esconda os controles. Exporte a aparência em JSON para importá-la em outro computador. **Restaurar aparência** volta aos valores visuais originais.
- Com **Movimento reduzido** no sistema ou **Animação** desligada, o símbolo continua trocando de forma. O **Modo leve** reduz os efeitos de brilho.

No Windows, extraia o ZIP e execute **Instalar-ORBIT.cmd** para atualizar. Para ver o novo painel sem abrir o Spotify, abra **ORBIT-Preview.html** e vá a **Configurações → Aparência**.


Para instalar, conectar uma IA e saber o que será baixado, abra o [LEIA-PRIMEIRO.txt](LEIA-PRIMEIRO.txt).

No instalador para Windows, escolha português do Brasil, inglês ou espanhol. Enter conserva o idioma atual. O cometa aparece quando a janela do Spotify está visível. Use **Esc** para pular. Em **Personalizar**, você pode rever ou desativar a abertura.

Navegação de música para o Spotify desktop: início, busca, biblioteca e coleções vistas recentemente, com player persistente. Visualizadores de áudio, companhia personalizável, cometa de abertura e revelação de sessão continuam disponíveis em áreas próprias.

**Versão beta para experimentar.** A lógica e os fluxos foram testados com DOM e serviços simulados. Renderização, reprodução real, vozes e compatibilidade com o Spotify instalado no seu PC continuam pendentes de confirmação. Consulte `VALIDACAO.md`.

## Comece pela prévia

Abra **ORBIT-Preview.html** no Chrome ou Edge. Não precisa instalar nada para experimentar a interface.

1. Pule ou aguarde o cometa para chegar ao **Início**. A prévia começa sem música, sem histórico inventado e sem áudio simulado.
2. Clique em **Abrir músicas locais** no Início vazio. Os arquivos escolhidos formam a playlist **Músicas locais**, na Biblioteca. Pode escolher vários arquivos.
3. Use a busca do topo para procurar seus arquivos, abra a playlist e toque uma faixa. A prévia não se conecta à conta Spotify; no plugin instalado, biblioteca e busca usam os dados do Spotify.
4. O player inferior permanece disponível em todas as telas. O ícone de capa/disco abre o **Visualizador**, com CD, vinil, órbitas, halo e pontos.
5. **Companhia** reúne o avatar, personalidade, voz e beeps. **Personalizar** reúne abertura, símbolo importado e encerramento. **Sessão** mostra o ranking e o exemplo fictício de revelação.

Áudios e capas escolhidos permanecem no navegador. Reabra os arquivos depois de fechar a página. O botão **Ver exemplo fictício** continua separado dos dados reais e não reproduz uma faixa fictícia.

## Companhia nesta versão

- O avatar muda enquanto conecta, aguarda a resposta, prepara a voz e fala. As animações pausam fora da aba Companhia e respeitam os modos leve e de movimento reduzido.
- O serviço volta a sincronizar o pareamento instalado após reinícios. Em caso de erro, a Companhia mantém a mensagem digitada e exibe o motivo disponível.
- Para atualizar o plugin e abrir o Companion, extraia todo o ZIP e execute **Preparar-ORBIT.cmd**. Consulte **CONEXOES.md** para selecionar uma IA.

## Música no Spotify

- **Letras:** abra na barra lateral ou pelo botão no player. O ORBIT consulta o Spotify com a faixa e a capa atuais. Quando há marcação de tempo, o verso atual ganha um brilho com a cor da capa. Clique em um verso para ir ao trecho. Se a letra não carregar, use **Tentar novamente** ou **Abrir no Spotify**. Você também pode importar um `.txt` ou `.lrc` para esta abertura do ORBIT.
- **Início:** playlists da conta e coleções abertas recentemente no ORBIT, além da faixa atual.
- **Buscar:** músicas, playlists, álbuns e artistas, com filtros e mais resultados. Clique em uma faixa para tocar; clique em uma coleção para abrir seu conteúdo.
- **Biblioteca:** playlists salvas e álbuns, filtro de nome dos itens carregados, ordenação e paginação.
- **Recentes:** últimas 30 playlists/álbuns abertos no ORBIT, sem duplicatas. Esse histórico começa nesta versão, fica neste dispositivo e pode ser apagado. Não recupera as visitas anteriores da interface nativa.
- **Coleções:** capa, nome, lista de faixas e botão Reproduzir. Artistas levam a álbuns e singles. Escolher uma faixa a reproduz pelo player nativo; Reproduzir na coleção abre seu contexto no Spotify.

A navegação usa APIs do cliente Spicetify quando disponíveis e consultas à Web API do Spotify. Não precisa cadastrar outro aplicativo nem colar token da conta. Consultas recebem cache de um minuto; erros têm nova tentativa e acesso à interface original. Limitação de consultas (429) suspende novas consultas por um minuto. Não há alterações em playlists ou downloads de áudio.

A interface fica em uma camada modal própria quando suportada pelo cliente. No Windows, uma faixa superior mantém espaço para os controles de janela; minimizar, maximizar e fechar o Spotify continuam sendo funções nativas. Se o cliente não suportar a camada modal, usa a sobreposição isolada anterior. Essa correção ainda precisa de conferência no Spotify Windows real.

## Instalar no Spotify do Windows

1. Instale o [Spotify para Windows](https://www.spotify.com/br/download/windows/), abra o app e faça login. Se for a primeira vez, aguarde cerca de um minuto para o Spotify preparar seus arquivos. Prefira o instalador do site do Spotify.
2. Extraia todo o ZIP para uma pasta.
3. Dê dois cliques em **Instalar-ORBIT.cmd**. Ele chama o instalador PowerShell incluído e mantém a janela aberta para mostrar o resultado. Como alternativa, abra PowerShell nessa pasta e execute:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\Install-ORBIT.ps1
```

O instalador reaproveita o Spicetify existente ou extrai a cópia oficial **2.46.7 para Windows x64**, incluída em `vendor/spicetify`. A cópia incluída fica em `%LOCALAPPDATA%\ORBIT\runtime` e usa a pasta de configuração padrão do Spicetify. A preparação não exige privilégios de administrador.

O instalador copia `orbit.js`, salva cópias da configuração e da extensão anterior e registra a extensão. Na primeira configuração, executa `spicetify backup apply`. O Spotify pode reiniciar ao aplicar a extensão. Para instalar também a IA e abrir o menu de conexões, use **Preparar-ORBIT.cmd**. Os recursos visuais funcionam só com a instalação do plugin.

4. O ORBIT abre automaticamente quando o Spotify e o Spicetify ficam prontos. O **ícone de disco na barra do player** e **Alt + Shift + O** continuam disponíveis para fechar/reabrir.

Em **Personalizar → Abrir ORBIT com o Spotify**, você pode desligar a abertura automática. A opção de exibir o cometa é independente. Fechar o ORBIT durante o uso não faz ele reabrir sozinho na mesma execução do Spotify.

Para quem já tem o comando `spicetify` no PATH, a instalação manual também funciona. Copie `orbit.js` para a pasta `Extensions` ao lado do arquivo indicado por `spicetify -c` e execute:

```powershell
spicetify config extensions orbit.js
spicetify apply
```

Se o Spicetify pedir um backup, siga o comando indicado no terminal ou reabra **Instalar-ORBIT.cmd**. Consulte a [documentação do Spicetify](https://spicetify.app/docs/getting-started) se a versão do Spotify exigir uma atualização da ferramenta.

Para desativar:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\Uninstall-ORBIT.ps1
```

Ou execute `spicetify config extensions orbit.js-` e depois `spicetify apply`. Use o script de desinstalação para remover também a inicialização do Áudio do ORBIT. Para fechar o Companion de IA, use Ctrl+C no terminal dele.

## Sessões e revelação

A primeira abertura inicia a sessão. Enquanto ela estiver ativa, o plugin mantém três listeners leves no player para acompanhar reprodução, pausa e troca de faixa, inclusive com o visualizador fechado. Ao encerrar, a coleta para. Ao fechar também o visualizador, esses listeners são removidos. Reabrir depois do encerramento permite rever o resultado; **Sessão → Nova sessão** reinicia a contagem.

O ranking usa o **tempo de reprodução acompanhado**, não uma avaliação inventada pela IA. Pausas e saltos grandes na posição não contam como tempo ouvido. Intervalos longos sem eventos são descartados conservadoramente, então a contagem pode ficar abaixo do tempo total, especialmente após suspensão ou limitação do player em segundo plano. Uma sessão ativa é salva periodicamente no armazenamento local do Spotify; um reinício não contabiliza o intervalo em que o aplicativo esteve fechado. A prévia usa sessão em memória e contabiliza apenas os arquivos locais reproduzidos.

O encerramento oferece:

- Música mais acompanhada ou álbum com maior tempo somado.
- Fundo preto que ganha um degradê extraído da capa, quando a imagem permite leitura; caso contrário, usa a paleta de apoio.
- Crescendo de bateria original sintetizada pelo ORBIT, com volume e duração ajustáveis.
- Revelação da capa, título e estatísticas, com opção de pular suspense.
- Trecho de até 30 segundos reproduzido pelo próprio player, com parada ao final. Fechar a revelação interrompe o trecho que o ORBIT iniciou.

Use o **ícone de marcador ao lado da barra de progresso** para marcar o começo do trecho da faixa atual. Se não houver marcação, o ORBIT escolhe uma janela na região com mais tempo registrado, ou uma posição sugerida. A seleção é limitada pela duração da faixa. **Não há detecção automática de refrão nesta versão.** O trecho não é baixado, exportado ou gravado. O controle de parada depende da resposta do player; comportamento e precisão no Spotify real ainda precisam ser testados. Ao trocar manualmente para outra faixa durante o trecho, o ORBIT libera o controle e não pausa essa outra faixa.

## Voz e personalidade

- **Boops e beeps:** sons leves acompanhando o texto abaixo do avatar, com tom e volume ajustáveis. Pode importar um efeito de áudio de até 1 MB; o início do som é usado em pulsos curtos.
- **Voz do navegador:** escolhe entre as vozes expostas pelo navegador/sistema, com velocidade, tom e volume ajustáveis. Disponibilidade, idioma e uso de rede dependem do motor de voz instalado.
- **Somente texto:** sem fala nem beeps.
- **Piper local:** usa modelos instalados ou baixados pelo catálogo do serviço Piper, após configurar o Companion.

Os presets Calma, Energética e Cósmica alteram personalidade e cores quando você os escolhe. Depois, as suas mudanças manuais prevalecem. Aparência e voz podem ser combinadas livremente. As preferências visuais são salvas automaticamente.

Sem OpenCode, o modo **Roteiro local · demonstração** usa frases prontas para experimentar o avatar e a voz. Ele não simula uma conexão nem faz afirmações sobre uma análise de IA.

## Início e Recentes

O **Início** reúne atalhos, itens recentes e recomendações do feed que o Spotify disponibiliza à extensão. As seções com mais itens têm **Carregar mais**. **Início do Spotify** abre o feed nativo e **Ver seção no Spotify** aparece quando o cliente oferece uma seção com mais itens sem disponibilizar a próxima página ao ORBIT.

**Vistas no ORBIT** guarda neste dispositivo até 200 playlists e álbuns abertos. Use **Mostrar mais visitas** ou **Abrir Recentes** para ver o restante. **Recentes do Spotify** vem do feed do Spotify e pode trazer itens anteriores à instalação. **Limpar visitas do ORBIT** apaga só o histórico local. Em **Suas playlists**, **Carregar mais playlists** exibe outros itens da biblioteca e busca a página seguinte quando necessário.

## Reprodução

Ao escolher uma faixa dentro de uma playlist ou de um álbum, o ORBIT pede a reprodução da faixa selecionada com o contexto da coleção. Se o cliente abrir outra faixa, o ORBIT tenta tocar a escolhida diretamente. Na barra inferior, o botão de ordem alterna entre **Em sequência** e **Aleatório**. Ajuste o volume com a barra ao lado do alto-falante. Clique no alto-falante para silenciar ou restaurar o último volume.

## Visualizadores

**CD** e **Vinil** giram com a reprodução. **Neurônios** gira a rede e move sinais ao longo das conexões. **Matriz de pontos** reage nos próprios pontos, **Halo** nas linhas e **Órbitas** nos anéis e satélites. **Ondas**, **Relevo** e **Hi-Fi** mostram a forma do sinal, um histórico de frequências e medidores, respectivamente. **Capa** mantém a capa como foco. **Usar cores da capa** ajusta a paleta dos modos reativos.

Em **Reagir a**, escolha **Automático por visualizador**, **Graves**, **Percussão** ou **Melodia**. Com áudio ao vivo, o ORBIT usa as bandas graves, os ataques e os picos sustentados dos médios para mover efeitos diferentes. Na análise do Spotify, quando disponível, os modos podem acompanhar batidas e notas estimadas. Os graves dependem de áudio ao vivo. Os efeitos reagem ao sinal misturado e não identificam instrumentos ou isolam solos.

O modo leve reduz a densidade e a resolução dos efeitos. A captura fica desligada no CD, no Vinil e fora do Visualizador. Na prévia HTML, importe músicas locais para usar a forma de onda do arquivo.

No Windows, rode **Instalar-ORBIT.cmd**. O instalador prepara o **Áudio do ORBIT** com o .NET Framework local, abre o módulo e cria um atalho para iniciá-lo ao entrar no Windows. Com o Spotify tocando neste PC, abra o **Visualizador**. O status **Reagindo ao áudio do Windows** confirma que chegaram amostras com som. O Companion fica disponível para IA e voz.

Se o status mostrar **Áudio do ORBIT offline** ou **Saída do Windows sem som**, rode **Ativar-Audio.cmd** com uma faixa tocando. Ele abre o visualizador independente no navegador e ajuda a conferir o sinal da saída padrão. Se o navegador reagir e o Spotify não, use **Reconectar áudio** no Visualizador do Spotify após confirmar a conexão local. Se ambos indicarem silêncio, confira a saída do Spotify no mixer do Windows. A captura acompanha a saída padrão, que também inclui os outros aplicativos conectados a ela. Ela para quando a tela de visualização deixa de consultar o módulo. O áudio se mantém neste computador.

## Mapa neural

Ao abrir um mapa novo, busque e selecione **três faixas favoritas** no catálogo do Spotify. O primeiro ramo aparece com as três. Use **Faixas favoritas** para trocar a seleção ou **Agora não** para ir direto ao mapa.

As recomendações aparecem depois da confirmação por título e artista. Um histórico local de até 2.000 faixas verificadas bloqueia duplicatas por URI ou por título e artista, inclusive depois que um ramo sai do mapa. Use **Curtir**, **Não curtir** ou **Agora não**. Quando o foco está num cartão, pressione **1**, **2** ou **3**. O botão **Próxima faixa** do ORBIT pesa como sinal fraco se usado nos primeiros oito segundos de uma descoberta ainda sem avaliação.

Em **Memória musical e backup**, veja os gostos ativos, edite as favoritas, revise motivos ou esqueça uma faixa. **Exportar perfil** gera um JSON com as preferências, as descobertas e o histórico local. **Importar perfil** pede confirmação antes de substituir esses dados. O arquivo não inclui chaves de API ou o código de pareamento.

**Salvar em playlist privada** usa o Spotify para criar uma playlist com as descobertas ainda elegíveis. A disponibilidade depende das permissões que o cliente concede. Quando a criação é confirmada e a inclusão falha, **Concluir playlist privada** tenta completar a playlist já criada sem adicionar novamente as faixas presentes.

O mapa aprende de duas maneiras. Com **Aprender com o que ouço** ligado, uma faixa entra no perfil após 30 segundos de reprodução acompanhada. A coleta acontece enquanto o ORBIT está aberto ou enquanto a sessão do ORBIT está ativa. Em **Companhia → Estudar faixa atual**, o ORBIT registra a faixa imediatamente e mostra BPM, tempos por compasso e tonalidade quando a análise do Spotify inclui esses dados.

**Descobrir músicas** usa os gostos e alguns exemplos de escuta para pedir sugestões à IA escolhida. O ORBIT confere as faixas por título e artista no catálogo e adiciona as confirmações ao mapa. Se o provedor falhar, um pedido sem estilo específico ainda pode buscar outras músicas do artista no Spotify. Você também pode escrever **“toca algo diferente”** ou **“coloca músicas novas na fila”** na Companhia. No mapa, **Tocar** começa a faixa escolhida e **Adicionar à fila** conserva a música em andamento.

Use **Ousadia** para ajustar o próximo pedido à Companhia, da **Zona de conforto** até **Me surpreenda**. **Por que essa?** mostra o motivo que veio com cada descoberta. Se a recomendação fez sentido por outra razão, abra **Corrigir motivo**, escreva o que chamou sua atenção e salve. O ORBIT usa suas seis correções mais recentes nos próximos pedidos. O ajuste e as correções também são usados quando você pede descobertas na aba Companhia.

As avaliações ajudam a orientar as próximas descobertas. O histórico acompanhado e as análises ficam no dispositivo. Pedidos de descoberta compartilham com o provedor escolhido alguns exemplos do perfil, a faixa atual, preferências, feedback, correções e sugestões anteriores. **Apagar mapa** remove esses dados locais do ORBIT. Desative **Efeitos do Neuro·Som** para manter o mapa estático.

O visual usa como referência o artefato **Neuro·Som** do Claude. Arraste o mapa para explorar, use **+** e **−** para ajustar o zoom e **⌖** para recentralizar. Um anel abre o ramo correspondente. Um ponto leva à faixa na lista do mapa. Curtidas acendem pontos âmbar e criam ramificações extras. A abertura mostra o axônio crescendo, os pontos pulsam e a luz acompanha o cursor com paralaxe. Use **Expandir mapa** para explorar com a roda do mouse ou a pinça na tela.

## Conectar IA e Piper

Abra **Preparar-ORBIT.cmd** no Windows para atualizar a extensão, abrir o menu e parear automaticamente com o Spotify. **Conectar-IA.cmd** reabre o menu quando a extensão já estiver instalada. O ORBIT prepara o Node.js, os CLIs e o Python conforme a opção escolhida. Você pode escolher um serviço online ou baixar um modelo Qwen local. Em **Conexões → Vozes locais**, baixe Piper ou Kokoro e ouça uma amostra para medir RAM e CPU. Veja **CONEXOES.md**.

O OpenCode também pode sugerir um acabamento de cores, brilho e rastro para a abertura. O ORBIT mostra a sugestão antes de aplicá-la. O símbolo importado é preparado localmente com recorte de transparência, centralização, escala e conversão para PNG; esta versão **não redesenha semanticamente a imagem por IA** nem remove automaticamente um fundo opaco.

## Dados e limitações

O armazenamento local contém preferências visuais, até 200 coleções vistas no ORBIT e a sessão ativa do Spotify, incluindo títulos, artistas, capas e tempo acompanhado. As imagens de capa do Spotify são carregadas por HTTPS. A preparação de SVG remove scripts e referências externas, e converte a imagem antes de usá-la como símbolo. Não é um editor de SVG completo.

O Companion envia mensagens, personalidade e dados textuais da faixa/resumo ao seu OpenCode **quando você escolhe esse modo e envia ou encerra uma sessão conectado**. A execução do modelo segue o provedor configurado nele e pode ter custo. As sessões ORBIT são criadas com permissões de ferramentas negadas. O Companion recebe dados do perfil quando você pede recomendações. A extensão fala diretamente com o Spotify ao salvar uma playlist privada por sua escolha. Não há envio de áudio musical ao modelo, telemetria ou coleta de microfone.

120 fps é uma **meta em telas e hardware compatíveis**, não um resultado medido ou garantido. Modo leve remove parte dos efeitos; não há comprovação de redução do consumo de RAM/CPU do Spotify. Abertura e movimento respeitam a preferência de movimento reduzido na primeira configuração.

Importação de voz significa modelos compatíveis com o Piper já instalados ou baixados no catálogo desse motor. Modelos de outros motores e clonagem a partir de gravação não estão incluídos. Consulte a licença de cada voz antes de redistribuí-la.

## Código

Sem dependências de produção para a extensão ou Companion. Node.js 22+ é necessário apenas para o Companion e para testes. Python é usado para reconstruir os arquivos gerados:

```sh
python build.py
npm ci
npm run check
npm test
```

`src/music.js`: consultas e normalização de catálogo; `src/library.js`: navegação e histórico; `src/core.js`: contagem, preferências e trechos; `src/app.js` e `src/layout.html`: interface; `src/orbit.css`: estilos; `src/sound.js`: efeitos; `src/assets.js`: imagens; `src/connection.js`: serviço local; `src/snippet.js`: reprodução do trecho; `src/spotify.js` e `src/demo.js`: adaptadores. `companion/server.mjs`: integração OpenCode/Piper.

Licença MIT. Projeto independente, sem afiliação ao Spotify, Spicetify, OpenCode ou Piper.

### Materiais do ORBIT PC

Em **Configurações → Aparência → Interface**, escolha **Cianotipia**, **Termograma**, **Encarte** ou **Maré de Vidro** para aplicar uma combinação pronta. Em **Material do painel**, a amostra mostra a textura do cartão da faixa atual e dos cabeçalhos de Busca, Biblioteca e Recentes. São 22 materiais locais, entre papel, retícula, curvas de nível, água e ASCII.

**Do tema** acompanha o tema selecionado. Se escolher um material manualmente, ele continua ativo ao trocar a paleta. **Sem textura** deixa esses painéis lisos. A seleção também faz parte do JSON de aparência.

### Barra da janela no PC

Em **Configurações → Aparência → Janela**, ajuste o estilo, a posição, a largura e as cores dos três botões. No estilo **Linhas**, também dá para mudar a espessura. Passe o mouse ou use Tab para ver o símbolo de cada ação. O primeiro botão recolhe o ORBIT na ilha, o segundo alterna o tamanho do painel e o terceiro fecha o ORBIT e volta ao Spotify.
