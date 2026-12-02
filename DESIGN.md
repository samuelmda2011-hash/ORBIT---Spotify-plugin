# ORBIT — direção aprovada pelo Samuel

Referências recebidas em 25/11/2026. Este documento preserva as decisões do projeto e diferencia o funcionamento entregue das etapas seguintes.

## Princípios

- Capa do álbum como centro dos visualizadores.
- Fundo escuro, controles discretos, bordas luminosas, materiais iridescentes e formas orgânicas inspirados nas referências fornecidas.
- Avatar de IA com identidade própria: bolha, luz suave, partículas ou números.
- Voz, personalidade e aparência combináveis; escolhas manuais têm prioridade sobre presets.
- Movimento ajustável e modo leve. 120 fps como meta de projeto, sujeito a medição no hardware/tela.
- Demonstrações e conexões reais identificadas na interface.

## Abertura do aplicativo

É uma sequência própria, separada do fim de sessão:

1. Fundo preto.
2. Cometa entra pela parte inferior direita por padrão.
3. Desacelera e para no centro.
4. Emite um brilho e dá lugar à interface.

Nesta versão: estrela, centelha, diamante ou símbolo importado; quatro origens de trajetória; duração, brilho, rastro e cor ajustáveis; prévia e opção de pular. Imagem importada recebe enquadramento automático e rasterização local. OpenCode pode sugerir cores e parâmetros, com aplicação escolhida pelo usuário. Redesenho semântico por IA fica como evolução futura.

## Companhia IA

Texto aparece abaixo do avatar. Comunicação por voz falada, boops/beeps ou texto silencioso. O avatar muda o ritmo de movimento entre aguardando, processando e falando.

Nesta versão: nome e personalidade livres, quatro representações, cores independentes, presets, síntese de beeps, importação de efeito de áudio, voz do navegador e ponte opcional para Piper. Conversa e sugestões por OpenCode via Companion. Sem serviço/modelo, o modo local se apresenta como roteiro de demonstração.

Catálogo e download de vozes compatíveis entram pelo Piper. Vozes próprias desse motor podem ser colocadas nas pastas dele e selecionadas pelo ORBIT. Clonagem a partir de uma gravação, adaptação automática de modelos de qualquer motor e múltiplos agentes simultâneos não fazem parte da 0.3.0.

## Encerramento de sessão

1. Usuário aperta Encerrar sessão.
2. O ranking é congelado, usando tempo acompanhado por faixa/álbum.
3. Tela preta ganha um degradê com as cores da capa.
4. Bateria cria suspense.
5. Capa, nome e resultado são revelados.
6. Um trecho de até 30 segundos é reproduzido, se ativado e disponível.

Nesta versão: ranking de música ou álbum, bateria sintetizada original, paleta extraída com alternativa de apoio, opção de pular/rever, trecho marcado ou sugerido pela região mais acompanhada. IA conectada pode gerar um comentário curto sobre os dados do resultado. Detecção de refrão e análise estrutural do áudio ficam como evolução futura.

## Validação ainda necessária no PC

Renderização das cinco telas, desenho das animações, qualidade sonora, importação/decodificação de mídia, sincronismo entre pausa e movimento, instalação no Spotify, leitura dos metadados da versão instalada, conexões reais de OpenCode/Piper e medição de desempenho. Os testes automatizados do pacote verificam lógica, ciclo de vida, DOM simulado e transporte HTTP com serviços de teste.

A partir da 0.3.0, a interface abre com o Spotify por padrão. Essa opção pode ser desligada no Ateliê e é independente de exibir o cometa.


## Navegação de música — atualização 0.3.0

Samuel escolheu navegação próxima do Spotify: Início, Buscar e Biblioteca claros. A interface de música usa fundo neutro, rótulos de navegação, capas reais e player inferior persistente. Recentes registra visitas feitas no ORBIT, com indicação de que o histórico começa nesta versão. Busca reúne faixas, playlists, álbuns e artistas; coleções têm conteúdo navegável e reprodução.

