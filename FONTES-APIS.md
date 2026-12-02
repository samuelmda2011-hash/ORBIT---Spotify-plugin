# APIs usadas na navegação

Consultadas em 25 e 26/11/2026. Referências são contratos e contexto de compatibilidade; não substituem teste na versão instalada do cliente.

- [Spicetify CosmosAsync](https://spicetify.app/docs/development/api-wrapper/methods/cosmos-async): consultas autenticadas ao Spotify, usando somente caminhos pré-definidos em `api.spotify.com`. URLs de imagens não passam pelo transporte autenticado.
- [Spicetify Player](https://spicetify.app/docs/development/api-wrapper/methods/player) e [declarações oficiais](https://github.com/spicetify/cli/blob/main/globals.d.ts): reprodução, posição e eventos. Usa `Player.playUri`, sem reimplementar streaming.
- [Opções de contexto do Spicetify](https://spicetify.app/docs/development/api-wrapper/types/context-option): o ORBIT passa a URI da coleção e a faixa inicial para conservar a fila e delegar o avanço ao Spotify. O modo aleatório e o volume usam os métodos do player ativo.
- [Spicetify Platform](https://spicetify.app/docs/development/api-wrapper/methods/platform): métodos internos dependem do cliente.
- [Manutenção do autor de Combined Playlists](https://github.com/jeroentvb/spicetify-combined-playlists/issues/26): uso de `RootlistAPI.getContents()` e `PlaylistAPI.getContents()` após mudanças nos endpoints antigos. Não usamos o endpoint antigo `sp://core-playlist/v1/rootlist`.
- [Correção de biblioteca em Spicetify Apps](https://github.com/harbassan/spicetify-apps/pull/246): obtenção de imagens pelo Rootlist e atenção a limitações de consultas.
- [Spicetify GraphQL](https://spicetify.app/docs/development/api-wrapper/methods/graphql) e [referência de formato do feed](https://gitcode.com/gh_mirrors/my/Orpheon/blob/main/docs/api/SEARCH-HOME.md): o Início usa as definições presentes no cliente. Quando as consultas não retornam o feed, o ORBIT tenta ler os cards já carregados no Início nativo. Histórico e recomendações só são exibidos localmente.
- [Spotify Search](https://developer.spotify.com/documentation/web-api/reference/search): limite atual de até 10 resultados por tipo e paginação por offset.
- [Playlists do usuário atual](https://developer.spotify.com/documentation/web-api/reference/get-a-list-of-current-users-playlists), [álbuns salvos](https://developer.spotify.com/documentation/web-api/reference/get-users-saved-albums), [faixas de álbum](https://developer.spotify.com/documentation/web-api/reference/get-an-albums-tracks), [álbuns de artista](https://developer.spotify.com/documentation/web-api/reference/get-an-artists-albums): alternativas de catálogo e biblioteca.
- [Controles de janela no Windows](https://learn.microsoft.com/en-us/windows/apps/develop/title-bar): controles nativos não são removidos por esta extensão; o conteúdo reserva espaço para eles.

- [Análise da faixa](https://spicetify.app/docs/development/api-wrapper/functions/get-audio-data) e [cores de capa](https://spicetify.app/docs/development/api-wrapper/functions/color-extractor): os visualizadores consultam o Spicetify quando o cliente oferece os dados.
- [Microsoft WASAPI loopback](https://learn.microsoft.com/windows/win32/coreaudio/loopback-recording): a opção Áudio do Windows mede a saída de áudio padrão, sob demanda e em memória.

## Estudo de faixa e fila

- [Spicetify getAudioData](https://spicetify.app/docs/development/api-wrapper/functions/get-audio-data) fornece análise quando a faixa oferece dados. O ORBIT extrai os campos técnicos disponíveis.
- [Spicetify addToQueue](https://spicetify.app/docs/development/api-wrapper/functions/add-to-queue) e [Platform.PlayerAPI](https://spicetify.app/docs/development/api-wrapper/methods/platform) adicionam URIs de faixas verificadas à fila.
