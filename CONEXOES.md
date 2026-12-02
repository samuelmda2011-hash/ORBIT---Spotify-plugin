# Conexões do ORBIT 0.21.0

## Preparar o ORBIT

Extraia o ZIP e abra **Preparar-ORBIT.cmd**. Tenha o Spotify para PC instalado, com login feito. O instalador usa o Spicetify que encontrar ou prepara o Spicetify 2.46.7 para Windows x64 incluído no pacote. Depois instala a extensão, prepara Node.js quando necessário e abre o menu de conexões. Quem já atualizou a extensão pode abrir **Conectar-IA.cmd** diretamente.

O pareamento do Spotify usa uma chave aleatória por instalação. Para uma extensão instalada manualmente, ainda existe **Copiar código para o Spotify**. As dependências gerenciadas vão para `%LOCALAPPDATA%\ORBIT`; os comandos não alteram o PATH do Windows.

## Escolher a IA

No menu, selecione o provedor, o modelo e clique em **Usar esta IA**. O ORBIT prepara somente a opção escolhida.

| Provedor | O que o ORBIT faz | O que você precisa fazer |
| --- | --- | --- |
| ChatGPT via Codex | Detecta o CLI, instala se faltar e abre o login. Acompanha o término do login. | Autorizar no navegador se ainda não entrou. O modelo usa o serviço da conta. |
| OpenCode | Detecta servidores e pode preparar e iniciar um OpenCode v2 próprio em loopback. | Escolher o modelo. Se o provedor precisar de autenticação, use **Abrir login do OpenCode**. Em servidor externo protegido, informe a senha. |
| Gemini e Claude | Busca modelos disponíveis com **Listar modelos da conta**. | Informar uma chave da sua conta. Requisições usam a cota da chave. |
| Modelo no PC | Baixa o motor llama.cpp e o Qwen escolhido, verifica o SHA-256 e ativa a opção após o download. | Escolher entre **Qwen 2.5 0.5B** (491 MB) e **Qwen 2.5 1.5B** (1,12 GB). O motor CPU é um download adicional. |

Páginas dos provedores para [entrar com ChatGPT no Codex](https://learn.chatgpt.com/docs/auth?surface=cli), [conectar uma conta ao OpenCode](https://opencode.ai/docs/cli/providers), [obter a chave do Gemini](https://aistudio.google.com/apikey) e [obter a chave do Claude](https://platform.claude.com/settings/keys).

O menu tenta reconhecer os processos pelo nome e alguns lançadores Node no Windows. Encontrar o aplicativo aberto e verificar que a integração está pronta são etapas distintas. Para o OpenCode externo, o menu sonda as portas locais 4096, 4097, 28894 e um endereço definido em `ORBIT_OPENCODE_URL`. O login em uma GUI de Gemini ou Claude não substitui sua chave de API.

Depois do download, o modelo no PC gera texto sem conta nem rede. A execução usa CPU e dois threads por resposta. Os modelos pequenos são voltados a conversas breves e podem responder pior que modelos online. Comece pelo 0.5B se quiser testar no Latitude. Os modelos de serviços online são selecionados no menu e rodam na nuvem.

## Baixar e medir uma voz

Em **Conexões → Vozes locais**, clique em **Baixar e instalar**. No Windows, o ORBIT usa um Python compatível do PC ou prepara o Python 3.12 portátil automaticamente, com o motor e as dependências em ambiente separado. A primeira instalação baixa mais do que o modelo. Depois escolha **Ouvir amostra** e **Usar voz**.

| Motor | Vozes em português brasileiro | Download dos modelos |
| --- | --- | --- |
| Piper | Cadu, Edresson, Faber e Jeff | Cerca de 63 MB por voz |
| Kokoro INT8 | Dora, Alex e Santa | Cerca de 142 MB compartilhados |

As vozes usam CPU. O cartão da voz mostra o pico de RAM do processo, o tempo de CPU e o tempo de geração para a última amostra. O processo de voz encerra quando a fala termina. A medição exclui Spotify, navegador e a IA de texto. Os números de download são espaço em disco. A síntese das vozes baixadas fica no PC.

As fontes oficiais estão no [catálogo Piper](https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_BR), no [Kokoro ONNX](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1), no [llama.cpp](https://github.com/ggml-org/llama.cpp/releases/tag/b11865) e nos modelos Qwen [0.5B](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF) e [1.5B](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF).

Se o navegador não abrir, acesse **http://127.0.0.1:43821**, vá em **Conexões** e use o código do terminal. Mantenha o Companion aberto durante o uso. Senhas e chaves fornecidas ao menu ficam na memória do Companion. O login no Codex e no OpenCode usa o armazenamento oficial de cada CLI.

### Se a conversa parar

- O plugin instalado tenta refazer o pareamento quando o código perde a validade. Quando o Companion já está rodando, **Conectar-IA.cmd** reabre o menu da mesma instância.
- O menu retoma a última seleção de ChatGPT via Codex na próxima abertura. Gemini e Claude podem ser retomados se a chave já estiver na variável de ambiente correspondente. O arquivo de preferências guarda apenas o nome do provedor e do modelo.
- A Companhia mantém o texto digitado até você receber uma resposta. Você pode cancelar um pedido pendente ou reenviar o texto depois de corrigir a conexão.
- Se a voz falhar, você ainda pode ler a resposta. **Parar voz e animação de texto** também revela de uma vez o restante do texto.

## Piper externo

Quem já usa um servidor Piper pode mantê-lo em `127.0.0.1:5000` ou definir `ORBIT_PIPER_URL` antes de iniciar o Companion. As opções antigas de voz instalada e catálogo externo continuam em **Companhia → Comunicação → Voz baixada · Piper ou Kokoro**. O servidor externo precisa oferecer `/voices`, `/all-voices`, `/download` e `/synthesize`. O guia oficial está na [documentação HTTP do Piper](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md).

Para uma voz Piper própria, coloque o arquivo `.onnx` e a configuração `.onnx.json` numa pasta de dados do Piper e inicie seu servidor com essa pasta em `--data-dir`.

## Dados e condições de uso

Na escolha do provedor, consulte a idade mínima e os termos da conta ou da API antes de conectar. Para serviços acessados por OpenCode, valem as condições do provedor que fornece o modelo. O menu informa onde consultar os termos. Quando a IA está offline, a biblioteca, a memória e os visualizadores continuam disponíveis. As chaves configuradas pelo menu ficam em memória no Companion e não são incluídas nos backups do mapa.