Frases promocionais, numerações decorativas e textos minúsculos foram retirados da estrutura principal. O cometa e a companhia continuam em áreas próprias. Animações do disco e do avatar ficam pausadas quando a área correspondente não está em uso. A prévia começa sem reprodução ou histórico simulados. A capa de apoio é um disco neutro, sem nome fictício de álbum.

O conteúdo web do Spotify fica sob a camada modal quando o cliente suporta esse recurso. A interface reserva 48 px superiores no Windows para evitar competição com os controles da janela. Não altera executáveis, controles nativos, tema ou outras extensões. Verificação visual e comportamento real dessa área continuam pendentes no PC do usuário.

## Início, barra lateral e player — redesenho de 27/11/2026

- Barra lateral em três níveis: Início, Buscar e Biblioteca grandes (Recentes logo abaixo, mais discreto); Letras e Visualizador num segundo grupo; "Ferramentas" (Mapa neural, Companhia, Sessão) e configurações (Personalizar, Conexões) como itens secundários. O item ativo recebe fundo tingido pela cor de destaque, anel fino, barra lateral e brilho suave. Só ele brilha.
- Ícones de traço único (24×24, traço 1,75, pontas arredondadas) definidos em `src/app.js`; os de mídia (tocar, pausar, anterior, próxima) são sólidos.
- Início: "Tocando agora" fica compacto ao lado do título; "Vistas no ORBIT" sobe para logo abaixo, em faixa rolável de capas grandes com nomes reais; a busca fica sempre visível na barra superior.
- Player flutuante: faixa atual à esquerda, tocar/pausar e progresso ao centro, Letras, aleatório, visualizador, marcar trecho e volume agrupados à direita. Títulos longos ficam em uma linha com reticências e mostram o texto completo ao passar o mouse.
- Vidro fosco só na barra superior, no cartão "Tocando agora" e no player. Com o Modo leve ligado (padrão) tudo vira fundo sólido, sem desfoque nem brilho externo. Movimento reduzido remove as transições novas.
- Medido em 1366×768: a lateral cabe inteira sem rolagem; o player mostra todos os controles; verificado também em 1000 e 780 px de largura.


## Pele em blocos — 0.22.0

Referências recebidas em 28/11/2026 (painéis escuros com cartões grandes, mapa de calor, números em destaque, barra lateral com seções, vidro e painel de aparência).

- **Início em blocos (bento):** saudação com atalhos, Tocando agora com capa grande, Atividade de escuta (mapa de calor de 28 dias), três números (Esta semana com variação, Dias com escuta, Sessão), Seus gostos (etiquetas do Mapa neural) e Companhia. Abaixo continuam Vistas no ORBIT e Suas playlists.
- **Dados reais, sem invenção:** a atividade nasce de `src/activity.js`, que soma o tempo acompanhado por dia (últimos 120 dias, só neste dispositivo, só dentro do Spotify; a prévia não grava). O registro começa nesta versão. Sem dados, cada bloco mostra um estado vazio honesto. "Apagar atividade" limpa tudo.
- **Barra lateral:** painel arredondado com seções Explorar, Ouvir e Ferramentas; ícones em círculo, item ativo preenchido na cor de destaque. Em 1366×768 cabe sem rolagem.
- **Player:** cápsula flutuante, capa redonda, botão de tocar em destaque.
- **Aparência (Personalizar):** superfície Grafite (padrão neutro), Tinta, Cobre ou Vidro; nove cores de destaque mais cor livre; densidade (relaxada/padrão/compacta); raio dos cantos (6–30 px); anéis de foco em destaque; interruptores em cápsula.
- **Modo leve continua mandando:** Vidro só desfoca com o Modo leve desligado; ligado, vira Tinta sólida. Sem brilho externo e sem transições com movimento reduzido.
- **Fora desta versão:** tema claro (as referências mostram Auto/Claro/Escuro; o ORBIT segue só escuro) e escolha de fonte.
- Arquivos novos: `src/skin.css`, `src/activity.js`, `src/dashboard.js`. Verificado em captura de tela a 1366×768, 1000 e 780 px de largura.
