/* ORBIT v0.26.0 | MIT | Spicetify extension */
(() => {
const ORBIT_INSTALL_LOCALE = "__ORBIT_INSTALL_LOCALE__";
const ORBIT_TRANSLATIONS = {"Dunas Rosadas":["Rose Dunes","Dunas Rosadas"],"Arenito, rosa e vidro fosco":["Sandstone, rose and frosted glass","Arenisca, rosa y vidrio esmerilado"],"Preto, azul profundo e \u00e2mbar":["Black, deep blue and amber","Negro, azul profundo y \u00e1mbar"],"Grafite mineral":["Mineral graphite","Grafito mineral"],"Azul glac\u00ea e branco frio":["Icy blue and cool white","Azul hielo y blanco fr\u00edo"],"Hora Dourada":["Golden Hour","Hora Dorada"],"Campo pintado e t\u00edtulos serifados":["Painted meadow and serif headings","Pradera pintada y t\u00edtulos con serifas"],"Planeta em pixels e verde-lima":["Pixel planet and lime green","Planeta pixelado y verde lima"],"Linha do C\u00e9u":["Cloudline","L\u00ednea del Cielo"],"Nuvens pintadas sobre azul noturno":["Painted clouds over midnight blue","Nubes pintadas sobre azul nocturno"],"Usar a cor de destaque do tema":["Use the theme accent color","Usar el color de acento del tema"],"Paletas cl\u00e1ssicas":["Classic palettes","Paletas cl\u00e1sicas"],"O visual padr\u00e3o do ORBIT":["ORBIT\u2019s default look","La apariencia original de ORBIT"],"%. Aplica\u00e7\u00e3o s\u00f3 depois da sua escolha.":["%. Applied only when you choose it.","%. Se aplica cuando lo elijas."],". A faixa entrou no mapa.":[". I added the track to the map.",". A\u00f1ad\u00ed la canci\u00f3n al mapa."],". Conecte um provedor para uma conversa gerada por IA.":[". Connect a provider to chat with AI.",". Conecta un proveedor para conversar con la IA."],". Esta \u00e9 a minha voz no seu espa\u00e7o de escuta.":[". This is my voice in your listening space.",". Esta es mi voz en tu espacio de escucha."],". Teste em Companhia.":[". Try it in Companion.",". Pru\u00e9balo en Compa\u00f1\u00eda."],"A API do Gemini exige 18 anos ou mais e aplica restri\u00e7\u00f5es de uso pr\u00f3prias.":["The Gemini API is for users 18 and older and has its own usage restrictions.","La API de Gemini exige tener al menos 18 a\u00f1os y aplica sus propias restricciones de uso."],"A Companhia n\u00e3o informou o motivo desta descoberta.":["Companion did not provide a reason for this discovery.","El asistente no explic\u00f3 el motivo de este descubrimiento."],"A IA encerrou sem enviar texto. Tente reformular o pedido.":["The AI finished without sending text. Try rephrasing your request.","La IA termin\u00f3 sin enviar texto. Prueba reformular la petici\u00f3n."],"A IA n\u00e3o concluiu esta resposta.":["The AI couldn't finish this response.","La IA no pudo terminar esta respuesta."],"A chave de \u00e1udio mudou. Rode Instalar-ORBIT.cmd outra vez.":["The audio key changed. Run Instalar-ORBIT.cmd again.","La clave de audio cambi\u00f3. Ejecuta Instalar-ORBIT.cmd otra vez."],"A dura\u00e7\u00e3o desta faixa ainda n\u00e3o est\u00e1 dispon\u00edvel.":["This track's duration is unavailable.","La duraci\u00f3n de esta canci\u00f3n no est\u00e1 disponible."],"A fila do Spotify n\u00e3o est\u00e1 dispon\u00edvel neste cliente.":["The Spotify queue is unavailable in this client.","La cola de Spotify no est\u00e1 disponible en este cliente."],"A fila j\u00e1 est\u00e1 sendo atualizada.":["The queue is already being updated.","La cola ya se est\u00e1 actualizando."],"A fila requer a extens\u00e3o do ORBIT no Spotify.":["The queue requires the ORBIT Spotify extension.","La cola requiere la extensi\u00f3n de ORBIT para Spotify."],"A imagem demorou para abrir.":["The image took too long to open.","La imagen tard\u00f3 demasiado en abrirse."],"A imagem est\u00e1 transparente.":["The image is transparent.","La imagen es transparente."],"A janela do Windows usa transpar\u00eancia. O modo do navegador tem moldura pr\u00f3pria.":["The Windows window is transparent. The browser mode has its own frame.","La ventana de Windows es transparente. El modo del navegador tiene su propio marco."],"A moldura e o movimento da janela s\u00e3o controlados pelo navegador.":["The browser controls the window frame and movement.","El navegador controla el marco y el movimiento de la ventana."],"A op\u00e7\u00e3o autom\u00e1tica prepara e inicia um OpenCode s\u00f3 para o ORBIT. Use a senha apenas para um servidor que voc\u00ea j\u00e1 abriu.":["The automatic option sets up and starts OpenCode for ORBIT. Enter a password only for a server you've already started.","La opci\u00f3n autom\u00e1tica prepara e inicia OpenCode para ORBIT. Introduce la contrase\u00f1a solo para un servidor que ya hayas iniciado."],"A playlist foi criada. Use \u201cConcluir playlist privada\u201d para conferir e incluir as faixas pendentes.":["Playlist created. Select \u201cFinish private playlist\u201d to check and add the remaining tracks.","Playlist creada. Usa \u00abCompletar playlist privada\u00bb para revisar y a\u00f1adir los temas pendientes."],"A porta local n\u00e3o est\u00e1 respondendo como ORBIT.":["The local port is not responding as ORBIT.","El puerto local no est\u00e1 respondiendo como ORBIT."],"A reprodu\u00e7\u00e3o da voz foi interrompida.":["Voice playback was interrupted.","La reproducci\u00f3n de la voz se interrumpi\u00f3."],"A reprodu\u00e7\u00e3o de cole\u00e7\u00f5es n\u00e3o est\u00e1 dispon\u00edvel nesta vers\u00e3o do Spotify.":["This version of Spotify does not offer collection playback.","Esta versi\u00f3n de Spotify no ofrece reproducci\u00f3n de colecciones."],"A sa\u00edda de \u00e1udio do Windows foi desconectada.":["Windows audio output disconnected.","Se desconect\u00f3 la salida de audio de Windows."],"A sele\u00e7\u00e3o da IA mudou. Confira Conex\u00f5es e envie novamente.":["The AI selection changed. Check Connections and send again.","La IA seleccionada cambi\u00f3. Revisa Conexiones y vuelve a enviar."],"A sess\u00e3o atual j\u00e1 est\u00e1 sendo acompanhada.":["The current session is already being tracked.","La sesi\u00f3n actual ya se est\u00e1 registrando."],"ARQUIVO LOCAL \u00b7 SEM ENVIO DE \u00c1UDIO":["LOCAL FILE \u00b7 AUDIO STAYS ON DEVICE","ARCHIVO LOCAL \u00b7 EL AUDIO QUEDA EN EL DISPOSITIVO"],"Abertura do ORBIT":["ORBIT opening","Apertura de ORBIT"],"Abra":["Open","Abre"],"Abra a extens\u00e3o no Spotify para buscar e tocar as sugest\u00f5es.":["Open the extension in Spotify to find and play suggestions.","Abre la extensi\u00f3n en Spotify para buscar y reproducir sugerencias."],"Abra arquivos de \u00e1udio para come\u00e7ar.":["Open audio files to get started.","Abre archivos de audio para empezar."],"Abra arquivos de \u00e1udio para experimentar a navega\u00e7\u00e3o e o player.":["Open audio files to try browsing and playback.","Abre archivos de audio para probar la navegaci\u00f3n y el reproductor."],"Abra arquivos de \u00e1udio pela biblioteca ou em Personalizar.":["Open audio files from Library or Customize.","Abre archivos de audio desde Biblioteca o Personalizar."],"Abra as configura\u00e7\u00f5es pelo menu de perfil do Spotify.":["Open settings from your Spotify profile menu.","Abre los ajustes en el men\u00fa de perfil de Spotify."],"Abra m\u00fasicas locais para usar a fila.":["Open local tracks to use the queue.","Abre canciones locales para usar la cola."],"Abra no Spotify para conferir os resultados desta pesquisa.":["Open Spotify to check the results for this search.","Abre Spotify para consultar los resultados de esta b\u00fasqueda."],"Abra o visualizador para iniciar a captura.":["Open the visualizer to start capture.","Abre el visualizador para iniciar la captura."],"Abra os arquivos de \u00e1udio para esta cole\u00e7\u00e3o.":["Open audio files for this collection.","Abre los archivos de audio de esta colecci\u00f3n."],"Abra os controles completos no Spotify.":["Open the full controls in Spotify.","Abre todos los controles en Spotify."],"Abra suas m\u00fasicas em Personalizar para experimentar com \u00e1udio.":["Open your music in Customize to try it with audio.","Abre tu m\u00fasica en Personalizar para probarlo con audio."],"Abra suas m\u00fasicas locais para testar uma sess\u00e3o com \u00e1udio.":["Open local audio files to try a session with sound.","Abre archivos de audio locales para probar una sesi\u00f3n con sonido."],"Abra uma m\u00fasica local para reproduzir \u00e1udio nesta pr\u00e9via.":["Open a local track to play audio in this preview.","Abre una canci\u00f3n local para reproducir audio en esta vista previa."],"Abra uma playlist ou fa\u00e7a uma busca":["Open a playlist or search for something","Abre una lista o realiza una b\u00fasqueda"],"Abre tamb\u00e9m no Chrome ou Edge.":["Also opens in Chrome or Edge.","Tambi\u00e9n se abre en Chrome o Edge."],"Abrir":["Open","Abrir"],"Abrir Biblioteca":["Open Library","Abrir Biblioteca"],"Abrir ORBIT":["Open ORBIT","Abrir ORBIT"],"Abrir ORBIT com o Spotify":["Open ORBIT with Spotify","Abrir ORBIT con Spotify"],"Abrir ORBIT novamente":["Reopen ORBIT","Abrir ORBIT de nuevo"],"Abrir Picture-in-Picture":["Open Picture-in-Picture","Abrir imagen en imagen"],"Abrir Recentes":["Open Recent","Abrir Recientes"],"Abrir Spotify":["Open Spotify","Abrir Spotify"],"Abrir janela":["Open window","Abrir ventana"],"Abrir janela flutuante":["Open floating window","Abrir ventana flotante"],"Abrir janela transparente":["Open transparent window","Abrir ventana transparente"],"Abrir junto do Spotify":["Open with Spotify","Abrir con Spotify"],"Abrir letras":["Open lyrics","Abrir letra"],"Abrir login do OpenCode":["Open OpenCode sign-in","Abrir inicio de sesi\u00f3n de OpenCode"],"Abrir mapa neural":["Open taste map","Abrir mapa neuronal"],"Abrir m\u00fasicas locais":["Open local tracks","Abrir m\u00fasica local"],"Abrir no Spotify":["Open in Spotify","Abrir en Spotify"],"Abrir no navegador":["Open in browser","Abrir en el navegador"],"Abrir visualizador":["Open visualizer","Abrir visualizador"],"Acabamento aplicado.":["Style applied.","Estilo aplicado."],"Acompanhar":["Follow lyrics","Seguir letra"],"Adicionar":["Add","A\u00f1adir"],"Adicionar descobertas \u00e0 fila":["Add discoveries to queue","A\u00f1adir descubrimientos a la cola"],"Adicionar \u00e0 fila":["Add to queue","A\u00f1adir a la cola"],"Adicionei":["Added","A\u00f1ad\u00ed"],"Adicionei ao mapa:":["Added to the map:","A\u00f1ad\u00ed al mapa:"],"Adicionei uma descoberta \u00e0 fila.":["I added one discovery to the queue.","A\u00f1ad\u00ed un descubrimiento a la cola."],"Afastar":["Zoom out","Alejar"],"Agora n\u00e3o":["Not now","Ahora no"],"Aguardando":["Idle","En espera"],"Aguardando o Companion":["Waiting for Companion","Esperando a Companion"],"Agudo":["Treble","Agudos"],"Agudos":["Treble","Agudos"],"Ainda n\u00e3o h\u00e1 m\u00fasicas encontradas neste ramo.":["No tracks found in this branch yet.","Todav\u00eda no se encontraron canciones en esta rama."],"Ajusta o player em uso.":["Adjusts the active player.","Ajusta el reproductor activo."],"Ajustar qualidade automaticamente":["Adjust quality automatically","Ajustar calidad autom\u00e1ticamente"],"Ajustes":["Settings","Ajustes"],"Aleat\u00f3rio \u00b7 alternar para sequ\u00eancia":["Shuffle \u00b7 switch to in order","Aleatorio \u00b7 cambiar al orden de la cola"],"Algumas categorias do Spotify n\u00e3o responderam.":["Some Spotify categories didn't respond.","Algunas categor\u00edas de Spotify no respondieron."],"Alta":["High","Alta"],"Amostra cancelada.":["Sample canceled.","Muestra cancelada."],"Ampla":["Spacious","Amplia"],"Animada e direta, com humor leve. Responda em portugu\u00eas brasileiro, sem exagerar nos elogios.":["Lively and direct, with gentle humor. Reply in English without overdoing praise.","Animada y directa, con humor ligero. Responde en espa\u00f1ol sin exagerar los elogios."],"Animar o mapa":["Animate the map","Animar el mapa"],"Anima\u00e7\u00e3o":["Animation","Animaci\u00f3n"],"Anima\u00e7\u00e3o desativada":["Animation disabled","Animaci\u00f3n desactivada"],"Anima\u00e7\u00e3o do cometa":["Comet animation","Animaci\u00f3n del cometa"],"Anima\u00e7\u00e3o do mapa neural":["Taste map animation","Animaci\u00f3n del mapa neuronal"],"Anima\u00e7\u00f5es por transforma\u00e7\u00f5es e opacidade, acompanhando a atualiza\u00e7\u00e3o da sua tela. 120 fps \u00e9 uma meta em hardware compat\u00edvel.":["Animations use transforms and opacity and follow your display's refresh rate. On compatible hardware, 120 FPS is a target.","Las animaciones usan transformaciones y opacidad y siguen la frecuencia de la pantalla. En equipos compatibles, 120 FPS es un objetivo."],"An\u00e1lise do Spotify \u00b7 batidas e notas estimadas":["Spotify analysis \u00b7 estimated beats and notes","An\u00e1lisis de Spotify \u00b7 ritmos y notas estimados"],"Ao enviar uma mensagem, o texto, a personalidade e os dados da faixa atual v\u00e3o para o provedor configurado no terminal. Ao encerrar uma sess\u00e3o com OpenCode selecionado, o resumo tamb\u00e9m pode ser enviado para criar o coment\u00e1rio. A conex\u00e3o n\u00e3o altera suas playlists.":["When you send a message, the text, personality and current track details go to the provider set up in the terminal. If OpenCode is selected, the session summary may also be sent to generate a comment. Connecting leaves your playlists as they are.","Al enviar un mensaje, el texto, la personalidad y los datos de la canci\u00f3n actual se env\u00edan al proveedor configurado en la terminal. Si OpenCode est\u00e1 seleccionado, tambi\u00e9n se puede enviar el resumen de la sesi\u00f3n para generar un comentario. Tus listas se conservan."],"Apagar corre\u00e7\u00e3o":["Delete correction","Eliminar correcci\u00f3n"],"Apagar gostos, faixas estudadas, hist\u00f3rico de escuta do ORBIT e descobertas deste dispositivo?":["Clear tastes, studied tracks, listening history and discoveries from ORBIT on this device?","\u00bfBorrar los gustos, las canciones estudiadas, el historial y los descubrimientos de ORBIT en este dispositivo?"],"Apagar mapa":["Clear map","Borrar mapa"],"Apagar tudo":["Clear all","Borrar todo"],"Apar\u00eancia":["Appearance","Apariencia"],"Aplicado ao abrir a janela.":["Applies when the window opens.","Se aplica al abrir la ventana."],"Aplicativo em execu\u00e7\u00e3o. A integra\u00e7\u00e3o precisa de chave API.":["App running. The integration needs an API key.","Aplicaci\u00f3n en ejecuci\u00f3n. La integraci\u00f3n necesita una clave de API."],"Aplicativo em execu\u00e7\u00e3o. Inicie o servidor local.":["App running. Start the local server.","Aplicaci\u00f3n en ejecuci\u00f3n. Inicia el servidor local."],"Aplicativo em execu\u00e7\u00e3o. Instale ou conecte o CLI.":["App running. Install or connect the CLI.","Aplicaci\u00f3n en ejecuci\u00f3n. Instala o conecta el CLI."],"Aprender com o que ou\u00e7o":["Learn from what I listen to","Aprender de lo que escucho"],"Aprendizado dispon\u00edvel no Spotify desktop.":["Learning is available in Spotify desktop.","El aprendizaje est\u00e1 disponible en Spotify para escritorio."],"Aprendizado e efeitos":["Learning and effects","Aprendizaje y efectos"],"Aproximar":["Zoom in","Acercar"],"Arquivo LRC":["LRC file","Archivo LRC"],"Arquivo de letra":["Lyrics file","Archivo de letra"],"Arquivo de texto":["Text file","Archivo de texto"],"Arquivo local":["Local file","Archivo local"],"Arraste o desenho ou a al\u00e7a para mover. Bot\u00e3o direito fecha.":["Drag the visualizer or handle to move it. Right-click to close.","Arrastra el dibujo o el asa para moverlo. Haz clic derecho para cerrar."],"Arraste para navegar e selecione um ramo para filtrar as faixas.":["Drag to move around and select a branch to filter tracks.","Arrastra para moverte y elige una rama para filtrar las canciones."],"Artista":["Artist","Artista"],"Artista aprendido pela escuta":["Artist learned from your listening","Artista aprendido a partir de tus escuchas"],"Artista desconhecido":["Unknown artist","Artista desconocido"],"Artistas":["Artists","Artistas"],"Artistas diferentes dentro do que voc\u00ea costuma ouvir.":["Different artists in the styles you already listen to.","Artistas diferentes dentro de lo que sueles escuchar."],"As faixas escolhidas j\u00e1 est\u00e3o tocando ou est\u00e3o na fila.":["The selected tracks are already playing or queued.","Los temas seleccionados ya suenan o est\u00e1n en la cola."],"As op\u00e7\u00f5es acima s\u00e3o do Piper externo. Use \u201cEscolher vozes baix\u00e1veis\u201d para o cat\u00e1logo gerenciado pelo ORBIT.":["These options are for external Piper. Select \u201cBrowse downloadable voices\u201d for the catalog managed by ORBIT.","Estas opciones son de Piper externo. Elige \u00abVer voces descargables\u00bb para el cat\u00e1logo gestionado por ORBIT."],"As op\u00e7\u00f5es dependem da sua conta e do cliente.":["Options depend on your account and Spotify client.","Las opciones dependen de tu cuenta y del cliente de Spotify."],"As playlists e os \u00e1lbuns que voc\u00ea abrir no ORBIT aparecem aqui.":["Playlists and albums you open in ORBIT will appear here.","Aqu\u00ed aparecer\u00e1n las listas y los \u00e1lbumes que abras en ORBIT."],"As recomenda\u00e7\u00f5es encontradas aparecem aqui e no mapa.":["Verified recommendations appear here and on the map.","Las recomendaciones verificadas aparecen aqu\u00ed y en el mapa."],"Atalhos do Spotify":["Spotify shortcuts","Accesos directos de Spotify"],"Ateli\u00ea":["Customize","Personalizar"],"Ativada":["On","Activada"],"Ativado":["On","Activado"],"Ativo":["Active","Activo"],"Atualizar":["Refresh","Actualizar"],"Atualizar vozes":["Refresh voices","Actualizar voces"],"Atualize o Companion para usar o mapa neural.":["Update Companion to use the neural map.","Actualiza Companion para usar el mapa neuronal."],"Aumente o volume da voz na aba Companhia.":["Turn up the voice volume on the Companion page.","Sube el volumen de la voz en Compa\u00f1\u00eda."],"Aura \u00b7 Aguardando":["Aura \u00b7 Waiting","Aura \u00b7 En espera"],"Aur\u014d \u00b7 luz suave":["Aur\u014d \u00b7 soft light","Aur\u014d \u00b7 luz suave"],"Autom\u00e1tica":["Automatic","Autom\u00e1tica"],"Autom\u00e1tica segue o Modo leve. Os n\u00edveis manuais ajustam a resolu\u00e7\u00e3o da cena principal.":["Automatic follows Lite mode. Manual levels change the main scene resolution.","Autom\u00e1tica sigue el Modo ligero. Los niveles manuales ajustan la resoluci\u00f3n de la escena principal."],"Autom\u00e1tico":["Automatic","Autom\u00e1tico"],"Autom\u00e1tico por visualizador":["Automatic by visualizer","Autom\u00e1tico seg\u00fan el visualizador"],"Autom\u00e1tico \u00b7 preparar servidor":["Automatic \u00b7 set up server","Autom\u00e1tico \u00b7 preparar servidor"],"Avan\u00e7ado":["Advanced","Avanzado"],"Backup do perfil preparado.":["Profile backup prepared.","Copia de seguridad del perfil preparada."],"Baixa":["Low","Baja"],"Baixa um modelo Qwen e responde no PC, sem conta nem GPU dedicada.":["Downloads a Qwen model and responds on your PC without an account or dedicated GPU.","Descarga un modelo Qwen que responde en tu PC sin cuenta ni GPU dedicada."],"Baixando a voz no seu PC\u2026":["Downloading the voice to your PC\u2026","Descargando la voz en tu PC\u2026"],"Baixar e instalar":["Download and install","Descargar e instalar"],"Baixar voz selecionada":["Download selected voice","Descargar voz seleccionada"],"Bateria":["Drums","Bater\u00eda"],"Bateria de suspense":["Drumroll","Redoble de tambor"],"Batida":["Beat","Ritmo"],"Beep importado. Os primeiros 90 ms ser\u00e3o usados no texto.":["Beep imported. The first 90 ms will be used with text.","Beep importado. Se usar\u00e1n los primeros 90 ms con el texto."],"Biblioteca":["Library","Biblioteca"],"Bolha fluida":["Fluid bubble","Burbuja fluida"],"Boops e beeps":["Boops and beeps","Boops y beeps"],"Boops e beeps + texto":["Boops and beeps + text","Boops y beeps + texto"],"Brilho":["Glow","Brillo"],"Busca do cat\u00e1logo incompleta":["Catalog search incomplete","B\u00fasqueda del cat\u00e1logo incompleta"],"Busca estilos vizinhos com algo em comum com seu gosto.":["Explore related styles with something in common with your taste.","Busca estilos afines con algo en com\u00fan con tus gustos."],"Busca interna demorou.":["Internal search took too long.","La b\u00fasqueda interna tard\u00f3 demasiado."],"Busca interna indispon\u00edvel.":["Internal search unavailable.","B\u00fasqueda interna no disponible."],"Busca outros g\u00eaneros ou \u00e9pocas e explica o que os conecta.":["Try other genres or eras and see what links them to your taste.","Busca otros g\u00e9neros o \u00e9pocas y explica c\u00f3mo se relacionan con tus gustos."],"Busca temporariamente limitada":["Search temporarily limited","B\u00fasqueda limitada temporalmente"],"Buscando a letra\u2026":["Finding lyrics\u2026","Buscando la letra\u2026"],"Buscando an\u00e1lise da faixa\u2026":["Getting track analysis\u2026","Buscando el an\u00e1lisis de la canci\u00f3n\u2026"],"Buscando m\u00fasicas\u2026":["Finding tracks\u2026","Buscando canciones\u2026"],"Buscando no Spotify\u2026":["Searching Spotify\u2026","Buscando en Spotify\u2026"],"Buscando\u2026":["Searching\u2026","Buscando\u2026"],"Buscar":["Search","Buscar"],"Buscar faixa favorita":["Find a favorite track","Buscar canci\u00f3n favorita"],"Buscar no Spotify":["Search Spotify","Buscar en Spotify"],"Busque por m\u00fasicas, artistas, \u00e1lbuns ou playlists.":["Search for tracks, artists, albums or playlists.","Busca canciones, artistas, \u00e1lbumes o listas."],"CLI instalado. Rode codex login.":["CLI installed. Run codex login.","CLI instalado. Ejecuta codex login."],"CLI sem login detectado":["CLI login not detected","No se detect\u00f3 una sesi\u00f3n en el CLI"],"CPU x64 \u00b7 sem GPU dedicada. O ORBIT usa o Python compat\u00edvel do PC ou baixa o Python 3.12 automaticamente no Windows. O motor encerra ap\u00f3s cada fala.":["x64 CPU \u00b7 no dedicated GPU required. ORBIT uses a compatible Python installation or downloads Python 3.12 automatically on Windows. The engine shuts down after speaking.","CPU x64 \u00b7 sin GPU dedicada. ORBIT usa una instalaci\u00f3n compatible de Python o descarga Python 3.12 autom\u00e1ticamente en Windows. El motor se cierra despu\u00e9s de hablar."],"Calma":["Calm","Tranquila"],"Calma e curiosa. Responda em portugu\u00eas brasileiro, com frases curtas e gentis sobre m\u00fasica.":["Calm and curious. Reply in English with short, kind messages about music.","Tranquila y curiosa. Responde en espa\u00f1ol con frases breves y amables sobre m\u00fasica."],"Calma, curiosa e pr\u00f3xima. Fale em portugu\u00eas brasileiro, com respostas curtas sobre m\u00fasica.":["Calm, curious, and approachable. Speak in English, with short replies about music.","Tranquila, curiosa y cercana. Habla en espa\u00f1ol, con respuestas cortas sobre m\u00fasica."],"Cancelado":["Canceled","Cancelado"],"Cancelar":["Cancel","Cancelar"],"Cancelar pedido":["Cancel request","Cancelar solicitud"],"Canto de origem da anima\u00e7\u00e3o.":["Corner where the animation starts.","Esquina desde donde empieza la animaci\u00f3n."],"Canto inicial":["Starting corner","Esquina inicial"],"Capa":["Cover art","Portada"],"Capa da m\u00fasica atual":["Current track artwork","Portada de la canci\u00f3n actual"],"Capa da m\u00fasica ou \u00e1lbum revelado":["Revealed track or album artwork","Portada de la canci\u00f3n o del \u00e1lbum revelado"],"Capa no centro":["Cover in the center","Portada en el centro"],"Capas, cores, cometa e avatar.":["Artwork, colors, comet and avatar.","Portadas, colores, cometa y avatar."],"Capas, visualizadores, sess\u00f5es, abertura e revela\u00e7\u00e3o.":["Artwork, visualizers, sessions, opening and reveal.","Portadas, visualizadores, sesiones, apertura y revelaci\u00f3n."],"Carrega a interface do ORBIT ao iniciar o Spotify.":["Opens the ORBIT interface when Spotify starts.","Abre la interfaz de ORBIT al iniciar Spotify."],"Carregando cat\u00e1logo\u2026":["Loading catalog\u2026","Cargando cat\u00e1logo\u2026"],"Carregando\u2026":["Loading\u2026","Cargando\u2026"],"Carregar mais":["Load more","Cargar m\u00e1s"],"Carregar mais playlists":["Load more playlists","Cargar m\u00e1s listas"],"Carregar vozes e cat\u00e1logo":["Load voices and catalog","Cargar voces y cat\u00e1logo"],"Carregue o cat\u00e1logo primeiro.":["Load the catalog first.","Primero carga el cat\u00e1logo."],"Categorias das configura\u00e7\u00f5es":["Settings categories","Categor\u00edas de ajustes"],"Cat\u00e1logo de vozes":["Voice catalog","Cat\u00e1logo de voces"],"Centelha":["Spark","Chispa"],"Centralizar mapa":["Center map","Centrar mapa"],"Chave API necess\u00e1ria":["API key required","Se necesita una clave de API"],"Chave configurada para esta abertura":["Key set for this session","Clave configurada para esta sesi\u00f3n"],"Chave de API":["API key","Clave de API"],"Cole o c\u00f3digo de conex\u00e3o mostrado no terminal.":["Paste the connection code from the terminal.","Pega el c\u00f3digo de conexi\u00f3n que muestra la terminal."],"Cole o c\u00f3digo do terminal para abrir o menu.":["Paste the code from the terminal to open the menu.","Pega el c\u00f3digo de la terminal para abrir el men\u00fa."],"Cole o c\u00f3digo mostrado no terminal":["Paste the code shown in the terminal","Pega el c\u00f3digo que aparece en la terminal"],"Cole\u00e7\u00e3o inv\u00e1lida.":["Invalid collection.","Colecci\u00f3n no v\u00e1lida."],"Cole\u00e7\u00f5es da biblioteca":["Library collections","Colecciones de la biblioteca"],"Com o foco em uma descoberta: 1 Curtir \u00b7 2 N\u00e3o curtir \u00b7 3 Agora n\u00e3o":["With a discovery focused: 1 Like \u00b7 2 Dislike \u00b7 3 Not now","Con un descubrimiento seleccionado: 1 Me gusta \u00b7 2 No me gusta \u00b7 3 Ahora no"],"Combina os canais esquerdo e direito.":["Combines the left and right channels.","Combina los canales izquierdo y derecho."],"Comece por tr\u00eas m\u00fasicas que voc\u00ea ama":["Start with three songs you love","Empieza con tres canciones que te encantan"],"Comece uma nova sess\u00e3o na aba Sess\u00e3o.":["Start a new session on the Session page.","Inicia una sesi\u00f3n nueva en la pesta\u00f1a Sesi\u00f3n."],"Comece uma nova sess\u00e3o para acompanhar suas m\u00fasicas.":["Start a new session to track your music.","Inicia una sesi\u00f3n para registrar lo que escuchas."],"Comente esta sess\u00e3o em uma frase curta.":["Comment on this session in one short sentence.","Comenta esta sesi\u00f3n en una frase breve."],"Cometa de abertura":["Opening comet","Cometa de inicio"],"Compact disc":["Compact disc","Disco compacto"],"Compacta":["Compact","Compacta"],"Companhia":["Companion","Compa\u00f1\u00eda"],"Companhia IA":["AI companion","Compa\u00f1\u00eda de IA"],"Companhia e vozes":["Companion and voices","Compa\u00f1\u00eda y voces"],"Companhia em modo local. Experimente o avatar, a voz do navegador e os beeps.":["Companion in local mode. Try the avatar, the browser voice and beeps.","Compa\u00f1\u00eda en modo local. Prueba el avatar, la voz del navegador y los beeps."],"Companhia indispon\u00edvel. Mostrando outras faixas do artista no Spotify.":["Companion unavailable. Showing other tracks by the artist on Spotify.","Asistente no disponible. Se muestran otras canciones del artista en Spotify."],"Companion desconectado":["Companion disconnected","Companion desconectado"],"Comprimento do rastro":["Trail length","Longitud de la estela"],"Comunica\u00e7\u00e3o":["Communication","Comunicaci\u00f3n"],"Concluir playlist privada":["Finish private playlist","Completar playlist privada"],"Conectado":["Connected","Conectado"],"Conectando":["Connecting","Conectando"],"Conectando ao \u00e1udio do Windows":["Connecting to Windows audio","Conectando al audio de Windows"],"Conectando \u00e0 sa\u00edda padr\u00e3o do Windows\u2026":["Connecting to the default Windows output\u2026","Conectando a la salida predeterminada de Windows\u2026"],"Conectar IA":["Connect AI","Conectar IA"],"Conectar servi\u00e7o local":["Connect local service","Conectar servicio local"],"Conecte e escolha uma IA em Conex\u00f5es para receber sugest\u00f5es.":["Connect and select an AI in Connections to get suggestions.","Conecta y elige una IA en Conexiones para recibir sugerencias."],"Conecte o Companion em Conex\u00f5es ou abra Conectar-IA.":["Connect Companion in Connections or open Conectar-IA.","Conecta Companion en Conexiones o abre Conectar-IA."],"Conex\u00f5es":["Connections","Conexiones"],"Conferindo as faixas no cat\u00e1logo do Spotify\u2026":["Checking tracks in the Spotify catalog\u2026","Verificando temas en el cat\u00e1logo de Spotify\u2026"],"Configurar conex\u00f5es":["Set up connections","Configurar conexiones"],"Configura\u00e7\u00f5es":["Settings","Ajustes"],"Confira a voz escolhida na Companhia.":["Check the voice selected in Companion.","Comprueba la voz elegida en Compa\u00f1\u00eda."],"Confira os termos da sua conta e da API Anthropic. O acesso individual ao Claude exige 18 anos ou mais.":["Check the terms for your account and Anthropic's API. Individual access to Claude requires users to be 18 or older.","Consulta las condiciones de tu cuenta y de la API de Anthropic. El acceso individual a Claude exige tener 18 a\u00f1os o m\u00e1s."],"Confirme":["Confirm","Confirma"],"Conhe\u00e7a sua companhia":["Meet your companion","Conoce a tu compa\u00f1\u00eda"],"Consulta n\u00e3o permitida.":["Request not allowed.","Consulta no permitida."],"Consulte as regras e a idade m\u00ednima do provedor que fornece o modelo.":["Check the rules and minimum age of the model provider.","Consulta las normas y la edad m\u00ednima del proveedor del modelo."],"Conta, dispositivo, downloads e op\u00e7\u00f5es adicionais.":["Account, device, downloads and more options.","Cuenta, dispositivo, descargas y m\u00e1s opciones."],"Contagem local enquanto a sess\u00e3o estiver ativa e o Spotify estiver aberto. Pausas, saltos na faixa e o trecho da revela\u00e7\u00e3o ficam fora do ranking.":["ORBIT tracks listening time locally while the session is active and Spotify is open. Pauses, seeks and reveal clips are excluded from the ranking.","El recuento es local mientras la sesi\u00f3n est\u00e1 activa y Spotify sigue abierto. Las pausas, los saltos y el fragmento de la revelaci\u00f3n quedan fuera de la clasificaci\u00f3n."],"Contemplativa e imaginativa. Fa\u00e7a associa\u00e7\u00f5es com a m\u00fasica, em portugu\u00eas brasileiro e poucas frases.":["Reflective and imaginative. Make musical connections in a few sentences in English.","Contemplativa e imaginativa. Haz asociaciones musicales en espa\u00f1ol y en pocas frases."],"Conte\u00fado da cole\u00e7\u00e3o":["Collection contents","Contenido de la colecci\u00f3n"],"Controla as anima\u00e7\u00f5es do ORBIT, inclusive a rea\u00e7\u00e3o do visualizador.":["Controls ORBIT animations, including the visualizer response.","Controla las animaciones de ORBIT, incluida la reacci\u00f3n del visualizador."],"Controla os movimentos do mapa de gostos.":["Controls movement on the taste map.","Controla el movimiento del mapa de gustos."],"Controles de reprodu\u00e7\u00e3o":["Playback controls","Controles de reproducci\u00f3n"],"Controles do mapa":["Map controls","Controles del mapa"],"Conversa e sugest\u00f5es de acabamento usando o provedor escolhido no Companion.":["Chat and styling suggestions from the provider selected in Companion.","Conversaciones y sugerencias de estilo del proveedor elegido en Companion."],"Copiar c\u00f3digo para o Spotify":["Copy code for Spotify","Copiar c\u00f3digo para Spotify"],"Copie o c\u00f3digo selecionado com Ctrl+C.":["Copy the selected code with Ctrl+C.","Copia el c\u00f3digo seleccionado con Ctrl+C."],"Cor gelo":["Ice color","Color hielo"],"Cor lavanda":["Lavender color","Color lavanda"],"Cor lima":["Lime color","Color lima"],"Cor personalizada":["Custom color","Color personalizado"],"Cor principal":["Primary color","Color principal"],"Cor p\u00eassego":["Peach color","Color melocot\u00f3n"],"Cor secund\u00e1ria":["Secondary color","Color secundario"],"Cores da capa":["Cover colors","Colores de la portada"],"Corre\u00e7\u00e3o apagada.":["Correction deleted.","Correcci\u00f3n eliminada."],"Corre\u00e7\u00e3o salva. Ela ser\u00e1 usada nas pr\u00f3ximas descobertas.":["Correction saved. It will inform future discoveries.","Correcci\u00f3n guardada. Se usar\u00e1 en los pr\u00f3ximos descubrimientos."],"Corrigir motivo":["Correct the reason","Corregir motivo"],"Criar meus neur\u00f4nios":["Build my taste map","Crear mis neuronas"],"Cria\u00e7\u00e3o n\u00e3o confirmada":["Creation not confirmed","Creaci\u00f3n sin confirmar"],"Curtida":["Liked","Me gusta"],"Curtir":["Like","Me gusta"],"C\u00f3digo copiado. Cole em Conex\u00f5es no Spotify.":["Code copied. Paste it into Connections in Spotify.","C\u00f3digo copiado. P\u00e9galo en Conexiones en Spotify."],"C\u00f3digo de conex\u00e3o local":["Local connection code","C\u00f3digo de conexi\u00f3n local"],"C\u00f3smica":["Cosmic","C\u00f3smica"],"Dados do Spotify:":["Spotify data:","Datos de Spotify:"],"Define a qualidade para os pr\u00f3ximos downloads.":["Sets the quality of future downloads.","Define la calidad de las pr\u00f3ximas descargas."],"Define o quanto os efeitos se movem com o sinal.":["Sets how strongly the effects respond to the signal.","Define cu\u00e1nto reaccionan los efectos a la se\u00f1al."],"Depois da meia-noite":["After midnight","Despu\u00e9s de medianoche"],"Desativada":["Off","Desactivada"],"Desativado":["Off","Desactivado"],"Descoberta":["Discovery","Descubrimiento"],"Descobertas":["Discoveries","Descubrimientos"],"Descobertas do ORBIT":["ORBIT Discoveries","Descubrimientos de ORBIT"],"Descobrir m\u00fasicas":["Discover music","Descubrir m\u00fasica"],"Desconectado":["Disconnected","Desconectado"],"Desconhecido":["Unknown","Desconocido"],"Descubra pelo menos uma faixa para salvar.":["Discover at least one track to save.","Descubre al menos una canci\u00f3n para guardarla."],"Desempenho":["Performance","Rendimiento"],"Desempenho e movimento":["Performance and motion","Rendimiento y movimiento"],"Desligada":["Off","Desactivada"],"Detectar novamente":["Scan again","Detectar otra vez"],"Diamante":["Diamond","Diamante"],"Digitar identificador":["Enter ID","Escribir ID"],"Dispon\u00edvel em \u00d3rbitas, Halo e Matriz de pontos.":["Available in Orbits, Halo and Dot matrix.","Disponible en \u00d3rbitas, Halo y Matriz de puntos."],"Dura\u00e7\u00e3o da abertura":["Opening duration","Duraci\u00f3n de la apertura"],"Dura\u00e7\u00e3o da anima\u00e7\u00e3o antes da revela\u00e7\u00e3o.":["Duration of the animation before the reveal.","Duraci\u00f3n de la animaci\u00f3n previa a la revelaci\u00f3n."],"Dura\u00e7\u00e3o do suspense":["Drumroll duration","Duraci\u00f3n del suspense"],"D\u00f3":["C","Do"],"D\u00f3\u266f":["C\u266f","Do\u266f"],"EM PAUSA":["PAUSED","EN PAUSA"],"ESCOLHA SUA PR\u00d3XIMA M\u00daSICA":["CHOOSE YOUR NEXT TRACK","ELIGE TU SIGUIENTE CANCI\u00d3N"],"EXEMPLO FICT\u00cdCIO \u00b7 SEM REPRODU\u00c7\u00c3O":["DEMO \u00b7 NO PLAYBACK","DEMOSTRACI\u00d3N \u00b7 SIN REPRODUCCI\u00d3N"],"Econ\u00f4mica":["Low","Econ\u00f3mica"],"Editar favoritas":["Edit favorites","Editar favoritas"],"Em sequ\u00eancia \u00b7 alternar para aleat\u00f3rio":["In order \u00b7 turn on shuffle","En orden \u00b7 activar aleatorio"],"Em uso":["In use","En uso"],"Embaralha a fila atual quando ligado.":["Shuffles the current queue when enabled.","Mezcla la cola actual al activarlo."],"Encerramento":["Session ending","Cierre de sesi\u00f3n"],"Encerramento de sess\u00e3o":["Session ending","Cierre de sesi\u00f3n"],"Encerrar e revelar":["End and reveal","Terminar y revelar"],"Encerrar sess\u00e3o":["End session","Terminar sesi\u00f3n"],"Encontrei no Spotify:":["Found on Spotify:","Encontr\u00e9 en Spotify:"],"Energ\u00e9tica":["Energetic","En\u00e9rgica"],"Enfileirar descobertas":["Queue discoveries","Poner descubrimientos en cola"],"Entrada do cometa":["Comet entrance","Entrada del cometa"],"Entusiasmado":["Excited","Entusiasmado"],"Enviar":["Send","Enviar"],"Equalizador e dura\u00e7\u00e3o da transi\u00e7\u00e3o":["Equalizer and crossfade duration","Ecualizador y duraci\u00f3n del fundido"],"Equilibra o volume entre faixas no Spotify.":["Balances loudness across Spotify tracks.","Equilibra el volumen entre canciones en Spotify."],"Equilibrada":["Balanced","Equilibrada"],"Equil\u00edbrio":["Balanced","Equilibrio"],"Escolha PNG, JPG, WebP ou SVG.":["Choose PNG, JPG, WebP or SVG.","Elige PNG, JPG, WebP o SVG."],"Escolha como a companhia responde.":["Choose how the companion responds.","Elige c\u00f3mo responde la compa\u00f1\u00eda."],"Escolha como o som aparece na tela.":["Choose how the sound looks on screen.","Elige c\u00f3mo se muestra el sonido en la pantalla."],"Escolha o arquivo de \u00e1udio novamente em Personalizar.":["Choose the audio file again in Customize.","Vuelve a elegir el archivo de audio en Personalizar."],"Escolha o arquivo que deseja baixar.":["Choose the file you want to download.","Elige el archivo que quieras descargar."],"Escolha qual IA vai responder em Companhia.":["Choose which AI will answer in Companion.","Elige qu\u00e9 IA responder\u00e1 en Compa\u00f1\u00eda."],"Escolha suas m\u00fasicas":["Choose your music","Elige tu m\u00fasica"],"Escolha tr\u00eas faixas do Spotify para criar os primeiros neur\u00f4nios.":["Pick three Spotify tracks to start building your map.","Elige tres canciones de Spotify para crear tus primeras neuronas."],"Escolha um .lrc ou .txt de at\u00e9 512 KB.":["Choose an .lrc or .txt file up to 512 KB.","Elige un archivo .lrc o .txt de hasta 512 KB."],"Escolha um arquivo de \u00e1udio reconhecido pelo navegador.":["Choose an audio file the browser can read.","Elige un archivo de audio compatible con el navegador."],"Escolha um backup v\u00e1lido do ORBIT.":["Choose a valid ORBIT backup.","Elige una copia de seguridad v\u00e1lida de ORBIT."],"Escolha uma IA em Conex\u00f5es":["Choose an AI in Connections","Elige una IA en Conexiones"],"Escolha uma IA em Conex\u00f5es primeiro.":["Choose an AI in Connections first.","Elige primero una IA en Conexiones."],"Escolha uma apar\u00eancia e experimente a voz. Para conversar, configure um provedor em Conex\u00f5es.":["Choose a look and try the voice. Set up a provider in Connections to chat.","Elige una apariencia y prueba la voz. Para conversar, configura un proveedor en Conexiones."],"Escolha uma capa PNG, JPG ou WebP de at\u00e9 8 MB.":["Choose PNG, JPG or WebP cover art up to 8 MB.","Elige una portada PNG, JPG o WebP de hasta 8 MB."],"Escolha uma faixa para ativar os efeitos":["Choose a track to activate the effects","Elige una canci\u00f3n para activar los efectos"],"Escolha uma m\u00fasica":["Choose a track","Elige una canci\u00f3n"],"Escolha uma m\u00fasica no Spotify":["Choose a track in Spotify","Elige una canci\u00f3n en Spotify"],"Escolha uma m\u00fasica para ver a letra.":["Choose a track to see its lyrics.","Elige una canci\u00f3n para ver su letra."],"Escolha uma voz e ou\u00e7a a amostra para medir o consumo.":["Choose a voice and play its sample to measure resource usage.","Elige una voz y escucha la muestra para medir el consumo."],"Escolha uma voz local em Conex\u00f5es.":["Choose a local voice in Connections.","Elige una voz local en Conexiones."],"Escolher":["Select","Elegir"],"Escolher IA":["Choose AI","Elegir IA"],"Escolher capa":["Choose cover art","Elegir portada"],"Escolher uma cor desliga a paleta autom\u00e1tica.":["Picking a color turns off the automatic palette.","Elegir un color desactiva la paleta autom\u00e1tica."],"Escolher vozes baix\u00e1veis":["Browse downloadable voices","Ver voces descargables"],"Escreva um gosto musical primeiro.":["Add a music preference first.","Primero escribe un gusto musical."],"Esfera de n\u00fameros":["Number sphere","Esfera de n\u00fameros"],"Esquecer":["Forget","Olvidar"],"Esse arquivo n\u00e3o p\u00f4de ser convertido.":["Could not convert this file.","No se pudo convertir este archivo."],"Esse arquivo n\u00e3o tem linhas de letra.":["This file has no lines of lyrics.","Este archivo no tiene l\u00edneas de letra."],"Esta cole\u00e7\u00e3o n\u00e3o retornou itens para esta conta.":["This collection returned no items for this account.","La colecci\u00f3n no devolvi\u00f3 elementos para esta cuenta."],"Esta faixa n\u00e3o pode ser aberta pelo player.":["The player cannot open this track.","El reproductor no puede abrir esta canci\u00f3n."],"Esta m\u00fasica n\u00e3o est\u00e1 dispon\u00edvel para reprodu\u00e7\u00e3o.":["This track is unavailable for playback.","Esta canci\u00f3n no est\u00e1 disponible para reproducir."],"Esta prefer\u00eancia est\u00e1 indispon\u00edvel nesta vers\u00e3o do Spotify.":["This preference is unavailable in this version of Spotify.","Esta preferencia no est\u00e1 disponible en esta versi\u00f3n de Spotify."],"Esta pr\u00e9via aceita at\u00e9 100 arquivos por abertura.":["This preview accepts up to 100 files each time it opens.","Esta vista previa admite hasta 100 archivos cada vez que se abre."],"Estat\u00edsticas da sess\u00e3o":["Session stats","Estad\u00edsticas de la sesi\u00f3n"],"Este cliente do Spotify n\u00e3o disponibiliza cria\u00e7\u00e3o de playlists.":["This Spotify client does not support creating playlists.","Este cliente de Spotify no permite crear playlists."],"Este controle n\u00e3o est\u00e1 dispon\u00edvel no dispositivo ativo.":["This control is unavailable on the active device.","Este control no est\u00e1 disponible en el dispositivo activo."],"Este formato de \u00e1udio n\u00e3o abriu no navegador.":["The browser could not open this audio format.","El navegador no pudo abrir este formato de audio."],"Este \u00e9 um roteiro local para experimentar minha apar\u00eancia e voz. A m\u00fasica em foco \u00e9":["This is a local demo of my look and voice. The track in focus is","Esta es una demostraci\u00f3n de mi apariencia y voz. La canci\u00f3n actual es"],"Estrela de quatro pontas":["Four-point star","Estrella de cuatro puntas"],"Estudada":["Studied","Analizada"],"Estudar faixa atual":["Study current track","Estudiar canci\u00f3n actual"],"Estude a faixa atual, ou\u00e7a m\u00fasicas ou adicione um gosto para criar o primeiro ramo.":["Study the current track, listen to music or add a taste to create the first branch.","Estudia la canci\u00f3n actual, escucha m\u00fasica o a\u00f1ade un gusto para crear la primera rama."],"Evitar":["Avoid","Evitar"],"Ex.: Foi pela batida e pela energia.":["E.g. It was the beat and the energy.","P. ej. Me gustaron el ritmo y la energ\u00eda."],"Ex.: metal mel\u00f3dico":["E.g. melodic metal","P. ej., metal mel\u00f3dico"],"Ex.: toca algo diferente":["E.g. play something different","P. ej., pon algo distinto"],"Exemplo fict\u00edcio de uma sess\u00e3o.":["Sample listening session.","Ejemplo de sesi\u00f3n de escucha."],"Exibir cometa ao abrir":["Show comet on opening","Mostrar el cometa al abrir"],"Expandir mapa":["Expand map","Ampliar mapa"],"Experimentar revela\u00e7\u00e3o":["Preview reveal","Probar revelaci\u00f3n"],"Experimentar voz":["Try voice","Probar voz"],"Experimente minha apar\u00eancia e voz enquanto ouve seus arquivos.":["Try my look and voice while you listen to your own files.","Prueba mi apariencia y mi voz mientras escuchas tus archivos."],"Explora\u00e7\u00e3o":["Explore","Exploraci\u00f3n"],"Exportar perfil":["Export profile","Exportar perfil"],"Extrai o tom dos efeitos compat\u00edveis da arte do \u00e1lbum.":["Uses the album artwork to color compatible effects.","Usa los colores de la portada en los efectos compatibles."],"Faixa":["Track","Canci\u00f3n"],"Faixa anterior":["Previous track","Canci\u00f3n anterior"],"Faixa demonstrativa sem \u00e1udio. Abra suas m\u00fasicas em Personalizar para ouvir.":["Demo track with no audio. Open your music in Customize to listen.","Canci\u00f3n de demostraci\u00f3n sin audio. Abre tu m\u00fasica en Personalizar para escuchar."],"Faixa removida do hist\u00f3rico e das descobertas.":["Track removed from history and discoveries.","Tema eliminado del historial y los descubrimientos."],"Faixas":["Tracks","Canciones"],"Faixas do mapa":["Tracks on the map","Canciones del mapa"],"Faixas favoritas":["Favorite tracks","Canciones favoritas"],"Faixas favoritas escolhidas":["Selected favorite tracks","Canciones favoritas elegidas"],"Faixas novas bem pr\u00f3ximas dos seus g\u00eaneros e climas.":["New tracks close to your favorite genres and moods.","Temas nuevos cercanos a tus g\u00e9neros y ambientes favoritos."],"Fala com as vozes dispon\u00edveis no seu sistema e navegador.":["Uses voices available on your system and in your browser.","Usa las voces disponibles en el sistema y en el navegador."],"Falando":["Speaking","Hablando"],"Favorita":["Favorite","Favorita"],"Favorita escolhida por voc\u00ea":["Favorite you selected","Favorita que elegiste"],"Faz os efeitos reagirem \u00e0 sa\u00edda de som em tempo real quando o servi\u00e7o de \u00e1udio do ORBIT estiver dispon\u00edvel.":["Uses Windows audio in real time when the ORBIT audio service is available.","Los efectos reaccionan al audio de Windows en tiempo real cuando el servicio de ORBIT est\u00e1 disponible."],"Fechar":["Close","Cerrar"],"Fechar Picture-in-Picture":["Close Picture-in-Picture","Cerrar imagen en imagen"],"Fechar janela flutuante":["Close floating window","Cerrar ventana flotante"],"Fechar janela transparente":["Close transparent window","Cerrar ventana transparente"],"Feche o ORBIT para acessar o Spotify.":["Close ORBIT to access Spotify.","Cierra ORBIT para acceder a Spotify."],"Feedback registrado.":["Feedback saved.","Opini\u00f3n guardada."],"Feedback removido.":["Feedback removed.","Opini\u00f3n eliminada."],"Ferramentas":["Tools","Herramientas"],"Fila":["Queue","Cola"],"Filtrar descobertas por gosto":["Filter discoveries by taste","Filtrar descubrimientos por gusto"],"Filtrar itens carregados":["Filter loaded items","Filtrar elementos cargados"],"Filtrar nesta lista":["Filter this list","Filtrar esta lista"],"Fonte ativa do visualizador":["Active visualizer source","Fuente activa del visualizador"],"Formato de busca inv\u00e1lido.":["Invalid search format.","Formato de b\u00fasqueda no v\u00e1lido."],"Frequ\u00eancia base dos sons da companhia.":["Base frequency of the companion's beeps.","Frecuencia base de los beeps de la compa\u00f1\u00eda."],"F\u00e1":["F","Fa"],"F\u00e1\u266f":["F\u266f","Fa\u266f"],"GRAVES":["BASS","GRAVES"],"Geral":["General","General"],"Gerando a amostra e medindo o consumo\u2026":["Generating the sample and measuring resource usage\u2026","Generando la muestra y midiendo el consumo\u2026"],"Gosto":["Taste","Gusto"],"Gostos ativos:":["Active preferences:","Gustos activos:"],"Grande":["Large","Grande"],"Grave":["Bass","Graves"],"Graves":["Bass","Graves"],"G\u00eanero, artista ou clima":["Genre, artist or mood","G\u00e9nero, artista o ambiente"],"IA":["AI","IA"],"Identificador do modelo":["Model ID","ID del modelo"],"Identificador do provedor":["Provider ID","ID del proveedor"],"Importar beep de \u00e1udio":["Import beep audio","Importar audio de beep"],"Importar letra":["Import lyrics","Importar letra"],"Importar perfil":["Import profile","Importar perfil"],"Importar s\u00edmbolo":["Import symbol","Importar s\u00edmbolo"],"Importe um arquivo .lrc para acompanhar a m\u00fasica ou .txt para ler a letra.":["Import an .lrc file for synced lyrics, or a .txt file to read them.","Importa un archivo .lrc para seguir la canci\u00f3n o un .txt para leer la letra."],"Inativo":["Inactive","Inactivo"],"Indispon\u00edvel":["Unavailable","No disponible"],"Inferior direita":["Bottom right","Abajo a la derecha"],"Inferior direito":["Bottom right","Abajo a la derecha"],"Inferior esquerda":["Bottom left","Abajo a la izquierda"],"Inferior esquerdo":["Bottom left","Abajo a la izquierda"],"Inicia o trecho automaticamente depois da revela\u00e7\u00e3o.":["Plays the clip automatically after the reveal.","Reproduce el fragmento autom\u00e1ticamente despu\u00e9s de la revelaci\u00f3n."],"Inicie uma sess\u00e3o e escolha uma m\u00fasica para marcar o trecho.":["Start a session and choose a track to mark a clip.","Inicia una sesi\u00f3n y elige una canci\u00f3n para marcar un fragmento."],"Instalando motor e baixando a voz. A primeira instala\u00e7\u00e3o pode demorar.":["Installing the engine and downloading the voice. The first installation may take a while.","Instalando el motor y descargando la voz. La primera instalaci\u00f3n puede tardar."],"Intensidade do brilho suave em torno do desenho.":["Intensity of the soft glow around the visualizer.","Intensidad del resplandor suave del visualizador."],"Interpola os movimentos entre batidas. Desligue para uma resposta mais seca.":["Smooths movement between beats. Turn off for a sharper response.","Suaviza el movimiento entre golpes. Desact\u00edvalo para una respuesta m\u00e1s marcada."],"In\u00edcio":["Home","Inicio"],"In\u00edcio do Spotify":["Spotify Home","Inicio de Spotify"],"Ir ao visualizador":["Go to visualizer","Ir al visualizador"],"Janela do Windows indispon\u00edvel. Rode Instalar-ORBIT.cmd para atualizar o processo de \u00e1udio.":["Windows overlay unavailable. Run Instalar-ORBIT.cmd to update the audio service.","Ventana de Windows no disponible. Ejecuta Instalar-ORBIT.cmd para actualizar el servicio de audio."],"Janela flutuante":["Floating window","Ventana flotante"],"J\u00e1 conhecida":["Already known","Ya conocida"],"J\u00e1 sugerida":["Previously suggested","Ya sugerida"],"Lembrar onde deixei a janela":["Remember window position","Recordar la posici\u00f3n de la ventana"],"Lendo prefer\u00eancias do Spotify\u2026":["Reading Spotify preferences\u2026","Leyendo preferencias de Spotify\u2026"],"Letra da faixa":["Track lyrics","Letra de la canci\u00f3n"],"Letra indispon\u00edvel nesta consulta ao Spotify. Voc\u00ea pode tentar novamente ou conferir no player original.":["Spotify did not return lyrics. Try again or check the original player.","Spotify no devolvi\u00f3 la letra. Vuelve a intentarlo o compru\u00e9balo en el reproductor original."],"Letras":["Lyrics","Letras"],"Letras sincronizadas":["Synced lyrics","Letras sincronizadas"],"Limite de quadros":["Frame rate limit","L\u00edmite de fotogramas"],"Limpar visitas do ORBIT":["Clear ORBIT visits","Borrar visitas de ORBIT"],"Listar modelos da conta":["List account models","Listar modelos de la cuenta"],"Login verificado no CLI":["CLI login verified","Inicio de sesi\u00f3n del CLI verificado"],"L\u00e1":["A","La"],"L\u00e1\u266d":["A\u266d","La\u266d"],"MELODIA":["MELODY","MELOD\u00cdA"],"Mais do Spotify":["More from Spotify","M\u00e1s de Spotify"],"Mais ouvida":["Most played","M\u00e1s escuchada"],"Mais ouvidas":["Most played","M\u00e1s escuchadas"],"Mais resultados":["More results","M\u00e1s resultados"],"Mant\u00e9m a continuidade entre faixas compat\u00edveis.":["Plays compatible tracks continuously.","Reproduce las canciones compatibles de forma continua."],"Mapa apagado neste dispositivo.":["Map cleared on this device.","Mapa borrado en este dispositivo."],"Mapa neural":["Taste map","Mapa neuronal"],"Marcar trecho da revela\u00e7\u00e3o":["Mark reveal clip","Marcar fragmento de la revelaci\u00f3n"],"Marcar trecho de 30 segundos":["Mark a 30-second clip","Marcar un fragmento de 30 segundos"],"Matriz de pontos":["Dot matrix","Matriz de puntos"],"Me surpreenda":["Surprise me","Sorpr\u00e9ndeme"],"Medi\u00e7\u00e3o da amostra registrada abaixo da voz.":["Sample measurements are shown below the voice.","Las mediciones de la muestra aparecen debajo de la voz."],"Melodia":["Melody","Melod\u00eda"],"Mem\u00f3ria":["Memory","Memoria"],"Mem\u00f3ria musical e backup":["Music profile and backup","Perfil musical y copia de seguridad"],"Mensagem para a IA":["Message for the AI","Mensaje para la IA"],"Mi":["E","Mi"],"MiB de RAM,":["MiB of RAM,","MiB de RAM,"],"Minha imagem":["My image","Mi imagen"],"Minha sele\u00e7\u00e3o local":["My local selection","Mi selecci\u00f3n local"],"Mistura faixas familiares e g\u00eaneros vizinhos.":["A mix of familiar tracks and related genres.","Mezcla de temas conocidos y g\u00e9neros afines."],"Mi\u266d":["E\u266d","Mi\u266d"],"Modelo":["Model","Modelo"],"Modelo no PC":["On-device model","Modelo en el PC"],"Modo aleat\u00f3rio":["Shuffle","Reproducci\u00f3n aleatoria"],"Modo ativo":["Active mode","Modo activo"],"Modo de voz":["Voice mode","Modo de voz"],"Modo do visualizador":["Visualizer mode","Modo del visualizador"],"Modo leve":["Lite mode","Modo ligero"],"Mostra a abertura na pr\u00f3xima vez que o ORBIT iniciar.":["Shows the opening when ORBIT opens.","Muestra la apertura al iniciar ORBIT."],"Mostra a faixa ou o \u00e1lbum mais ouvido na sess\u00e3o.":["Shows the session's most played track or album.","Muestra la canci\u00f3n o el \u00e1lbum m\u00e1s escuchado en la sesi\u00f3n."],"Mostra o t\u00edtulo abaixo do desenho quando ligado.":["Shows the title under the visualizer when enabled.","Muestra el t\u00edtulo debajo del visualizador cuando se activa."],"Mostrando faixas do artista encontradas diretamente no Spotify.":["Showing tracks by this artist found directly on Spotify.","Se muestran temas del artista encontrados directamente en Spotify."],"Mostrando itens j\u00e1 carregados no ORBIT.":["Showing items already loaded in ORBIT.","Se muestran elementos ya cargados en ORBIT."],"Mostrar mais":["Show more","Mostrar m\u00e1s"],"Mostrar mais visitas":["Show more visits","Mostrar m\u00e1s visitas"],"Motivo":["Reason","Motivo"],"Movimento e efeitos":["Motion and effects","Movimiento y efectos"],"Muito alta":["Very high","Muy alta"],"M\u00e9dio":["Mid","Medios"],"M\u00fasica":["Track","Canci\u00f3n"],"M\u00fasica mais ouvida":["Most played track","Canci\u00f3n m\u00e1s escuchada"],"M\u00fasicas":["Tracks","Canciones"],"M\u00fasicas curtidas":["Liked Songs","Canciones que te gustan"],"M\u00fasicas locais":["Local music","M\u00fasica local"],"M\u00fasicas ouvidas":["Tracks listened to","Canciones escuchadas"],"Na fila":["In queue","En cola"],"Na fila do Spotify:":["In the Spotify queue:","En la cola de Spotify:"],"Navega\u00e7\u00e3o principal":["Main navigation","Navegaci\u00f3n principal"],"Nenhum resultado":["No results","Sin resultados"],"Nenhum resultado nesta lista":["No results in this list","Sin resultados en esta lista"],"Nenhum \u00e1lbum encontrado":["No albums found","No se encontraron \u00e1lbumes"],"Nenhuma descoberta nova est\u00e1 dispon\u00edvel para tocar.":["No new discoveries are available to play.","No hay nuevos descubrimientos disponibles para reproducir."],"Nenhuma faixa dispon\u00edvel":["No tracks available","No hay canciones disponibles"],"Nenhuma faixa dispon\u00edvel para essa busca.":["No tracks found for this search.","No hay canciones para esta b\u00fasqueda."],"Nenhuma faixa nova confirmada. Tente outro pedido ou adicione um gosto.":["No new tracks verified. Try a different request or add a preference.","No se verificaron temas nuevos. Prueba con otra consulta o a\u00f1ade un gusto."],"Nenhuma faixa nova foi confirmada no Spotify. Tente outro pedido.":["No new track was verified on Spotify. Try a different request.","No se confirm\u00f3 ninguna canci\u00f3n nueva en Spotify. Prueba otra petici\u00f3n."],"Nenhuma faixa selecionada":["No track selected","No hay ninguna canci\u00f3n seleccionada"],"Nenhuma m\u00fasica selecionada":["No track selected","No hay ninguna canci\u00f3n seleccionada"],"Nenhuma playlist por aqui":["No playlists here","No hay listas aqu\u00ed"],"Neste modo, voc\u00ea pode organizar gostos. Descobertas do Spotify est\u00e3o dispon\u00edveis na extens\u00e3o para computador.":["You can organize your tastes in this mode. Spotify discoveries are available in the desktop extension.","Puedes organizar tus gustos en este modo. Los descubrimientos de Spotify est\u00e1n disponibles en la extensi\u00f3n de escritorio."],"Neur\u00f4nios":["Neurons","Neuronas"],"No OpenCode, use /connect para autorizar o provedor do modelo.":["In OpenCode, use /connect to authorize the model provider.","En OpenCode, usa /connect para autorizar al proveedor del modelo."],"No Windows, arraste o desenho para mover. Clique com o bot\u00e3o direito para fechar.":["On Windows, drag the visualizer to move it. Right-click to close.","En Windows, arrastra el dibujo para moverlo. Haz clic derecho para cerrarlo."],"Nome":["Name","Nombre"],"Nome da faixa":["Track title","T\u00edtulo de la canci\u00f3n"],"Nome da m\u00fasica ou artista":["Track or artist name","Nombre de la canci\u00f3n o del artista"],"Normalizar volume":["Volume normalization","Normalizar volumen"],"Nova sess\u00e3o":["New session","Nueva sesi\u00f3n"],"Nova sess\u00e3o iniciada.":["New session started.","Nueva sesi\u00f3n iniciada."],"Nuvem de part\u00edculas":["Particle cloud","Nube de part\u00edculas"],"N\u00cdVEL":["LEVEL","NIVEL"],"N\u00e3o consegui abrir a letra.":["Could not open the lyrics.","No se pudo abrir la letra."],"N\u00e3o consegui avan\u00e7ar a m\u00fasica.":["Could not jump to this point in the track.","No se pudo saltar a este punto de la canci\u00f3n."],"N\u00e3o consegui buscar m\u00fasicas agora.":["Could not find tracks right now.","No se pudieron buscar canciones ahora."],"N\u00e3o consegui consultar a letra no Spotify. Tente novamente ou abra no player original.":["Could not fetch the lyrics from Spotify. Try again or open them in the original player.","No se pudo consultar la letra en Spotify. Intenta de nuevo o \u00e1brela en el reproductor original."],"N\u00e3o consegui tocar esta faixa.":["Could not play this track.","No se pudo reproducir esta canci\u00f3n."],"N\u00e3o curtir":["Dislike","No me gusta"],"N\u00e3o foi poss\u00edvel abrir este \u00e1udio.":["Could not open this audio.","No se pudo abrir este audio."],"N\u00e3o foi poss\u00edvel carregar":["Couldn't load","No se pudo cargar"],"N\u00e3o foi poss\u00edvel carregar os dados do Spotify. Confira sua conex\u00e3o e tente novamente.":["Could not load data from Spotify. Check your connection and try again.","No se pudieron cargar los datos de Spotify. Comprueba tu conexi\u00f3n e int\u00e9ntalo otra vez."],"N\u00e3o foi poss\u00edvel conferir a playlist criada":["Could not verify the new playlist","No se pudo verificar la playlist creada"],"N\u00e3o foi poss\u00edvel controlar a reprodu\u00e7\u00e3o.":["Could not control playback.","No se pudo controlar la reproducci\u00f3n."],"N\u00e3o foi poss\u00edvel ler o arquivo.":["Could not read the file.","No se pudo leer el archivo."],"N\u00e3o foi poss\u00edvel reproduzir este trecho.":["Could not play this clip.","No se pudo reproducir este fragmento."],"N\u00e3o h\u00e1 novas descobertas para adicionar \u00e0 fila.":["There are no new discoveries to queue.","No hay nuevos descubrimientos para a\u00f1adir a la cola."],"N\u00edtida":["Sharp","N\u00edtida"],"O Companion demorou demais para responder.":["Companion took too long to respond.","Companion tard\u00f3 demasiado en responder."],"O Companion ficou inacess\u00edvel. Confira se Conectar-IA est\u00e1 aberto.":["Companion is unreachable. Check that Conectar-IA is open.","No se puede acceder a Companion. Comprueba que Conectar-IA est\u00e9 abierto."],"O Companion retornou HTTP":["Companion returned HTTP","Companion devolvi\u00f3 HTTP"],"O Companion retornou uma resposta inv\u00e1lida.":["Companion returned an invalid response.","Companion devolvi\u00f3 una respuesta no v\u00e1lida."],"O OpenCode n\u00e3o devolveu um acabamento v\u00e1lido. Seu visual foi mantido.":["OpenCode did not return a valid style. Your current look was kept.","OpenCode no devolvi\u00f3 un estilo v\u00e1lido. Tu apariencia se conserv\u00f3."],"O SEU ENCERRAMENTO":["YOUR SESSION REVEAL","EL CIERRE DE TU SESI\u00d3N"],"O Spotify demorou para abrir a faixa.":["Spotify took too long to open the track.","Spotify tard\u00f3 demasiado en abrir la canci\u00f3n."],"O Spotify demorou para confirmar o avan\u00e7o.":["Spotify took too long to confirm the skip.","Spotify tard\u00f3 demasiado en confirmar el salto."],"O Spotify disponibilizou os dados de cat\u00e1logo; a an\u00e1lise de \u00e1udio desta faixa est\u00e1 indispon\u00edvel.":["Spotify provided catalog data. Audio analysis for this track is unavailable.","Spotify proporcion\u00f3 datos del cat\u00e1logo. El an\u00e1lisis de audio de este tema no est\u00e1 disponible."],"O Spotify est\u00e1 repetindo esta faixa e n\u00e3o indicou uma pr\u00f3xima. Escolha outra m\u00fasica ou mude a repeti\u00e7\u00e3o nas configura\u00e7\u00f5es.":["Spotify is repeating this track and did not report a next one. Choose another track or change repeat in Settings.","Spotify est\u00e1 repitiendo la canci\u00f3n y no indic\u00f3 cu\u00e1l sigue. Elige otra canci\u00f3n o cambia la repetici\u00f3n en Ajustes."],"O Spotify limitou a busca. Mostrando itens j\u00e1 carregados no ORBIT.":["Spotify limited search. Showing items already loaded in ORBIT.","Spotify limit\u00f3 la b\u00fasqueda. Se muestran elementos ya cargados en ORBIT."],"O Spotify limitou as consultas. Aguarde um pouco para tentar novamente.":["Spotify limited requests. Wait a moment before trying again.","Spotify limit\u00f3 las consultas. Espera un momento antes de volver a intentarlo."],"O Spotify limitou estas consultas. Confira a busca no Spotify ou tente novamente depois.":["Spotify limited these requests. Check the search in Spotify or try again later.","Spotify limit\u00f3 estas consultas. Comprueba la b\u00fasqueda en Spotify o int\u00e9ntalo m\u00e1s tarde."],"O Spotify manteve a faixa atual. Abra uma playlist ou confira se h\u00e1 uma pr\u00f3xima m\u00fasica na fila.":["Spotify kept playing the current track. Open a playlist or check whether there is a next track in the queue.","Spotify mantuvo la canci\u00f3n actual. Abre una playlist o comprueba si hay otra canci\u00f3n en la cola."],"O Spotify manteve o valor anterior. Confira a op\u00e7\u00e3o nas prefer\u00eancias do Spotify.":["Spotify kept the previous value. Check the option in Spotify settings.","Spotify conserv\u00f3 el valor anterior. Revisa la opci\u00f3n en los ajustes de Spotify."],"O Spotify n\u00e3o confirmou a atualiza\u00e7\u00e3o da fila. Confira a fila e o dispositivo ativo.":["Spotify did not confirm the queue update. Check the queue and active device.","Spotify no confirm\u00f3 la actualizaci\u00f3n de la cola. Comprueba la cola y el dispositivo activo."],"O Spotify n\u00e3o confirmou a cria\u00e7\u00e3o. Confira sua biblioteca e as permiss\u00f5es do cliente.":["Spotify did not confirm creation. Check your library and client permissions.","Spotify no confirm\u00f3 la creaci\u00f3n. Revisa tu biblioteca y los permisos del cliente."],"O Spotify n\u00e3o confirmou as faixas adicionadas":["Spotify did not confirm the added tracks","Spotify no confirm\u00f3 los temas a\u00f1adidos"],"O Spotify n\u00e3o permite avan\u00e7ar nesta reprodu\u00e7\u00e3o.":["Spotify does not allow skipping in this playback session.","Spotify no permite saltar canciones en esta reproducci\u00f3n."],"O Spotify pediu uma pausa nas consultas. Tente novamente em":["Spotify asked us to pause requests. Try again in","Spotify pidi\u00f3 una pausa en las consultas. Vuelve a intentarlo en"],"O Spotify recusou a altera\u00e7\u00e3o.":["Spotify rejected the change.","Spotify rechaz\u00f3 el cambio."],"O Spotify recusou a consulta de letras. Abra no player original para conferir a disponibilidade nesta conta.":["Spotify declined the lyrics request. Open the original player to check availability for this account.","Spotify rechaz\u00f3 la consulta de letras. Abre el reproductor original para comprobar si est\u00e1n disponibles en esta cuenta."],"O Spotify recusou esta consulta. Use \u201cAbrir no Spotify\u201d ou tente novamente ap\u00f3s reiniciar o app.":["Spotify declined this request. Select \u201cOpen in Spotify\u201d or try again after restarting the app.","Spotify rechaz\u00f3 esta consulta. Usa \u00abAbrir en Spotify\u00bb o int\u00e9ntalo despu\u00e9s de reiniciar la app."],"O Spotify recusou o avan\u00e7o.":["Spotify declined the skip.","Spotify rechaz\u00f3 el salto."],"O Spotify s\u00f3 disponibilizou uma pr\u00e9via da letra nesta conta.":["Spotify only made a lyrics preview available on this account.","Spotify solo ofreci\u00f3 una vista previa de la letra en esta cuenta."],"O arquivo n\u00e3o cont\u00e9m um perfil JSON v\u00e1lido.":["The file does not contain a valid JSON profile.","El archivo no contiene un perfil JSON v\u00e1lido."],"O bot\u00e3o de letras do Spotify est\u00e1 indispon\u00edvel para esta faixa.":["The Spotify lyrics button is unavailable for this track.","El bot\u00f3n de letras de Spotify no est\u00e1 disponible para esta canci\u00f3n."],"O cliente do Spotify n\u00e3o liberou a consulta de letras. Tente abrir no player original.":["Spotify did not provide access to lyrics. Try opening them in the original player.","Spotify no dio acceso a las letras. Intenta abrirlas en el reproductor original."],"O controle de pr\u00f3xima faixa est\u00e1 indispon\u00edvel.":["The next-track control is unavailable.","El control de canci\u00f3n siguiente no est\u00e1 disponible."],"O c\u00f3digo fica s\u00f3 na mem\u00f3ria desta abertura. O servi\u00e7o responde em 127.0.0.1:43821.":["The code stays in memory for this session. The service listens at 127.0.0.1:43821.","El c\u00f3digo queda en la memoria de esta sesi\u00f3n. El servicio responde en 127.0.0.1:43821."],"O degrad\u00ea tenta usar as cores da capa. Quando a imagem n\u00e3o permite extrair cores, usa uma paleta de apoio.":["The gradient uses cover art colors when available and falls back to a preset palette.","El degradado usa los colores de la portada cuando est\u00e1n disponibles y recurre a una paleta de reserva."],"O disco gira durante a reprodu\u00e7\u00e3o.":["The disc spins during playback.","El disco gira durante la reproducci\u00f3n."],"O mapa aprende ap\u00f3s 30 segundos de reprodu\u00e7\u00e3o acompanhada ou ao estudar uma faixa.":["The map learns after 30 seconds of tracked playback or when you study a track.","El mapa aprende despu\u00e9s de 30 segundos de reproducci\u00f3n registrada o al analizar un tema."],"O mapa e os visualizadores continuam dispon\u00edveis.":["The map and visualizers are still available.","El mapa y los visualizadores siguen disponibles."],"O navegador demorou para iniciar a reprodu\u00e7\u00e3o.":["The browser took too long to start playback.","El navegador tard\u00f3 demasiado en iniciar la reproducci\u00f3n."],"O navegador n\u00e3o ofereceu uma voz.":["The browser did not provide a voice.","El navegador no ofreci\u00f3 ninguna voz."],"O perfil excede o limite de 3 MB.":["The profile is larger than 3 MB.","El perfil supera los 3 MB."],"O que chamou sua aten\u00e7\u00e3o?":["What caught your attention?","\u00bfQu\u00e9 te llam\u00f3 la atenci\u00f3n?"],"O que revelar":["What to reveal","Qu\u00e9 revelar"],"O que voc\u00ea quer ouvir?":["What do you want to listen to?","\u00bfQu\u00e9 quieres escuchar?"],"O roteiro local usa frases prontas. A IA usa o provedor que voc\u00ea escolheu no Companion.":["The local demo uses scripted lines. AI uses the provider you selected in Companion.","La demostraci\u00f3n local usa frases preparadas. La IA utiliza el proveedor elegido en Companion."],"O \u00e1udio demorou para come\u00e7ar.":["Audio took too long to start.","El audio tard\u00f3 demasiado en empezar."],"O \u00e1udio do ORBIT n\u00e3o respondeu corretamente.":["ORBIT audio did not respond correctly.","El audio de ORBIT no respondi\u00f3 correctamente."],"O \u00e1udio gerado n\u00e3o p\u00f4de ser reproduzido.":["Could not play the generated audio.","No se pudo reproducir el audio generado."],"ORBIT fechado.":["ORBIT closed.","ORBIT cerrado."],"ORBIT n\u00e3o conseguiu abrir nesta vers\u00e3o do Spotify.":["ORBIT could not open in this version of Spotify.","ORBIT no pudo abrirse en esta versi\u00f3n de Spotify."],"ORBIT \u00b7 Visualizador":["ORBIT \u00b7 Visualizer","ORBIT \u00b7 Visualizador"],"ORBIT \u2014 M\u00fasica":["ORBIT \u2014 Music","ORBIT \u2014 M\u00fasica"],"Obter chave de API":["Get API key","Obtener clave de API"],"Oi, eu sou":["Hi, I'm","Hola, soy"],"Ol\u00e1! Esta \u00e9 minha voz no ORBIT. Qual m\u00fasica vamos ouvir hoje?":["Hi! This is my voice in ORBIT. What shall we listen to today?","\u00a1Hola! Esta es mi voz en ORBIT. \u00bfQu\u00e9 escuchamos hoy?"],"Ondas":["Waves","Ondas"],"Op\u00e7\u00f5es indispon\u00edveis aqui podem aparecer nas prefer\u00eancias do Spotify.":["Options unavailable here may appear in Spotify preferences.","Las opciones que no aparecen aqu\u00ed pueden estar en las preferencias de Spotify."],"Ordem de reprodu\u00e7\u00e3o":["Playback order","Orden de reproducci\u00f3n"],"Ordem do Spotify":["Spotify order","Orden de Spotify"],"Ordenar biblioteca":["Sort library","Ordenar biblioteca"],"Origem do cometa":["Comet origin","Origen del cometa"],"Ousadia":["Exploration","Nivel de exploraci\u00f3n"],"Outra faixa de":["Another track by","Otro tema de"],"Ouvida":["Listened","Escuchada"],"Ouvir amostra":["Play sample","Escuchar muestra"],"Ouvir trecho de at\u00e9 30 s":["Play up to 30 seconds","Escuchar hasta 30 segundos"],"Ouvir trecho novamente":["Play clip again","Volver a escuchar el fragmento"],"Ou\u00e7a uma m\u00fasica por alguns segundos antes de encerrar a sess\u00e3o.":["Listen to a track for a few seconds before ending the session.","Escucha una canci\u00f3n durante unos segundos antes de terminar la sesi\u00f3n."],"Ou\u00e7a uma m\u00fasica por alguns segundos para criar seu ranking.":["Listen to a track for a few seconds to build your ranking.","Escucha una canci\u00f3n durante unos segundos para crear tu clasificaci\u00f3n."],"PERCUSS\u00c3O":["PERCUSSION","PERCUSI\u00d3N"],"PNG, JPG, WebP ou SVG \u00b7 at\u00e9 4 MB. Recorte e centraliza\u00e7\u00e3o autom\u00e1ticos.":["PNG, JPG, WebP or SVG \u00b7 up to 4 MB. Cropped and centered automatically.","PNG, JPG, WebP o SVG \u00b7 hasta 4 MB. Recorte y centrado autom\u00e1ticos."],"PR\u00c9VIA VISUAL / SEM \u00c1UDIO":["VISUAL PREVIEW / NO AUDIO","VISTA PREVIA / SIN AUDIO"],"PR\u00c9VIA VISUAL \u00b7 TEMPO SIMULADO":["VISUAL PREVIEW \u00b7 SIMULATED TIME","VISTA PREVIA \u00b7 TIEMPO SIMULADO"],"Padr\u00e3o do navegador":["Browser default","Predeterminada del navegador"],"Padr\u00e3o do provedor":["Provider default","Predeterminado del proveedor"],"Parar trecho":["Stop clip","Detener fragmento"],"Parar voz e anima\u00e7\u00e3o de texto":["Stop voice and text animation","Detener la voz y la animaci\u00f3n del texto"],"Pareado com":["Paired with","Vinculado con"],"Parte com mais tempo acompanhado":["Section you listened to the most","Parte que m\u00e1s escuchaste"],"Parte do cat\u00e1logo est\u00e1 temporariamente limitada.":["Part of the catalog is temporarily limited.","Parte del cat\u00e1logo est\u00e1 limitada temporalmente."],"Pausado \u00b7 os efeitos voltam ao reproduzir":["Paused \u00b7 effects resume with playback","En pausa \u00b7 los efectos vuelven al reproducir"],"Pausar":["Pause","Pausar"],"Pedido cancelado.":["Request canceled.","Solicitud cancelada."],"Pedidos de descoberta enviam \u00e0 IA escolhida seus favoritos, exemplos de escuta, faixa atual, gostos, avalia\u00e7\u00f5es, corre\u00e7\u00f5es e um resumo do hist\u00f3rico de sugest\u00f5es. O cat\u00e1logo do Spotify confirma as faixas. As chaves ficam em mem\u00f3ria no Companion e ficam fora do backup.":["Discovery requests send your favorites, listening examples, current track, preferences, feedback, corrections and a summary of past suggestions to your selected AI. Tracks are checked against Spotify's catalog. API keys stay in Companion memory and are excluded from backups.","Al pedir descubrimientos, la IA elegida recibe tus favoritas, ejemplos de escucha, la canci\u00f3n actual, tus gustos, valoraciones, correcciones y un resumen de las sugerencias anteriores. Las canciones se verifican en el cat\u00e1logo de Spotify. Las claves quedan en la memoria de Companion y se excluyen de la copia."],"Pedindo recomenda\u00e7\u00f5es \u00e0 Companhia\u2026":["Asking Companion for recommendations\u2026","Pidiendo recomendaciones al asistente\u2026"],"Pedir acabamento \u00e0 IA":["Ask AI for styling ideas","Pedir ideas de estilo a la IA"],"Percuss\u00e3o":["Percussion","Percusi\u00f3n"],"Perfil importado.":["Profile imported.","Perfil importado."],"Personalidade":["Personality","Personalidad"],"Personalizar":["Customize","Personalizar"],"Personalizar ORBIT":["Customize ORBIT","Personalizar ORBIT"],"Personaliza\u00e7\u00e3o":["Customization","Personalizaci\u00f3n"],"Perto do gosto":["Familiar","Cerca de tus gustos"],"Picture-in-Picture do navegador":["Browser Picture-in-Picture","Imagen en imagen del navegador"],"Picture-in-Picture indispon\u00edvel nesta janela.":["Picture-in-Picture unavailable in this window.","Imagen en imagen no disponible en esta ventana."],"Piper e Kokoro falam em PT-BR usando a CPU. O cat\u00e1logo mostra a \u00faltima medi\u00e7\u00e3o.":["Piper and Kokoro speak Brazilian Portuguese using the CPU. The catalog shows the latest measurement.","Piper y Kokoro hablan portugu\u00e9s de Brasil usando la CPU. El cat\u00e1logo muestra la \u00faltima medici\u00f3n."],"Player e visualizadores":["Player and visualizers","Reproductor y visualizadores"],"Playlist excede o limite de confer\u00eancia":["Playlist exceeds the verification limit","La playlist supera el l\u00edmite de verificaci\u00f3n"],"Playlist privada salva na sua biblioteca.":["Private playlist saved to your library.","Playlist privada guardada en tu biblioteca."],"Playlists":["Playlists","Listas"],"Por que essa?":["Why this track?","\u00bfPor qu\u00e9 esta canci\u00f3n?"],"Porta respondeu. Senha necess\u00e1ria.":["Port responded. Password required.","El puerto respondi\u00f3. Se necesita una contrase\u00f1a."],"Portugu\u00eas":["Portuguese","Portugu\u00e9s"],"Posi\u00e7\u00e3o da m\u00fasica":["Track position","Posici\u00f3n de la canci\u00f3n"],"Precisa de aten\u00e7\u00e3o":["Needs attention","Requiere atenci\u00f3n"],"Prefer\u00eancia registrada no seu mapa.":["Preference saved to your map.","Se guard\u00f3 el gusto en tu mapa."],"Prefer\u00eancias do Spotify":["Spotify preferences","Preferencias de Spotify"],"Prefer\u00eancias do Spotify dispon\u00edveis na extens\u00e3o para PC.":["Spotify preferences are available in the desktop extension.","Las preferencias de Spotify est\u00e1n en la extensi\u00f3n de escritorio."],"Preparando resposta":["Preparing response","Preparando respuesta"],"Preparando voz":["Preparing voice","Preparando voz"],"Preparando\u2026":["Getting ready\u2026","Preparando\u2026"],"Procurando servi\u00e7os locais e verificando o Codex\u2026":["Looking for local services and checking Codex\u2026","Buscando servicios locales y comprobando Codex\u2026"],"Provedor local \u00b7 requer conex\u00e3o":["Local provider \u00b7 requires connection","Proveedor local \u00b7 requiere conexi\u00f3n"],"Provedores de IA e vozes locais.":["AI providers and local voices.","Proveedores de IA y voces locales."],"Pr\u00e9via do Spotify":["Spotify preview","Vista previa de Spotify"],"Pr\u00e9via local":["Local preview","Vista previa local"],"Pr\u00e9via local \u00b7 0.22.0":["Local preview \u00b7 0.22.0","Vista previa local \u00b7 0.22.0"],"Pr\u00f3xima faixa":["Next track","Siguiente canci\u00f3n"],"Pulada cedo":["Skipped early","Saltada pronto"],"Pular abertura":["Skip intro","Saltar introducci\u00f3n"],"Pular suspense \u2192":["Skip drumroll \u2192","Saltar suspense \u2192"],"P\u00e1gina inicial do ORBIT.":["ORBIT's start page.","P\u00e1gina inicial de ORBIT."],"Quadros da janela transparente":["Transparent window frame rate","Frecuencia de la ventana transparente"],"Qualidade do streaming":["Streaming quality","Calidad de reproducci\u00f3n"],"Qualidade dos downloads":["Download quality","Calidad de descarga"],"Qwen 0.5B ou 1.5B \u00b7 CPU x64 \u00b7 funciona offline depois de instalado":["Qwen 0.5B or 1.5B \u00b7 x64 CPU \u00b7 works offline after installation","Qwen 0.5B o 1.5B \u00b7 CPU x64 \u00b7 funciona sin conexi\u00f3n tras instalarlo"],"RAM e CPU aparecem depois de gerar uma amostra.":["RAM and CPU usage appear after you generate a sample.","El uso de RAM y CPU aparece despu\u00e9s de generar una muestra."],"Reagindo ao \u00e1udio do Windows":["Responding to Windows audio","Reaccionando al audio de Windows"],"Reagir a":["React to","Reaccionar a"],"Recentes":["Recent","Recientes"],"Recentes do Spotify":["Recently played on Spotify","Recientes de Spotify"],"Recomenda\u00e7\u00f5es do Spotify":["Spotify recommendations","Recomendaciones de Spotify"],"Recomenda\u00e7\u00f5es temporariamente indispon\u00edveis":["Recommendations temporarily unavailable","Recomendaciones no disponibles por el momento"],"Reconectar \u00e1udio":["Reconnect audio","Reconectar audio"],"Reduz a qualidade quando a conex\u00e3o oscila.":["Lowers the quality when the connection is unstable.","Reduce la calidad cuando la conexi\u00f3n es inestable."],"Reduz a resolu\u00e7\u00e3o e o detalhe dos efeitos. Desligue para ter mais nitidez.":["Lowers resolution and effect detail. Turn off for a sharper image.","Reduce la resoluci\u00f3n y el detalle de los efectos. Desact\u00edvalo para verlos con m\u00e1s nitidez."],"Reduzir mapa":["Collapse map","Reducir mapa"],"Registrei":["Saved","Guard\u00e9"],"Rejeitada":["Rejected","Rechazada"],"Relevo":["Terrain","Relieve"],"Remova um gosto antes de adicionar outro. O mapa guarda at\u00e9 12.":["Remove a preference before adding another. The map holds up to 12.","Elimina un gusto antes de a\u00f1adir otro. El mapa admite hasta 12."],"Remover":["Remove","Quitar"],"Remover arquivo":["Remove file","Eliminar archivo"],"Renovar":["Refresh","Actualizar"],"Repete a fila ou a faixa em reprodu\u00e7\u00e3o.":["Repeats the queue or the current track.","Repite la cola o la canci\u00f3n actual."],"Repeti\u00e7\u00e3o":["Repeat","Repetici\u00f3n"],"Representa\u00e7\u00e3o":["Avatar style","Estilo del avatar"],"Reproduzir":["Play","Reproducir"],"Reproduzir o trecho da sess\u00e3o":["Play session clip","Reproducir fragmento de la sesi\u00f3n"],"Reproduzir/Pausar":["Play/Pause","Reproducir/Pausar"],"Reprodu\u00e7\u00e3o sem intervalos":["Gapless playback","Reproducci\u00f3n sin pausas"],"Resolu\u00e7\u00e3o do visualizador":["Visualizer resolution","Resoluci\u00f3n del visualizador"],"Respondendo":["Replying","Respondiendo"],"Resposta ao som":["Audio response","Respuesta al sonido"],"Resposta pronta":["Response ready","Respuesta lista"],"Respostas da companhia":["Companion responses","Respuestas de la compa\u00f1\u00eda"],"Restaurar visual padr\u00e3o":["Restore default look","Restaurar apariencia predeterminada"],"Restaurar volume":["Restore volume","Restaurar volumen"],"Resultados da busca":["Search results","Resultados de b\u00fasqueda"],"Revela\u00e7\u00e3o":["Reveal","Revelaci\u00f3n"],"Revela\u00e7\u00e3o da sess\u00e3o":["Session reveal","Revelaci\u00f3n de la sesi\u00f3n"],"Rever abertura":["Replay opening","Repetir apertura"],"Rever \u00faltimo encerramento":["Revisit last reveal","Ver la \u00faltima revelaci\u00f3n"],"Rode Instalar-ORBIT.cmd para instalar a janela transparente.":["Run Instalar-ORBIT.cmd to install the transparent window.","Ejecuta Instalar-ORBIT.cmd para instalar la ventana transparente."],"Rode Instalar-ORBIT.cmd para preparar o \u00e1udio do Windows.":["Run Instalar-ORBIT.cmd to set up Windows audio.","Ejecuta Instalar-ORBIT.cmd para preparar el audio de Windows."],"Roteiro local \u00b7 demonstra\u00e7\u00e3o":["Local script \u00b7 demo","Guion local \u00b7 demostraci\u00f3n"],"R\u00e9":["D","Re"],"SESS\u00c3O ENCERRADA /":["SESSION ENDED /","SESI\u00d3N TERMINADA /"],"SEU \u00c1LBUM MAIS OUVIDO":["YOUR MOST PLAYED ALBUM","TU \u00c1LBUM M\u00c1S ESCUCHADO"],"SUA M\u00daSICA MAIS OUVIDA":["YOUR MOST PLAYED TRACK","TU CANCI\u00d3N M\u00c1S ESCUCHADA"],"SVG grande ou com conte\u00fado incompat\u00edvel.":["SVG too large or with unsupported content.","SVG demasiado grande o con contenido incompatible."],"SVG inv\u00e1lido.":["Invalid SVG.","SVG no v\u00e1lido."],"Sair da tela cheia":["Exit full screen","Salir de pantalla completa"],"Salva a posi\u00e7\u00e3o depois que voc\u00ea termina de arrastar.":["Saves the position after you finish dragging.","Guarda la posici\u00f3n al terminar de arrastrar."],"Salvar corre\u00e7\u00e3o":["Save correction","Guardar correcci\u00f3n"],"Salvar em playlist privada":["Save to a private playlist","Guardar en una lista privada"],"Salvar favoritas":["Save favorites","Guardar favoritas"],"Salve playlists ou \u00e1lbuns no Spotify para encontr\u00e1-los aqui.":["Save playlists or albums in Spotify to find them here.","Guarda listas o \u00e1lbumes en Spotify para verlos aqu\u00ed."],"Satisfeito":["Satisfied","Satisfecho"],"Sa\u00edda do Windows sem som":["No sound from the Windows output","La salida de Windows no emite sonido"],"Sa\u00edda padr\u00e3o sem som. Toque uma m\u00fasica no PC e confira a sa\u00edda do Spotify.":["No sound from the default output. Play music on the PC and check Spotify's output device.","La salida predeterminada no emite sonido. Reproduce m\u00fasica en la PC y comprueba la salida de Spotify."],"Se o CLI ou o login estiverem faltando, o ORBIT prepara e abre o login no navegador.":["If the CLI or sign-in is missing, ORBIT prepares it and opens sign-in in the browser.","Si falta el CLI o el inicio de sesi\u00f3n, ORBIT lo prepara y abre el acceso en el navegador."],"Se o feed ainda estiver carregando, tente novamente. \u201cIn\u00edcio do Spotify\u201d abre a vers\u00e3o nativa.":["If the feed is still loading, try again. \u201cSpotify Home\u201d opens the native view.","Si el inicio sigue cargando, int\u00e9ntalo otra vez. \u00abInicio de Spotify\u00bb abre la vista original."],"Segundos por volta":["Seconds per rotation","Segundos por vuelta"],"Segundos por volta do CD e do vinil.":["Seconds per rotation for CD and vinyl.","Segundos por vuelta del CD y del vinilo."],"Seleciona a parte da m\u00fasica que ganha destaque.":["Select which part of the music drives the effects.","Elige qu\u00e9 parte de la m\u00fasica controla los efectos."],"Selecionado \u00b7 configurar":["Selected \u00b7 set up","Seleccionado \u00b7 configurar"],"Selecione a faixa certa.":["Select the right track.","Selecciona el tema correcto."],"Sem conex\u00e3o, o player, a personaliza\u00e7\u00e3o, as sess\u00f5es e os efeitos continuam dispon\u00edveis.":["Playback, customization, sessions and effects also work offline.","La reproducci\u00f3n, la personalizaci\u00f3n, las sesiones y los efectos tambi\u00e9n funcionan sin conexi\u00f3n a Companion."],"Sem perdas":["Lossless","Sin p\u00e9rdida"],"Sem sinal de \u00e1udio para esta faixa":["No audio signal for this track","No hay se\u00f1al de audio para esta canci\u00f3n"],"Sem t\u00edtulo":["Untitled","Sin t\u00edtulo"],"Sem \u00e1lbum":["No album","Sin \u00e1lbum"],"Senha do servidor detectado":["Detected server password","Contrase\u00f1a del servidor detectado"],"Sensibilidade":["Sensitivity","Sensibilidad"],"Servidor local":["Local server","Servidor local"],"Servidor local dispon\u00edvel":["Local server available","Servidor local disponible"],"Servidor local n\u00e3o detectado":["Local server not detected","No se detect\u00f3 el servidor local"],"Servi\u00e7o local desconectado":["Local service disconnected","Servicio local desconectado"],"Servi\u00e7o pareado. Confira a IA em Conex\u00f5es.":["Service paired. Check your AI in Connections.","Servicio vinculado. Comprueba la IA en Conexiones."],"Servi\u00e7os dispon\u00edveis":["Available services","Servicios disponibles"],"Sess\u00e3o":["Session","Sesi\u00f3n"],"Sess\u00e3o em curso":["Session in progress","Sesi\u00f3n en curso"],"Sess\u00e3o encerrada":["Session ended","Sesi\u00f3n terminada"],"Sess\u00e3o \u00b7":["Session \u00b7","Sesi\u00f3n \u00b7"],"Seu navegador n\u00e3o conseguiu salvar as prefer\u00eancias.":["Your browser could not save the preferences.","El navegador no pudo guardar los ajustes."],"Seu navegador n\u00e3o conseguiu salvar o mapa. As altera\u00e7\u00f5es valem nesta abertura.":["Your browser could not save the map. Changes apply until you close ORBIT.","El navegador no pudo guardar el mapa. Los cambios se aplican hasta que cierres ORBIT."],"Seu navegador n\u00e3o oferece prepara\u00e7\u00e3o de imagem.":["This browser cannot process images.","El navegador no puede preparar la imagen."],"Seu ranking aparece conforme voc\u00ea ouve.":["Your ranking appears as you listen.","La clasificaci\u00f3n aparece a medida que escuchas."],"Seus gostos":["Your tastes","Tus gustos"],"Si":["B","Si"],"Silenciar":["Mute","Silenciar"],"Sinapses":["Synapses","Sinapsis"],"Sintetizador original do ORBIT":["ORBIT's original synthesizer","Sintetizador original de ORBIT"],"Si\u266d":["B\u266d","Si\u266d"],"Sobrep\u00f5e o fim de uma faixa ao come\u00e7o da pr\u00f3xima.":["Overlaps the end of one track with the start of the next.","Superpone el final de una canci\u00f3n con el inicio de la siguiente."],"Sol":["G","Sol"],"Som da revela\u00e7\u00e3o":["Reveal sound","Sonido de la revelaci\u00f3n"],"Som de prepara\u00e7\u00e3o ao encerrar uma sess\u00e3o.":["Drumroll sound at the end of a session.","Sonido del redoble al terminar la sesi\u00f3n."],"Somente texto":["Text only","Solo texto"],"Sons gerados pelo ORBIT, com op\u00e7\u00e3o de importar um efeito curto.":["Sounds made by ORBIT, with an option to import a short effect.","Sonidos generados por ORBIT, con opci\u00f3n de importar un efecto breve."],"Spotify API indispon\u00edvel.":["Spotify API unavailable.","API de Spotify no disponible."],"Spotify HTTP":["Spotify HTTP","Spotify HTTP"],"Sua biblioteca":["Your library","Tu biblioteca"],"Sua biblioteca est\u00e1 vazia":["Your library is empty","Tu biblioteca est\u00e1 vac\u00eda"],"Sua favorita, pelo tempo de reprodu\u00e7\u00e3o acompanhado.":["Your favorite based on the time you listened.","Tu favorita seg\u00fan el tiempo de escucha registrado."],"Sua m\u00fasica na pr\u00e9via":["Your music in the preview","Tu m\u00fasica en la vista previa"],"Sua sess\u00e3o, em uma m\u00fasica.":["Your session in one song.","Tu sesi\u00f3n en una canci\u00f3n."],"Suas playlists":["Your playlists","Tus listas"],"Suas playlists salvas no Spotify aparecem aqui.":["Your saved Spotify playlists will appear here.","Aqu\u00ed aparecer\u00e1n tus listas guardadas en Spotify."],"Suas pr\u00f3ximas visitas ficam aqui":["Your visits will appear here","Tus visitas aparecer\u00e1n aqu\u00ed"],"Suas tr\u00eas favoritas est\u00e3o no mapa.":["Your three favorites are on the map.","Tus tres favoritas est\u00e1n en el mapa."],"Suavizar rea\u00e7\u00e3o":["Smooth response","Suavizar respuesta"],"Substituir o perfil, o hist\u00f3rico e as descobertas locais pelo arquivo escolhido?":["Replace your local profile, history and discoveries with the selected file?","\u00bfSustituir el perfil, el historial y los descubrimientos locales por el archivo elegido?"],"Substituir perfil":["Replace profile","Sustituir perfil"],"Sugest\u00e3o:":["Suggestion:","Sugerencia:"],"Sugest\u00f5es sem correspond\u00eancia ficaram de fora.":["Suggestions with no match were skipped.","Se omitieron las sugerencias sin coincidencias."],"Sugira cores e acabamento para o s\u00edmbolo de abertura.":["Suggest colors and styling for the opening symbol.","Sugiere colores y un acabado para el s\u00edmbolo de apertura."],"Superior direita":["Top right","Arriba a la derecha"],"Superior direito":["Top right","Arriba a la derecha"],"Superior esquerda":["Top left","Arriba a la izquierda"],"Superior esquerdo":["Top left","Arriba a la izquierda"],"S\u00edmbolo":["Symbol","S\u00edmbolo"],"S\u00edmbolo preparado. Use Rever abertura para conferir.":["Symbol ready. Use Replay opening to see it.","S\u00edmbolo listo. Usa Repetir apertura para verlo."],"S\u00edmbolo preparado: transpar\u00eancia recortada, centraliza\u00e7\u00e3o e convers\u00e3o para PNG.":["Symbol ready: cropped, centered and converted to PNG.","S\u00edmbolo listo: recortado, centrado y convertido en PNG."],"S\u00edntese local em PT-BR. Dora, Alex e Santa compartilham o mesmo modelo. Requer mais espa\u00e7o e pode demorar mais na CPU.":["Local Brazilian Portuguese speech. Dora, Alex and Santa share the same model. It needs more storage and can take longer on a CPU.","S\u00edntesis local en portugu\u00e9s de Brasil. Dora, Alex y Santa comparten el mismo modelo. Requiere m\u00e1s espacio y puede tardar m\u00e1s en la CPU."],"S\u00edntese local em PT-BR. Uma voz por modelo. Melhor ponto de partida para PCs modestos.":["Local Brazilian Portuguese speech. One voice per model. A good starting point for lower-spec PCs.","S\u00edntesis local en portugu\u00e9s de Brasil. Una voz por modelo. Adecuado para equipos de potencia modesta."],"S\u00f3 texto":["Text only","Solo texto"],"TOCANDO AGORA":["NOW PLAYING","SONANDO AHORA"],"Tamanho inicial":["Starting size","Tama\u00f1o inicial"],"Tamb\u00e9m muda o desenho na janela flutuante.":["Also changes the visualizer in the floating window.","Tambi\u00e9n cambia el visualizador en la ventana flotante."],"Tela ao abrir":["Opening screen","Pantalla al abrir"],"Tela cheia":["Full screen","Pantalla completa"],"Tempo acompanhado":["Listening time","Tiempo de escucha"],"Tempo de prepara\u00e7\u00e3o":["Build-up time","Tiempo de preparaci\u00f3n"],"Tentar novamente":["Try again","Volver a intentar"],"Tente novamente.":["Try again.","Vuelve a intentarlo."],"Tente outro nome de m\u00fasica, artista, \u00e1lbum ou playlist.":["Try a different track, artist, album or playlist name.","Prueba otro nombre de canci\u00f3n, artista, \u00e1lbum o lista."],"Tente outro nome ou carregue mais itens.":["Try another name or load more items.","Prueba otro nombre o carga m\u00e1s elementos."],"Tipo de janela":["Window type","Tipo de ventana"],"Tipo de prefer\u00eancia":["Preference type","Tipo de preferencia"],"Tipo de resultado":["Result type","Tipo de resultado"],"Toca a prepara\u00e7\u00e3o no fim da sess\u00e3o.":["Plays a drumroll when the session ends.","Reproduce un redoble al terminar la sesi\u00f3n."],"Tocando":["Playing","Reproduciendo"],"Tocando agora":["Now playing","Sonando ahora"],"Tocar":["Play","Reproducir"],"Tocar o trecho ao revelar":["Play clip on reveal","Reproducir el fragmento al revelar"],"Todos":["All","Todos"],"Todos os itens dispon\u00edveis foram carregados.":["All available items have loaded.","Se cargaron todos los elementos disponibles."],"Tom da voz":["Voice pitch","Tono de voz"],"Tom dos beeps":["Beep pitch","Tono de los beeps"],"Toque uma m\u00fasica do cat\u00e1logo do Spotify para estudar a faixa.":["Play a track from the Spotify catalog to study it.","Reproduce una canci\u00f3n del cat\u00e1logo de Spotify para analizarla."],"Transi\u00e7\u00e3o gradual":["Crossfade","Fundido entre canciones"],"Transi\u00e7\u00f5es e som":["Transitions and sound","Transiciones y sonido"],"Transparente \u00b7 Windows":["Transparent \u00b7 Windows","Transparente \u00b7 Windows"],"Trecho marcado a partir de":["Clip marked starting at","Fragmento marcado a partir de"],"Trecho marcado por voc\u00ea":["Clip marked by you","Fragmento marcado por ti"],"Trecho sugerido":["Suggested clip","Fragmento sugerido"],"Tudo":["All","Todo"],"Um limite menor reduz o trabalho do Windows.":["A lower limit reduces the workload on Windows.","Un l\u00edmite m\u00e1s bajo reduce la carga en Windows."],"Uma descoberta confirmada e adicionada ao mapa.":["One discovery verified and added to the map.","Se verific\u00f3 un descubrimiento y se a\u00f1adi\u00f3 al mapa."],"Usa a API da Anthropic com a sua chave.":["Uses Anthropic's API with your key.","Usa la API de Anthropic con tu clave."],"Usa a API do Google com a sua chave.":["Uses Google's API with your key.","Usa la API de Google con tu clave."],"Usa a conta ChatGPT conectada no Codex CLI.":["Uses the ChatGPT account connected in Codex CLI.","Usa la cuenta de ChatGPT conectada en Codex CLI."],"Usa os dados dispon\u00edveis da faixa quando a captura de som n\u00e3o est\u00e1 ativa.":["Uses available track data when audio capture is inactive.","Usa los datos disponibles de la canci\u00f3n cuando la captura de audio est\u00e1 inactiva."],"Usa transi\u00e7\u00f5es autom\u00e1ticas nas playlists compat\u00edveis.":["Uses automatic transitions in compatible playlists.","Usa transiciones autom\u00e1ticas en listas compatibles."],"Usa um servidor OpenCode v2 neste PC.":["Uses an OpenCode v2 server on this PC.","Usa un servidor OpenCode v2 en este PC."],"Usado quando n\u00e3o h\u00e1 posi\u00e7\u00e3o salva.":["Used when there is no saved position.","Se usa cuando no hay una posici\u00f3n guardada."],"Usar an\u00e1lise do Spotify":["Use Spotify analysis","Usar an\u00e1lisis de Spotify"],"Usar cores da capa":["Use cover colors","Usar colores de la portada"],"Usar esta IA":["Use this AI","Usar esta IA"],"Usar sugest\u00e3o":["Use suggestion","Usar sugerencia"],"Usar voz":["Use voice","Usar voz"],"Usar \u00e1udio do Windows":["Use Windows audio","Usar audio de Windows"],"Use Abrir no navegador para ver a janela flutuante.":["Choose Open in browser to see the floating window.","Elige Abrir en el navegador para ver la ventana flotante."],"Use Modo leve ou desligue Anima\u00e7\u00e3o no Player. A abertura respeita movimento reduzido do sistema.":["Use Lite mode or turn off Animation in the player. The opening respects your system's reduced motion setting.","Usa el Modo ligero o desactiva la animaci\u00f3n en el reproductor. La apertura respeta el movimiento reducido del sistema."],"Use a chave da sua conta. Ela fica na mem\u00f3ria do Companion e a cota \u00e9 do provedor.":["Use your account key. It stays in Companion memory and the provider sets your quota.","Usa la clave de tu cuenta. Queda en la memoria de Companion y la cuota depende del proveedor."],"Use apenas com a idade exigida pela OpenAI no seu pa\u00eds. Menores de 18 precisam de autoriza\u00e7\u00e3o do respons\u00e1vel.":["Follow OpenAI's minimum age rules for your country. Users under 18 need permission from a parent or guardian.","Respeta la edad m\u00ednima de OpenAI en tu pa\u00eds. Los menores de 18 a\u00f1os necesitan autorizaci\u00f3n de su responsable."],"Use as prefer\u00eancias do Spotify para esta op\u00e7\u00e3o.":["Use Spotify settings for this option.","Usa los ajustes de Spotify para esta opci\u00f3n."],"Use um efeito de \u00e1udio de at\u00e9 1 MB.":["Choose an audio effect up to 1 MB.","Elige un efecto de audio de hasta 1 MB."],"Use uma imagem de at\u00e9 4 MB.":["Use an image up to 4 MB.","Usa una imagen de hasta 4 MB."],"Vale para o visualizador e a janela flutuante do ORBIT.":["Applies to the visualizer and ORBIT's floating window.","Se aplica al visualizador y a la ventana flotante de ORBIT."],"Velocidade":["Speed","Velocidad"],"Velocidade da fala":["Speech speed","Velocidad del habla"],"Velocidade da voz baixada":["Downloaded voice speed","Velocidad de la voz descargada"],"Velocidade do disco":["Disc speed","Velocidad del disco"],"Ver biblioteca":["View library","Ver biblioteca"],"Ver exemplo fict\u00edcio":["See a demo","Ver un ejemplo"],"Ver ou editar corre\u00e7\u00e3o":["View or edit correction","Ver o editar correcci\u00f3n"],"Ver se\u00e7\u00e3o no Spotify":["View section in Spotify","Ver secci\u00f3n en Spotify"],"Ver termos do provedor":["View provider terms","Ver condiciones del proveedor"],"Ver tudo":["See all","Ver todo"],"Vinil":["Vinyl","Vinilo"],"Vistas no ORBIT":["Viewed in ORBIT","Vistas en ORBIT"],"Visual padr\u00e3o restaurado. Sua sess\u00e3o foi mantida.":["Default look restored. Your session was kept.","Apariencia predeterminada restaurada. Tu sesi\u00f3n se conserv\u00f3."],"Visualizador":["Visualizer","Visualizador"],"Visualizador da sa\u00edda do Windows":["Windows audio visualizer","Visualizador de audio de Windows"],"Visualizador de \u00e1udio do ORBIT":["ORBIT audio visualizer","Visualizador de audio de ORBIT"],"Visualizador flutuante do ORBIT":["ORBIT floating visualizer","Visualizador flotante de ORBIT"],"Visualizador sobre os apps":["Visualizer over other apps","Visualizador sobre otras aplicaciones"],"Voltar":["Back","Atr\u00e1s"],"Voltar ao Spotify":["Back to Spotify","Volver a Spotify"],"Voltar ao Spotify (Esc)":["Back to Spotify (Esc)","Volver a Spotify (Esc)"],"Voltar \u00e0 p\u00e1gina anterior":["Back to previous page","Volver a la p\u00e1gina anterior"],"Volume da bateria":["Drumroll volume","Volumen del redoble"],"Volume da companhia":["Companion volume","Volumen de la compa\u00f1\u00eda"],"Volume da m\u00fasica":["Music volume","Volumen de la m\u00fasica"],"Volume da revela\u00e7\u00e3o":["Reveal volume","Volumen de la revelaci\u00f3n"],"Volume da voz":["Voice volume","Volumen de la voz"],"Voz Piper":["Piper voice","Voz de Piper"],"Voz baixada selecionada:":["Selected downloaded voice:","Voz descargada seleccionada:"],"Voz baixada \u00b7 Piper ou Kokoro":["Downloaded voice \u00b7 Piper or Kokoro","Voz descargada \u00b7 Piper o Kokoro"],"Voz dispon\u00edvel":["Available voice","Voz disponible"],"Voz do navegador":["Browser voice","Voz del navegador"],"Voz do navegador + texto":["Browser voice + text","Voz del navegador + texto"],"Voz do sistema":["System voice","Voz del sistema"],"Voz do sistema e motores de voz locais.":["Applies to system and local voices.","Se aplica a las voces del sistema y a las locales."],"Voz e beeps.":["Voice and beeps.","Voz y beeps."],"Voz indispon\u00edvel.":["Voice unavailable.","Voz no disponible."],"Voz instalada":["Installed voice","Voz instalada"],"Voz local baixada":["Downloaded local voice","Voz local descargada"],"Voz pronta. Use \u201cOuvir amostra\u201d ou \u201cUsar voz\u201d.":["Voice ready. Select \u201cPlay sample\u201d or \u201cUse voice\u201d.","Voz lista. Selecciona \u00abEscuchar muestra\u00bb o \u00abUsar voz\u00bb."],"Voz selecionada para a Companhia.":["Voice selected for Companion.","Voz seleccionada para el asistente."],"Vozes baix\u00e1veis":["Downloadable voices","Voces descargables"],"Vozes carregadas. O download s\u00f3 come\u00e7a quando voc\u00ea pedir.":["Voices loaded. Downloads start when you request them.","Voces cargadas. La descarga empieza cuando la solicitas."],"Vozes locais":["Local voices","Voces locales"],"Vozes para baixar":["Voices to download","Voces para descargar"],"Zona de conforto":["Comfort zone","Zona de confort"],"Zoom do mapa":["Map zoom","Zoom del mapa"],"[ORBIT] Spicetify n\u00e3o ficou pronto em 30 segundos.":["[ORBIT] Spicetify was not ready within 30 seconds.","[ORBIT] Spicetify no estuvo listo en 30 segundos."],"a que voc\u00ea escolher":["whichever one you choose","la que t\u00fa elijas"],"arquivos nesta abertura":["files opened this time","archivos abiertos esta vez"],"artista":["artist","artista"],"artistas":["artists","artistas"],"at\u00e9 gerar":["to generate","para generar"],"da sele\u00e7\u00e3o":["from the selection","de la selecci\u00f3n"],"de CPU (":["CPU usage (","de CPU ("],"de \u00e1udio.":["of audio.","de audio."],"descobertas confirmadas e adicionadas ao mapa.":["discoveries verified and added to the map.","descubrimientos verificados y a\u00f1adidos al mapa."],"descobertas \u00e0 fila.":["discoveries to the queue.","descubrimientos a la cola."],"e escolha o provedor no menu que abrir. A instala\u00e7\u00e3o atual pareia o Spotify automaticamente. Se precisar, use o c\u00f3digo do menu.":["and choose a provider in the menu. The installer pairs Spotify automatically. Use the menu code if needed.","y elige el proveedor en el men\u00fa. El instalador vincula Spotify autom\u00e1ticamente. Si hace falta, usa el c\u00f3digo del men\u00fa."],"faixa":["track","tema"],"faixa adicionada \u00e0 fila.":["track added to queue.","tema a\u00f1adido a la cola."],"faixa no perfil de escuta.":["track in your listening profile.","tema en tu perfil de escucha."],"faixas":["tracks","temas"],"faixas adicionadas \u00e0 fila.":["tracks added to queue.","temas a\u00f1adidos a la cola."],"faixas no hist\u00f3rico.":["tracks in history.","temas en el historial."],"faixas no perfil de escuta.":["tracks in your listening profile.","temas en tu perfil de escucha."],"favoritas \u00b7":["favorites \u00b7","favoritas \u00b7"],"modelos dispon\u00edveis nesta conta.":["models available for this account.","modelos disponibles en esta cuenta."],"m\u00fasica":["track","canci\u00f3n"],"m\u00fasica encontrada":["track found","canci\u00f3n encontrada"],"m\u00fasicas":["tracks","canciones"],"m\u00fasicas carregadas":["tracks loaded","canciones cargadas"],"m\u00fasicas encontradas":["tracks found","canciones encontradas"],"m\u00fasicas locais":["local tracks","canciones locales"],"nesta sess\u00e3o \u00b7":["this session \u00b7","en esta sesi\u00f3n \u00b7"],"no hist\u00f3rico":["in history","en el historial"],"no perfil.":["in the profile.","en el perfil."],"n\u00facleos em m\u00e9dia),":["cores on average),","n\u00facleos de media),"],"para o modelo, mais o motor CPU. Usa at\u00e9 dois threads na CPU. A RAM varia com o contexto e o modelo.":["for the model, plus the CPU engine. Uses up to two CPU threads. RAM use depends on the context and model.","para el modelo, m\u00e1s el motor de CPU. Usa hasta dos hilos de CPU. La RAM var\u00eda seg\u00fan el contexto y el modelo."],"selecionado. Teste em Companhia.":["selected. Test it in Companion.","seleccionado. Pru\u00e9balo en Asistente."],"tempos por compasso":["beats per bar","tiempos por comp\u00e1s"],"\u00b7 Graves precisam do \u00e1udio ao vivo":["\u00b7 Bass needs live audio","\u00b7 Los graves necesitan audio en vivo"],"\u00b7 Letra sem marca\u00e7\u00e3o de tempo":["\u00b7 Unsynced lyrics","\u00b7 Letra sin sincronizar"],"\u00b7 Letra sincronizada":["\u00b7 Synced lyrics","\u00b7 Letra sincronizada"],"\u00b7 brilho":["\u00b7 glow","\u00b7 brillo"],"\u00b7 conectado":["\u00b7 connected","\u00b7 conectado"],"\u00b7 indispon\u00edvel":["\u00b7 unavailable","\u00b7 no disponible"],"\u00b7 usado nesta abertura":["\u00b7 used in this session","\u00b7 usado en esta sesi\u00f3n"],"\u00b7 usando an\u00e1lise da faixa":["\u00b7 using track analysis","\u00b7 usando an\u00e1lisis de la canci\u00f3n"],"\u00c1UDIO LOCAL / PAUSADO":["LOCAL AUDIO / PAUSED","AUDIO LOCAL / EN PAUSA"],"\u00c1UDIO LOCAL / TOCANDO":["LOCAL AUDIO / PLAYING","AUDIO LOCAL / SONANDO"],"\u00c1lbum":["Album","\u00c1lbum"],"\u00c1lbum mais ouvido":["Most played album","\u00c1lbum m\u00e1s escuchado"],"\u00c1lbuns":["Albums","\u00c1lbumes"],"\u00c1lbuns e singles":["Albums and singles","\u00c1lbumes y sencillos"],"\u00c1udio":["Audio","Audio"],"\u00c1udio do ORBIT offline. Abra Ativar-Audio.cmd e tente reconectar.":["ORBIT audio is offline. Open Ativar-Audio.cmd and try reconnecting.","El audio de ORBIT est\u00e1 desconectado. Abre Ativar-Audio.cmd e intenta reconectarlo."],"\u00c1udio do Windows":["Windows audio","Audio de Windows"],"\u00c1udio local \u00b7 sinal ao vivo":["Local audio \u00b7 live signal","Audio local \u00b7 se\u00f1al en vivo"],"\u00c1udio mono":["Mono audio","Audio mono"],"\u00c1udio personalizado indispon\u00edvel neste navegador.":["Custom audio is unavailable in this browser.","El audio personalizado no est\u00e1 disponible en este navegador."],"\u00c1udios e capas ficam neste navegador. Os arquivos de \u00e1udio precisam ser escolhidos de novo ap\u00f3s fechar a p\u00e1gina.":["Audio and artwork stay in this browser. After closing the page, you'll need to select the audio files again.","El audio y las portadas quedan en este navegador. Al cerrar la p\u00e1gina tendr\u00e1s que volver a elegir los archivos de audio."],"\u00d3rbitas":["Orbits","\u00d3rbitas"],"\u00daltimo uso: pico de":["Last use: peak of","\u00daltimo uso: pico de"],"\u00e1lbum":["album","\u00e1lbum"],"\u00e1lbuns":["albums","\u00e1lbumes"],"Explorar":["Explore","Explorar"],"Ouvir":["Listen","Escuchar"],"Boa madrugada":["Good late night","Buenas madrugadas"],"Bom dia":["Good morning","Buenos d\u00edas"],"Boa tarde":["Good afternoon","Buenas tardes"],"Boa noite":["Good evening","Buenas noches"],"Nada tocando agora":["Nothing playing","Nada sonando"],"Toque algo no Spotify ou abra uma playlist abaixo.":["Play something on Spotify or open a playlist below.","Reproduce algo en Spotify o abre una playlist abajo."],"Atividade de escuta":["Listening activity","Actividad de escucha"],"\u00daltimos 28 dias":["Last 28 days","\u00daltimos 28 d\u00edas"],"Menos":["Less","Menos"],"Mais":["More","M\u00e1s"],"Apagar atividade":["Erase activity","Borrar actividad"],"Apagar o hist\u00f3rico de atividade deste dispositivo?":["Erase the activity history on this device?","\u00bfBorrar el historial de actividad de este dispositivo?"],"Apagar":["Erase","Borrar"],"Atividade apagada neste dispositivo.":["Activity erased on this device.","Actividad borrada en este dispositivo."],"Esta semana":["This week","Esta semana"],"Dias com escuta":["Days listening","D\u00edas con escucha"],"nos \u00faltimos 28 dias":["in the last 28 days","en los \u00faltimos 28 d\u00edas"],"em rela\u00e7\u00e3o \u00e0 semana anterior":["vs. previous week","respecto a la semana anterior"],"Ainda sem semana anterior para comparar":["No previous week to compare yet","A\u00fan sin semana anterior para comparar"],"Gostos registrados no mapa neural":["Tastes saved in the neural map","Gustos guardados en el mapa neural"],"Adicione gostos no Mapa neural e eles aparecem aqui.":["Add tastes in the Neural map and they show up here.","A\u00f1ade gustos en el Mapa neural y aparecer\u00e1n aqu\u00ed."],"evitar":["avoid","evitar"],"Pe\u00e7a uma m\u00fasica ou conte o que quer ouvir.":["Ask for a song or tell me what you want to hear.","Pide una canci\u00f3n o cu\u00e9ntame qu\u00e9 quieres escuchar."],"Conversar":["Chat","Conversar"],"sem escuta registrada":["no listening recorded","sin escucha registrada"],"Atividade dos \u00faltimos 28 dias: ":["Activity in the last 28 days: ","Actividad de los \u00faltimos 28 d\u00edas: "]," dia com escuta":[" day with listening"," d\u00eda con escucha"]," dias com escuta":[" days with listening"," d\u00edas con escucha"],"O mapa se preenche conforme voc\u00ea ouve m\u00fasica com o ORBIT aberto. O registro come\u00e7a nesta vers\u00e3o e fica s\u00f3 neste dispositivo.":["The map fills in as you listen with ORBIT open. Tracking starts in this version and stays on this device only.","El mapa se llena mientras escuchas con ORBIT abierto. El registro empieza en esta versi\u00f3n y queda solo en este dispositivo."],"Abra o ORBIT no Spotify para registrar sua atividade. A pr\u00e9via n\u00e3o guarda esse hist\u00f3rico.":["Open ORBIT inside Spotify to record your activity. The preview does not keep this history.","Abre ORBIT en Spotify para registrar tu actividad. La vista previa no guarda este historial."],"Escolha a superf\u00edcie, a cor de destaque e o espa\u00e7amento dos blocos.":["Choose the surface, accent color and block spacing.","Elige la superficie, el color de acento y el espaciado de los bloques."],"Superf\u00edcie":["Surface","Superficie"],"Grafite":["Graphite","Grafito"],"Tinta":["Ink","Tinta"],"Cobre":["Copper","Cobre"],"Vidro":["Glass","Vidrio"],"Vidro usa desfoque e s\u00f3 aparece com o Modo leve desligado. Com ele ligado, a superf\u00edcie vira Tinta s\u00f3lida.":["Glass uses blur and only shows with Lite mode off. With it on, the surface becomes solid Ink.","Vidrio usa desenfoque y solo aparece con el Modo ligero apagado. Con \u00e9l encendido, la superficie pasa a Tinta s\u00f3lida."],"Cor de destaque":["Accent color","Color de acento"],"Escolher uma cor desliga a paleta autom\u00e1tica da capa.":["Picking a color turns off the automatic cover palette.","Elegir un color desactiva la paleta autom\u00e1tica de la portada."],"Densidade":["Density","Densidad"],"Relaxada":["Relaxed","Relajada"],"Padr\u00e3o":["Standard","Est\u00e1ndar"],"Raio dos cantos":["Corner radius","Radio de las esquinas"],"Retos":["Square","Rectas"],"Arredondados":["Rounded","Redondeadas"],"An\u00e9is de foco em destaque":["Bold focus rings","Anillos de foco destacados"],"Modo leve (sem desfoque e brilho externo)":["Lite mode (no blur or outer glow)","Modo ligero (sin desenfoque ni brillo externo)"],"Cor azul":["Blue","Azul"],"Cor verde":["Green","Verde"],"Cor amarelo":["Yellow","Amarillo"],"Cor laranja":["Orange","Naranja"],"Cor vermelho":["Red","Rojo"],"Cor coral":["Coral","Coral"],"Cor roxo":["Purple","Morado"],"Cor ciano":["Cyan","Cian"],"Categorias de apar\u00eancia":["Appearance categories","Categor\u00edas de apariencia"],"Interface":["Interface","Interfaz"],"Telas":["Screens","Pantallas"],"Temas":["Themes","Temas"],"Escolha uma base e ajuste cada cor abaixo.":["Choose a base theme and adjust each color below.","Elige un tema base y ajusta cada color abajo."],"Paleta da interface":["Interface palette","Paleta de la interfaz"],"Cores da capa no visualizador":["Cover colors in the visualizer","Colores de la portada en el visualizador"],"Layout e tipografia":["Layout and typography","Dise\u00f1o y tipograf\u00eda"],"Experimentar s\u00edmbolo do ORBIT":["Try the ORBIT mark","Probar el s\u00edmbolo de ORBIT"],"Mudar s\u00edmbolo do ORBIT":["Change the ORBIT mark","Cambiar el s\u00edmbolo de ORBIT"],"Clique no s\u00edmbolo para experimentar o quique.":["Click the mark to try the bounce.","Pulsa el s\u00edmbolo para probar el rebote."],"Formas na rota\u00e7\u00e3o":["Shapes in rotation","Formas en rotaci\u00f3n"],"Formas do s\u00edmbolo":["Mark shapes","Formas del s\u00edmbolo"],"Marque as formas que entram na sequ\u00eancia ou no sorteio.":["Pick the shapes included in sequential or random rotation.","Marca las formas que entran en la secuencia o en la selecci\u00f3n aleatoria."],"Importar imagem para o s\u00edmbolo":["Import an image for the mark","Importar una imagen para el s\u00edmbolo"],"Remover imagem do s\u00edmbolo":["Remove mark image","Quitar la imagen del s\u00edmbolo"],"Papel de parede":["Wallpaper","Fondo de pantalla"],"Escolher imagem de fundo":["Choose background image","Elegir imagen de fondo"],"Remover fundo":["Remove background","Quitar fondo"],"Uma linha de cada vez":["One line at a time","Una l\u00ednea a la vez"],"A faixa ganha vida":["The track comes to life","La pista cobra vida"],"Visualizador e Companhia":["Visualizer and Companion","Visualizador y Compa\u00f1\u00eda"],"Ajustar visualizador":["Customize visualizer","Ajustar visualizador"],"Ajustar avatar":["Customize avatar","Ajustar avatar"],"Abertura e revela\u00e7\u00e3o":["Intro and reveal","Inicio y revelaci\u00f3n"],"Ajustar cometa":["Customize comet","Ajustar cometa"],"CSS e temas salvos":["CSS and saved themes","CSS y temas guardados"],"CSS personalizado":["Custom CSS","CSS personalizado"],"Escreva regras para as telas do ORBIT. Use Alt + Shift + Backspace para desligar o CSS se uma regra esconder os controles.":["Write rules for ORBIT screens. Press Alt + Shift + Backspace to turn off CSS if a rule hides the controls.","Escribe reglas para las pantallas de ORBIT. Pulsa Alt + Shift + Retroceso para desactivar el CSS si una regla oculta los controles."],"Aplicar CSS":["Apply CSS","Aplicar CSS"],"CSS ativo":["Enable CSS","Activar CSS"],"Exportar e restaurar":["Export and restore","Exportar y restaurar"],"Salve seu visual em JSON para usar em outra instala\u00e7\u00e3o.":["Save your appearance as JSON to use on another installation.","Guarda tu apariencia en JSON para usarla en otra instalaci\u00f3n."],"Exportar apar\u00eancia":["Export appearance","Exportar apariencia"],"Importar apar\u00eancia":["Import appearance","Importar apariencia"],"Restaurar apar\u00eancia":["Reset appearance","Restaurar apariencia"],"Abrir configura\u00e7\u00f5es de apar\u00eancia":["Open appearance settings","Abrir ajustes de apariencia"],"Planeta":["Planet","Planeta"],"Eclipse":["Eclipse","Eclipse"],"Gel iridescente":["Iridescent gel","Gel iridiscente"],"Espectro":["Spectrum","Espectro"],"Erup\u00e7\u00e3o solar":["Solar flare","Erupci\u00f3n solar"],"Halo cromado":["Chrome halo","Halo cromado"],"Cristal":["Crystal","Cristal"],"P\u00e9rola":["Pearl","Perla"],"V\u00f3rtice":["Vortex","V\u00f3rtice"],"Prisma":["Prism","Prisma"],"Flor de luz":["Light bloom","Flor de luz"],"Pixel":["Pixel","P\u00edxel"],"Imagem pr\u00f3pria":["Custom image","Imagen propia"],"Fundo principal":["Main background","Fondo principal"],"Barra lateral":["Sidebar","Barra lateral"],"Cart\u00f5es":["Cards","Tarjetas"],"Superf\u00edcies elevadas":["Raised surfaces","Superficies elevadas"],"Controles":["Controls","Controles"],"Texto principal":["Primary text","Texto principal"],"Texto secund\u00e1rio":["Secondary text","Texto secundario"],"Texto discreto":["Muted text","Texto discreto"],"Bordas":["Borders","Bordes"],"Barra do player":["Playback bar","Barra del reproductor"],"Campo de busca":["Search field","Campo de b\u00fasqueda"],"Bot\u00e3o de reprodu\u00e7\u00e3o":["Play button","Bot\u00f3n de reproducci\u00f3n"],"\u00cdcone de reprodu\u00e7\u00e3o":["Play icon","Icono de reproducci\u00f3n"],"Indicadores positivos":["Positive indicators","Indicadores positivos"],"Indicadores de erro":["Error indicators","Indicadores de error"],"Realce ao passar o mouse":["Hover highlight","Resaltado al pasar el cursor"],"Original":["Original","Original"],"Obsidiana":["Obsidian","Obsidiana"],"Noite azul":["Blue night","Noche azul"],"Brasa":["Ember","Brasa"],"Bosque":["Forest","Bosque"],"Lavanda":["Lavender","Lavanda"],"Fam\u00edlia da fonte":["Font family","Familia tipogr\u00e1fica"],"Sistema":["System","Sistema"],"Humanista":["Humanist","Humanista"],"Serifada":["Serif","Con serifas"],"Monoespa\u00e7ada":["Monospaced","Monoespaciada"],"Escala do texto":["Text scale","Escala de texto"],"Largura da barra lateral":["Sidebar width","Ancho de la barra lateral"],"Navega\u00e7\u00e3o lateral":["Sidebar navigation","Navegaci\u00f3n lateral"],"\u00cdcones e texto":["Icons and text","Iconos y texto"],"S\u00f3 \u00edcones":["Icons only","Solo iconos"],"Posi\u00e7\u00e3o do player":["Playback bar position","Posici\u00f3n del reproductor"],"Flutuante":["Floating","Flotante"],"Largura inteira":["Full width","Ancho completo"],"Encostado na base":["Flush to bottom","Pegado al borde inferior"],"Altura do player":["Playback bar height","Altura del reproductor"],"Dist\u00e2ncia entre blocos":["Spacing between blocks","Distancia entre bloques"],"Espa\u00e7o dentro dos cart\u00f5es":["Card padding","Relleno de las tarjetas"],"Espessura das bordas":["Border thickness","Grosor de los bordes"],"Cantos das capas":["Cover corners","Esquinas de las portadas"],"Propor\u00e7\u00e3o dos cart\u00f5es de cole\u00e7\u00e3o":["Collection card ratio","Proporci\u00f3n de las tarjetas de colecci\u00f3n"],"Quadrada":["Square","Cuadrada"],"Panor\u00e2mica":["Wide","Panor\u00e1mica"],"Vertical":["Portrait","Vertical"],"Sombra dos cart\u00f5es":["Card shadow","Sombra de las tarjetas"],"Mostrar t\u00edtulos das se\u00e7\u00f5es":["Show section titles","Mostrar t\u00edtulos de las secciones"],"Mostrar texto ORBIT":["Show ORBIT wordmark","Mostrar el texto ORBIT"],"Mostrar vers\u00e3o":["Show version","Mostrar versi\u00f3n"],"Mostrar rel\u00f3gio da sess\u00e3o":["Show session clock","Mostrar reloj de la sesi\u00f3n"],"Troca de forma":["Shape rotation","Cambio de forma"],"Em sequ\u00eancia":["In sequence","En secuencia"],"Aleat\u00f3ria":["Random","Aleatoria"],"Forma fixa":["Fixed shape","Forma fija"],"Forma atual":["Current shape","Forma actual"],"Paleta do s\u00edmbolo":["Mark palette","Paleta del s\u00edmbolo"],"De cada forma":["Per shape","Propia de cada forma"],"Duas cores pr\u00f3prias":["Two custom colors","Dos colores propios"],"Primeira cor do s\u00edmbolo":["First mark color","Primer color del s\u00edmbolo"],"Segunda cor do s\u00edmbolo":["Second mark color","Segundo color del s\u00edmbolo"],"Estilo do quique":["Bounce style","Estilo del rebote"],"Mola":["Spring","Resorte"],"Suave":["Soft","Suave"],"Giro curto":["Short twist","Giro corto"],"Tamanho do s\u00edmbolo":["Mark size","Tama\u00f1o del s\u00edmbolo"],"Altura do quique":["Bounce height","Altura del rebote"],"Dura\u00e7\u00e3o do quique":["Bounce duration","Duraci\u00f3n del rebote"],"Brilho do s\u00edmbolo":["Mark glow","Brillo del s\u00edmbolo"],"Intensidade do fundo":["Wallpaper intensity","Intensidad del fondo"],"Enquadramento do fundo":["Wallpaper fit","Encuadre del fondo"],"Preencher":["Cover","Rellenar"],"Ajustar":["Contain","Ajustar"],"Repetir":["Tile","Repetir"],"Fundo das letras":["Lyrics background","Fondo de la letra"],"Versos inativos":["Inactive lines","Versos inactivos"],"Verso em destaque":["Active line","Verso destacado"],"Tamanho dos versos":["Lyric size","Tama\u00f1o de los versos"],"Espa\u00e7o entre versos":["Spacing between lines","Espacio entre versos"],"Alinhamento dos versos":["Lyric alignment","Alineaci\u00f3n de los versos"],"Esquerda":["Left","Izquierda"],"Centro":["Center","Centro"],"Direita":["Right","Derecha"],"Usar cores da capa nas letras":["Use cover colors in lyrics","Usar colores de la portada en la letra"],"Fundo do visualizador":["Visualizer background","Fondo del visualizador"],"Escala do visualizador":["Visualizer scale","Escala del visualizador"],"Brilho atr\u00e1s do visualizador":["Glow behind visualizer","Brillo tras el visualizador"],"Tamanho do avatar":["Avatar size","Tama\u00f1o del avatar"],"Brilho do mapa neural":["Neural map glow","Brillo del mapa neuronal"],"Fundo da abertura":["Intro background","Fondo de inicio"],"Cor do cometa":["Comet color","Color del cometa"],"Escala do cometa":["Comet scale","Escala del cometa"],"Fundo da revela\u00e7\u00e3o":["Reveal background","Fondo de la revelaci\u00f3n"],"Texto da revela\u00e7\u00e3o":["Reveal text","Texto de la revelaci\u00f3n"],"Tamanho da capa na revela\u00e7\u00e3o":["Reveal cover size","Tama\u00f1o de la portada en la revelaci\u00f3n"],"Intensidade do degrad\u00ea da revela\u00e7\u00e3o":["Reveal gradient intensity","Intensidad del degradado en la revelaci\u00f3n"],"Restaurar cor":["Reset color","Restaurar color"],"N\u00e3o foi poss\u00edvel salvar a apar\u00eancia.":["Could not save the appearance.","No se pudo guardar la apariencia."],"Apar\u00eancia exportada.":["Appearance exported.","Apariencia exportada."],"O arquivo de apar\u00eancia \u00e9 grande demais.":["The appearance file is too large.","El archivo de apariencia es demasiado grande."],"Escolha um JSON de apar\u00eancia do ORBIT.":["Choose an ORBIT appearance JSON file.","Elige un JSON de apariencia de ORBIT."],"Apar\u00eancia importada.":["Appearance imported.","Apariencia importada."],"A imagem preparada ficou grande demais.":["The processed image is too large.","La imagen procesada es demasiado grande."],"Imagem do s\u00edmbolo aplicada.":["Mark image applied.","Imagen del s\u00edmbolo aplicada."],"Papel de parede aplicado.":["Wallpaper applied.","Fondo aplicado."],"Mantenha pelo menos uma forma na rota\u00e7\u00e3o.":["Keep at least one shape in rotation.","Mant\u00e9n al menos una forma en la rotaci\u00f3n."],"Use CSS local sem refer\u00eancias externas.":["Use local CSS without external references.","Usa CSS local sin referencias externas."],"CSS atualizado.":["CSS updated.","CSS actualizado."],"Restaurar as configura\u00e7\u00f5es visuais do ORBIT?":["Restore the visual settings of ORBIT?","\u00bfRestaurar los ajustes visuales de ORBIT?"],"Apar\u00eancia original restaurada.":["Original appearance restored.","Apariencia original restaurada."],"CSS personalizado desligado.":["Custom CSS disabled.","CSS personalizado desactivado."],"Escolha um fundo PNG, JPG ou WebP de at\u00e9 8 MB.":["Choose a PNG, JPG or WebP wallpaper up to 8 MB.","Elige un fondo PNG, JPG o WebP de hasta 8 MB."],"Pr\u00e9via local \u00b7 0.23.0":["Local preview \u00b7 0.23.0","Vista previa local \u00b7 0.23.0"],"B\u00e1sicos":["Basics","B\u00e1sicos"],"G\u00eaneros":["Genres","G\u00e9neros"],"Uso":["Use","Uso"],"Dispositivo":["Device","Dispositivo"],"Plano":["Flat","Plano"],"Mais vocal":["More vocal","M\u00e1s voz"],"Grave sem embolar":["Tight bass","Graves definidos"],"Mais quente":["Warmer","M\u00e1s c\u00e1lido"],"Mais brilho":["Brighter","M\u00e1s brillo"],"Loudness (volume baixo)":["Loudness (low volume)","Loudness (volumen bajo)"],"Rock":["Rock","Rock"],"Pop":["Pop","Pop"],"Eletr\u00f4nica":["Electronic","Electr\u00f3nica"],"Hip-hop e funk":["Hip-hop and funk","Hip-hop y funk"],"Jazz":["Jazz","Jazz"],"Cl\u00e1ssica":["Classical","Cl\u00e1sica"],"Ac\u00fastico":["Acoustic","Ac\u00fastico"],"Podcast e voz":["Podcast and voice","Podcast y voz"],"Escuta \u00e0 noite":["Night listening","Escucha nocturna"],"Cinema":["Cinema","Cine"],"Jogos":["Gaming","Juegos"],"Fones equilibrados":["Balanced headphones","Auriculares equilibrados"],"Caixas pequenas e notebook":["Small speakers and laptop","Altavoces peque\u00f1os y port\u00e1til"],"Suavizar agudos":["Soften highs","Suavizar agudos"],"Personalizado":["Custom","Personalizado"],"EQ do Spotify \u00b7 o ORBIT envia a curva ao Equalizer APO, que processa a sa\u00edda de som do Windows.":["Spotify EQ \u00b7 ORBIT sends the curve to Equalizer APO, which processes the Windows sound output.","EQ de Spotify \u00b7 ORBIT env\u00eda la curva a Equalizer APO, que procesa la salida de sonido de Windows."],"Editor para Equalizer APO \u00b7 rode Instalar-ORBIT.cmd para ligar o EQ ao Spotify.":["Equalizer APO editor \u00b7 run Instalar-ORBIT.cmd to connect the EQ to Spotify.","Editor para Equalizer APO \u00b7 ejecuta Instalar-ORBIT.cmd para conectar el EQ a Spotify."],"Equalizer APO ligado, com a curva do ORBIT desligada (original).":["Equalizer APO is on with the ORBIT curve off (original).","Equalizer APO activo con la curva de ORBIT desactivada (original)."],"Curva enviada ao Equalizer APO. O Spotify j\u00e1 toca com ela.":["Curve sent to Equalizer APO. Spotify now plays with it.","Curva enviada a Equalizer APO. Spotify ya suena con ella."],"Procurando o Equalizer APO\u2026":["Looking for Equalizer APO\u2026","Buscando Equalizer APO\u2026"],"Equalizer APO n\u00e3o encontrado. Instale o Equalizer APO (gratuito), marque a sa\u00edda de som que o Spotify usa no Configurator e use Verificar de novo.":["Equalizer APO not found. Install Equalizer APO (free), tick the sound output Spotify uses in its Configurator and choose Check again.","No se encontr\u00f3 Equalizer APO. Instala Equalizer APO (gratis), marca la salida de sonido que usa Spotify en su Configurator y elige Verificar de nuevo."],"Equalizer APO encontrado. Ligue a op\u00e7\u00e3o abaixo para o Spotify usar a curva do ORBIT.":["Equalizer APO found. Turn on the option below so Spotify uses the ORBIT curve.","Equalizer APO encontrado. Activa la opci\u00f3n de abajo para que Spotify use la curva de ORBIT."],"Equalizer APO encontrado. Ligue a op\u00e7\u00e3o abaixo para o ORBIT incluir o ORBIT-EQ.txt na configura\u00e7\u00e3o dele.":["Equalizer APO found. Turn on the option below so ORBIT adds ORBIT-EQ.txt to its configuration.","Equalizer APO encontrado. Activa la opci\u00f3n de abajo para que ORBIT incluya ORBIT-EQ.txt en su configuraci\u00f3n."],"Aplica\u00e7\u00e3o autom\u00e1tica desligada. O \u00faltimo perfil enviado continua ativo no Equalizer APO at\u00e9 voc\u00ea ligar de novo e escolher Plano.":["Automatic apply is off. The last profile sent stays active in Equalizer APO until you turn it on again and choose Flat.","Aplicaci\u00f3n autom\u00e1tica desactivada. El \u00faltimo perfil enviado sigue activo en Equalizer APO hasta que lo actives de nuevo y elijas Plano."],"Sem permiss\u00e3o para gravar na pasta config do Equalizer APO. Libere a escrita nessa pasta e tente outra vez.":["No permission to write to the Equalizer APO config folder. Allow writing there and try again.","Sin permiso para escribir en la carpeta config de Equalizer APO. Permite escribir all\u00ed e int\u00e9ntalo de nuevo."],"Equalizer APO n\u00e3o encontrado.":["Equalizer APO not found.","No se encontr\u00f3 Equalizer APO."],"N\u00e3o foi poss\u00edvel gravar o perfil do Equalizer APO.":["Could not write the Equalizer APO profile.","No se pudo guardar el perfil de Equalizer APO."],"N\u00e3o foi poss\u00edvel aplicar o equalizador.":["Could not apply the equalizer.","No se pudo aplicar el ecualizador."],"O \u00e1udio do ORBIT precisa ser atualizado. Rode Instalar-ORBIT.cmd.":["ORBIT audio needs an update. Run Instalar-ORBIT.cmd.","El audio de ORBIT necesita una actualizaci\u00f3n. Ejecuta Instalar-ORBIT.cmd."],"EQ no Spotify":["Spotify EQ","EQ en Spotify"],"Aplicar a curva ao Spotify automaticamente":["Apply the curve to Spotify automatically","Aplicar la curva a Spotify autom\u00e1ticamente"],"Aplicar agora":["Apply now","Aplicar ahora"],"Verificar de novo":["Check again","Verificar de nuevo"],"O Equalizer APO atua na sa\u00edda de som inteira do Windows, n\u00e3o s\u00f3 no Spotify. A curva s\u00f3 \u00e9 aplicada depois que voc\u00ea liga esta op\u00e7\u00e3o.":["Equalizer APO works on the whole Windows sound output, not only Spotify. The curve is applied only after you turn this option on.","Equalizer APO act\u00faa sobre toda la salida de sonido de Windows, no solo Spotify. La curva solo se aplica cuando activas esta opci\u00f3n."],"Qualidade do \u00e1udio":["Audio quality","Calidad del audio"],"Processamento":["Processing","Procesamiento"],"Alta fidelidade \u00b7 limitador com 4x de sobreamostragem":["High fidelity \u00b7 limiter with 4x oversampling","Alta fidelidad \u00b7 limitador con sobremuestreo 4x"],"Equilibrada \u00b7 2x":["Balanced \u00b7 2x","Equilibrada \u00b7 2x"],"Econ\u00f4mica \u00b7 sem sobreamostragem":["Light \u00b7 no oversampling","Econ\u00f3mica \u00b7 sin sobremuestreo"],"No Spotify, escolha Muito alta em Configura\u00e7\u00f5es \u2192 Qualidade do \u00e1udio e desligue Normalizar volume para manter a din\u00e2mica original.":["In Spotify, choose Very high under Settings \u2192 Audio quality and turn off Normalize volume to keep the original dynamics.","En Spotify, elige Muy alta en Ajustes \u2192 Calidad de audio y desactiva Normalizar volumen para mantener la din\u00e1mica original."],"Nada tocando":["Nothing playing","Nada sonando"],"A ilha do Windows n\u00e3o est\u00e1 dispon\u00edvel. Rode Instalar-ORBIT.cmd para atualizar o \u00e1udio do ORBIT.":["The Windows island is unavailable. Run Instalar-ORBIT.cmd to update ORBIT audio.","La isla de Windows no est\u00e1 disponible. Ejecuta Instalar-ORBIT.cmd para actualizar el audio de ORBIT."],"A ilha do Windows precisa do \u00e1udio do ORBIT. Rode Instalar-ORBIT.cmd.":["The Windows island needs ORBIT audio. Run Instalar-ORBIT.cmd.","La isla de Windows necesita el audio de ORBIT. Ejecuta Instalar-ORBIT.cmd."],"Ilha":["Island","Isla"],"Ilha na \u00e1rea de trabalho":["Desktop island","Isla en el escritorio"],"Janela do Windows com capa, controles e progresso. Arraste para qualquer tela. Clique no \u00d7 ou com o bot\u00e3o direito para fechar.":["A Windows window with cover, controls and progress. Drag it to any screen. Click \u00d7 or right-click to close.","Ventana de Windows con portada, controles y progreso. Arr\u00e1strala a cualquier pantalla. Haz clic en \u00d7 o clic derecho para cerrar."],"Abrir ou fechar":["Open or close","Abrir o cerrar"],"Mostrar a ilha ao minimizar o Spotify":["Show the island when Spotify is minimized","Mostrar la isla al minimizar Spotify"],"A ilha abre sozinha quando a janela do Spotify some e fecha quando ela volta.":["The island opens by itself when the Spotify window goes away and closes when it returns.","La isla se abre sola cuando la ventana de Spotify desaparece y se cierra cuando vuelve."],"Pr\u00e9-ganho efetivo":["Effective preamp","Preamplificaci\u00f3n efectiva"]};
/* The installer selects the language for ORBIT's own interface. */
const OrbitLocale=(()=>{
  'use strict';
  const supported=['pt-BR','en-US','es-ES'];
  const locale=typeof ORBIT_INSTALL_LOCALE==='string'&&supported.includes(ORBIT_INSTALL_LOCALE)?
    ORBIT_INSTALL_LOCALE:'pt-BR';
  const column=supported.indexOf(locale)-1;
  const dictionary=typeof ORBIT_TRANSLATIONS==='object'?ORBIT_TRANSLATIONS:{};

  function text(value){
    if(column<0||typeof value!=='string')return value;
    const key=value.trim();
    if(!Object.hasOwn(dictionary,key))return value;
    const translation=dictionary[key][column];
    if(!translation)return value;
    const start=value.indexOf(key);
    return value.slice(0,start)+translation+value.slice(start+key.length);
  }

  function markup(root){
    if(column<0)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
      acceptNode(node){
        return node.parentElement?.closest('style,script')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;
      }
    });
    while(walker.nextNode()){
      const node=walker.currentNode,translated=text(node.data);
      if(node.data!==translated)node.data=translated;
    }
    const attributes=['aria-label','title','placeholder','alt'];
    for(const element of root.querySelectorAll(attributes.map(name=>'['+name+']').join(','))){
      for(const name of attributes){
        const value=element.getAttribute(name);
        if(value!==null&&text(value)!==value)element.setAttribute(name,text(value));
      }
    }
  }

  return {locale,text,markup};
})();
const orbitText=OrbitLocale.text;

const ORBIT_CSS = "/* ORBIT 0.3 \u2014 music first, quiet application chrome. */\n:host{all:initial;color-scheme:dark}\n.orbit-app,.orbit-app *{box-sizing:border-box}\n.orbit-app{--accent:#d9f99b;--speed:18s;--ai-primary:#b4a2ff;--ai-secondary:#ffa477;--native-titlebar:0px;position:fixed;inset:0;z-index:2147483000;padding-top:var(--native-titlebar);background:#121212;color:#f5f5f5;font:14px/1.5 system-ui,-apple-system,'Segoe UI',sans-serif;isolation:isolate;overflow:hidden;color-scheme:dark}\n.orbit-app[data-native-frame=true]{--native-titlebar:48px}\n.orbit-app [hidden]{display:none!important}\n.orbit-app .native-titlebar{position:fixed;top:0;left:0;right:0;height:var(--native-titlebar);background:#090909;-webkit-app-region:drag}\n.orbit-app button,.orbit-app input,.orbit-app select,.orbit-app textarea{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}\n.orbit-app button{cursor:pointer;transition:background .12s,border-color .12s}\n.orbit-app button:disabled{opacity:.45;cursor:default}\n.orbit-app button:focus-visible,.orbit-app input:focus-visible,.orbit-app textarea:focus-visible,.orbit-app select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}\n.orbit-app svg{display:block;width:21px;height:21px;fill:currentColor}\n.orbit-app input,.orbit-app textarea{caret-color:var(--accent)}\n.orbit-app ::selection{background:#4a5540;color:#fff}\n.orbit-app *{scrollbar-width:thin;scrollbar-color:#5a5a5a transparent}\n.orbit-app *::-webkit-scrollbar{width:9px;height:9px}\n.orbit-app *::-webkit-scrollbar-thumb{background:#525252;border-radius:8px}\n.orbit-app .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n.orbit-app input::placeholder,.orbit-app textarea::placeholder{color:#aaa;opacity:1}\n.orbit-app .pages{overflow:auto;min-width:0;min-height:0;overscroll-behavior:contain}\n.orbit-app .page-title{display:flex;justify-content:space-between;align-items:center;gap:18px;margin-bottom:22px}\n.orbit-app h1{font-size:30px;font-weight:700;line-height:1.2;letter-spacing:-.025em;margin:0;overflow-wrap:anywhere}\n.orbit-app h2{font-size:23px;letter-spacing:-.02em;line-height:1.3;font-weight:650;margin:0}\n.orbit-app h3{font-size:18px;line-height:1.4;font-weight:600;margin:0 0 12px}\n.orbit-app .section-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:28px 0 12px}\n.orbit-app .collection-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(156px,1fr));gap:12px}\n.orbit-app .collection-card{background:transparent;border:0;border-radius:8px;display:flex;flex-direction:column;align-items:stretch;text-align:left;padding:10px;min-width:0}\n.orbit-app .collection-card:hover,.orbit-app .music-row:hover{background:#ffffff0a}\n.orbit-app .collection-art{aspect-ratio:1;width:100%;display:grid;place-items:center;overflow:hidden;border-radius:6px;background:#272727;color:#aaa;font-size:50px;box-shadow:0 6px 16px #0003;flex-shrink:0}\n.orbit-app .collection-art img,.orbit-app .row-art img{width:100%;height:100%;object-fit:cover;display:block}\n.orbit-app .artist-art{border-radius:50%}\n.orbit-app .collection-card b{font-size:15px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:12px 0 3px}\n.orbit-app .collection-subtitle{font-size:13px;color:#b3b3b3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.orbit-app .subtle{color:#b3b3b3;font-size:13px}\n.orbit-app .empty-state{padding:35px 16px;text-align:center;max-width:580px;margin:12px auto}\n.orbit-app .empty-state h3{font-size:20px}\n.orbit-app .empty-state p{color:#b3b3b3;line-height:1.7;margin:0 0 20px}\n.orbit-app .empty-state .text-button{margin:8px auto}\n.orbit-app .load-state{padding:40px 10px;color:#b3b3b3}\n.orbit-app .filter-row{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}\n.orbit-app .chip{border:1px solid #4b4b4b;background:#222;color:#eee;border-radius:18px;padding:7px 13px;font-size:13px;line-height:1.5}\n.orbit-app .chip:hover{background:#303030}\n.orbit-app .chip[aria-pressed=true]{background:#f2f2f2;color:#121212;border-color:#f2f2f2}\n.orbit-app .primary{background:var(--accent);color:var(--accent-ink,#10160c);font-weight:650;font-size:14px;border:0;border-radius:22px;padding:11px 22px}\n.orbit-app .primary:hover{filter:brightness(1.08)}\n.orbit-app .text-button{border:0;background:transparent;color:#c2c2c2;padding:7px 0;font-size:13px;text-align:left;cursor:pointer}\n.orbit-app .text-button:hover{text-decoration:underline;color:#fff}\n.orbit-app .library-toolbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:24px}\n.orbit-app .library-toolbar .filter-row{margin:0;flex:1}\n.orbit-app .library-filter,.orbit-app .library-sort{background:#242424;border:1px solid #4b4b4b;border-radius:5px;padding:8px 10px;font-size:13px;max-width:220px;min-width:0}\n.orbit-app .load-more{display:block;margin:26px auto 0}\n.orbit-app .result-group{margin-bottom:30px}\n.orbit-app .result-group>h2{margin-bottom:12px}\n.orbit-app .collection-heading{display:flex;gap:28px;align-items:flex-end;margin-bottom:24px}\n.orbit-app .collection-cover{width:180px;max-width:32%;flex-shrink:0}\n.orbit-app .collection-info{min-width:0}\n.orbit-app .collection-title{font-size:clamp(30px,4vw,58px);margin:10px 0 16px;line-height:1.1}\n.orbit-app .collection-owner,.orbit-app .collection-count{margin:5px 0;color:#b3b3b3}\n.orbit-app .collection-actions{display:flex;gap:14px;align-items:center;margin-bottom:24px}\n.orbit-app .music-row{width:100%;display:flex;align-items:center;gap:15px;padding:9px 12px;text-align:left;background:transparent;border:0;border-radius:5px;min-height:62px}\n.orbit-app .track-number{width:22px;text-align:center;color:#b3b3b3;font-variant-numeric:tabular-nums;flex-shrink:0}\n.orbit-app .row-art{width:40px;height:40px;background:#282828;color:#aaa;display:grid;place-items:center;overflow:hidden;border-radius:3px;font-size:22px;flex-shrink:0}\n.orbit-app .music-meta{display:flex;flex-direction:column;gap:3px;flex:2;min-width:0}\n.orbit-app .music-meta b{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.orbit-app .music-meta>span{font-size:13px;color:#b3b3b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.orbit-app .music-album{flex:1;min-width:0;color:#b3b3b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}\n.orbit-app .music-duration{font-size:13px;color:#b3b3b3;font-variant-numeric:tabular-nums;width:45px;text-align:right;flex-shrink:0}\n.orbit-app input[type=range]{accent-color:var(--accent);height:4px;cursor:pointer;width:100%}\n.orbit-app .mark.marked{color:var(--accent)}\n.orbit-app .page-listen{display:grid;grid-template-columns:minmax(0,1fr) 265px;gap:45px}\n.orbit-app .listening{display:flex;align-items:center;justify-content:center;flex-direction:column;min-width:0}\n.orbit-app .scene-heading{display:flex;justify-content:space-between;width:100%;gap:20px}\n.orbit-app .eyebrow{display:flex;align-items:center;gap:8px;margin:0;color:#b3b3b3;font-size:12px}\n.orbit-app .dot{width:5px;height:5px;background:var(--accent);border-radius:50%}\n.orbit-app .micro{font-size:12px;color:#b3b3b3}\n.orbit-app .stage{width:min(100%,490px,calc(100dvh - 430px));min-width:200px;aspect-ratio:1;display:grid;place-items:center;position:relative;flex-shrink:0;margin:auto 0}\n.orbit-app .disc-wrap{width:69%;aspect-ratio:1;position:relative;z-index:2;filter:drop-shadow(0 24px 28px #0008)}\n.orbit-app .track{text-align:center;width:100%;margin-top:10px}\n.orbit-app .visual-track-title{font-size:clamp(21px,2.5vw,32px);font-weight:600;letter-spacing:-.025em;line-height:1.25;margin:0 0 8px;overflow-wrap:anywhere}\n.orbit-app .artist{color:#b3b3b3;font-size:14px;margin:0}\n.orbit-app .panel{align-self:center;min-width:0}\n.orbit-app .panel h2{font-size:22px}\n.orbit-app .subtitle{font-size:14px;color:#b3b3b3;line-height:1.7;margin:8px 0 22px}\n.orbit-app .modes{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.orbit-app .mode{height:74px;padding:10px 12px;background:#1d1d1d;border:1px solid #444;border-radius:7px;text-align:left}\n.orbit-app .mode[aria-pressed=true]{border-color:var(--accent)}\n.orbit-app .mode span{display:block;font-size:12px;margin-top:7px}\n.orbit-app .mode i{display:block;width:20px;height:20px;border:1px solid #b3b3b3;border-radius:50%;position:relative}\n.orbit-app .mode i:after{content:'';position:absolute;inset:6px;border:1px solid var(--accent);border-radius:50%}\n.orbit-app .mode[data-mode=orbit] i{transform:rotate(-35deg);height:14px;margin:3px 0}\n.orbit-app .mode[data-mode=halo] i{border-style:dashed}\n.orbit-app .mode.wide{grid-column:1/-1;height:44px;display:flex;align-items:center;gap:12px}\n.orbit-app .mode.wide span{margin:0}\n.orbit-app .setting{margin-top:22px;padding-top:18px;border-top:1px solid #ffffff12}\n.orbit-app .label{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:12px;color:#ccc;margin-bottom:12px}\n.orbit-app .swatches{display:flex;gap:12px}\n.orbit-app .swatch{width:27px;height:27px;border-radius:50%;border:3px solid #121212;background:var(--swatch);box-shadow:0 0 0 1px #555}\n.orbit-app .swatch[aria-pressed=true]{box-shadow:0 0 0 2px #fff}\n.orbit-app input[type=color]{width:28px;height:28px;background:transparent;border:1px solid #666;border-radius:50%;padding:3px;cursor:pointer}\n.orbit-app input[type=color]::-webkit-color-swatch{border:0;border-radius:50%}\n.orbit-app .check{display:flex;align-items:center;justify-content:space-between;gap:20px;font-size:13px;color:#ddd;margin:16px 0;cursor:pointer}\n.orbit-app .check input{accent-color:var(--accent);width:16px;height:16px}\n.orbit-app .note,.orbit-app .tiny{font-size:12px;line-height:1.7;color:#b3b3b3}\n.orbit-app .note{margin:18px 0 0}\n.orbit-app .companion-mini{display:flex;align-items:center;gap:12px;width:100%;background:#1e1e1e;border:0;border-radius:7px;margin-top:20px;padding:12px;text-align:left}\n.orbit-app .companion-mini b{font-size:13px;display:block}.orbit-app .companion-mini small{font-size:11px;color:#bbb;display:block;margin-top:2px}.orbit-app .companion-mini>span:last-child{margin-left:auto}\n.orbit-app .mini-orb{width:32px;height:32px;flex-shrink:0;background:radial-gradient(at 75% 20%,var(--ai-secondary),transparent 70%),radial-gradient(at 20% 80%,var(--ai-primary),#121223 80%);border-radius:45% 55% 64% 36%/40% 50% 50% 60%}\n.orbit-app .settings-card{padding:24px;background:#1b1b1b;border:1px solid #ffffff10;border-radius:8px;min-width:0}\n.orbit-app .field{display:flex;flex-direction:column;gap:8px;font-size:13px;color:#ccc;margin:18px 0}\n.orbit-app .field input:not([type=range]):not([type=color]),.orbit-app .field textarea,.orbit-app .field select,.orbit-app .chat-form input{background:#111;border:1px solid #555;color:#eee;border-radius:5px;padding:10px 12px;width:100%;font-size:14px;line-height:1.5;min-width:0}\n.orbit-app textarea{resize:vertical}\n.orbit-app select{cursor:pointer}\n.orbit-app .pill{border:1px solid #555;border-radius:16px;padding:6px 10px;font-size:12px;color:#bbb}\n.orbit-app .color-pair{display:flex;gap:20px;flex-wrap:wrap}.orbit-app .color-pair label{display:flex;align-items:center;gap:10px;font-size:12px;color:#ccc}\n.orbit-app .preset-row,.orbit-app .quick-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:15px}\n.orbit-app .companion-layout{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:40px;align-items:start}\n.orbit-app .companion-scene{text-align:center;min-width:0}\n.orbit-app .avatar-label{font-size:12px;margin:0 0 24px;color:#c8c8c8}\n.orbit-app .reply{font-size:20px;line-height:1.6;max-width:580px;min-height:110px;margin:0 auto 8px;overflow-wrap:anywhere}\n.orbit-app .companion-scene>.text-button{margin:0 auto}\n.orbit-app .chat-form{display:flex;gap:8px;margin-top:26px}.orbit-app .chat-form input{flex:1}.orbit-app .quick-actions{justify-content:center}\n.orbit-app .session-metrics{display:flex;gap:40px;margin:28px 0;padding-bottom:24px;border-bottom:1px solid #ffffff12}\n.orbit-app .session-metrics article{flex:1}.orbit-app .session-metrics strong{display:block;font-size:30px;font-weight:600;font-variant-numeric:tabular-nums;margin-top:8px}\n.orbit-app .session-content{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:35px}\n.orbit-app .rank-row{display:flex;align-items:center;gap:15px;border-bottom:1px solid #ffffff10;padding:14px 0}\n.orbit-app .rank-num{font-size:13px;color:#b3b3b3;width:20px}.orbit-app .rank-cover{width:44px;height:44px;object-fit:cover;border-radius:4px}\n.orbit-app .rank-meta{flex:1;min-width:0}.orbit-app .rank-meta b{display:block;font-weight:500;overflow-wrap:anywhere}.orbit-app .rank-meta small{display:block;color:#b3b3b3;font-size:12px;margin-top:3px}.orbit-app .rank-time{font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}\n.orbit-app .wide-button{width:100%;margin-top:20px}\n.orbit-app .atelier-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start}.orbit-app .atelier-grid>div>.settings-card{margin-bottom:24px}\n.orbit-app .symbol-preview{display:grid;place-items:center;height:130px;color:var(--accent)}.orbit-app .symbol-preview svg,.orbit-app .symbol-preview img{width:60px;height:60px;object-fit:contain;filter:drop-shadow(0 0 13px var(--accent))}\n.orbit-app .connections-grid{display:grid;grid-template-columns:1.2fr 1fr;gap:24px}\n.orbit-app .connection-graphic{display:none}.orbit-app .roles dt{font-size:14px;color:#eee;margin-top:20px}.orbit-app .roles dd{margin:5px 0 0;color:#b3b3b3;font-size:13px;line-height:1.7}\n.orbit-app .style-candidate{border:1px solid var(--accent);padding:12px;border-radius:6px;margin-top:10px}\n@keyframes orbit-turn{to{transform:rotate(360deg)}}\n.orbit-app .rotor{position:absolute;inset:0;border-radius:50%;animation:orbit-turn var(--speed) linear infinite;animation-play-state:paused;overflow:hidden;background:#303b35;box-shadow:inset 0 0 0 1px #ffffff55}\n.orbit-app .cover{width:100%;height:100%;display:block;object-fit:cover;border-radius:50%}\n.orbit-app .disc-shine{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 10deg,transparent 0deg,#95e9ff66 30deg,#fcbfff55 56deg,transparent 90deg,transparent 170deg,#f7ffaa66 200deg,#a7edfd44 225deg,transparent 270deg);mix-blend-mode:screen;box-shadow:inset 0 0 0 9px #dfe7e348,inset 0 0 0 13px #121a1638;pointer-events:none}\n.orbit-app .hub{position:absolute;inset:41%;border-radius:50%;background:#d9ddd7c9;border:1px solid #fff9;box-shadow:0 0 0 8px #ecefe72a;z-index:3;display:grid;place-items:center}\n.orbit-app .hub:after{content:'';width:40%;height:40%;border-radius:50%;background:#101311;border:2px solid #66736b}\n.orbit-app .avatar{width:min(100%,290px);aspect-ratio:1;margin:0 auto;position:relative;display:grid;place-items:center;isolation:isolate;contain:layout paint}\n.orbit-app .avatar-glow{position:absolute;inset:3%;border-radius:50%;opacity:.3;background:radial-gradient(ellipse at 38% 58%,color-mix(in srgb,var(--ai-primary),transparent 28%),transparent 66%),radial-gradient(ellipse at 72% 36%,color-mix(in srgb,var(--ai-secondary),transparent 40%),transparent 55%)}\n.orbit-app .avatar-core,.orbit-app .avatar-layer{position:absolute;width:61%;height:61%;border-radius:43% 57% 61% 39%/39% 44% 56% 61%;background:radial-gradient(ellipse at 72% 10%,color-mix(in srgb,var(--ai-secondary),white 36%),transparent 47%),radial-gradient(ellipse at 28% 85%,var(--ai-primary),transparent 56%),radial-gradient(ellipse at 74% 77%,color-mix(in srgb,var(--ai-secondary),var(--ai-primary) 40%),#101019 68%);box-shadow:inset -9px -9px 12px #06050a99,inset 3px 2px 7px #fff5,inset 0 0 2px #fff9;animation:orbit-float 9s ease-in-out infinite}\n.orbit-app .avatar-layer{width:67%;height:60%;opacity:.3;background:radial-gradient(ellipse at 8% 18%,var(--ai-primary),transparent 59%),radial-gradient(ellipse at 94% 78%,var(--ai-secondary),transparent 43%);transform:rotate(70deg);animation:orbit-turn 22s linear infinite}\n.orbit-app .avatar-layer.two{width:59%;height:68%;opacity:.23;transform:rotate(-40deg);animation-direction:reverse}\n.orbit-app .avatar[data-avatar=aura] .avatar-core{width:61%;height:65%;border-radius:29%;background:radial-gradient(at 85% 5%,color-mix(in srgb,var(--ai-primary),white 65%),transparent 59%),radial-gradient(at 14% 34%,#17141f,transparent 63%),linear-gradient(158deg,var(--ai-secondary),color-mix(in srgb,var(--ai-primary),#12111a 60%) 45%,color-mix(in srgb,var(--ai-secondary),white 42%) 90%)}\n.orbit-app .avatar[data-avatar=aura] .avatar-layer{display:none}\n.orbit-app .avatar-particles,.orbit-app .avatar-numbers{position:absolute;inset:11%;display:none;border-radius:50%;animation:orbit-turn 32s linear infinite}\n.orbit-app .avatar-particles i{position:absolute;width:4px;height:4px;border-radius:50%;background:var(--ai-primary);box-shadow:0 0 5px var(--ai-secondary);opacity:var(--opacity)}\n.orbit-app .avatar-numbers i{position:absolute;color:#e7e2f5;font:11px ui-monospace,monospace;font-style:normal;opacity:var(--opacity)}\n.orbit-app .avatar[data-avatar=particles] .avatar-particles,.orbit-app .avatar[data-avatar=numbers] .avatar-numbers{display:block}\n.orbit-app .avatar[data-avatar=particles] .avatar-core,.orbit-app .avatar[data-avatar=numbers] .avatar-core{width:43%;height:43%;opacity:.44;box-shadow:none}\n.orbit-app .avatar[data-avatar=particles] .avatar-layer,.orbit-app .avatar[data-avatar=numbers] .avatar-layer{display:none}\n.orbit-app .avatar-orbit{position:absolute;inset:7%;border:1px solid color-mix(in srgb,var(--ai-primary),transparent 77%);border-top-color:var(--ai-primary);border-right-color:var(--ai-secondary);border-radius:50%;opacity:0;animation:orbit-turn 2.3s linear infinite}\n.orbit-app .avatar[data-state=connecting] .avatar-orbit,.orbit-app .avatar[data-state=preparing] .avatar-orbit,.orbit-app .avatar[data-state=thinking] .avatar-orbit{opacity:.75}\n.orbit-app .avatar[data-state=connecting] .avatar-orbit,.orbit-app .avatar[data-state=preparing] .avatar-orbit{inset:12%;animation-duration:3.5s}\n.orbit-app .avatar[data-state=thinking] .avatar-core{animation-name:orbit-companion-focus;animation-duration:2.2s}\n.orbit-app .avatar[data-state=thinking] :is(.avatar-particles,.avatar-numbers){animation-duration:11s}\n.orbit-app .avatar[data-state=done] .avatar-glow{animation:orbit-companion-arrival 1s ease-out}\n.orbit-app .avatar[data-state=error] .avatar-glow{opacity:.12}\n.orbit-app .avatar[data-state=error] .avatar-orbit{opacity:.45;border-color:#f19786;animation:none}\n.orbit-app .avatar-signal{position:absolute;bottom:7%;display:flex;align-items:center;gap:5px;height:24px;color:var(--ai-primary);opacity:0}\n.orbit-app .avatar-signal i{height:18px;width:3px;border-radius:5px;background:currentColor;transform:scaleY(.3);animation:orbit-companion-signal .7s ease-in-out infinite alternate}\n.orbit-app .avatar-signal i:nth-child(2n){color:var(--ai-secondary);animation-delay:-.24s}\n.orbit-app .avatar-signal i:nth-child(3){animation-delay:-.53s}\n.orbit-app .avatar-signal i:nth-child(4){animation-delay:-.37s}\n.orbit-app .avatar-signal i:nth-child(5){animation-delay:-.12s}\n.orbit-app .avatar[data-state=speaking] .avatar-core{animation-name:orbit-companion-voice;animation-duration:1.25s}\n.orbit-app .avatar:is([data-state=speaking],[data-state=typing]) .avatar-signal{opacity:.95}\n.orbit-app .avatar[data-state=typing] .avatar-signal i{animation-duration:.95s}\n.orbit-app .avatar :is(.avatar-core,.avatar-layer,.avatar-orbit,.avatar-glow,.avatar-particles,.avatar-numbers,.avatar-signal i){animation-play-state:paused}\n.orbit-app[data-visible=true][data-motion=on][data-page=companion] .avatar :is(.avatar-core,.avatar-layer,.avatar-glow,.avatar-particles,.avatar-numbers),\n.orbit-app[data-visible=true][data-motion=on][data-page=companion] .avatar:is([data-state=connecting],[data-state=thinking],[data-state=preparing]) .avatar-orbit,\n.orbit-app[data-visible=true][data-motion=on][data-page=companion] .avatar:is([data-state=speaking],[data-state=typing]) .avatar-signal i{animation-play-state:running}\n.orbit-app[data-lite=true] .avatar :is(.avatar-core,.avatar-layer,.avatar-glow,.avatar-particles,.avatar-numbers){animation:none}\n.orbit-app .companion-actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}\n.orbit-app .companion-actions button{margin:0}\n.orbit-app .chat-feedback,.orbit-app .voice-feedback{margin:8px 0;color:#ffc0af;overflow-wrap:anywhere}\n.orbit-app .chat-feedback:empty,.orbit-app .voice-feedback:empty{display:none}\n@keyframes orbit-companion-focus{0%,100%{transform:rotate(-9deg) scale(.94)}50%{transform:rotate(12deg) scale(1.04)}}\n@keyframes orbit-companion-voice{0%,100%{transform:scale(1,.97) rotate(-3deg)}42%{transform:scale(.97,1.07) rotate(5deg)}70%{transform:scale(1.035,1.01)}}\n@keyframes orbit-companion-signal{0%{transform:scaleY(.2)}100%{transform:scaleY(1)}}\n@keyframes orbit-companion-arrival{0%{transform:scale(.83);opacity:.58}100%{transform:scale(1.05);opacity:.3}}\n.orbit-app .intro-layer,.orbit-app .reveal-layer{position:fixed;inset:0;background:#000;z-index:50;overflow:auto;display:flex;align-items:center;justify-content:center}\n.orbit-app .intro-layer {overflow:hidden;isolation:isolate}\n.orbit-app .intro-glow {\n  position:absolute;inset:0;pointer-events:none;\n  background:radial-gradient(ellipse at center,var(--accent),transparent 55%);opacity:0;\n}\n.orbit-app .comet-frame {\n  position:absolute;left:50%;top:50%;width:66px;height:66px;margin:-33px;\n  opacity:1;\n}\n.orbit-app .comet-symbol {position:absolute;inset:0;color:var(--accent);filter:drop-shadow(0 0 12px var(--accent))}\n.orbit-app .comet-symbol svg,.orbit-app .comet-symbol img {width:100%;height:100%;object-fit:contain}\n.orbit-app .comet-trail {\n  position:absolute;left:50%;top:calc(50% - 3px);width:calc(65px + var(--trail,.6) * 170px);height:6px;\n  transform-origin:0 50%;transform:rotate(var(--entry-angle,39deg));\n  background:linear-gradient(90deg,var(--accent),transparent);border-radius:100%;opacity:0;\n}\n.orbit-app .intro-word {\n  position:absolute;top:calc(50% + 59px);font-size:25px;letter-spacing:.24em;text-indent:.24em;text-align:center;\n}\n.orbit-app .skip-intro {\n  position:absolute;bottom:max(24px,env(safe-area-inset-bottom));right:clamp(16px,4vw,34px);z-index:2;\n}\n.orbit-app .intro-layer.animate .comet-frame {animation:orbit-comet var(--intro-duration,2400ms) cubic-bezier(.22,.64,.24,1) both}\n.orbit-app .intro-layer.animate .comet-trail {animation:orbit-trail var(--intro-duration,2400ms) ease-out both}\n.orbit-app .intro-layer.animate .intro-glow {animation:orbit-flash var(--intro-duration,2400ms) ease-out both}\n.orbit-app .intro-layer.animate .intro-word {animation:orbit-word var(--intro-duration,2400ms) ease both}\n.orbit-app .intro-layer.static-intro :is(.comet-frame,.intro-word) {opacity:0}\n.orbit-app .intro-layer.is-still .intro-glow {opacity:calc(var(--intro-glow,.7) * .13)}\n.orbit-app[data-lite=true] .intro-layer .comet-symbol {filter:none}\n.orbit-app .reveal-layer{display:flex;flex-direction:column;justify-content:space-between;padding:25px 4%;background:#000}\n.orbit-app .reveal-gradient{position:fixed;inset:-15%;background:radial-gradient(ellipse at 15% 75%,var(--palette-1),transparent 55%),radial-gradient(ellipse at 85% 10%,var(--palette-2),transparent 60%),radial-gradient(ellipse at 65% 95%,var(--palette-3),transparent 50%);opacity:0;transform:scale(.8);transition:opacity var(--reveal-duration) ease,transform var(--reveal-duration) ease;pointer-events:none}\n.orbit-app .reveal-layer.warming .reveal-gradient{opacity:.5;transform:scale(1)}\n.orbit-app .reveal-top,.orbit-app .reveal-bottom{display:flex;align-items:center;justify-content:space-between;gap:20px;width:100%;z-index:2}\n.orbit-app .reveal-content{display:flex;flex-direction:column;align-items:center;text-align:center;position:relative;padding:20px;max-width:90%;margin:auto}\n.orbit-app .reveal-suspense{font-weight:350;letter-spacing:-.06em;font-size:clamp(32px,4.5vw,65px);line-height:1.15;margin:20px 0;position:absolute;top:30%;width:100%;transition:opacity .5s}\n.orbit-app .reveal-cover-wrap{width:min(32vh,260px);height:min(32vh,260px);border-radius:15px;overflow:hidden;box-shadow:0 25px 70px #0008;opacity:0;transform:translateY(16px) scale(.93);transition:opacity .6s,transform .7s cubic-bezier(.12,.7,.22,1)}\n.orbit-app .reveal-cover{width:100%;height:100%;object-fit:cover}\n.orbit-app .reveal-title{font-size:clamp(25px,3.5vw,48px);font-weight:450;letter-spacing:-.055em;line-height:1.15;margin:22px 0 8px;overflow-wrap:anywhere}\n.orbit-app .reveal-artist{font-size:13px;color:#d7dfdb;margin:0}.orbit-app .reveal-stat{font:11px ui-monospace,monospace;color:#ceddcc;margin:18px 0 0}\n.orbit-app .reveal-comment{font-size:13px;color:#b4c7bb;margin:12px 0 20px;max-width:500px;line-height:1.6}\n.orbit-app .reveal-layer[data-phase=prepare] .reveal-title,.orbit-app .reveal-layer[data-phase=prepare] .reveal-artist,.orbit-app .reveal-layer[data-phase=prepare] .reveal-stat,.orbit-app .reveal-layer[data-phase=prepare] .reveal-comment,.orbit-app .reveal-layer[data-phase=prepare] .snippet-button,.orbit-app .reveal-layer[data-phase=prepare] .snippet-note{visibility:hidden}\n.orbit-app .reveal-layer[data-phase=revealed] .reveal-cover-wrap{opacity:1;transform:none}.orbit-app .reveal-layer[data-phase=revealed] .reveal-suspense{opacity:0;visibility:hidden}\n.orbit-app .reveal-layer[data-phase=revealed] [data-cmd=skip-reveal]{visibility:hidden}\n.orbit-app .reveal-layer .section-number{color:#c1d2c6}\n.orbit-app .toast{position:fixed;bottom:50px;max-width:min(90%,550px);text-align:center;z-index:99;box-shadow:0 8px 30px #0008}\n.orbit-app[data-lite=true] .avatar-layer.two{display:none}.orbit-app[data-lite=true] .avatar-layer{mix-blend-mode:normal}.orbit-app[data-lite=true] .avatar-particles i{box-shadow:none}.orbit-app[data-lite=true] .matrix-point:nth-child(even){display:none}\n.orbit-app[data-motion=off] *,.orbit-app[data-visible=false] *{animation-play-state:paused!important}\n.orbit-app[data-motion=off] .reveal-gradient,.orbit-app[data-motion=off] .reveal-cover-wrap{transition:none}\n@keyframes orbit-float{0%,100%{transform:translateY(-5px) rotate(-12deg) scale(.97)}50%{transform:translateY(7px) rotate(8deg) scale(1.03)}}\n@keyframes orbit-comet {\n  0% {transform:translate(var(--entry-x,48vw),var(--entry-y,42vh)) scale(.28);opacity:.24}\n  12% {opacity:1}\n  57% {transform:translate(0,0) scale(1.04);opacity:1}\n  72%,100% {transform:translate(0,0) scale(1);opacity:1}\n}\n@keyframes orbit-trail {\n  0%,35% {opacity:.64}\n  64%,100% {opacity:0;transform:rotate(var(--entry-angle,39deg)) scaleX(.08)}\n}\n@keyframes orbit-flash {\n  0%,40% {opacity:0;transform:scale(.5)}\n  65% {opacity:calc(var(--intro-glow,.7) * .28);transform:scale(1.12)}\n  100% {opacity:calc(var(--intro-glow,.7) * .13);transform:scale(1.25)}\n}\n@keyframes orbit-word {\n  0%,45% {opacity:0;transform:translateY(5px)}\n  72%,100% {opacity:1;transform:none}\n}\n\n/* Keep every overlay control below the native Windows caption buttons. */\n.orbit-app .intro-layer,.orbit-app .reveal-layer{top:var(--native-titlebar)}\n.orbit-app .intro-word{font-size:23px;letter-spacing:.18em}\n.orbit-app .reveal-gradient{top:calc(var(--native-titlebar) - 15%)}\n.orbit-app .reveal-top .micro,.orbit-app .reveal-kicker{font-family:inherit;font-size:13px;letter-spacing:0;color:#ddd}\n.orbit-app .reveal-kicker{margin:0 0 16px}\n.orbit-app .reveal-title{font-size:clamp(24px,3.4vw,44px);font-weight:650;letter-spacing:-.025em}\n.orbit-app .reveal-stat{font-family:inherit;font-size:13px}.orbit-app .reveal-comment,.orbit-app .reveal-artist{font-size:14px}\n.orbit-app .reveal-bottom{min-height:35px}.orbit-app .reveal-id{display:none}\n.orbit-app .toast{position:fixed;bottom:110px;left:50%;transform:translateX(-50%);max-width:min(90%,550px);background:#eee;color:#111;padding:12px 20px;border-radius:7px;text-align:center;font-size:14px;z-index:99;box-shadow:0 8px 30px #0008}\n@media(max-width:1050px){.orbit-app .page-listen{grid-template-columns:minmax(0,1fr) 230px;gap:25px}.orbit-app .companion-layout{grid-template-columns:minmax(0,1fr) 280px;gap:25px}.orbit-app .settings-card{padding:20px}.orbit-app .collection-grid{grid-template-columns:repeat(auto-fill,minmax(145px,1fr))}}\n@media(max-width:800px){.orbit-app .page-listen,.orbit-app .companion-layout,.orbit-app .session-content,.orbit-app .connections-grid{grid-template-columns:1fr}.orbit-app .stage{width:min(100%,380px)}.orbit-app .panel{margin:25px auto;max-width:480px;width:100%}.orbit-app .modes{grid-template-columns:repeat(4,1fr)}.orbit-app .companion-layout{gap:30px}.orbit-app .music-album{display:none}.orbit-app .collection-heading{gap:20px}.orbit-app .collection-cover{width:140px}.orbit-app .atelier-grid{grid-template-columns:1fr}}\n@media(max-width:560px){.orbit-app h1{font-size:26px}.orbit-app h2{font-size:21px}.orbit-app .page-title{gap:12px;align-items:flex-start;flex-wrap:wrap}.orbit-app .collection-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.orbit-app .collection-card{padding:7px}.orbit-app .collection-card b{font-size:13px}.orbit-app .collection-subtitle{font-size:12px}.orbit-app .collection-heading{align-items:flex-start;flex-direction:column;gap:15px}.orbit-app .collection-cover{max-width:65%;width:160px}.orbit-app .collection-title{font-size:29px;margin:7px 0 12px}.orbit-app .music-row{padding:8px 3px;gap:8px}.orbit-app .track-number{display:none}.orbit-app .music-duration{width:35px;font-size:11px}.orbit-app .row-art{width:34px;height:34px}.orbit-app .library-filter{max-width:100%;width:100%}.orbit-app .library-sort{max-width:100%}.orbit-app .library-toolbar .filter-row{flex-basis:100%}.orbit-app .session-metrics{gap:20px;flex-wrap:wrap}.orbit-app .session-metrics strong{font-size:24px}.orbit-app .modes{grid-template-columns:1fr 1fr}.orbit-app .chat-form{flex-direction:column}.orbit-app .reply{font-size:18px}.orbit-app .reveal-top .micro{font-size:11px}.orbit-app .reveal-content{max-width:100%;padding:15px 5px}}\n\n.orbit-app .music-row[data-current=true] .music-meta b{color:#fff;font-weight:700}\n\n/* Connection and local voice library */\n.orbit-app .setup-dashboard{margin:24px 0 34px}\n.orbit-app .setup-section-heading{display:flex;align-items:center;justify-content:space-between;gap:18px;margin:28px 0 12px}\n.orbit-app .setup-section-heading p,.orbit-app .setup-choice p,.orbit-app .voice-engine p{margin:6px 0;color:#c1c1c1;font-size:13px}\n.orbit-app .setup-providers,.orbit-app .setup-voices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.orbit-app .setup-choice,.orbit-app .voice-engine{border:1px solid #383838;border-radius:9px;background:#1b1b1b;padding:16px}\n.orbit-app .setup-choice[data-active=true],.orbit-app .voice-option[data-active=true]{border-color:var(--accent)}\n.orbit-app .setup-choice h3,.orbit-app .voice-engine h3,.orbit-app .voice-option h4{margin:0}\n.orbit-app .setup-choice .chip{margin-top:10px}\n.orbit-app .setup-form .field[hidden],.orbit-app .setup-provider-form [hidden]{display:none}\n.orbit-app .setup-provider-form{margin-top:14px}\n.orbit-app .voice-option{border:1px solid #383838;border-radius:6px;padding:12px;margin-top:12px}\n.orbit-app .voice-actions{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}\n.orbit-app .voice-option .voice-usage{color:#c4c4c4;font-size:12px}\n.orbit-app .setup-copy{margin-top:12px}\n@media(max-width:700px){.orbit-app .setup-providers,.orbit-app .setup-voices{grid-template-columns:1fr}.orbit-app .setup-section-heading{align-items:flex-start}}\n.orbit-app .setup-form-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.orbit-app .setup-key-link{color:#dadada;font-size:13px;text-underline-offset:3px}\n\n/* Map and discovery controls */\n.orbit-app .neuro-page{\n  --neuro-ink:#eeeff8;--neuro-muted:#a3abc2;--neuro-edge:#272a42;--neuro-accent:#c0beff;\n}\n.orbit-app .neuro-title .subtitle{margin:8px 0 0;color:var(--neuro-muted)}\n.orbit-app .neuro-layout{display:grid;grid-template-columns:minmax(0,2.15fr) minmax(250px,1fr);gap:16px;align-items:start}\n.orbit-app .neuro-map{\n  width:100%;min-width:0;min-height:465px;aspect-ratio:1.39;position:relative;isolation:isolate;overflow:hidden;\n  border:1px solid #303451;border-radius:17px;\n  background:\n    radial-gradient(ellipse at 50% 36%,#24264c 0%,transparent 55%),\n    radial-gradient(ellipse at 15% 0%,#1d1937,transparent 46%),\n    radial-gradient(ellipse at 85% 93%,#0a2630,transparent 49%),#090b17;\n}\n.orbit-app .neuro-map::before{\n  content:'';position:absolute;inset:0;pointer-events:none;\n  background:radial-gradient(circle,#c0d1ff 1px,transparent 1.2px) 7px 9px/24px 24px;\n  opacity:.15;mask-image:radial-gradient(ellipse at 50% 48%,black,transparent 74%);\n}\n.orbit-app .neuro-map[data-has-selection=true]{border-color:color-mix(in srgb,var(--neuro-selection) 55%,#292a40)}\n.orbit-app .neuro-canvas{display:block;width:100%;height:100%;position:absolute;inset:0;touch-action:none;cursor:grab}\n.orbit-app .neuro-canvas[data-pointer=node]{cursor:pointer}\n.orbit-app .neuro-canvas[data-pointer=drag]{cursor:grabbing}\n.orbit-app .neuro-map-header,.orbit-app .neuro-legend{position:absolute;left:16px;pointer-events:none;color:var(--neuro-muted);font-size:12px}\n.orbit-app .neuro-map-header{\n  top:14px;max-width:calc(100% - 32px);padding:8px 12px;border:1px solid #949bba29;\n  border-radius:10px;background:#101326e8;\n}\n.orbit-app .neuro-count{color:var(--neuro-ink);font-weight:640}\n.orbit-app .neuro-liked{color:#ffc089;font-size:11px}\n.orbit-app .neuro-map-empty{position:absolute;inset:auto 62px 57px 16px;pointer-events:none;font-size:13px;color:#c7d2e5;text-shadow:0 1px 8px #000}\n.orbit-app .neuro-map-empty p{margin:0;max-width:340px}\n.orbit-app .neuro-legend{bottom:13px;display:flex;gap:6px 12px;flex-wrap:wrap;right:60px}\n.orbit-app .neuro-legend span{display:flex;align-items:center;gap:6px}\n.orbit-app .neuro-legend i{width:7px;height:7px;border:1px solid #9daaed;border-radius:50%}\n.orbit-app .neuro-legend span:nth-child(2) i{background:#a59dff;border-color:#a59dff}\n.orbit-app .neuro-legend span:nth-child(3) i{background:#ffc089;border-color:#ffc089}\n.orbit-app .neuro-legend span:nth-child(4) i{background:#8bdac9;border-color:#8bdac9}\n.orbit-app .neuro-zoom{position:absolute;right:13px;bottom:13px;display:grid;gap:5px}\n.orbit-app .neuro-zoom button{width:35px;height:35px;padding:0;border-radius:10px;border:1px solid #40486c;background:#15192c;color:#dfe5ff;font-size:18px;line-height:1}\n.orbit-app .neuro-zoom button:hover,.orbit-app .neuro-zoom button[aria-pressed=true]{background:#2b3153;border-color:#8690cb}\n.orbit-app .neuro-hint{position:absolute;z-index:1;max-width:min(280px,85%);white-space:nowrap;text-overflow:ellipsis;overflow:hidden;padding:6px 9px;border:1px solid #5b7296;border-radius:8px;background:#161b33;color:#f5f6ff;font-size:12px;pointer-events:none}\n.orbit-app .neuro-side{display:grid;gap:12px;min-width:0}\n.orbit-app :is(.neuro-controls,.neuro-discovery){\n  padding:15px 16px;background:linear-gradient(155deg,#1d2035,#121622 64%);\n  border:1px solid var(--neuro-edge);border-radius:14px;min-width:0;\n}\n.orbit-app .neuro-side h2{margin:0;color:var(--neuro-ink);font-size:17px;font-weight:650;letter-spacing:-.02em}\n.orbit-app .neuro-discovery .primary{background:#c0beff;color:#171533;border-color:#c0beff}\n.orbit-app .neuro-discovery .primary:hover{background:#dbd9ff}\n.orbit-app [data-neuro=queue-all]{margin-top:7px}\n.orbit-app .neuro-dial{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px 8px;margin:12px 0;color:var(--neuro-ink)}\n.orbit-app .neuro-dial label{font-size:13px;font-weight:620}\n.orbit-app .neuro-boldness-name{font-size:12px;color:#d8d5ff;background:#282545;border-radius:6px;padding:3px 7px;text-align:center}\n.orbit-app .neuro-dial input{grid-column:1/-1;appearance:none;margin:6px 0;height:7px;border-radius:8px;\n  background:linear-gradient(90deg,#7ac9e3,#a79bfa 58%,#ed9dbf) 0/var(--neuro-slider-fill,50%) 100% no-repeat,#37394d;\n}\n.orbit-app .neuro-dial input::-webkit-slider-thumb{appearance:none;width:16px;height:16px;border-radius:50%;background:#ecebff;border:2px solid #938ce1}\n.orbit-app .neuro-dial input::-moz-range-thumb{width:13px;height:13px;border-radius:50%;background:#ecebff;border:2px solid #938ce1}\n.orbit-app .neuro-dial-ends{grid-column:1/-1;display:flex;justify-content:space-between;gap:9px;color:var(--neuro-muted);font-size:11px}\n.orbit-app .neuro-boldness-help{grid-column:1/-1;margin:2px 0 0;color:var(--neuro-muted)}\n.orbit-app .neuro-form-actions,.orbit-app .neuro-groups,.orbit-app .neuro-feedback{display:flex;gap:7px;flex-wrap:wrap;align-items:center}\n.orbit-app .neuro-preference .field{margin:8px 0}\n.orbit-app .neuro-form-actions .field{margin:0;flex:1;min-width:100px}\n.orbit-app .neuro-preference input,.orbit-app .neuro-preference select{border-color:#34374d}\n.orbit-app .neuro-groups{margin:12px 0 0}\n.orbit-app .neuro-groups .chip{overflow-wrap:anywhere;min-width:0;font-size:12px}\n.orbit-app .neuro-taste{display:flex;align-items:center;gap:2px;min-width:0;max-width:100%}\n.orbit-app .neuro-taste [data-neuro=remove]{color:#a5adc3;padding-inline:7px}\n.orbit-app .neuro-anchor{border-left:3px solid var(--neuro-color)}\n.orbit-app .neuro-anchor[aria-pressed=true]{\n  color:var(--neuro-ink);background:color-mix(in srgb,var(--neuro-color) 24%,#15172a);border-color:var(--neuro-color)\n}\n.orbit-app .neuro-status,.orbit-app .neuro-data,.orbit-app .neuro-data p{color:var(--neuro-muted);font-size:12px}\n.orbit-app .neuro-status{margin:9px 0 0}\n.orbit-app .neuro-status:empty{display:none}\n.orbit-app .neuro-data{margin-top:12px}\n.orbit-app .neuro-data summary,.orbit-app .neuro-correction summary{cursor:pointer}\n.orbit-app .neuro-learned-count{margin:0 0 8px}\n.orbit-app .neuro-songs{margin:20px 0}\n.orbit-app .neuro-songs h2{color:var(--neuro-ink)}\n.orbit-app .neuro-results{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,262px),1fr));gap:12px;margin-top:10px;align-items:start}\n.orbit-app .neuro-track{\n  background:linear-gradient(150deg,#1c2034,#141721 62%);border:1px solid var(--neuro-edge);border-top:2px solid\n  color-mix(in srgb,var(--neuro-track-color) 55%,var(--neuro-edge));border-radius:12px;padding:13px;min-width:0;\n}\n.orbit-app .neuro-track:is(:focus-within,[data-focused=true]){border-color:var(--neuro-track-color)}\n.orbit-app .neuro-track.neuro-quiet{background:#161825}\n.orbit-app .neuro-track-main{display:flex;align-items:center;gap:9px}\n.orbit-app .neuro-track-art{width:42px;height:42px;border-radius:6px;object-fit:cover}\n.orbit-app .neuro-track-titles{flex:1;min-width:0}\n.orbit-app .neuro-track h3{margin:0;color:var(--neuro-ink);font-size:15px;overflow-wrap:anywhere}\n.orbit-app .neuro-track p{margin:3px 0;color:var(--neuro-muted);font-size:13px;overflow-wrap:anywhere}\n.orbit-app .neuro-explanation{margin-top:10px;padding:9px 10px;background:#0c0e1b80;border-radius:8px;border-left:2px solid var(--neuro-track-color)}\n.orbit-app .neuro-reason-label{font-size:12px;font-weight:660;color:#ececff}\n.orbit-app .neuro-correction{margin-top:6px;color:#d0cbff;font-size:12px}\n.orbit-app .neuro-correction[open]{border-top:1px solid var(--neuro-edge);padding-top:6px}\n.orbit-app .neuro-correction .field{margin:7px 0}\n.orbit-app .neuro-correction textarea{font-size:13px;min-height:52px}\n.orbit-app .neuro-correction .text-button{margin-left:7px}\n.orbit-app .neuro-feedback{margin-top:9px}\n.orbit-app .neuro-feedback .chip{font-size:11px;padding:4px 8px}\n.orbit-app .neuro-confirm{margin:0 0 14px}\n@media(max-width:900px){\n  .orbit-app .neuro-layout{grid-template-columns:1fr}\n  .orbit-app .neuro-map{min-height:340px;max-height:485px}\n  .orbit-app .neuro-side{grid-template-columns:repeat(2,minmax(0,1fr))}\n}\n@media(max-width:570px){\n  .orbit-app .neuro-map{min-height:280px}\n  .orbit-app .neuro-side{grid-template-columns:1fr}\n}\n\n.orbit-app .home-compact .collection-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,196px),1fr));gap:7px}\n.orbit-app .home-compact .collection-card{display:grid;grid-template-columns:44px minmax(0,1fr);grid-template-rows:1fr 1fr;column-gap:11px;align-items:center;padding:5px 9px 5px 5px;background:#1d1d1d;min-width:0}\n.orbit-app .home-compact .collection-card:hover{background:#2c2c2c}\n.orbit-app .home-compact .collection-art{grid-row:1/-1;width:42px;font-size:21px;box-shadow:none}\n.orbit-app .home-compact .collection-card b{font-size:14px;margin:0;align-self:end}\n.orbit-app .home-compact .collection-subtitle{font-size:12px;align-self:start;margin-top:2px}\n.orbit-app .home-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:9px}\n.orbit-app .section-heading .home-actions{margin-top:0}\n.orbit-app .home-shelf-items .collection-grid{grid-auto-flow:column;grid-auto-columns:clamp(122px,18%,200px);grid-template-columns:none;overflow-x:auto;overscroll-behavior-inline:contain;padding:3px 3px 8px;scrollbar-width:thin}\n.orbit-app .home-shelf>p:empty,.orbit-app .home-library-status:empty{display:none}\n@media(max-width:560px){.orbit-app .home-compact .collection-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr))}.orbit-app .home-shelf-items .collection-grid{grid-auto-columns:132px}}\n\n\n\n.orbit-app .neuro-motion{margin:8px 0 12px}\n.orbit-app .neuro-page[data-expanded=true] .neuro-layout{grid-template-columns:minmax(0,1fr)}\n.orbit-app .neuro-page[data-expanded=true] .neuro-map{height:clamp(340px,69vh,780px);min-height:0;max-height:none;aspect-ratio:auto}\n\n.orbit-app .stage{--visual-energy:0;--visual-scale:1;background:radial-gradient(ellipse at 50% 47%,color-mix(in srgb,var(--visual-color,var(--accent)) 13%,#0b0e12),transparent 65%)}\n.orbit-app .visual-canvas{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}\n.orbit-app[data-mode=art] .disc-wrap{transform:scale(var(--visual-scale))}\n.orbit-app .visual-active-color{display:inline-block;width:12px;height:12px;border:1px solid #ffffff4a;border-radius:50%;vertical-align:-1px}\n.orbit-app .visual-audio .note{margin-bottom:9px}\n.orbit-app[data-mode=art] .disc-wrap{width:65%;border-radius:6%;filter:drop-shadow(0 0 calc(18px + 35px * var(--visual-energy)) color-mix(in srgb,var(--visual-color,var(--accent)) 31%,transparent))}\n.orbit-app[data-mode=waves] .visual-canvas,.orbit-app[data-mode=neurons] .visual-canvas{z-index:2}\n.orbit-app:is([data-mode=art],[data-mode=waves],[data-mode=neurons],[data-mode=terrain],[data-mode=hifi]) .rotor{border-radius:inherit;animation:none}\n.orbit-app:is([data-mode=art],[data-mode=waves],[data-mode=neurons],[data-mode=terrain],[data-mode=hifi]) .cover{border-radius:inherit}\n.orbit-app:is([data-mode=art],[data-mode=waves],[data-mode=neurons],[data-mode=terrain],[data-mode=hifi]) :is(.disc-shine,.hub){display:none}\n.orbit-app [data-mode=waves] i{border-radius:2px 55% 2px 55%;transform:rotate(-16deg)}\n.orbit-app [data-mode=art] i,.orbit-app [data-mode=terrain] i,.orbit-app [data-mode=hifi] i{border-radius:4px}\n.orbit-app [data-mode=neurons] i{border-style:dashed}\n\n.orbit-app[data-lite=true] .disc-wrap{filter:none}\n.orbit-app[data-lite=true] .disc-shine{mix-blend-mode:normal;opacity:.36}\n.orbit-app[data-running=true]:is([data-mode=cd],[data-mode=vinyl]) .rotor{animation-play-state:running}\n.orbit-app:is([data-mode=cd],[data-mode=vinyl]) .stage{background:none}\n.orbit-app[data-mode=vinyl] .disc-wrap{width:77%}\n.orbit-app[data-mode=vinyl] .rotor{\n  background:repeating-radial-gradient(circle at center,#141416 0 2px,#242426 2.5px 3px,#131315 3.5px 5px);\n  box-shadow:inset 0 0 0 1px #a5a5ae60,inset 0 0 0 5px #0a0a0b;\n}\n.orbit-app[data-mode=vinyl] .cover{position:absolute;inset:31%;width:38%;height:38%;box-shadow:0 0 0 2px #101012}\n.orbit-app[data-mode=vinyl] .disc-shine{\n  background:conic-gradient(from 20deg,transparent 0 18deg,#e8ebff2c 32deg,transparent 47deg 192deg,#e8ebff30 216deg,transparent 236deg);\n  box-shadow:none;\n}\n.orbit-app[data-mode=vinyl] .hub{inset:48.4%;background:#0a0a0b;border:1px solid #bcb6b577;box-shadow:none}\n.orbit-app[data-mode=vinyl] .hub:after{display:none}\n.orbit-app .mode[data-mode=vinyl] i{box-shadow:inset 0 0 0 2px #171717,inset 0 0 0 3px #a9a9ac}\n.orbit-app:is([data-mode=halo],[data-mode=dots],[data-mode=orbit]) .disc-wrap{width:52%;filter:none}\n.orbit-app:is([data-mode=halo],[data-mode=dots],[data-mode=orbit]) .rotor{animation:none}\n.orbit-app:is([data-mode=halo],[data-mode=dots],[data-mode=orbit]) :is(.disc-shine,.hub){display:none}\n\n.orbit-app :is(.neuro-guide,.neuro-memory){\n  margin:0 0 16px;padding:15px 16px;border-color:var(--neuro-edge);border-radius:14px;background:#171a2b\n}\n.orbit-app .neuro-guide-head,.orbit-app .neuro-guide-form,.orbit-app .neuro-memory-actions{\n  display:flex;align-items:center;gap:8px;flex-wrap:wrap\n}\n.orbit-app .neuro-guide-head{justify-content:space-between}\n.orbit-app .neuro-guide h2{margin:0;font-size:18px}\n.orbit-app .neuro-guide-head .tiny{margin:3px 0 0}\n.orbit-app .neuro-guide-slots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0}\n.orbit-app .neuro-slot{\n  min-height:57px;padding:7px 9px;position:relative;border:1px solid #3a4062;border-radius:9px;background:#111426;\n  display:grid;align-content:center;overflow-wrap:anywhere\n}\n.orbit-app .neuro-slot:has(button){padding-right:38px}\n.orbit-app .neuro-slot button{position:absolute;top:7px;right:6px}\n.orbit-app .neuro-slot :is(small,span){color:#b8bcd5}\n.orbit-app .neuro-guide-form input{\n  flex:1 1 210px;min-width:0;padding:8px 10px;background:#111426;border:1px solid #4b5275;border-radius:9px\n}\n.orbit-app .neuro-guide-results{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:6px}\n.orbit-app .neuro-guide-results button{text-align:left;white-space:normal}\n.orbit-app .neuro-guide-status{margin:7px 0}\n.orbit-app .neuro-guide [data-neuro=guide-save]{margin-top:10px}\n.orbit-app .neuro-memory summary{cursor:pointer;font-weight:630;color:var(--neuro-ink)}\n.orbit-app .neuro-memory-summary,.orbit-app .neuro-keys{margin:5px 0 8px}\n.orbit-app .neuro-memory-list{list-style:none;margin:8px 0;padding:0}\n.orbit-app .neuro-memory-list li{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:8px;align-items:center;border-top:1px solid #313650;padding:5px 0}\n.orbit-app .neuro-memory-list span{overflow-wrap:anywhere}\n.orbit-app .neuro-memory-list small{color:var(--neuro-muted)}\n.orbit-app .neuro-memory-status:empty{display:none}\n.orbit-app [data-neuro=save-playlist]{margin-top:8px}\n@media(max-width:580px){.orbit-app .neuro-guide-slots{grid-template-columns:1fr}}\n\n/* ORBIT 0.17.0 (redesenho) \u2014 In\u00edcio, barra lateral e player.\n   Neutro e escuro por padr\u00e3o. A cor de destaque aparece no item selecionado, no bot\u00e3o de tocar e no progresso.\n   Vidro fosco s\u00f3 na barra superior, no cart\u00e3o \"Tocando agora\" e no player; o Modo leve troca por fundo s\u00f3lido. */\n.orbit-app{\n  --rail-w:232px;--top-h:68px;--dock-h:80px;--dock-gap:12px;--dock-space:calc(var(--dock-h) + var(--dock-gap) + 28px);\n  --ink:#f5f5f5;--ink-2:#b8b8b8;--ink-3:#939393;--line:#ffffff14;--rail-bg:#0a0a0a;--raised:#1c1c1c;\n  --glow:color-mix(in srgb,var(--accent) 30%,transparent);--tint:color-mix(in srgb,var(--accent) 10%,#1b1b1b);\n  --ring:color-mix(in srgb,var(--accent) 28%,transparent)\n}\n.orbit-app .shell{position:relative;height:100%}\n.orbit-app .workspace{display:grid;grid-template-columns:var(--rail-w) minmax(0,1fr);height:100%;min-height:0}\n.orbit-app .icon-button{border:0;background:transparent;display:grid;place-items:center;border-radius:50%;width:36px;height:36px;padding:0;flex-shrink:0;color:var(--ink-2);position:relative}\n.orbit-app .icon-button:hover{background:#ffffff14;color:#fff}\n.orbit-app svg.ico{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\n.orbit-app svg.ico[data-solid]{fill:currentColor}\n\n/* Barra lateral */\n.orbit-app .rail{display:flex;flex-direction:column;padding:16px 14px 14px;background:var(--rail-bg);border-right:1px solid #ffffff0a;overflow:auto;min-width:0;min-height:0}\n.orbit-app .brand{display:flex;align-items:center;gap:13px;padding:6px 12px 20px;font-size:18px;font-weight:750;letter-spacing:.14em;color:var(--ink)}\n.orbit-app .brand-mark{width:26px;height:26px;border:1.75px solid currentColor;border-radius:50%;position:relative;transform:rotate(-35deg);flex-shrink:0}\n.orbit-app .brand-mark:after{content:'';position:absolute;inset:7px -5px;border:1.75px solid currentColor;border-radius:50%}\n.orbit-app .brand-mark:before{content:'';position:absolute;z-index:1;width:6px;height:6px;right:-8px;top:10px;border-radius:50%;background:var(--accent)}\n.orbit-app .rail-group{display:flex;flex-direction:column;gap:2px}\n.orbit-app .rail-listen,.orbit-app .rail-tools{margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}\n.orbit-app .rail-settings{margin-top:auto;padding-top:12px;border-top:1px solid var(--line)}\n.orbit-app .rail-heading{padding:0 12px 6px;font-size:12px;font-weight:600;color:var(--ink-3)}\n.orbit-app .rail button{position:relative;display:flex;align-items:center;gap:14px;width:100%;flex-shrink:0;padding:0 12px;border:0;border-radius:10px;background:none;color:var(--ink-2);text-align:left;font-weight:600}\n.orbit-app .rail [data-icon]{display:grid;place-items:center;width:24px;flex-shrink:0}\n.orbit-app .rail .rail-main{min-height:46px;font-size:15.5px;font-weight:650}\n.orbit-app .rail .rail-main svg.ico{width:24px;height:24px}\n.orbit-app .rail .rail-mid{min-height:42px;font-size:14.5px}\n.orbit-app .rail .rail-mid svg.ico{width:22px;height:22px}\n.orbit-app .rail .rail-sub{min-height:36px;font-size:13.5px;font-weight:550;color:#a6a6a6}\n.orbit-app .rail .rail-sub svg.ico{width:19px;height:19px}\n.orbit-app .rail button:hover{color:var(--ink);background:#ffffff0c}\n.orbit-app .rail button[aria-pressed=true]{color:var(--ink);font-weight:700;background:var(--tint);box-shadow:inset 0 0 0 1px var(--ring),0 0 24px -6px var(--glow)}\n.orbit-app .rail button[aria-pressed=true] [data-icon]{color:var(--accent)}\n.orbit-app .rail button[aria-pressed=true]:before{content:'';position:absolute;left:-14px;top:11px;bottom:11px;width:3px;border-radius:0 3px 3px 0;background:var(--accent)}\n.orbit-app .rail-bottom{padding:14px 12px 2px;display:flex;flex-direction:column;gap:2px;font-size:11.5px;color:var(--ink-3)}\n.orbit-app .environment{color:var(--ink-3);font-size:11.5px}\n\n/* Barra superior: voltar, busca sempre \u00e0 vista e sa\u00edda */\n.orbit-app .pages{position:relative;scroll-padding-top:var(--top-h);scroll-padding-bottom:var(--dock-space)}\n.orbit-app .header{position:sticky;top:0;z-index:5;height:var(--top-h);margin-bottom:calc(var(--top-h) * -1);display:flex;align-items:center;gap:16px;padding:0 28px 0 24px;background:linear-gradient(#121212f2,#121212cc);-webkit-backdrop-filter:blur(16px) saturate(1.25);backdrop-filter:blur(16px) saturate(1.25);box-shadow:0 1px 0 #ffffff0d}\n.orbit-app .browse-toolbar{display:flex;align-items:center;gap:12px;min-width:0;flex:1}\n.orbit-app .nav-back{background:#ffffff0f}\n.orbit-app .search-form{display:flex;align-items:center;gap:12px;width:100%;max-width:560px;height:44px;padding:0 18px;background:#ffffff10;border:1px solid #ffffff14;border-radius:999px;color:var(--ink-2)}\n.orbit-app .search-form:hover{background:#ffffff16}\n.orbit-app .search-form:focus-within{background:#ffffff18;border-color:#f2f2f2}\n.orbit-app .search-form [data-icon]{display:grid;flex-shrink:0}\n.orbit-app .music-search{background:transparent;border:0;outline:none;min-width:0;width:100%;font-size:14.5px;color:var(--ink)}\n.orbit-app .music-search:focus-visible{outline:none}\n.orbit-app .header-right{display:flex;gap:10px;align-items:center}\n.orbit-app .end-session{border:1px solid #ffffff2e;background:transparent;border-radius:999px;padding:8px 16px;font-size:12.5px;font-weight:600;color:var(--ink-2);white-space:nowrap}\n.orbit-app .end-session:hover{border-color:#ddd;color:#fff}\n.orbit-app .close{width:36px;height:36px;border:0;background:transparent;border-radius:50%;color:var(--ink-2);display:grid;place-items:center;padding:0}\n.orbit-app .close:hover{background:#ffffff14;color:#fff}\n\n/* Conte\u00fado: hierarquia por tamanho, peso e contraste */\n.orbit-app .page{width:100%;max-width:1480px;margin:0 auto;padding:calc(var(--top-h) + 22px) 36px var(--dock-space);min-height:100%}\n.orbit-app .page-title{display:flex;align-items:center;gap:20px;margin-bottom:6px}\n.orbit-app h1{font-size:32px;font-weight:750;letter-spacing:-.032em}\n.orbit-app .music-page .section-heading{margin:28px 0 6px}\n.orbit-app .music-page .section-heading h2{font-size:20px;font-weight:700;letter-spacing:-.02em}\n.orbit-app .section-heading .text-button{color:var(--ink-2);font-weight:600;white-space:nowrap}\n.orbit-app .section-heading .home-actions{margin:0}\n.orbit-app .subtle{color:var(--ink-3)}\n.orbit-app .collection-card{border-radius:12px}\n.orbit-app .collection-card:hover{background:#ffffff0d}\n.orbit-app .collection-art{border-radius:10px;box-shadow:0 8px 20px #0000004d}\n.orbit-app .collection-card b{font-size:14px;font-weight:650;margin:11px 0 2px;letter-spacing:-.005em}\n.orbit-app .collection-subtitle{font-size:12.5px;color:var(--ink-2)}\n.orbit-app .home-library .collection-grid{grid-template-columns:repeat(auto-fill,minmax(156px,1fr));gap:4px}\n.orbit-app .artist-art{border-radius:50%}\n\n/* Tocando agora: compacto, ao lado do t\u00edtulo */\n.orbit-app .now-playing{display:flex;align-items:center;gap:12px;margin:0 0 0 auto;max-width:min(44%,400px);min-width:0;padding:6px 8px 6px 6px;border:1px solid #ffffff16;border-radius:16px;background:#ffffff0b;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}\n.orbit-app .now-cover{width:52px;height:52px;border-radius:10px;object-fit:cover;flex-shrink:0}\n.orbit-app .now-meta{display:grid;min-width:0;flex:1;line-height:1.3}\n.orbit-app .now-meta .subtle{font-size:11.5px}\n.orbit-app .now-title{font-size:14.5px;font-weight:650;letter-spacing:-.01em;margin:1px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.orbit-app .now-artist{margin:1px 0 0;font-size:12.5px;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n\n/* Vistas no ORBIT: capas grandes em uma faixa rol\u00e1vel */\n.orbit-app .home-recent-section .section-heading{margin-top:24px}\n.orbit-app .home-recent-section .home-compact .collection-grid{display:grid;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:clamp(128px,15.2%,176px);gap:4px;overflow-x:auto;padding:6px 0 12px;scroll-snap-type:x proximity;overscroll-behavior-inline:contain}\n.orbit-app .home-recent-section .home-compact .collection-card{display:flex;flex-direction:column;align-items:stretch;padding:10px;background:transparent;scroll-snap-align:start}\n.orbit-app .home-recent-section .home-compact .collection-card:hover{background:#ffffff0d}\n.orbit-app .home-recent-section .home-compact .collection-art{width:100%;grid-row:auto;font-size:50px;box-shadow:0 8px 20px #0000004d}\n.orbit-app .home-recent-section .home-compact .collection-card b{margin:11px 0 2px;font-size:14px;align-self:auto}\n.orbit-app .home-recent-section .home-compact .collection-subtitle{font-size:12.5px;align-self:auto;margin:0}\n/* Atalhos e recentes do Spotify: linhas curtas com capa de 48 px */\n.orbit-app .home-compact .collection-card{grid-template-columns:48px minmax(0,1fr);background:var(--raised);border-radius:10px}\n.orbit-app .home-compact .collection-art{width:48px;border-radius:8px;box-shadow:none}\n\n/* Player flutuante: faixa atual, tocar/pausar e progresso em primeiro plano */\n.orbit-app .player-bar{position:absolute;z-index:6;left:calc(var(--rail-w) + var(--dock-gap));right:14px;bottom:var(--dock-gap);height:var(--dock-h);display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,1.6fr) auto;align-items:center;gap:20px;padding:0 20px 0 12px;border:1px solid #ffffff18;border-radius:20px;background:#17171ac9;-webkit-backdrop-filter:blur(24px) saturate(1.5);backdrop-filter:blur(24px) saturate(1.5);box-shadow:0 14px 36px #000a,inset 0 1px 0 #ffffff14;min-width:0}\n.orbit-app .player-track{display:flex;align-items:center;gap:14px;min-width:0}\n.orbit-app .playing-art{width:56px;height:56px;border:0;border-radius:12px;padding:0;overflow:hidden;flex-shrink:0;background:#242424;box-shadow:0 6px 16px #0006}\n.orbit-app .player-cover{width:100%;height:100%;object-fit:cover;display:block}\n.orbit-app .playing-meta{display:flex;flex-direction:column;gap:3px;min-width:0}\n.orbit-app .playing-title{font-weight:650;font-size:15px;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.orbit-app .playing-artist{font-size:12.5px;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.orbit-app .player-center{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:0}\n.orbit-app .transport{display:flex;justify-content:center;align-items:center;gap:18px}\n.orbit-app .transport button{border:0;background:transparent;color:var(--ink-2);width:34px;height:34px;display:grid;place-items:center;padding:0;border-radius:50%}\n.orbit-app .transport button:hover{color:#fff}\n.orbit-app .transport .play{width:44px;height:44px;background:var(--accent);color:var(--accent-ink,#10160c);transition:transform .12s}\n.orbit-app .transport .play:hover{color:var(--accent-ink,#10160c);transform:scale(1.05)}\n.orbit-app .transport .play svg.ico{width:20px;height:20px}\n.orbit-app .transport [data-action=back] svg.ico,.orbit-app .transport [data-action=next] svg.ico{width:22px;height:22px}\n.orbit-app .progress-row{display:flex;align-items:center;gap:10px;width:100%;max-width:560px;font-size:11.5px;color:var(--ink-2);font-variant-numeric:tabular-nums}\n.orbit-app .time{width:36px;min-width:36px;text-align:center}\n.orbit-app .time.elapsed{text-align:right}.orbit-app .time.duration{text-align:left}\n.orbit-app .player-bar input[type=range]{-webkit-appearance:none;appearance:none;height:16px;margin:0;background:transparent;cursor:pointer;--fill:0%}\n.orbit-app .player-bar input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:linear-gradient(90deg,var(--accent) var(--fill),#ffffff30 var(--fill))}\n.orbit-app .player-bar input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:12px;height:12px;margin-top:-4px;border:0;border-radius:50%;background:#fff;opacity:0;transition:opacity .12s}\n.orbit-app .player-bar input[type=range]:hover::-webkit-slider-thumb,.orbit-app .player-bar input[type=range]:focus-visible::-webkit-slider-thumb{opacity:1}\n.orbit-app .player-bar input[type=range]::-moz-range-track{height:4px;border-radius:4px;background:#ffffff30}\n.orbit-app .player-bar input[type=range]::-moz-range-progress{height:4px;border-radius:4px;background:var(--accent)}\n.orbit-app .player-bar input[type=range]::-moz-range-thumb{width:12px;height:12px;border:0;border-radius:50%;background:#fff}\n.orbit-app .player-bar input[type=range]:disabled{opacity:.4;cursor:default}\n.orbit-app .player-tools{display:flex;align-items:center;gap:12px;justify-self:end;min-width:0}\n.orbit-app .tool-group{display:flex;align-items:center;gap:2px}\n.orbit-app .player-volume{display:flex;align-items:center;gap:2px;padding-left:12px;border-left:1px solid var(--line)}\n.orbit-app .volume-slider{width:clamp(64px,7vw,96px)}\n.orbit-app .player-order[aria-pressed=true]{color:var(--accent)}\n.orbit-app .player-order[aria-pressed=true]:after{content:'';position:absolute;left:50%;bottom:3px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--accent)}\n.orbit-app .toast{bottom:calc(var(--dock-h) + var(--dock-gap) + 16px)}\n.orbit-app .page.page-lyrics{padding-top:calc(var(--top-h) + 14px);padding-bottom:var(--dock-space)}\n\n/* Modo leve: sem desfoque, s\u00f3 fundos s\u00f3lidos e sem brilho externo */\n.orbit-app[data-lite=true] :is(.header,.player-bar,.now-playing){-webkit-backdrop-filter:none;backdrop-filter:none}\n.orbit-app[data-lite=true] .header{background:#121212}\n.orbit-app[data-lite=true] .player-bar{background:#1b1b1d;box-shadow:0 6px 16px #000a}\n.orbit-app[data-lite=true] .now-playing{background:#1b1b1d}\n.orbit-app[data-lite=true] .rail button[aria-pressed=true]{box-shadow:inset 0 0 0 1px var(--ring)}\n/* Movimento reduzido ou desligado: sem transi\u00e7\u00f5es */\n.orbit-app[data-motion=off] :is(.transport .play,.player-bar input[type=range]::-webkit-slider-thumb){transition:none}\n@media(prefers-reduced-motion:reduce){.orbit-app :is(.transport .play,.player-bar input[type=range]::-webkit-slider-thumb){transition:none}.orbit-app .transport .play:hover{transform:none}}\n@media(forced-colors:active){.orbit-app .rail button[aria-pressed=true]{outline:2px solid Highlight}.orbit-app .player-bar{border-color:CanvasText}}\n\n/* Janelas menores */\n@media(max-width:1100px){\n  .orbit-app{--rail-w:200px}\n  .orbit-app .page{padding-left:24px;padding-right:24px}\n  .orbit-app .header{padding:0 18px}\n  .orbit-app .player-bar{grid-template-columns:minmax(0,1fr) minmax(240px,1.2fr) auto;gap:14px}\n  .orbit-app .volume-slider{width:56px}\n  .orbit-app .player-tools{gap:8px}\n  .orbit-app .tool-group .mark{display:none}\n  .orbit-app .now-playing{max-width:min(48%,340px)}\n}\n@media(max-width:980px){\n  .orbit-app .end-session{padding:8px 12px}\n}\n@media(max-width:800px){\n  .orbit-app{--rail-w:64px}\n  .orbit-app .rail{padding:14px 8px}\n  .orbit-app .brand{padding:6px 0 16px;justify-content:center}\n  .orbit-app .brand-word,.orbit-app .nav-label,.orbit-app .rail-heading,.orbit-app .rail-bottom{display:none}\n  .orbit-app .rail button{justify-content:center;padding:0;width:48px;margin:0 auto}\n  .orbit-app .rail button[aria-pressed=true]:before{left:-8px}\n  .orbit-app .player-bar{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:'track tools' 'center center';height:auto;row-gap:2px;padding:10px 14px}\n  .orbit-app{--dock-h:118px}\n  .orbit-app .player-track{grid-area:track}.orbit-app .player-center{grid-area:center}.orbit-app .player-tools{grid-area:tools}\n  .orbit-app .volume-slider,.orbit-app .tool-group .player-visualizer{display:none}\n  .orbit-app .player-volume{border:0;padding:0}\n  .orbit-app .now-playing{display:none}\n  .orbit-app .home-recent-section .home-compact .collection-grid{grid-auto-columns:140px}\n}\n@media(max-width:560px){\n  .orbit-app .page{padding-left:16px;padding-right:16px}\n  .orbit-app h1{font-size:26px}\n  .orbit-app .nav-back,.orbit-app .end-session{display:none}\n  .orbit-app .header{padding:0 12px;gap:8px}\n  .orbit-app .player-bar{left:calc(var(--rail-w) + 6px);right:8px}\n}\n\n/* Ajustes finos */\n.orbit-app .home-recent-section .home-compact .collection-grid,.orbit-app .home-library .collection-grid{margin-inline:-10px}\n.orbit-app .shell:after{content:'';position:absolute;z-index:5;left:var(--rail-w);right:10px;bottom:0;height:var(--dock-gap);background:#121212;pointer-events:none}\n.orbit-app .library-filter,.orbit-app .library-sort{height:38px;padding:0 14px;background:#ffffff10;border:1px solid #ffffff14;border-radius:999px;color:var(--ink)}\n.orbit-app .library-filter:focus-visible,.orbit-app .library-sort:focus-visible{outline-offset:2px}\n.orbit-app .page-listen{align-items:start}\n.orbit-app .page-listen .listening{position:sticky;top:calc(var(--top-h) + 22px);justify-content:flex-start;gap:6px}\n.orbit-app .page-listen .stage{margin:10px 0 0}\n@media(max-width:800px){.orbit-app .shell:after{left:var(--rail-w)}.orbit-app .page-listen .listening{position:static}}\n\n/* Keep icons sharp and the layout stable while scrollbars appear. */\n.orbit-app svg.ico {shape-rendering:geometricPrecision}\n.orbit-app :is(.pages,.rail) {scrollbar-gutter:stable}\n.orbit-app .search-notice {\n  display:flex;align-items:center;justify-content:space-between;gap:8px 18px;flex-wrap:wrap;\n  padding:10px 14px;margin:12px 0 16px;border:1px solid var(--line);border-radius:9px;\n  color:var(--ink-2);background:#ffffff06;\n}\n.orbit-app .search-notice p {margin:0}\n.orbit-app .search-results .empty-state .text-button {margin-inline:8px}\n\n.orbit-app .search-form:focus-within {border-color:#ffffff65}\n.orbit-app .rail button {transition-duration:.15s}\n@media(prefers-reduced-motion:reduce){\n  .orbit-app .rail button {transition:none}\n}\n.orbit-app .transport [data-action=next][aria-busy=true] {opacity:.6}\n\n.orbit-app .neuro-hint{font:500 11px/1 ui-monospace,Consolas,monospace;letter-spacing:.04em;border-color:#ffffff2e;background:#0c0e1ae6;border-radius:10px;padding:7px 11px;box-shadow:0 10px 30px #0008}\n\n/*\n  Tela de letras.\n  Camadas: fundo ambiente com as cores da capa (.lyrics-ambient) \u2192 cabe\u00e7alho com contexto da faixa \u2192 letra.\n  Geometria est\u00e1vel: tamanho, peso, espa\u00e7amento e quebra de linha s\u00e3o os mesmos em todos os estados do verso;\n  s\u00f3 cor, opacidade e brilho mudam. Assim o destaque nunca empurra os outros versos, mesmo em versos longos.\n  Modo leve: sem desfoque e sem brilho. Movimento reduzido ou desligado: sem transi\u00e7\u00f5es.\n*/\n.orbit-app .page.page-lyrics {\n  --lyrics-color-1:#334740;\n  --ly-base:var(--look-lyrics-bg,#151817);\n  --ly-ink:var(--look-lyrics-ink,#a1a9a2);\n  --ly-active:var(--look-lyrics-active,color-mix(in srgb,#fff 90%,var(--lyrics-color-3,var(--lyrics-color-1))));\n  --ly-glow:var(--lyrics-color-3,var(--lyrics-color-2,#ffffff));\n  --ly-size:clamp(1.4rem,3vw,2.5rem);\n  --ly-fs:calc(var(--ly-size) * var(--look-lyrics-size,1));\n  --ly-gap:var(--look-lyrics-gap,clamp(8px,1.6vh,16px));\n  --ly-inset:clamp(12px,1.6vw,22px);\n  --ly-fade-top:44px;\n  --ly-fade-bottom:72px;\n  position:relative;\n  isolation:isolate;\n  display:grid;\n  grid-template-rows:auto minmax(0,1fr);\n  height:100%;\n  min-height:280px;\n  max-width:none;\n  padding:calc(var(--top-h) + 8px) max(4px,calc(clamp(16px,3.4vw,48px) - var(--ly-inset))) var(--dock-space);\n  overflow:hidden;\n  background:var(--ly-base);\n}\n@supports (width:1cqi) {\n  .orbit-app .page.page-lyrics {--ly-size:clamp(1.4rem,4.4cqi,2.5rem)}\n}\n/* Com a tela de letras aberta, a barra superior deixa a cor passar. */\n.orbit-app[data-page=lyrics][data-lite][data-surface] .header {\n  background:transparent;\n  -webkit-backdrop-filter:none;\n  backdrop-filter:none;\n  box-shadow:none;\n}\n\n/* ---------- Fundo ambiente: tons da capa como vidro fosco ---------- */\n.orbit-app .lyrics-ambient {\n  position:absolute;\n  inset:0;\n  z-index:-1;\n  overflow:hidden;\n  pointer-events:none;\n}\n.orbit-app .lyrics-ambient i {\n  position:absolute;\n  border-radius:50%;\n  -webkit-mask-image:radial-gradient(closest-side,#000 18%,transparent 100%);\n  mask-image:radial-gradient(closest-side,#000 18%,transparent 100%);\n}\n.orbit-app .lyrics-ambient i:nth-child(1) {\n  width:120%;height:95%;left:-32%;top:-42%;\n  background:color-mix(in srgb,var(--lyrics-color-1) 82%,#fff 6%);\n  opacity:.9;\n}\n.orbit-app .lyrics-ambient i:nth-child(2) {\n  width:78%;height:82%;right:-28%;top:6%;\n  background:color-mix(in srgb,var(--lyrics-color-2,var(--lyrics-color-1)) 84%,#000);\n  opacity:.6;\n}\n.orbit-app .lyrics-ambient i:nth-child(3) {\n  width:100%;height:70%;left:2%;bottom:-44%;\n  background:color-mix(in srgb,var(--lyrics-color-3,var(--lyrics-color-1)) 78%,#000);\n  opacity:.4;\n}\n/* V\u00e9u fosco: escurece e uniformiza para a letra sempre ter contraste. */\n.orbit-app .lyrics-ambient::after {\n  content:'';\n  position:absolute;\n  inset:0;\n  background:linear-gradient(180deg,\n    color-mix(in srgb,var(--ly-base) 26%,transparent),\n    color-mix(in srgb,var(--ly-base) 50%,transparent) 55%,\n    color-mix(in srgb,var(--ly-base) 80%,transparent));\n}\n.orbit-app[data-lite=false] .lyrics-ambient::after {\n  -webkit-backdrop-filter:blur(34px) saturate(1.2);\n  backdrop-filter:blur(34px) saturate(1.2);\n}\n.orbit-app[data-look-lyrics-album=false] .lyrics-ambient {display:none}\n.orbit-app[data-look-lyrics-album=false] .page-lyrics {\n  --ly-active:var(--look-lyrics-active,#fff);\n  --ly-glow:#fff;\n}\n.orbit-app[data-motion=on] .lyrics-ambient i {transition:background-color .9s ease}\n\n/* ---------- Cabe\u00e7alho: contexto da faixa e controles ---------- */\n.orbit-app .lyrics-header {\n  display:flex;\n  justify-content:space-between;\n  align-items:center;\n  flex-wrap:wrap;\n  gap:12px 24px;\n  min-width:0;\n  padding:4px var(--ly-inset) 14px;\n}\n.orbit-app .lyrics-meta {display:flex;align-items:center;flex:1 1 300px;min-width:0;gap:14px;padding:0}\n.orbit-app .lyrics-cover {\n  width:60px;\n  height:60px;\n  flex:none;\n  object-fit:cover;\n  border-radius:10px;\n  box-shadow:0 0 0 1px #ffffff1a,0 12px 28px -10px #000c;\n}\n.orbit-app .lyrics-id {display:grid;gap:1px;min-width:0}\n.orbit-app .lyrics-id p {margin:0;min-width:0;overflow-wrap:anywhere}\n.orbit-app .lyrics-eyebrow {\n  margin:0 0 3px;\n  color:#b4bbb6;\n  font-size:.68rem;\n  font-weight:650;\n  letter-spacing:.14em;\n  line-height:1.2;\n  text-transform:uppercase;\n}\n.orbit-app .lyrics-track {\n  display:-webkit-box;\n  -webkit-box-orient:vertical;\n  -webkit-line-clamp:2;\n  overflow:hidden;\n  color:#f6f8f6;\n  font-size:1.14rem;\n  font-weight:650;\n  letter-spacing:-.02em;\n  line-height:1.25;\n}\n.orbit-app .lyrics-id .lyrics-artist {color:#cfd5d0;font-size:.88rem}\n.orbit-app .lyrics-id .lyrics-credit {margin-top:2px;color:#aab2ac;font-size:.74rem}\n.orbit-app .lyrics-actions {display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:8px}\n.orbit-app .lyrics-actions :is(.chip,.text-button) {\n  display:inline-flex;\n  align-items:center;\n  gap:8px;\n  min-height:36px;\n  padding:6px 14px;\n  border-radius:999px;\n  font-size:.8rem;\n  white-space:nowrap;\n}\n.orbit-app .lyrics-actions .chip {\n  border:1px solid #ffffff24;\n  background:color-mix(in srgb,#fff 9%,transparent);\n  color:#f1f4f1;\n}\n.orbit-app .lyrics-actions .chip:hover {background:color-mix(in srgb,#fff 17%,transparent)}\n.orbit-app .lyrics-actions .text-button {color:#cfd5d0}\n.orbit-app .lyrics-actions .text-button:hover {color:#fff}\n.orbit-app .lyrics-full svg {width:15px;height:15px}\n/* Ligado: tom suave do acento, sem bloco cheio. O ponto diferencia sem depender s\u00f3 da cor. */\n.orbit-app .lyrics-actions .chip[aria-pressed=true] {\n  border-color:color-mix(in srgb,var(--accent) 52%,transparent);\n  background:color-mix(in srgb,var(--accent) 20%,transparent);\n  color:color-mix(in srgb,var(--accent) 80%,#fff);\n  font-weight:600;\n}\n.orbit-app .lyrics-actions .chip[aria-pressed=true]:hover {background:color-mix(in srgb,var(--accent) 30%,transparent)}\n.orbit-app .lyrics-follow::before {\n  content:'';\n  width:8px;\n  height:8px;\n  box-sizing:border-box;\n  border:1.5px solid currentColor;\n  border-radius:50%;\n}\n.orbit-app .lyrics-follow[aria-pressed=true]::before {background:currentColor}\n/* Desligado (depois de rolar \u00e0 m\u00e3o): fica evidente como voltar ao verso atual. */\n.orbit-app .lyrics-actions .lyrics-follow[aria-pressed=false] {\n  border-color:color-mix(in srgb,var(--accent) 60%,transparent);\n  color:#fff;\n}\n\n/* ---------- Letra ---------- */\n.orbit-app .lyrics-panel {position:relative;display:grid;grid-template-rows:minmax(0,1fr);min-height:0;border-radius:16px}\n.orbit-app .lyrics-panel:has(.lyrics-scroll:focus-visible) {outline:2px solid var(--accent);outline-offset:2px}\n.orbit-app .lyrics-scroll {\n  min-height:0;\n  overflow:auto;\n  overflow-anchor:none;\n  overscroll-behavior:contain;\n  scrollbar-gutter:stable;\n  scrollbar-width:thin;\n  scrollbar-color:#ffffff30 transparent;\n  scroll-padding-block:var(--ly-fade-bottom);\n  container-type:inline-size;\n  -webkit-mask-image:linear-gradient(180deg,transparent 0,#000 var(--ly-fade-top),#000 calc(100% - var(--ly-fade-bottom)),transparent 100%);\n  mask-image:linear-gradient(180deg,transparent 0,#000 var(--ly-fade-top),#000 calc(100% - var(--ly-fade-bottom)),transparent 100%);\n}\n.orbit-app .lyrics-scroll:focus-visible {outline:none}\n.orbit-app .lyrics-scroll:has(.lyrics-status:not([hidden])),\n.orbit-app .lyrics-scroll:focus-within {-webkit-mask-image:none;mask-image:none}\n.orbit-app .lyrics-status {\n  max-width:36rem;\n  margin:18px 0;\n  padding:16px 18px;\n  border:1px solid #ffffff1f;\n  border-radius:16px;\n  background:color-mix(in srgb,#000 30%,transparent);\n  color:#e3e7e3;\n  font-size:.95rem;\n  line-height:1.5;\n}\n.orbit-app .lyrics-status[hidden] {display:none}\n.orbit-app .lyrics-list {\n  display:grid;\n  max-width:62rem;\n  margin:0;\n  padding:max(var(--ly-fade-top),clamp(14px,3.5vh,36px)) var(--ly-inset) var(--ly-fade-bottom);\n  gap:var(--ly-gap);\n}\n.orbit-app .page-lyrics[data-synced=true] .lyrics-list {padding-bottom:clamp(120px,40dvh,420px)}\n\n.orbit-app .lyrics-line {\n  display:block;\n  box-sizing:border-box;\n  width:calc(100% + var(--ly-inset) * 2);\n  margin:0 calc(var(--ly-inset) * -1);\n  padding:.14em var(--ly-inset);\n  border:0;\n  border-radius:.55em;\n  background:transparent;\n  color:#e6e9e6;\n  font-family:inherit;\n  font-size:var(--ly-fs);\n  font-weight:700;\n  letter-spacing:-.032em;\n  line-height:1.22;\n  text-align:var(--look-lyrics-align,left);\n  text-wrap:pretty;\n  overflow-wrap:anywhere;\n}\n/* Letra sem marca\u00e7\u00e3o de tempo: texto corrido, mais compacto, todo leg\u00edvel. */\n.orbit-app .page-lyrics[data-synced=false] .lyrics-line {\n  padding-block:.06em;\n  font-size:calc(var(--ly-fs) * .74);\n  font-weight:600;\n  letter-spacing:-.014em;\n  line-height:1.42;\n}\n.orbit-app .page-lyrics[data-synced=false] .lyrics-list {gap:calc(var(--ly-gap) * .6)}\n\n/* Estados do verso (sincronizada). Anterior < futuro < pr\u00f3ximo < atual. */\n.orbit-app .page-lyrics[data-synced=true] .lyrics-line {color:var(--ly-ink);cursor:pointer}\n.orbit-app .page-lyrics[data-synced=true] .lyrics-line:has(~ .lyrics-line[aria-current=true]) {\n  color:color-mix(in srgb,var(--ly-ink) 66%,transparent);\n}\n.orbit-app .page-lyrics[data-synced=true] .lyrics-line[aria-current=true] + .lyrics-line {\n  color:color-mix(in srgb,var(--ly-active) 52%,var(--ly-ink));\n}\n.orbit-app .page-lyrics[data-synced=true] .lyrics-line[aria-current=true] {color:var(--ly-active)}\n.orbit-app[data-lite=false] .page-lyrics[data-synced=true] .lyrics-line[aria-current=true] {\n  text-shadow:0 0 .7em color-mix(in srgb,var(--ly-glow) 46%,transparent);\n}\n/* Passar o mouse ou focar com o teclado. */\n.orbit-app .page-lyrics[data-synced=true] button.lyrics-line:not([aria-current=true]):is(:hover,:focus-visible) {\n  background:color-mix(in srgb,#fff 7%,transparent);\n  color:color-mix(in srgb,var(--ly-active) 82%,var(--ly-ink));\n}\n.orbit-app .page-lyrics[data-synced=true] button.lyrics-line[aria-current=true]:hover {\n  background:color-mix(in srgb,#fff 5%,transparent);\n}\n.orbit-app button.lyrics-line:focus-visible {outline:2px solid var(--accent);outline-offset:-2px}\n\n/* Transi\u00e7\u00f5es curtas s\u00f3 com anima\u00e7\u00e3o ligada e sem movimento reduzido. */\n.orbit-app[data-motion=on] .lyrics-line {transition:color .26s ease,background-color .15s ease}\n.orbit-app[data-motion=on][data-lite=false] .page-lyrics[data-synced=true] .lyrics-line {\n  transition:color .26s ease,background-color .15s ease,text-shadow .26s ease;\n}\n/* Anima\u00e7\u00e3o desligada nas configura\u00e7\u00f5es: nada se move nesta tela. */\n.orbit-app[data-motion=off] :is(.lyrics-line,.lyrics-actions .chip),\n.orbit-app[data-motion=off] .lyrics-ambient i {transition:none}\n@keyframes orbit-lyrics-in {from {opacity:0;transform:translateY(8px)} to {opacity:1;transform:none}}\n.orbit-app[data-motion=on] .lyrics-list:not([hidden]) {animation:orbit-lyrics-in .34s ease-out both}\n\n/* ---------- Tela cheia: mais espa\u00e7o e respiro ---------- */\n.orbit-app[data-lyrics-full=true] .page.page-lyrics {\n  --ly-size:clamp(1.9rem,4.4vw,3.9rem);\n  --ly-gap:var(--look-lyrics-gap,clamp(14px,2.6vh,30px));\n  --ly-inset:clamp(16px,1.6vw,30px);\n  --ly-fade-top:40px;\n  --ly-fade-bottom:110px;\n  position:fixed;\n  z-index:12;\n  inset:var(--native-titlebar,0px) 0 0;\n  width:100%;\n  height:auto;\n  min-height:0;\n  margin:0;\n  padding:clamp(18px,4vh,44px) max(4px,calc(max(clamp(24px,8vw,150px),calc((100vw - 1320px) / 2)) - var(--ly-inset))) clamp(18px,4vh,40px);\n}\n@supports (width:1cqi) {\n  .orbit-app[data-lyrics-full=true] .page.page-lyrics {--ly-size:clamp(1.9rem,4.8cqi,4rem)}\n}\n.orbit-app[data-lyrics-full=true] .page-lyrics:fullscreen {inset:0}\n.orbit-app[data-lyrics-full=true] .lyrics-header {padding-bottom:clamp(10px,2.4vh,26px)}\n.orbit-app[data-lyrics-full=true] .lyrics-cover {width:72px;height:72px;border-radius:12px}\n.orbit-app[data-lyrics-full=true] .lyrics-track {font-size:1.3rem}\n.orbit-app[data-lyrics-full=true] .lyrics-id .lyrics-artist {font-size:.98rem}\n.orbit-app[data-lyrics-full=true] .lyrics-list {max-width:none;padding-top:max(var(--ly-fade-top),clamp(18px,6vh,60px))}\n.orbit-app[data-lyrics-full=true] .lyrics-line {line-height:1.2}\n.orbit-app[data-lyrics-full=true] :is(.rail,.header,.player-bar,.mobile-nav) {visibility:hidden}\n\n/* ---------- Janelas menores e baixas ---------- */\n@media (max-height:700px) {\n  .orbit-app .lyrics-cover {width:48px;height:48px;border-radius:8px}\n  .orbit-app .lyrics-header {padding-bottom:8px}\n  .orbit-app .lyrics-actions :is(.chip,.text-button) {min-height:34px}\n  .orbit-app .page.page-lyrics {--ly-fade-bottom:56px}\n}\n@media (max-width:700px) {\n  .orbit-app .lyrics-header {gap:10px 14px}\n  .orbit-app .lyrics-meta {flex-basis:100%}\n  .orbit-app .lyrics-actions {justify-content:flex-start}\n  .orbit-app .lyrics-actions :is(.chip,.text-button) {padding-inline:11px}\n}\n\n/* ---------- Movimento reduzido e contraste for\u00e7ado ---------- */\n@media (prefers-reduced-motion:reduce) {\n  .orbit-app :is(.lyrics-line,.lyrics-actions .chip),\n  .orbit-app[data-motion=on] .lyrics-line,\n  .orbit-app[data-motion=on][data-lite=false] .page-lyrics[data-synced=true] .lyrics-line,\n  .orbit-app[data-motion=on] .lyrics-ambient i {transition:none}\n  .orbit-app[data-motion=on] .lyrics-list:not([hidden]) {animation:none}\n}\n@media (forced-colors:active) {\n  .orbit-app .lyrics-ambient {display:none}\n  .orbit-app .lyrics-scroll {-webkit-mask-image:none;mask-image:none}\n  .orbit-app .page-lyrics[data-synced=true] .lyrics-line,\n  .orbit-app .page-lyrics[data-synced=true] .lyrics-line[aria-current=true] + .lyrics-line {color:CanvasText}\n  .orbit-app .page-lyrics[data-synced=true] .lyrics-line[aria-current=true] {color:Highlight;text-decoration:underline}\n  .orbit-app .lyrics-actions .chip {border-color:ButtonText}\n  .orbit-app .lyrics-actions .chip[aria-pressed=true] {border-color:Highlight;color:HighlightText;background:Highlight}\n}\n\n.orbit-settings { max-width: 1030px; padding-bottom: 24px; }\n.settings-header { display:flex; align-items:center; gap:14px; margin:6px 0 26px; }\n.settings-header h1 { margin:0; font-size:clamp(28px,4vw,42px); letter-spacing:-.045em; line-height:1.1; }\n.settings-header-icon { display:grid; place-items:center; width:46px; height:46px; border:1px solid var(--ring,#3c4930); border-radius:14px; background:var(--tint,#222a1a); color:var(--accent); }\n.settings-header-icon svg { width:22px; height:22px; }\n.settings-layout { display:grid; grid-template-columns:180px minmax(0,1fr); gap:clamp(14px,3vw,32px); align-items:start; }\n.settings-nav { display:grid; gap:5px; position:sticky; top:72px; }\n.settings-nav button { display:flex; align-items:center; gap:11px; min-height:42px; padding:7px 11px; border-radius:9px; background:transparent; border:1px solid transparent; color:#b9b9b9; font-size:13px; text-align:left; }\n.settings-nav button svg,.orbit-pip-button svg { display:block; width:17px; height:17px; }\n.settings-nav button:hover { background:#202020; color:#fff; }\n.settings-nav button[aria-pressed=\"true\"] { background:var(--tint,#222a1a); border-color:var(--ring,#3c4930); color:var(--accent); }\n.settings-content h2 { margin:0 0 13px; font-size:23px; letter-spacing:-.03em; }\n.settings-content h3 { margin:22px 0 10px; font-size:15px; }\n.settings-card.settings-list { padding:0 16px; border:1px solid #292929; border-radius:14px; background:#191919; }\n.settings-row { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:12px 20px; padding:13px 0; min-height:59px; }\n.settings-row + .settings-row { border-top:1px solid #2b2b2b; }\n.settings-row strong,.settings-row small { display:block; }\n.settings-row strong { font-size:13px; font-weight:650; }\n.settings-row small { margin-top:4px; color:#adadad; font-size:12px; line-height:1.4; }\n.settings-row select { min-width:112px; max-width:min(225px,35vw); text-overflow:ellipsis; }\n.settings-row input[type=\"color\"] { width:46px; height:30px; padding:3px; }\n.settings-row input[type=\"range\"] { width:clamp(80px,12vw,138px); margin:0; }\n.settings-range { display:flex; align-items:center; gap:9px; }\n.settings-range output { min-width:4ch; color:#bcbcbc; text-align:right; font-variant-numeric:tabular-nums; font-size:12px; }\n.orbit-settings .settings-switch { appearance:none; display:block; position:relative; margin:0; width:36px; height:21px; background:#3d3d3d; border:1px solid #585858; border-radius:15px; cursor:pointer; }\n.settings-switch::before { content:\"\"; display:block; position:absolute; width:13px; height:13px; top:3px; left:3px; border-radius:50%; background:#d5d5d5; transition:transform .16s ease; }\n.orbit-settings .settings-switch:checked { background:var(--accent); border-color:var(--accent); }\n.settings-switch:checked::before { transform:translateX(15px); background:var(--accent-ink,#101010); }\n.settings-row :disabled { opacity:.45; cursor:default; }\n.settings-feedback { margin:0 0 12px; padding:9px 12px; border:1px solid #383838; border-radius:8px; color:#d6d6d6; font-size:12px; line-height:1.4; }\n.orbit-pip-button { display:inline-flex; align-items:center; justify-content:center; gap:6px; }\n.orbit-pip-button[aria-pressed=\"true\"] { color:var(--accent); border-color:var(--ring,#3c4930); }\n.settings-link { color:var(--accent); font-size:12px; text-underline-offset:3px; }\n.visual-float-controls { display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin:10px 0 12px; }\n@media (max-width:940px) {\n  .settings-layout { grid-template-columns:1fr; gap:19px; }\n  .settings-nav { display:flex; flex-wrap:wrap; position:static; }\n  .settings-nav button { min-height:36px; }\n}\n@media (max-width:500px) {\n  .settings-header { margin-bottom:16px; }\n  .settings-nav button { gap:5px; padding-inline:7px; font-size:11px; }\n  .settings-nav button svg { width:13px; }\n  .settings-card.settings-list { padding:0 11px; }\n  .settings-row { gap:8px; }\n  .settings-row select { min-width:84px; }\n  .settings-row .chip { max-width:40vw; }\n}\n@media (prefers-reduced-motion:reduce) { .settings-switch::before { transition:none; } }\n\n.orbit-app .settings-header-icon svg.ico { width:22px; height:22px; }\n.orbit-app .settings-nav svg.ico,.orbit-app .orbit-pip-button svg.ico { width:16px; height:16px; }\n\n/* ORBIT 0.22.0 \u2014 pele em blocos (bento).\n   Inspirada nas refer\u00eancias: cart\u00f5es grandes e arredondados, barra lateral com se\u00e7\u00f5es, n\u00fameros em destaque,\n   mapa de calor, controles em c\u00e1psula e painel de apar\u00eancia com cor, densidade e raio dos cantos.\n   Tudo aqui \u00e9 opt-in por vari\u00e1vel: Grafite (padr\u00e3o) mant\u00e9m o fundo neutro aprovado; Tinta, Cobre e Vidro s\u00e3o escolhas.\n   O Modo leve continua mandando: sem desfoque, sem brilho externo. */\n\n/* ---------- Fichas de design ---------- */\n.orbit-app{\n  --radius:20px;\n  --r-lg:var(--radius);\n  --r-md:max(6px,calc(var(--radius) * .62));\n  --r-sm:max(4px,calc(var(--radius) * .36));\n  --gap:var(--look-gap,14px);--pad:var(--look-pad,20px);\n  --bg:var(--look-bg,#121212);--surface:var(--look-surface,#1a1a1a);--surface-2:var(--look-raised,#222);--surface-3:var(--look-control,#2b2b2b);--rail-bg:var(--look-rail,#0d0d0d);--hair:var(--look-line,#ffffff12);\n  --good:var(--look-good,#6fe3a0);--bad:var(--look-bad,#ff8a80);\n  --heat-0:#ffffff0d;--heat-1:color-mix(in srgb,var(--accent) 26%,#1a1a1a);--heat-2:color-mix(in srgb,var(--accent) 48%,#1a1a1a);--heat-3:color-mix(in srgb,var(--accent) 74%,#1a1a1a);--heat-4:var(--accent);\n  background:var(--bg)\n}\n.orbit-app[data-density=\"0\"]{--gap:var(--look-gap,20px);--pad:var(--look-pad,26px)}\n.orbit-app[data-density=\"2\"]{--gap:var(--look-gap,9px);--pad:var(--look-pad,14px)}\n\n/* Superf\u00edcies. Grafite \u00e9 o padr\u00e3o neutro; as outras s\u00e3o escolhas expl\u00edcitas. */\n.orbit-app[data-surface=ink]{--bg:var(--look-bg,#0e0e16);--surface:var(--look-surface,#171722);--surface-2:var(--look-raised,#1f1f2d);--surface-3:var(--look-control,#29293b);--rail-bg:var(--look-rail,#0a0a11);--hair:var(--look-line,#b9b6ff16);--raised:var(--look-surface,#171722)}\n.orbit-app[data-surface=copper]{--bg:var(--look-bg,#110f0d);--surface:var(--look-surface,#1b1714);--surface-2:var(--look-raised,#241f1b);--surface-3:var(--look-control,#2f2823);--rail-bg:var(--look-rail,#0c0a09);--hair:var(--look-line,#ffd9b816);--raised:var(--look-surface,#1b1714);--heat-1:color-mix(in srgb,var(--accent) 24%,#1b1714);--heat-2:color-mix(in srgb,var(--accent) 46%,#1b1714);--heat-3:color-mix(in srgb,var(--accent) 72%,#1b1714)}\n.orbit-app[data-surface=glass]{--bg:var(--look-bg,#0f1114);--surface:var(--look-surface,#ffffff10);--surface-2:var(--look-raised,#ffffff18);--surface-3:var(--look-control,#ffffff22);--rail-bg:var(--look-rail,#ffffff0a);--hair:var(--look-line,#ffffff26);--raised:var(--look-surface,#ffffff10)}\n/* Vidro sem desfoque vira Tinta s\u00f3lida (Modo leve). */\n.orbit-app[data-surface=glass][data-lite=true]{--bg:var(--look-bg,#0e0e16);--surface:var(--look-surface,#171722);--surface-2:var(--look-raised,#1f1f2d);--surface-3:var(--look-control,#29293b);--rail-bg:var(--look-rail,#0a0a11);--hair:var(--look-line,#b9b6ff16);--raised:var(--look-surface,#171722)}\n.orbit-app[data-surface=glass][data-lite=false]{background:radial-gradient(120% 90% at 85% 0%,color-mix(in srgb,var(--accent) 16%,transparent),transparent 55%),radial-gradient(90% 80% at 0% 100%,#5b6cff22,transparent 60%),#0d0f13}\n.orbit-app[data-surface=glass][data-lite=false] :is(.tile,.settings-card,.rail,.header,.player-bar,.collection-card){-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4)}\n\n/* Fundo e m\u00e1scaras que antes eram #121212 fixo */\n.orbit-app{background:var(--bg)}\n.orbit-app .shell:after{background:var(--bg)}\n.orbit-app .header{background:linear-gradient(color-mix(in srgb,var(--bg) 96%,transparent),color-mix(in srgb,var(--bg) 82%,transparent))}\n.orbit-app[data-lite=true] .header{background:var(--bg)}\n.orbit-app[data-surface=glass][data-lite=false] .header{background:#0d0f1366}\n.orbit-app .native-titlebar{background:color-mix(in srgb,var(--bg) 70%,#000)}\n\n/* ---------- An\u00e9is de foco ---------- */\n.orbit-app[data-focus=bold] :is(button,input,select,textarea,a):focus-visible{outline:3px solid var(--accent);outline-offset:3px;box-shadow:0 0 0 6px color-mix(in srgb,var(--accent) 28%,transparent)}\n\n/* ---------- Barra lateral: painel arredondado com se\u00e7\u00f5es ---------- */\n.orbit-app .workspace{padding:var(--gap) 0 0 var(--gap);column-gap:var(--gap);grid-template-columns:calc(var(--rail-w) - var(--gap)) minmax(0,1fr)}\n.orbit-app .rail{background:var(--rail-bg);border:1px solid var(--hair);border-radius:calc(var(--r-lg) + 4px);padding:14px 10px 12px;margin-bottom:calc(var(--dock-h) + var(--dock-gap) + var(--gap) * .5)}\n.orbit-app .brand{padding:4px 10px 14px}\n.orbit-app .rail-heading{padding:10px 12px 5px;font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3)}\n.orbit-app .rail-primary .rail-heading{padding-top:2px}\n.orbit-app .rail-listen,.orbit-app .rail-tools{margin-top:8px;padding-top:8px}\n.orbit-app .rail .rail-main{min-height:42px;font-size:15px}\n.orbit-app .rail .rail-mid{min-height:38px;font-size:14px}\n.orbit-app .rail .rail-sub{min-height:33px;font-size:13px}\n.orbit-app .rail button{border-radius:var(--r-md);gap:12px}\n.orbit-app .rail [data-icon]{width:30px;height:30px;border-radius:50%;background:transparent;transition:background .15s,color .15s}\n.orbit-app .rail .rail-sub [data-icon]{width:26px;height:26px}\n.orbit-app .rail button:hover [data-icon]{background:#ffffff10}\n.orbit-app .rail button[aria-pressed=true]{background:color-mix(in srgb,var(--accent) 13%,var(--surface));box-shadow:inset 0 0 0 1px var(--ring)}\n.orbit-app .rail button[aria-pressed=true] [data-icon]{background:var(--accent);color:var(--accent-ink,#10160c)}\n.orbit-app .rail button[aria-pressed=true]:before{display:none}\n.orbit-app[data-lite=false] .rail button[aria-pressed=true]{box-shadow:inset 0 0 0 1px var(--ring),0 0 26px -8px var(--glow)}\n.orbit-app .rail-bottom{padding:10px 12px 2px}\n\n/* ---------- Cabe\u00e7alho ---------- */\n.orbit-app .search-form{border-radius:999px;background:var(--surface-2);border-color:var(--hair);height:42px}\n.orbit-app .search-form:focus-within{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent)}\n.orbit-app .end-session{border-radius:999px}\n\n/* ---------- P\u00e1ginas ---------- */\n.orbit-app .page{padding-left:calc(var(--gap) + 14px);padding-right:calc(var(--gap) + 14px)}\n.orbit-app .pages{padding-right:2px}\n.orbit-app h2{font-weight:650}\n\n/* ---------- Blocos (tiles) ---------- */\n.orbit-app .tile,.orbit-app .settings-card{background:var(--surface);border:1px solid var(--hair);border-radius:var(--r-lg);padding:var(--pad);min-width:0}\n.orbit-app .tile{display:flex;flex-direction:column;gap:10px}\n.orbit-app .tile-head{display:flex;align-items:center;justify-content:space-between;gap:12px}\n.orbit-app .tile-head h2{font-size:16px;font-weight:650;letter-spacing:-.01em}\n.orbit-app .tile-meta,.orbit-app .tile-kicker{font-size:12px;color:var(--ink-2);margin:0}\n.orbit-app .tile-kicker::first-letter{text-transform:uppercase}\n.orbit-app .tile-head .text-button{padding:2px 0}\n\n.orbit-app .bento{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--gap);margin-bottom:6px}\n.orbit-app .tile-hello{grid-column:span 5;justify-content:space-between}\n.orbit-app .tile-now{grid-column:span 7;justify-content:center;background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 12%,var(--surface)),var(--surface) 70%)}\n.orbit-app .tile-activity{grid-column:span 7;grid-row:span 2}\n.orbit-app .tile-stats{grid-column:span 5;display:grid;grid-template-columns:1fr 1fr;gap:var(--gap)}\n.orbit-app .tile-stat-wide{grid-column:1/-1}\n.orbit-app .tile-taste{grid-column:span 7}\n.orbit-app .tile-ai{grid-column:span 5}\n\n/* Sauda\u00e7\u00e3o */\n.orbit-app .tile-hello .page-title{margin:0;gap:10px}\n.orbit-app .tile-hello h1{font-size:clamp(26px,3vw,36px)}\n.orbit-app .hello-greeting{margin:0;font-size:15px;color:var(--ink-2)}\n.orbit-app .hello-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}\n.orbit-app .hello-actions .chip{display:inline-flex;align-items:center;gap:7px;padding:7px 13px 7px 10px}\n.orbit-app .hello-actions .chip svg.ico{width:16px;height:16px}\n\n/* Tocando agora: capa grande */\n.orbit-app .tile-now .now-playing{max-width:none;margin:0;padding:0;border:0;background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none;gap:18px}\n.orbit-app .tile-now .now-cover{width:112px;height:112px;border-radius:var(--r-md);box-shadow:0 14px 30px -10px #000a}\n.orbit-app .tile-now .now-meta .subtle{font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:var(--accent)}\n.orbit-app .tile-now .now-title{font-size:clamp(18px,2vw,24px);margin:4px 0 2px;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.orbit-app .tile-now .now-artist{font-size:14px}\n.orbit-app .tile-now .now-open{width:44px;height:44px;background:var(--surface-3);color:var(--ink)}\n.orbit-app .tile-now .now-open:hover{background:var(--accent);color:var(--accent-ink,#10160c)}\n.orbit-app .now-empty{display:flex;align-items:center;gap:16px}\n.orbit-app .now-empty-icon{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:var(--surface-2);color:var(--ink-2);flex-shrink:0}\n.orbit-app .now-empty-icon svg.ico{width:28px;height:28px}\n.orbit-app .now-empty b{font-size:16px}\n.orbit-app .now-empty p{margin:3px 0 0;color:var(--ink-2);font-size:13px}\n\n/* Mapa de calor */\n.orbit-app .heat-wrap{display:flex;flex-direction:column;gap:8px;margin-top:4px}\n.orbit-app .heat-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;font-size:11px;color:var(--ink-3);text-align:center}\n.orbit-app .heat-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-auto-rows:minmax(22px,1fr);gap:6px;min-height:150px}\n.orbit-app .heat-cell{border-radius:max(4px,calc(var(--radius) * .3));background:var(--heat-0);min-height:16px}\n.orbit-app .heat-cell[data-level=\"x\"]{background:transparent}\n.orbit-app .heat-cell[data-level=\"1\"]{background:var(--heat-1)}\n.orbit-app .heat-cell[data-level=\"2\"]{background:var(--heat-2)}\n.orbit-app .heat-cell[data-level=\"3\"]{background:var(--heat-3)}\n.orbit-app .heat-cell[data-level=\"4\"]{background:var(--heat-4)}\n.orbit-app .heat-cell[data-today=true]{box-shadow:0 0 0 2px var(--bg),0 0 0 3px var(--ink-2)}\n.orbit-app .heat-legend{display:flex;align-items:center;justify-content:flex-end;gap:6px;font-size:11px;color:var(--ink-3)}\n.orbit-app .heat-legend i{width:14px;height:14px;border-radius:4px;background:var(--heat-0)}\n.orbit-app .heat-legend i[data-level=\"1\"]{background:var(--heat-1)}.orbit-app .heat-legend i[data-level=\"2\"]{background:var(--heat-2)}\n.orbit-app .heat-legend i[data-level=\"3\"]{background:var(--heat-3)}.orbit-app .heat-legend i[data-level=\"4\"]{background:var(--heat-4)}\n.orbit-app .activity-empty{margin:0;padding:10px 12px;border-radius:var(--r-md);background:var(--surface-2)}\n.orbit-app .activity-empty[hidden]{display:none}\n.orbit-app .activity-tools{min-height:0}\n.orbit-app .activity-tools .text-button{padding:2px 0;font-size:12px}\n.orbit-app .activity-confirm{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--ink-2)}\n\n/* N\u00fameros grandes */\n.orbit-app .tile-stat{gap:2px;justify-content:center}\n.orbit-app .stat-label{font-size:12px;color:var(--ink-2)}\n.orbit-app .tile-stat strong{font-size:clamp(28px,3.4vw,44px);font-weight:650;letter-spacing:-.03em;line-height:1.1;font-variant-numeric:tabular-nums;margin-top:4px}\n.orbit-app .tile-stat:not(.tile-stat-wide) strong{font-size:clamp(24px,2.6vw,34px)}\n.orbit-app .stat-sub,.orbit-app .stat-delta{color:var(--ink-3);min-height:1.4em}\n.orbit-app .stat-delta[data-trend=up]{color:var(--good)}.orbit-app .stat-delta[data-trend=down]{color:var(--bad)}\n\n/* Gostos como etiquetas */\n.orbit-app .taste-cloud{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}\n.orbit-app .taste-cloud:empty{display:none}\n.orbit-app .taste-chip{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;background:var(--surface-2);border:1px solid var(--hair);font-size:13px}\n.orbit-app .taste-chip:nth-child(3n+1){background:color-mix(in srgb,var(--accent) 14%,var(--surface-2));border-color:var(--ring)}\n.orbit-app .taste-chip[data-avoid=true]{color:var(--ink-3);text-decoration:line-through;background:transparent}\n.orbit-app .taste-chip small{font-size:11px;text-decoration:none;display:inline-block}\n.orbit-app .taste-empty{margin:0;color:var(--ink-2)}\n.orbit-app .taste-empty[hidden]{display:none}\n\n/* Companhia */\n.orbit-app .tile-ai{justify-content:space-between}\n.orbit-app .ai-head{display:flex;align-items:center;gap:12px}\n.orbit-app .ai-head .mini-orb{width:42px;height:42px}\n.orbit-app .ai-head b{display:block;font-size:16px}\n.orbit-app .ai-state{color:var(--ink-2);display:block}\n.orbit-app .ai-copy{margin:0;font-size:17px;line-height:1.45;letter-spacing:-.01em;color:var(--ink)}\n.orbit-app .ai-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n\n/* ---------- Bot\u00f5es e chips em c\u00e1psula ---------- */\n.orbit-app .chip{border-radius:999px;background:var(--surface-2);border-color:var(--hair);padding:7px 14px}\n.orbit-app .chip:hover{background:var(--surface-3)}\n.orbit-app .chip[aria-pressed=true]{background:var(--accent);color:var(--accent-ink,#10160c);border-color:var(--accent);font-weight:650}\n.orbit-app .primary{border-radius:999px}\n.orbit-app[data-lite=false] .primary{box-shadow:0 8px 22px -10px var(--accent)}\n.orbit-app .filter-row{background:var(--surface);border:1px solid var(--hair);border-radius:999px;padding:4px;display:inline-flex;gap:2px;margin-bottom:22px;max-width:100%;overflow-x:auto}\n.orbit-app .filter-row .chip{border-color:transparent;background:transparent;padding:6px 16px}\n.orbit-app .filter-row .chip:hover{background:var(--surface-2)}\n.orbit-app .library-toolbar .filter-row{flex:0 1 auto;margin:0}\n.orbit-app .library-filter,.orbit-app .library-sort{background:var(--surface-2);border-color:var(--hair)}\n\n/* ---------- Cart\u00f5es de capa e linhas de faixa ---------- */\n.orbit-app .collection-card{border-radius:var(--r-md);padding:10px;transition:background .15s,transform .15s}\n.orbit-app .collection-card:hover,.orbit-app .music-row:hover{background:var(--surface-2)}\n.orbit-app .collection-art{border-radius:var(--r-sm);background:var(--surface-3)}\n.orbit-app .music-row{border-radius:var(--r-sm)}\n.orbit-app .row-art{background:var(--surface-3)}\n.orbit-app .home-compact .collection-card{background:var(--surface);border:1px solid var(--hair);border-radius:var(--r-md)}\n.orbit-app .home-compact .collection-card:hover{background:var(--surface-2)}\n.orbit-app .home-recent-section .home-compact .collection-card{background:transparent;border-color:transparent}\n.orbit-app .home-recent-section .home-compact .collection-card:hover{background:var(--surface-2)}\n.orbit-app .section-heading h2{font-size:19px}\n.orbit-app[data-motion=on][data-lite=false] .collection-card:hover{transform:translateY(-2px)}\n\n/* ---------- Player flutuante em c\u00e1psula ---------- */\n.orbit-app .player-bar{border-radius:999px;border-color:var(--hair);padding:0 26px 0 12px;background:var(--look-player,color-mix(in srgb,var(--surface) 92%,transparent))}\n.orbit-app[data-lite=true] .player-bar{background:var(--look-player,var(--surface))}\n.orbit-app[data-surface=glass][data-lite=false] .player-bar{background:var(--look-player,#ffffff14)}\n.orbit-app .player-cover{border-radius:50%}\n.orbit-app .playing-art{border-radius:50%;overflow:hidden}\n.orbit-app .transport .play{width:46px;height:46px}\n.orbit-app[data-lite=false] .transport .play{box-shadow:0 6px 18px -6px var(--accent)}\n.orbit-app .player-volume{border-left-color:var(--hair)}\n.orbit-app .player-bar input[type=range]::-webkit-slider-runnable-track{height:5px}\n.orbit-app .player-bar input[type=range]::-webkit-slider-thumb{width:14px;height:14px;margin-top:-4.5px;box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 30%,transparent)}\n.orbit-app .shell:after{left:calc(var(--rail-w) + var(--gap) - 14px)}\n\n/* ---------- Controles de formul\u00e1rio ---------- */\n.orbit-app .field input:not([type=range]):not([type=color]),.orbit-app .field textarea,.orbit-app .field select,.orbit-app .chat-form input{background:var(--surface-2);border-color:var(--hair);border-radius:var(--r-sm)}\n.orbit-app .field input:focus,.orbit-app .field textarea:focus,.orbit-app .field select:focus,.orbit-app .chat-form input:focus{border-color:var(--accent)}\n.orbit-app .pill{border-radius:999px;border-color:var(--hair)}\n.orbit-app .mode{background:var(--surface-2);border-color:var(--hair);border-radius:var(--r-md)}\n.orbit-app .mode[aria-pressed=true]{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,var(--surface-2))}\n.orbit-app .companion-mini{background:var(--surface-2);border-radius:var(--r-md)}\n\n/* Interruptores (checkbox em c\u00e1psula) */\n.orbit-app .check input[type=checkbox]{-webkit-appearance:none;appearance:none;flex-shrink:0;width:42px;height:24px;border-radius:999px;background:var(--surface-3);border:1px solid var(--hair);position:relative;cursor:pointer;transition:background .15s}\n.orbit-app .check input[type=checkbox]:before{content:'';position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#d8d8d8;transition:transform .15s,background .15s}\n.orbit-app .check input[type=checkbox]:checked{background:var(--accent);border-color:var(--accent)}\n.orbit-app .check input[type=checkbox]:checked:before{transform:translateX(18px);background:var(--accent-ink,#10160c)}\n.orbit-app[data-motion=off] .check input[type=checkbox],.orbit-app[data-motion=off] .check input[type=checkbox]:before{transition:none}\n@media(prefers-reduced-motion:reduce){.orbit-app .check input[type=checkbox],.orbit-app .check input[type=checkbox]:before{transition:none}}\n@media(forced-colors:active){.orbit-app .check input[type=checkbox]:checked{background:Highlight}.orbit-app .heat-cell{border:1px solid CanvasText}}\n\n/* Controles deslizantes com trilho preenchido */\n.orbit-app .settings-card input[type=range],.orbit-app .field input[type=range]{-webkit-appearance:none;appearance:none;height:20px;background:transparent;margin:0}\n.orbit-app .settings-card input[type=range]::-webkit-slider-runnable-track,.orbit-app .field input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:6px;background:var(--surface-3)}\n.orbit-app .settings-card input[type=range]::-webkit-slider-thumb,.orbit-app .field input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:#fff;border:0;box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 45%,transparent)}\n.orbit-app .settings-card input[type=range]::-moz-range-track,.orbit-app .field input[type=range]::-moz-range-track{height:6px;border-radius:6px;background:var(--surface-3)}\n.orbit-app .settings-card input[type=range]::-moz-range-progress,.orbit-app .field input[type=range]::-moz-range-progress{height:6px;border-radius:6px;background:var(--accent)}\n.orbit-app .settings-card input[type=range]::-moz-range-thumb,.orbit-app .field input[type=range]::-moz-range-thumb{width:20px;height:20px;border:0;border-radius:50%;background:#fff}\n\n/* ---------- Painel de apar\u00eancia ---------- */\n.orbit-app .appearance-card{margin-bottom:24px}\n.orbit-app .appearance-head h3{margin:0 0 4px}\n.orbit-app .appearance-head .subtitle{margin:0 0 18px}\n.orbit-app .appearance-grid{display:grid;grid-template-columns:1fr 1fr;gap:28px}\n.orbit-app .appearance-col{display:flex;flex-direction:column;gap:14px;min-width:0}\n.orbit-app .field-label{display:flex;align-items:baseline;justify-content:space-between;gap:12px;font-size:13px;font-weight:600;color:var(--ink)}\n.orbit-app .field-label output{font-weight:500;color:var(--ink-2)}\n.orbit-app .segmented{display:flex;padding:4px;gap:2px;border-radius:999px;background:var(--surface-2);border:1px solid var(--hair)}\n.orbit-app .segmented button{flex:1;border:0;background:transparent;color:var(--ink-2);border-radius:999px;padding:8px 10px;font-size:13px;font-weight:600}\n.orbit-app .segmented button:hover{color:var(--ink)}\n.orbit-app .segmented button[aria-pressed=true]{background:var(--accent);color:var(--accent-ink,#10160c)}\n.orbit-app .accent-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center}\n.orbit-app .swatch-lg{width:34px;height:34px;border:3px solid var(--surface);box-shadow:0 0 0 1px #ffffff30;transition:transform .12s}\n.orbit-app .swatch-lg:hover{transform:scale(1.08)}\n.orbit-app .swatch-lg[aria-pressed=true]{box-shadow:0 0 0 2px #fff}\n.orbit-app[data-lite=false] .swatch-lg[aria-pressed=true]{box-shadow:0 0 0 2px #fff,0 0 18px 2px var(--swatch)}\n.orbit-app[data-motion=off] .swatch-lg{transition:none}\n.orbit-app .slider-field{display:flex;flex-direction:column;gap:8px}\n.orbit-app .slider-ends{display:flex;justify-content:space-between;font-size:11px;color:var(--ink-3)}\n.orbit-app .surface-note{margin:0}\n\n/* ---------- Sess\u00e3o ---------- */\n.orbit-app .session-metrics{gap:var(--gap);border:0;padding:0}\n.orbit-app .session-metrics article{background:var(--surface);border:1px solid var(--hair);border-radius:var(--r-lg);padding:var(--pad)}\n.orbit-app .session-metrics strong{font-size:clamp(30px,4vw,46px);letter-spacing:-.03em}\n.orbit-app .rank-row{background:var(--surface);border:1px solid var(--hair);border-radius:var(--r-md);padding:10px 14px;margin-bottom:8px}\n.orbit-app .rank-cover{border-radius:var(--r-sm)}\n\n/* ---------- Janelas menores ---------- */\n@media(max-width:1180px){\n  .orbit-app .tile-hello,.orbit-app .tile-now{grid-column:span 12}\n  .orbit-app .tile-activity{grid-column:span 7}\n  .orbit-app .tile-stats{grid-column:span 5}\n  .orbit-app .tile-taste,.orbit-app .tile-ai{grid-column:span 6}\n}\n@media(max-width:900px){\n  .orbit-app .tile-activity,.orbit-app .tile-stats,.orbit-app .tile-taste,.orbit-app .tile-ai{grid-column:span 12}\n  .orbit-app .tile-activity{grid-row:auto}\n  .orbit-app .appearance-grid{grid-template-columns:1fr}\n}\n@media(max-width:800px){\n  .orbit-app .workspace{grid-template-columns:calc(var(--rail-w)) minmax(0,1fr);padding-left:6px}\n  .orbit-app .rail{padding:12px 6px}\n  .orbit-app .rail-heading{display:none}\n  .orbit-app .tile-now .now-cover{width:84px;height:84px}\n  .orbit-app .player-bar{border-radius:calc(var(--r-lg) + 4px)}\n}\n\n/* Telas baixas (notebook 1366\u00d7768): a barra lateral cabe inteira sem rolagem */\n@media(max-height:820px){\n  .orbit-app .rail .rail-main{min-height:38px}\n  .orbit-app .rail .rail-mid{min-height:34px}\n  .orbit-app .rail .rail-sub{min-height:30px}\n  .orbit-app .rail-heading{padding:6px 12px 3px}\n  .orbit-app .brand{padding-bottom:8px}\n  .orbit-app .rail-bottom{display:none}\n}\n.orbit-app .accent-row input[type=color]{width:34px;height:34px;padding:4px;border-radius:50%;border:1px dashed #ffffff55;background:transparent;flex-shrink:0}\n.orbit-app .accent-row input[type=color]::-webkit-color-swatch-wrapper{padding:0}\n@media(max-height:720px){\n  .orbit-app .rail .rail-main{min-height:34px}\n  .orbit-app .rail .rail-mid{min-height:31px}\n  .orbit-app .rail .rail-sub{min-height:28px}\n  .orbit-app .rail [data-icon]{width:26px;height:26px}\n  .orbit-app .brand{padding-bottom:4px}\n}\n\n/* Overrides set in Configura\u00e7\u00f5es \u2192 Apar\u00eancia. Unset values use the bento skin. */\n.orbit-app[data-look-rail]{\n  --ink:var(--look-ink,#f5f5f5);\n  --ink-2:var(--look-muted,#b8b8b8);\n  --ink-3:var(--look-faint,#939393);\n  color:var(--ink);\n  font-family:var(--look-font,system-ui,-apple-system,\"Segoe UI\",sans-serif);\n  font-size:calc(14px * var(--look-type-scale,1));\n}\n.orbit-app[data-look-bg=true]{background:var(--bg)}\n.orbit-app[data-look-wallpaper]:not([data-look-wallpaper=off]){\n  background-image:\n    linear-gradient(color-mix(in srgb,var(--bg) calc(100% - var(--look-wallpaper-strength,28%)),transparent) 0 100%),\n    var(--look-wallpaper);\n  background-position:center;\n  background-size:100% 100%,cover;\n}\n.orbit-app[data-look-wallpaper=contain]{background-size:100% 100%,contain;background-repeat:no-repeat}\n.orbit-app[data-look-wallpaper=repeat]{background-size:100% 100%,auto 54%;background-repeat:no-repeat,repeat}\n.orbit-app .search-form{background:var(--look-search,var(--surface-2));border-width:var(--look-border-size,1px)}\n.orbit-app .player-bar{border-width:var(--look-border-size,1px)}\n.orbit-app .transport .play{background:var(--look-transport,var(--ink));color:var(--look-transport-ink,#121212)}\n.orbit-app .transport .play:hover{background:var(--look-transport,#fff)}\n.orbit-app .rail button:hover [data-icon],.orbit-app button.icon-button:hover,.orbit-app button.chip:hover{background:var(--look-hover,#ffffff10)}\n.orbit-app :is(.settings-card,.tile,.rail,.collection-card){border-width:var(--look-border-size,1px)}\n.orbit-app :is(.settings-card,.tile,.collection-card){box-shadow:0 15px 32px -18px rgb(0 0 0 / var(--look-card-shadow,0%))}\n.orbit-app[data-look-text-size=true] .page-title h1{font-size:calc(clamp(24px,3vw,36px) * var(--look-type-scale,1))}\n.orbit-app[data-look-text-size=true] .rail :is(.rail-main,.rail-mid,.rail-sub){font-size:calc(14px * var(--look-type-scale,1))}\n.orbit-app[data-look-text-size=true] .rail .rail-main{font-size:calc(15px * var(--look-type-scale,1))}\n.orbit-app[data-look-text-size=true] .rail .rail-sub{font-size:calc(13px * var(--look-type-scale,1))}\n.orbit-app[data-look-text-size=true] :is(.music-search,.collection-title,.playing-title){font-size:calc(14px * var(--look-type-scale,1))}\n.orbit-app[data-look-text-size=true] :is(.collection-subtitle,.playing-artist,.tile-meta,.subtitle,.tiny){font-size:calc(12px * var(--look-type-scale,1))}\n.orbit-app[data-look-cover-radius=true] :is(.collection-art,.now-cover,.playing-art,.playing-art img,.lyrics-cover,.collection-cover .collection-art){border-radius:var(--look-cover-radius,var(--r-md))}\n.orbit-app[data-look-stage-size=true] .page-listen .stage{width:min(100%,calc(490px * var(--look-stage-size,1)),max(240px,calc(100dvh - 385px)))}\n.orbit-app .stage{\n  background:radial-gradient(ellipse at 50% 47%,color-mix(in srgb,\n    var(--visual-color,var(--accent)) calc(13% * var(--look-stage-light,1)),var(--look-stage-bg,#0b0e12)),transparent 65%);\n}\n.orbit-app:is([data-mode=cd],[data-mode=vinyl]) .stage{background:var(--look-stage-bg,none)}\n.orbit-app .avatar{width:min(100%,var(--look-avatar-size,290px))}\n.orbit-app .intro-layer{background:var(--look-intro-bg,#000)}\n.orbit-app .comet-symbol{color:var(--look-intro-mark,var(--accent));scale:var(--look-comet-size,1)}\n.orbit-app .reveal-layer{background:var(--look-reveal-bg,#000);color:var(--look-reveal-ink,#f5f5f5)}\n.orbit-app[data-look-reveal-art=true] .reveal-cover-wrap{width:min(32vh,var(--look-reveal-art,260px));height:auto;aspect-ratio:1}\n.orbit-app[data-look-reveal-light=true] .reveal-gradient{filter:opacity(var(--look-reveal-light,100%))}\n.orbit-app[data-look-wordmark=false] .brand-word,\n.orbit-app[data-look-rail-labels=false] .rail-heading,\n.orbit-app[data-look-version=false] .environment,\n.orbit-app[data-look-clock=false] .session-clock{display:none}\n\n@media(min-width:801px){\n  .orbit-app[data-look-rail=normal]{--rail-w:var(--look-rail-size,232px)}\n  .orbit-app[data-look-rail=icons]{--rail-w:74px}\n  .orbit-app[data-look-rail=icons] .brand{justify-content:center;padding-inline:0}\n  .orbit-app[data-look-rail=icons] .rail :is(.brand-word,.nav-label,.rail-heading,.rail-bottom){display:none}\n  .orbit-app[data-look-rail=icons] .rail button{justify-content:center;padding-inline:0}\n  .orbit-app[data-look-rail]{--dock-h:var(--look-dock-size,80px)}\n}\n@media(min-width:801px) and (max-width:1100px){\n  .orbit-app[data-look-rail=normal]{--rail-w:min(var(--look-rail-size,200px),27vw)}\n}\n.orbit-app[data-look-dock=wide] .player-bar{left:var(--gap);right:var(--gap)}\n.orbit-app[data-look-dock=flush] .player-bar{left:0;right:0;bottom:0;border-radius:0}\n.orbit-app[data-look-card=wide] .collection-card .collection-art{aspect-ratio:16/10}\n.orbit-app[data-look-card=portrait] .collection-card .collection-art{aspect-ratio:4/5}\n\n.orbit-app .brand{gap:11px;min-height:46px}\n.orbit-app .rail .brand-button,.orbit-app .studio-logo-button{\n  display:grid;place-items:center;flex:none;\n  width:max(40px,var(--look-mark-size,30px));height:40px;\n  padding:0;border:0;border-radius:var(--r-md);background:transparent;color:var(--ink);\n  overflow:visible;\n}\n.orbit-app .rail .brand-button:hover,.orbit-app .studio-logo-button:hover{background:var(--look-hover,#ffffff14)}\n.orbit-app .brand-mark{\n  display:grid;place-items:center;position:relative;flex:none;overflow:visible;\n  width:var(--studio-mark-size,var(--look-mark-size,30px));height:var(--studio-mark-size,var(--look-mark-size,30px));\n  border:0;transform:none;border-radius:0;\n  pointer-events:none;\n}\n.orbit-app .brand-mark:before,.orbit-app .brand-mark:after{content:none}\n.orbit-app .mark-art{position:relative;display:block;width:100%;height:100%;isolation:isolate}\n.orbit-app .mark-art img{width:100%;height:100%;object-fit:contain}\n.orbit-app .mark-art:before,.orbit-app .mark-art:after{position:absolute;pointer-events:none}\n.orbit-app [data-shape]{--mark-a:#54e8ff;--mark-b:#f49a4d;--mark-c:#4a2dcb}\n.orbit-app [data-shape=gel]{--mark-a:#90ffe9;--mark-b:#a68df5;--mark-c:#534795}\n.orbit-app [data-shape=flare]{--mark-a:#ffab59;--mark-b:#f6595f;--mark-c:#4e1c67}\n.orbit-app [data-shape=halo]{--mark-a:#a9daff;--mark-b:#e5eeff;--mark-c:#455e8e}\n.orbit-app [data-shape=gem]{--mark-a:#8cfff0;--mark-b:#546bf4;--mark-c:#5032a0}\n.orbit-app [data-shape=pearl]{--mark-a:#e1fff5;--mark-b:#f4c8d9;--mark-c:#546897}\n.orbit-app [data-shape=vortex]{--mark-a:#cee28d;--mark-b:#6aa7f5;--mark-c:#342557}\n.orbit-app [data-shape=prism]{--mark-a:#fd91c6;--mark-b:#bdec74;--mark-c:#713fa6}\n.orbit-app [data-shape=bloom]{--mark-a:#ffd6a1;--mark-b:#ff6c92;--mark-c:#633ab1}\n.orbit-app [data-shape=pixel]{--mark-a:#8afb93;--mark-b:#2d824d;--mark-c:#173b3c}\n.orbit-app[data-look-tint=accent] [data-shape]{\n  --mark-a:var(--accent);--mark-b:color-mix(in srgb,var(--accent),white 55%);\n  --mark-c:color-mix(in srgb,var(--accent),black 58%);\n}\n.orbit-app[data-look-tint=custom] [data-shape]{\n  --mark-a:var(--look-logo-a,#72efff);--mark-b:var(--look-logo-b,#ec9645);\n  --mark-c:color-mix(in srgb,var(--mark-a),#190023 58%);\n}\n.orbit-app[data-lite=false] .brand-button .mark-art{\n  filter:drop-shadow(0 0 5px color-mix(in srgb,var(--mark-a) var(--look-mark-glow,32%),transparent))\n}\n.orbit-app [data-shape=planet] .mark-art{\n  width:72%;height:72%;border:1.6px solid currentColor;color:var(--ink);\n  border-radius:50%;rotate:-35deg\n}\n.orbit-app [data-shape=planet] .mark-art:before{content:\"\";inset:26% -25%;border:1.3px solid currentColor;border-radius:50%}\n.orbit-app [data-shape=planet] .mark-art:after{content:\"\";width:24%;aspect-ratio:1;right:-29%;top:38%;border-radius:50%;background:var(--accent)}\n.orbit-app[data-look-tint=custom] [data-shape=planet] .mark-art{color:var(--mark-a)}\n.orbit-app[data-look-tint=custom] [data-shape=planet] .mark-art:after{background:var(--mark-b)}\n.orbit-app [data-shape=eclipse] .mark-art{\n  border-radius:50%;\n  background:radial-gradient(ellipse at 50% 60%,#fff 0 15%,#fff9b6 21%,var(--mark-b) 28%,#741834 35%,transparent 43%),\n    radial-gradient(ellipse at 50% 28%,#030306 0 36%,#090723 47%,var(--mark-c) 59%,var(--mark-a) 72%,transparent 77%);\n}\n.orbit-app [data-shape=gel] .mark-art{\n  border-radius:34% 44% 39% 41%/40% 44% 47% 49%;rotate:14deg;\n  background:radial-gradient(ellipse at 28% 18%,#edfff7bd,transparent 24%),\n    radial-gradient(ellipse at 61% 60%,var(--mark-b) 17%,transparent 61%),\n    conic-gradient(from 23deg,#bdfac9,var(--mark-a),#4db8f2,#303355,#ffd299,var(--mark-a),var(--mark-c),#bdfac9);\n  box-shadow:inset 1px 2px 3px #fff7,inset -3px -2px 4px #201136aa;\n}\n.orbit-app[data-look-tint]:not([data-look-tint=original]) [data-shape=gel] .mark-art{\n  background:radial-gradient(ellipse at 28% 18%,#edfff7bd,transparent 24%),\n    radial-gradient(ellipse at 61% 60%,var(--mark-b) 17%,transparent 61%),\n    conic-gradient(from 23deg,var(--mark-a),var(--mark-c),var(--mark-b),var(--mark-a),var(--mark-c),var(--mark-a));\n}\n.orbit-app [data-shape=gel] .mark-art:after{\n  content:\"\";inset:0;border-radius:inherit;\n  background:conic-gradient(from -24deg,#22182b99,transparent 15%,var(--mark-a) 24%,#fff8 27%,transparent 38%,#281c3dbb 53%,var(--mark-b) 66%,transparent 78%,#271a4799);\n  mask:radial-gradient(transparent 53%,#000 81%);\n}\n.orbit-app [data-shape=spectrum] .mark-art{\n  border-radius:50%;\n  background:linear-gradient(105deg,#fa2e43 6%,#ffad4c 24%,#fff367 36%,#69ef7f 51%,#3be0ff 66%,#5262fa 79%,#a241e2 94%);\n  mask:radial-gradient(transparent 17%,#000 32% 67%,transparent 73%);\n}\n.orbit-app[data-look-tint]:not([data-look-tint=original]) [data-shape=spectrum] .mark-art{\n  background:linear-gradient(105deg,var(--mark-c),var(--mark-a),#fff,var(--mark-b),var(--mark-c))\n}\n.orbit-app [data-shape=flare] .mark-art{\n  border-radius:42% 54% 52% 50%;rotate:-35deg;overflow:hidden;\n  background:radial-gradient(ellipse at 41% 44%,#f5ffff 3%,#b1edfb 23%,transparent 60%),\n    repeating-linear-gradient(28deg,transparent 0 3%,#e93f579c 4% 5%,#ffe1b49a 6%,transparent 7% 12%),\n    conic-gradient(from 43deg,var(--mark-c),#223365,var(--mark-b),var(--mark-a),var(--mark-b),var(--mark-c),#090e19,var(--mark-c));\n}\n.orbit-app [data-shape=flare] .mark-art:after{\n  content:\"\";inset:0;\n  background:repeating-linear-gradient(11deg,transparent 0 1%,#edfbff7f 1.8%,transparent 2.8% 5%),\n    linear-gradient(153deg,#0a1222b5,transparent 27%,#f44c298f 43%,#dff9ffd0 54%,#43134b67 65%,#100f29a0 90%);\n}\n.orbit-app [data-shape=halo] .mark-art{\n  width:95%;height:95%;border-radius:50%;background:conic-gradient(from 16deg,#0c1321,var(--mark-b),var(--mark-a),#14131e,var(--mark-b),var(--mark-c),#0c1321);\n  mask:radial-gradient(transparent 36%,#000 41% 68%,transparent 73%);\n}\n.orbit-app [data-shape=gem] .mark-art{\n  clip-path:polygon(54% 0,92% 20%,99% 61%,60% 98%,15% 85%,0 52%,16% 16%);\n  background:conic-gradient(from 10deg at 48% 43%,#e5fffc,var(--mark-b),var(--mark-c),var(--mark-a),#163155,var(--mark-a),#e5fffc)\n}\n.orbit-app [data-shape=pearl] .mark-art{\n  width:92%;height:92%;border-radius:50%;\n  background:radial-gradient(at 30% 25%,#fff,var(--mark-a) 20%,var(--mark-b) 53%,var(--mark-c) 76%,#ecedff 98%);\n}\n.orbit-app [data-shape=vortex] .mark-art{\n  border-radius:50%;background:conic-gradient(transparent,var(--mark-a),var(--mark-c),var(--mark-b),transparent,var(--mark-a),var(--mark-c),var(--mark-b),transparent);\n  mask:radial-gradient(transparent 18%,#000 25% 42%,transparent 46% 51%,#000 55% 67%,transparent 73%);\n}\n.orbit-app [data-shape=prism] .mark-art{\n  clip-path:polygon(49% 2%,99% 91%,12% 97%,1% 79%);\n  background:conic-gradient(at 47% 55%,#f9e7ff,var(--mark-a),var(--mark-c),var(--mark-b),#f9e7ff);\n}\n.orbit-app [data-shape=bloom] .mark-art{\n  border-radius:38% 62% 34% 66%;rotate:41deg;\n  background:radial-gradient(at 48% 50%,#fff 3%,var(--mark-a) 21%,var(--mark-b) 47%,var(--mark-c) 69%,transparent 83%);\n}\n.orbit-app [data-shape=bloom] .mark-art:before{\n  content:\"\";z-index:-1;inset:0;border-radius:38% 62% 34% 66%;rotate:90deg;\n  background:inherit;\n}\n.orbit-app [data-shape=pixel] .mark-art{\n  clip-path:polygon(34% 0,66% 0,66% 16%,83% 16%,83% 33%,100% 33%,100% 66%,83% 66%,83% 83%,66% 83%,66% 100%,34% 100%,34% 83%,17% 83%,17% 66%,0 66%,0 33%,17% 33%,17% 16%,34% 16%);\n  background:radial-gradient(circle,var(--mark-a) 18%,var(--mark-c) 20% 35%,var(--mark-b) 36% 50%,var(--mark-a) 51%);\n}\n\n.orbit-app .appearance-studio{--studio-gap:16px;min-width:0}\n.orbit-app .studio-tabs,.orbit-app .studio-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.orbit-app .studio-tabs{margin-bottom:var(--studio-gap)}\n.orbit-app .studio-tabs .chip[aria-pressed=true]{background:var(--accent);color:var(--accent-ink);border-color:transparent}\n.orbit-app .studio-columns{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:var(--studio-gap);align-items:start}\n.orbit-app .studio-card,.orbit-app .studio-themes,.orbit-app .studio-logo-card{margin:0 0 var(--studio-gap)}\n.orbit-app .studio-columns .studio-card{margin:0}\n.orbit-app .studio-card h3,.orbit-app .studio-themes h3,.orbit-app .studio-logo-card h3{margin:0 0 8px}\n.orbit-app .studio-themes{container-type:inline-size}\n.orbit-app .studio-presets{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin-top:13px}\n@container (max-width:550px){.orbit-app .studio-presets{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@container (max-width:250px){.orbit-app .studio-presets{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.orbit-app .studio-preset,.orbit-app .studio-shape{\n  display:grid;align-content:center;justify-items:center;gap:8px;min-width:0;position:relative;\n  padding:9px 6px;border:1px solid var(--hair);border-radius:var(--r-md);background:var(--surface-2);color:var(--ink-2);\n  font-size:12px;text-align:center;overflow-wrap:anywhere;\n}\n.orbit-app .studio-preset:hover,.orbit-app .studio-shape:hover{background:var(--surface-3);color:var(--ink)}\n.orbit-app .studio-preset[aria-pressed=true],.orbit-app .studio-shape[aria-pressed=true]{border-color:var(--accent);color:var(--ink)}\n.orbit-app .studio-preset-palette{display:flex;gap:2px;width:min(100%,74px);height:22px;border-radius:6px;overflow:hidden}\n.orbit-app .studio-preset-palette i{flex:1;min-width:0}\n.orbit-app .studio-field,.orbit-app .studio-inline{\n  display:flex;align-items:center;justify-content:space-between;gap:12px;\n  color:var(--ink-2);font-size:calc(13px * var(--look-type-scale,1));\n}\n.orbit-app .studio-field{min-height:42px;padding-block:5px;border-bottom:1px solid var(--hair)}\n.orbit-app .studio-field select{\n  appearance:none;max-width:51%;min-width:0;min-height:32px;\n  padding:5px 25px 5px 9px;border:1px solid var(--hair);border-radius:var(--r-sm);\n  color:var(--ink);\n  background:\n    linear-gradient(45deg,transparent 50%,currentColor 50%) right 12px center / 4px 4px no-repeat,\n    linear-gradient(135deg,currentColor 50%,transparent 50%) right 8px center / 4px 4px no-repeat,\n    var(--surface-2);\n}\n.orbit-app .studio-field select:hover{border-color:var(--ink-3)}\n.orbit-app .studio-field select option{background:var(--bg);color:var(--ink)}\n.orbit-app .studio-field [type=color]{width:38px;height:29px;flex:none;padding:2px;border-radius:6px;border:1px solid var(--hair);background:var(--surface-2)}\n.orbit-app .studio-field .settings-range{min-width:0;flex:0 1 48%;align-items:center}\n.orbit-app .studio-field .settings-range input{min-width:32px;width:100%}\n.orbit-app .studio-field .settings-range output{min-width:50px;white-space:nowrap;font-variant-numeric:tabular-nums}\n.orbit-app .studio-color{display:grid;grid-template-columns:minmax(0,1fr) 25px;align-items:center;gap:5px;border-bottom:1px solid var(--hair)}\n.orbit-app .studio-color .studio-field{border:0}\n.orbit-app .studio-revert{width:25px;height:25px;border:0;background:none;color:var(--ink-2);border-radius:5px}\n.orbit-app .studio-revert:hover:not(:disabled){background:var(--surface-3);color:var(--ink)}\n.orbit-app .studio-revert:disabled{visibility:hidden}\n.orbit-app .studio-logo-card{display:grid;grid-template-columns:minmax(0,1fr) minmax(250px,1.15fr);gap:22px}\n.orbit-app .studio-logo-stage{\n  display:grid;align-content:center;justify-items:center;gap:22px;text-align:center;min-height:210px;\n  border:1px solid var(--hair);border-radius:var(--r-md);\n  background:repeating-radial-gradient(circle at center,transparent 0 30px,var(--hair) 31px,transparent 32px 55px),\n    radial-gradient(ellipse at 50% 46%,color-mix(in srgb,var(--accent) 12%,var(--surface)),var(--bg) 72%);\n}\n.orbit-app .studio-logo-stage p{margin:0 6px 12px}\n.orbit-app .studio-logo-button{width:116px;height:116px;--studio-mark-size:calc(var(--look-mark-size,30px) * 2.55);border:1px solid var(--hair);border-radius:var(--r-lg);background:var(--bg)}\n.orbit-app .studio-shapes{display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));gap:8px;margin:14px 0}\n.orbit-app .studio-shape{min-height:75px;--studio-mark-size:31px}\n.orbit-app .studio-shape-check{position:absolute;right:4px;top:3px;color:var(--accent);opacity:0;font-size:10px}\n.orbit-app .studio-shape[aria-pressed=true] .studio-shape-check{opacity:1}\n.orbit-app .studio-upload{cursor:pointer;position:relative;display:inline-flex;align-items:center}\n.orbit-app .studio-upload input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}\n.orbit-app .studio-upload:focus-within{outline:2px solid var(--accent);outline-offset:3px}\n.orbit-app .studio-wallpaper,.orbit-app .studio-lyrics{\n  border:1px solid var(--hair);border-radius:var(--r-md);min-height:92px;margin-bottom:12px;\n}\n.orbit-app .studio-wallpaper{background:linear-gradient(135deg,var(--surface-3),var(--bg))}\n.orbit-app:not([data-look-wallpaper=off]) .studio-wallpaper{\n  background:linear-gradient(color-mix(in srgb,var(--bg) calc(100% - var(--look-wallpaper-strength,28%)),transparent) 0 100%),var(--look-wallpaper) center/cover;\n}\n.orbit-app .studio-lyrics{display:grid;align-content:center;gap:5px;padding:12px;background:var(--look-lyrics-bg,#151817);text-align:var(--look-lyrics-align,left)}\n.orbit-app .studio-lyrics span{color:var(--look-lyrics-ink,#a1a9a2)}\n.orbit-app .studio-lyrics b{color:var(--look-lyrics-active,#fff);font-size:calc(20px * var(--look-lyrics-size,1))}\n.orbit-app .studio-css{display:block;width:100%;min-height:130px;resize:vertical;margin:10px 0 12px;font-family:ui-monospace,Consolas,monospace;color:var(--ink);background:var(--bg)}\n.orbit-app .studio-shortcut{margin-bottom:12px}\n@media(max-width:650px){.orbit-app .studio-logo-card{grid-template-columns:1fr}.orbit-app .studio-logo-stage{min-height:145px}}\n\n.orbit-app .orbit-island{\n  --dock-bg:#0b0c0f;--dock-line:#ffffff1f;--dock-ink:#f1f2f4;--dock-mute:#9a9ea8;\n  position:absolute;z-index:9;left:var(--ix,50%);top:var(--iy,var(--native-titlebar));translate:-50% 0;\n  display:flex;flex-direction:column;align-items:center;max-width:calc(100% - 16px);pointer-events:none;color:var(--dock-ink);\n}\n.orbit-app .orbit-island[data-flip=true]{top:auto;bottom:var(--ib,0px);flex-direction:column-reverse}\n.orbit-app .orbit-island :is(button,.island-sheet){pointer-events:auto}\n.orbit-app .orbit-island[data-moving=true]{cursor:grabbing}\n.orbit-app .island-handle{\n  display:flex;align-items:center;gap:9px;height:34px;min-width:158px;max-width:260px;padding:0 14px 0 8px;\n  border:1px solid var(--dock-line);border-top-width:0;border-radius:0 0 18px 18px;background:var(--dock-bg);color:inherit;\n  touch-action:none;transform:translateY(var(--pull,0px));box-shadow:0 10px 26px #0007;z-index:1;\n}\n.orbit-app .orbit-island[data-dock=float] .island-handle{border-radius:999px;border-top-width:1px}\n.orbit-app .orbit-island[data-expanded=true]:not([data-detached=true]) .island-handle{display:none}\n.orbit-app .island-handle img,.orbit-app .dock-cover{object-fit:cover;flex:none;background:#1a1c21}\n.orbit-app .island-handle img{width:22px;height:22px;border-radius:6px}\n.orbit-app .island-title{flex:1;min-width:0;font-size:11px;font-weight:600;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.orbit-app .island-bars{display:flex;align-items:end;gap:2px;height:12px;flex:none}\n.orbit-app .island-bars i{width:2.5px;height:30%;border-radius:2px;background:var(--accent)}\n.orbit-app .orbit-island[data-playing=true] .island-bars i{animation:orbit-dock-eq .9s ease-in-out infinite alternate}\n.orbit-app .island-bars i:nth-child(2){animation-delay:-.3s}.orbit-app .island-bars i:nth-child(3){animation-delay:-.6s}\n@keyframes orbit-dock-eq{from{height:25%}to{height:100%}}\n@media(prefers-reduced-motion:reduce){.orbit-app .island-bars i{animation:none!important;height:60%}}\n.orbit-app[data-motion=off] .island-bars i{animation:none!important;height:60%}\n.orbit-app .island-sheet{\n  position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;grid-template-areas:\"media clock spec tools\" \"prog prog prog prog\";\n  align-items:center;row-gap:12px;width:min(660px,calc(100vw - 24px));padding:14px 16px 26px;\n  border:1px solid var(--dock-line);border-top-width:0;border-radius:0 0 28px 28px;background:var(--dock-bg);\n  box-shadow:0 24px 54px #000c,inset 0 -1px 0 #ffffff0a;transform-origin:top center;\n}\n.orbit-app .orbit-island[data-dock=float] .island-sheet,.orbit-app .orbit-island[data-flip=true] .island-sheet{border-radius:26px;border-top-width:1px}\n.orbit-app .orbit-island[data-dock=float] .island-sheet{margin-top:6px}\n.orbit-app .orbit-island[data-flip=true] .island-sheet{margin:0 0 6px;transform-origin:bottom center}\n.orbit-app .dock-media{grid-area:media;display:grid;grid-template-columns:64px minmax(0,1fr);gap:12px;align-items:center;min-width:0;padding-right:16px}\n.orbit-app .dock-cover{width:64px;height:64px;border-radius:12px;box-shadow:0 6px 18px #0009}\n.orbit-app .dock-meta{display:grid;gap:1px;min-width:0}\n.orbit-app .dock-title{font-size:15px;font-weight:650;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.orbit-app .dock-artist{font-size:12px;color:var(--dock-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.orbit-app .island-actions{display:flex;gap:6px;margin-top:7px}\n.orbit-app .island-actions button{width:32px;height:28px;min-width:0;min-height:0;padding:0;display:grid;place-items:center;border-radius:9px;border:1px solid #ffffff12;background:#ffffff0d;color:var(--dock-ink)}\n.orbit-app .island-actions button:hover{background:#ffffff1c}\n.orbit-app .island-actions .island-play{width:40px;background:var(--accent);color:#0b0c0f;border-color:transparent}\n.orbit-app .island-actions .island-play:hover{background:var(--accent);filter:brightness(1.08)}\n.orbit-app .island-actions .island-return{display:none;width:auto;padding:0 11px;font-size:11px}\n.orbit-app .dock-clock,.orbit-app .island-sheet canvas,.orbit-app .dock-tools{border-left:1px solid #ffffff17;padding-inline:16px}\n.orbit-app .dock-clock{grid-area:clock;display:grid;justify-items:center;gap:2px;min-width:96px}\n.orbit-app .dock-date{font-size:11px;color:var(--dock-mute)}\n.orbit-app .dock-time{font-size:24px;font-weight:650;letter-spacing:-.02em;font-variant-numeric:tabular-nums}\n.orbit-app .island-sheet canvas{grid-area:spec;box-sizing:content-box;width:132px;height:64px}\n.orbit-app .dock-tools{grid-area:tools;display:grid;grid-template-columns:repeat(2,28px);gap:6px;align-content:center}\n.orbit-app .dock-tools button{width:28px;height:28px;padding:0;display:grid;place-items:center;border-radius:9px;border:1px solid #ffffff12;background:#ffffff0a;color:var(--dock-ink)}\n.orbit-app .dock-tools button:hover{background:#ffffff1c}\n.orbit-app .dock-tools button[hidden]{display:none}\n.orbit-app .dock-tools button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}\n.orbit-app .dock-tools svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\n.orbit-app .island-move{cursor:grab;touch-action:none}\n.orbit-app .island-exit:hover{background:#822e3e;color:#fff}\n.orbit-app .island-progress{grid-area:prog;position:relative;height:4px;border-radius:4px;background:linear-gradient(90deg,var(--accent) var(--played,0%),#ffffff1a var(--played,0%))}\n.orbit-app .island-progress i{position:absolute;top:9px;font:500 10px/1 ui-monospace,Consolas,monospace;font-style:normal;color:var(--dock-mute);font-variant-numeric:tabular-nums}\n.orbit-app .island-progress .t-now{left:0}.orbit-app .island-progress .t-end{right:0}\n.orbit-app .dock-grab{position:absolute;left:50%;bottom:6px;translate:-50% 0;width:56px;height:14px;padding:0;border:0;background:transparent;display:grid;place-items:center}\n.orbit-app .dock-grab::after{content:'';width:44px;height:4px;border-radius:4px;background:#ffffff3a;transition:background .15s}\n.orbit-app .dock-grab:hover::after,.orbit-app .dock-grab:focus-visible::after{background:var(--accent)}\n.orbit-app .dock-note{position:absolute;top:calc(100% + 8px);left:50%;translate:-50% 0;white-space:nowrap;padding:5px 11px;border-radius:999px;background:var(--dock-bg);border:1px solid var(--dock-line);font-size:11px;color:var(--dock-ink)}\n.orbit-app .dock-note:empty{display:none}\n.orbit-app .orbit-island[data-flip=true] .dock-note{top:auto;bottom:calc(100% + 8px)}\n.orbit-app:not([data-native-frame=true]) :is(.island-min,.island-exit){display:none}\n@media(max-width:640px){\n  .orbit-app .island-sheet{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:\"media tools\" \"prog prog\"}\n  .orbit-app :is(.dock-clock,.island-sheet canvas){display:none}.orbit-app .dock-tools{border:0;padding-inline:0}\n}\n.orbit-app[data-detached=true]{position:static;inset:auto;padding:0;min-height:100vh;display:grid;align-items:start;background:#08090c}\n.orbit-app .orbit-island[data-detached=true]{position:static;translate:none;max-width:none;width:100%}\n.orbit-app .orbit-island[data-detached=true] .island-sheet{width:100%;box-sizing:border-box;border:0;border-radius:0;box-shadow:none;margin:0}\n.orbit-app .orbit-island[data-detached=true] :is(.island-handle,.island-move,.island-place,.dock-grab,.island-min,.island-exit,.island-return){display:none}\n.orbit-app .orbit-island[data-detached=true] .dock-note{top:6px;bottom:auto}\n.orbit-app[data-visible=false] .orbit-island,.orbit-app[data-lyrics-full=true] .orbit-island{display:none}\n.orbit-app .header{padding-top:27px;min-height:var(--top-h)}\n.orbit-app{--top-h:90px}\n.orbit-app .orbit-window-buttons{display:flex;gap:4px}\n.orbit-app .orbit-window-buttons button{width:29px;height:29px;flex:none;padding:0;border:1px solid transparent;border-radius:var(--r-sm);background:transparent;color:var(--ink);font-size:16px;display:grid;place-items:center}\n.orbit-app .orbit-window-buttons button:hover{background:var(--surface-3);border-color:var(--hair)}\n.orbit-app .orbit-window-buttons button:last-child:hover{background:#822e3e;color:#fff}\n.orbit-app[data-window-style=round] .orbit-window-buttons button{border-radius:50%;border-color:var(--hair)}\n.orbit-app[data-window-style=dots] .orbit-window-buttons button{width:19px;height:19px;border-radius:50%;color:#121212;font-size:12px;background:#cfbf6d}\n.orbit-app[data-window-style=dots] .orbit-window-buttons button:nth-child(2){background:#97c8a0}\n.orbit-app[data-window-style=dots] .orbit-window-buttons button:nth-child(3){background:#df8a96}\n.orbit-app[data-window=restored] .shell{\n  position:absolute;inset:calc(var(--native-titlebar) + 47px) max(8px,3vw) max(10px,3vh);\n  height:auto;border:1px solid var(--hair);border-radius:var(--r-lg);overflow:hidden;box-shadow:0 15px 60px #0007;\n}\n.orbit-app[data-window=minimized]{background:transparent;pointer-events:none}\n.orbit-app[data-window=minimized] :is(.shell,.native-titlebar){visibility:hidden}\n.orbit-app .orbit-window-buttons .ico{width:15px;height:15px}\n.orbit-app .playlist-create-form{display:flex;flex-wrap:wrap;align-items:end;gap:10px;margin-bottom:12px}\n.orbit-app .playlist-create-form input[type=text]{padding:6px;margin-inline:7px;border:1px solid var(--hair);border-radius:6px;background:var(--bg)}\n.orbit-app[data-window=minimized] .island-actions .island-return{display:grid}\n.orbit-app .island-actions .island-return{display:none}\n@media(max-width:740px){.orbit-app .header{padding-top:38px}}\n.orbit-app .orbit-eq{margin-bottom:12px}\n.orbit-app .eq-actions,.orbit-app .eq-profile-form,.orbit-app .eq-ask{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:9px 0}\n.orbit-app :is(.eq-profile-form,.eq-ask) input{min-width:130px;flex:1}\n.orbit-app .eq-curve{display:block;width:100%;background:var(--bg);border:1px solid var(--hair);border-radius:var(--r-md);margin-top:12px}\n.orbit-app .eq-curve[data-drag=true]{touch-action:none;cursor:crosshair}\n.orbit-app .eq-hint{margin:6px 0;letter-spacing:.025em}\n.orbit-app .eq-simple{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:14px}\n.orbit-app .eq-simple label,.orbit-app .eq-bands label{display:grid;gap:4px}\n.orbit-app .eq-bands{margin-block:8px 14px}\n.orbit-app .eq-bands fieldset{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:10px;margin:0;min-width:0;border:1px solid var(--hair);border-radius:var(--r-sm);padding:7px}\n.orbit-app :is(.eq-bands input,.eq-bands select,.eq-preamp){width:100%;min-width:0;background:var(--bg);border:1px solid var(--hair);border-radius:5px;padding:4px}\n.orbit-app .orbit-eq .eq-preamp{width:76px}\n.orbit-app .eq-headroom{margin-left:6px;color:var(--ink-2)}\n\n.orbit-app .orbit-eq select,.orbit-app .orbit-eq input:not([type=checkbox],[type=file],[type=range]){\n  color:var(--ink);background:var(--surface-2);border:1px solid var(--hair);border-radius:var(--r-sm);min-height:32px;padding:4px 8px;\n}\n.orbit-app .eq-band-picker{display:inline-flex;align-items:center;gap:10px}\n.orbit-app [data-eq-mode][aria-pressed=true],.orbit-app .eq-ab[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}\n\n/* Barra de t\u00edtulo e cabe\u00e7alho: um s\u00f3 conjunto de controles, cantos coerentes e sem degrau. */\n.orbit-app[data-native-frame=true]{--native-titlebar:max(48px,env(titlebar-area-height,0px))}\n.orbit-app[data-native-frame=true] .native-titlebar{background:#000;box-shadow:0 1px 0 #ffffff14}\n.orbit-app[data-native-frame=true] .orbit-window-buttons{display:none}\n.orbit-app{--top-h:96px}\n.orbit-app .header{padding:38px 18px 0;margin-inline:14px;border:1px solid var(--hair);border-top:0;border-radius:0 0 22px 22px;box-shadow:0 18px 36px -14px #000b}\n\n/* The Windows island replaces the in-app one, except while ORBIT itself is minimized into it. */\n.orbit-app:not([data-window=minimized]) .orbit-island[data-native=true]{display:none}\n\n/* Rolagem suave: camadas pr\u00f3prias para as superf\u00edcies que rolam e menos custo por quadro enquanto algo se move.\n   O atributo data-scrolling \u00e9 ligado por comfort.js enquanto houver rolagem e sai ~140 ms depois que ela para. */\n\n/* Cada rolador vira uma camada do compositor. O conte\u00fado \u00e9 rasterizado uma vez e deslocado, em vez de repintado. */\n.orbit-app :is(.pages,.rail,.lyrics-scroll) {\n  will-change:scroll-position;\n  scroll-behavior:auto; /* quem anima \u00e9 o comfort.js; um segundo suavizador causaria tremor */\n}\n\n/* Vidro: o desfoque de cada cart\u00e3o precisa ser recalculado a cada quadro em que o cart\u00e3o se move.\n   Enquanto rola, o cart\u00e3o usa s\u00f3 a cor transl\u00facida; o fundo atr\u00e1s dele \u00e9 um degrad\u00ea, ent\u00e3o a diferen\u00e7a \u00e9 m\u00ednima.\n   Barra superior, player e barra lateral mant\u00eam o desfoque, para o visual n\u00e3o mudar no meio do gesto. */\n.orbit-app[data-scrolling=true][data-surface=glass][data-lite=false] :is(.tile,.settings-card,.collection-card) {\n  -webkit-backdrop-filter:none;\n  backdrop-filter:none;\n}\n\n/* Cart\u00f5es e linhas n\u00e3o precisam animar o hover enquanto passam sob o ponteiro. */\n.orbit-app[data-scrolling=true] :is(.collection-card,.music-row,.tile,.settings-card) {\n  transition:none;\n}\n\n.orbit-app[data-look-desktop=true]{--theme-dunes:url(\"data:image/webp;base64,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\");--theme-golden-hour:url(\"data:image/webp;base64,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\");--theme-cloudline:url(\"data:image/webp;base64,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\");--theme-pixel-grid:url(\"data:image/webp;base64,UklGRp4CAABXRUJQVlA4TJICAAAvN8ANEGegKJLUCJRQ+P8i5P5FwB0DiRBFkSQ1lz2cfytHUgAC4h8EqKptG3rze0iglKSqjBVo4Wv+AwDMefb2felaXPc39CrtT/HyrkMb2AsZDJIUAHLkpp1zaC/MWW4W9ixKjK9mVXgczmnRaRjTexXLoHK2j0Inp2Ep56M0knPOOa3nVd3VvU4PiOg/A7dRHBkQy/XyC/W/x4Rxsfo3V7u0j99bTOggdv9G7rXWQmF9IG4Yp3AFhch9iGMctzYFiLRyzLbcQktPOolrphvd1E/yNKC1TdGUEbM2yQGCQecpZuWmEFk7KYg9SYpUDiOztRBjYZpoGJkDRQxtisypkOReCtMldjgCIAWwWgCYRuxcln+wb1NwUxH0gBhn+xYKm/qDYsqhQP20lVuwAQCNHksAOuhJ7rRMRGePA0KixVdsd0ODKYDWpOg6l2caJGGWEFwTcnEkYrvrbHYyr5VHziwyREMcU+ggoZhzOoNAd0r+QnlwQRkSkdTpuhZu03qOspJoyLzRQ5wKtTT4HrqYIWIR/gtARDm/3OxghmU//IU4Tpkhkcig5J4lqSQiMyBCDPUqQZ3uDJyOMV2vbboOH65+Ked128jMPGOMn3s8ErD0iLJgGBAzLzXCoZLiSl+8LDx4HQpq6LyuN0unJRQnk+8vlyX1+vpJoTQDUaIvKuHpaxZz22TBQbw8X0sPXnN1kjI0gwyH3KvcvLDoZjnyYeZDiNmT68y9w67XtQq8YpevfTh8uOK6HoXuVNyrhMrpVSt1vVWFcY25580IX0WPtBvMT53D7Pz80SzEulKjGzzjPHWa5sfKDxWPpnnjkxsfIzXGh6ap63rUNM3KaLRVjYsL85HYqNT4jNfvLOTqPw8F\");}\n/* Desktop themes and short interactions for the music browser. */\n.orbit-app[data-look-desktop=true] {\n  --theme-edge:color-mix(in srgb,var(--ink) 9%,transparent);\n}\n.orbit-app[data-look-desktop=true][data-look-theme-accent=true] :is(.rail,.header,.player-bar,.page:not([data-page=listen])) {\n  --accent:var(--look-theme-accent);\n  --accent-ink:var(--look-theme-accent-ink);\n  --ring:color-mix(in srgb,var(--accent) 35%,transparent);\n  --glow:color-mix(in srgb,var(--accent) 22%,transparent);\n  --tint:color-mix(in srgb,var(--accent) 15%,var(--surface));\n  --heat-1:color-mix(in srgb,var(--accent) 30%,var(--surface));\n  --heat-2:color-mix(in srgb,var(--accent) 50%,var(--surface));\n  --heat-3:color-mix(in srgb,var(--accent) 74%,var(--surface));\n  --heat-4:var(--accent);\n}\n\n.orbit-app [data-theme=original] {--theme-scene:initial}\n.orbit-app [data-theme=dunes],.orbit-app[data-look-theme=dunes] {--theme-scene:var(--theme-dunes)}\n.orbit-app [data-theme=golden-hour],.orbit-app[data-look-theme=golden-hour] {--theme-scene:var(--theme-golden-hour)}\n.orbit-app [data-theme=cloudline],.orbit-app[data-look-theme=cloudline] {--theme-scene:var(--theme-cloudline)}\n.orbit-app [data-theme=eclipse],.orbit-app[data-look-theme=eclipse] {\n  --theme-scene:radial-gradient(ellipse at 55% 72%,#070812 12%,#111225 19%,#9e573b 28%,#cf9e74 34%,#75889e 42%,#3e4869 56%,#151c32 81%);\n}\n.orbit-app [data-theme=onyx],.orbit-app[data-look-theme=onyx] {\n  --theme-scene:conic-gradient(from 230deg at 70% 75%,#0b0b0c,#383a3d 35deg,#111213 61deg,#212325 108deg,#080809 153deg,#303337 182deg,#0b0b0c 240deg);\n}\n.orbit-app [data-theme=candy-blue],.orbit-app[data-look-theme=candy-blue] {\n  --theme-scene:radial-gradient(ellipse at 75% 10%,#f2fbff 7%,#b2d5e5 39%,#699bbf 77%,#385c87);\n}\n.orbit-app [data-theme=pixel-grid],.orbit-app[data-look-theme=pixel-grid] {\n  --theme-scene:var(--theme-pixel-grid);\n  --pixel-grid:linear-gradient(90deg,#b6ff8315 1px,transparent 1px),\n    linear-gradient(#b6ff8315 1px,transparent 1px);\n}\n\n/* Home keeps the existing actions and reading order, with room for the current album. */\n.orbit-app[data-look-desktop=true] .tile-hello {\n  background:linear-gradient(155deg,color-mix(in srgb,var(--accent) 9%,var(--surface)),var(--surface) 72%);\n}\n.orbit-app[data-look-desktop=true] .tile-hello .page-title h1 {\n  font-size:calc(clamp(26px,3.5vw,45px) * var(--look-type-scale,1));\n  letter-spacing:-.045em;\n}\n.orbit-app[data-look-desktop=true] .tile-hello .hello-actions .chip {\n  padding:7px 10px;\n}\n.orbit-app[data-look-desktop=true] .tile-now {\n  min-height:184px;\n  position:relative;\n  background:\n    linear-gradient(92deg,var(--surface) 4%,color-mix(in srgb,var(--surface) 94%,transparent) 34%,transparent 99%),\n    var(--theme-scene,radial-gradient(ellipse at 84% 68%, color-mix(in srgb,var(--accent) 35%,var(--surface)),var(--surface) 73%))\n    right 48% / cover no-repeat,\n    var(--surface);\n}\n.orbit-app[data-look-desktop=true] .tile-now :is(.now-playing,.now-empty) {position:relative}\n.orbit-app[data-look-desktop=true] .tile-now .now-playing {\n  max-width:none;\n  display:grid;\n  grid-template-columns:minmax(0,1fr) auto;\n  align-content:center;\n  align-items:center;\n  gap:8px 18px;\n  background:none;\n}\n.orbit-app[data-look-desktop=true] .tile-now .now-cover {\n  grid-area:1 / 2 / span 2;\n  width:clamp(86px,12vw,152px);\n  height:auto;\n  aspect-ratio:1;\n  background:var(--surface-2);\n  rotate:3deg;\n  box-shadow:0 12px 23px -10px #0009;\n}\n.orbit-app[data-look-desktop=true][data-lite=true] .tile-now .now-cover {box-shadow:none;rotate:none}\n.orbit-app[data-look-desktop=true] .tile-now .now-meta {grid-area:1 / 1;align-self:end}\n.orbit-app[data-look-desktop=true] .tile-now .now-title {\n  font-size:calc(clamp(21px,2.7vw,36px) * var(--look-type-scale,1));\n  letter-spacing:-.035em;\n}\n.orbit-app[data-look-desktop=true] .tile-now .now-open {\n  grid-area:2 / 1;\n  justify-self:start;\n  align-self:start;\n  width:38px;\n  height:38px;\n  margin:0;\n  border:1px solid var(--theme-edge);\n  background:var(--surface);\n}\n.orbit-app[data-look-desktop=true] .tile-now .now-open:hover {background:var(--accent);color:var(--accent-ink)}\n.orbit-app[data-look-desktop=true] .tile-now .now-empty {max-width:70%}\n.orbit-app[data-look-desktop=true] .tile-stats {align-content:stretch}\n.orbit-app[data-look-desktop=true] .tile-activity .heat-grid {\n  grid-auto-rows:minmax(19px,1fr);\n  min-height:116px;\n}\n@media(min-width:1180px) {\n  .orbit-app[data-look-desktop=true] .tile-hello {grid-column:span 4}\n  .orbit-app[data-look-desktop=true] .tile-now {grid-column:span 8}\n}\n@media(max-width:600px) {\n  .orbit-app[data-look-desktop=true] .tile-now {min-height:142px}\n  .orbit-app[data-look-desktop=true] .tile-now .now-playing {gap:8px 12px}\n}\n\n/* Each style also sets shape, texture or typography beyond its palette. */\n.orbit-app[data-look-theme=dunes][data-look-wallpaper=off] {\n  background:radial-gradient(ellipse at 95% 28%,#e9b9b1 0%,transparent 55%),\n    linear-gradient(155deg,#faeee2,var(--bg));\n}\n.orbit-app[data-look-theme=dunes][data-lite=false] {\n  --frost:linear-gradient(155deg,#fff8f18c,#f6d9d085);\n}\n.orbit-app[data-look-theme=dunes][data-lite=false] :is(.tile-hello,.rail,.player-bar) {\n  background:var(--frost),color-mix(in srgb,var(--surface) 68%,transparent);\n  backdrop-filter:none;\n}\n.orbit-app[data-look-theme=dunes][data-lite=false] .player-bar {\n  background:var(--frost),var(--look-player,var(--surface));\n}\n.orbit-app[data-look-theme=eclipse] .tile-now {\n  background:\n    linear-gradient(90deg,var(--surface) 4%,color-mix(in srgb,var(--surface) 70%,transparent) 48%,transparent 100%),\n    var(--theme-scene) right 46% / 74% auto no-repeat,var(--surface);\n}\n.orbit-app[data-look-theme=eclipse] .tile-now .now-cover {\n  border-radius:var(--look-cover-radius,50%);\n  rotate:none;\n}\n.orbit-app[data-look-theme=onyx] :is(.tile,.rail,.settings-card,.player-bar) {\n  border-color:var(--hair);\n  box-shadow:inset 0 1px 0 #ffffff0c;\n}\n.orbit-app[data-look-theme=candy-blue][data-look-wallpaper=off] {\n  background:radial-gradient(ellipse at 90% 0%,#a1c5df,transparent 58%),var(--bg);\n}\n.orbit-app[data-look-theme=candy-blue] .tile-hello {\n  background:linear-gradient(132deg,var(--surface),var(--surface-2));\n}\n.orbit-app[data-look-theme=golden-hour] :is(.page-title h1,.tile-now .now-title,.section-heading h2) {\n  font-family:var(--look-font,Georgia,\"Times New Roman\",serif);\n  font-weight:500;\n  letter-spacing:-.017em;\n}\n.orbit-app[data-look-theme=golden-hour] .tile-now {background-position:center,right 56%,center}\n.orbit-app[data-look-theme=cloudline] .tile-now {background-position:center,right 35%,center}\n.orbit-app[data-look-theme=pixel-grid][data-look-wallpaper=off] {\n  background-image:var(--pixel-grid);\n  background-size:24px 24px;\n}\n.orbit-app[data-look-theme=pixel-grid] :is(.page-title h1,.section-heading h2,.stat-label,.tile-stat strong) {\n  font-family:var(--look-font,ui-monospace,Consolas,monospace);\n}\n.orbit-app[data-look-theme=pixel-grid] :is(.tile,.studio-preset,.collection-card) {border-radius:var(--r-sm)}\n.orbit-app[data-look-theme=pixel-grid] .heat-cell {border-radius:1px}\n.orbit-app[data-look-theme=pixel-grid] .tile-now {\n  background:linear-gradient(90deg,var(--surface) 12%,transparent 100%),\n    var(--theme-scene) 74% 32% / 55% auto no-repeat,var(--pixel-grid),var(--surface);\n  background-size:auto,55% auto,20px 20px,20px 20px,auto;\n  image-rendering:pixelated;\n}\n.orbit-app[data-look-theme=pixel-grid] .now-cover {image-rendering:auto}\n.orbit-app[data-look-light=true] {color-scheme:light}\n.orbit-app[data-look-light=true] :is(.header,.native-titlebar,.settings-card.settings-list) {background:var(--surface)}\n.orbit-app[data-look-light=true][data-lite=false] :is(.header,.player-bar) {\n  box-shadow:0 12px 26px -16px color-mix(in srgb,var(--ink) 40%,transparent);\n}\n.orbit-app[data-look-light=true] :is(.search-form:focus-within,.settings-card.settings-list) {border-color:var(--hair)}\n.orbit-app[data-look-light=true] :is(.settings-nav button,.header .icon-button,.transport button,.end-session):hover {color:var(--ink)}\n.orbit-app[data-look-light=true] :is(.rail .rail-sub,.settings-row small,.settings-range output,.settings-feedback,.settings-nav button:not([aria-pressed=true])) {color:var(--ink-2)}\n.orbit-app[data-look-light=true] :is(.music-page,.orbit-settings) :is(.chip:not([aria-pressed=true]),.text-button,.note,.tiny) {color:var(--ink-2)}\n.orbit-app[data-look-light=true] .settings-row + .settings-row {border-color:var(--hair)}\n.orbit-app[data-look-light=true] :is(input,textarea)::placeholder {color:var(--ink-3)}\n.orbit-app[data-look-light=true] .rail button:hover {background:var(--surface-2)}\n.orbit-app[data-look-light=true] .rail button[aria-pressed=true] {background:var(--tint);color:var(--ink)}\n.orbit-app[data-look-light=true] .rail button[aria-pressed=true] [data-icon] {background:var(--accent);color:var(--accent-ink)}\n.orbit-app[data-look-light=true] .transport .play:hover {color:var(--look-transport-ink)}\n.orbit-app[data-look-light=true] .settings-nav button:hover {background:var(--surface-2)}\n.orbit-app[data-look-light=true] :is(.chat-feedback,.voice-feedback) {color:var(--bad)}\n.orbit-app[data-look-light=true] .music-row[data-current=true] .music-meta b {color:var(--ink)}\n.orbit-app[data-look-light=true] .heat-cell[data-level=\"0\"] {background:var(--surface-3)}\n\n/* The samples render each theme independently of the one currently in use. */\n.orbit-app[data-look-desktop=true] .studio-themes > .studio-presets {\n  grid-template-columns:repeat(auto-fit,minmax(min(100%,148px),1fr));\n  gap:10px;\n  margin-top:12px;\n}\n.orbit-app .studio-theme-card {\n  grid-template-rows:auto auto 1fr;\n  justify-items:start;\n  padding:8px;\n  text-align:left;\n  gap:5px;\n}\n.orbit-app .studio-theme-card strong {color:var(--ink);font-size:13px;padding:1px 4px 0}\n.orbit-app .studio-theme-card .theme-description {padding:0 4px 4px;line-height:1.35;font-size:11.5px}\n.orbit-app .studio-theme-card[aria-pressed=true] {\n  box-shadow:inset 0 0 0 1px var(--accent);\n}\n.orbit-app .theme-preview {\n  display:block;\n  position:relative;\n  width:100%;\n  aspect-ratio:2.1;\n  overflow:hidden;\n  border-radius:8px;\n  border:1px solid color-mix(in srgb,var(--preview-ink) 17%,transparent);\n  background:linear-gradient(90deg,var(--preview-bg) 4%,color-mix(in srgb,var(--preview-bg) 44%,transparent) 42%,transparent 82%),\n    var(--theme-scene,linear-gradient(145deg,#343839,#181a1a)) center / cover,var(--preview-surface);\n}\n.orbit-app .theme-preview::before {\n  content:\"\";\n  position:absolute;\n  inset:16% auto 16% 7%;\n  width:19%;\n  border-radius:5px;\n  border:1px solid color-mix(in srgb,var(--preview-ink) 17%,transparent);\n  background:\n    linear-gradient(var(--preview-accent) 0 0) 36% 26% / 52% 2px no-repeat,\n    linear-gradient(var(--preview-ink) 0 0) 36% 49% / 45% 1px no-repeat,\n    linear-gradient(var(--preview-ink) 0 0) 36% 65% / 40% 1px no-repeat,\n    var(--preview-surface);\n}\n.orbit-app .theme-preview-album {\n  position:absolute;\n  left:35%;\n  top:33%;\n  width:22%;\n  aspect-ratio:1;\n  rotate:8deg;\n  border:1px solid color-mix(in srgb,var(--preview-ink) 25%,transparent);\n  border-radius:15%;\n  background:linear-gradient(145deg,var(--preview-accent),var(--preview-surface));\n}\n.orbit-app [data-theme=eclipse] .theme-preview-album {border-radius:50%}\n.orbit-app [data-theme=pixel-grid] .theme-preview {\n  background:var(--theme-scene) 95% 33% / 50% auto no-repeat,var(--pixel-grid),var(--preview-bg);\n  background-size:50% auto,8px 8px,8px 8px,auto;\n  image-rendering:pixelated;\n}\n.orbit-app .studio-classic {margin-top:14px}\n.orbit-app .studio-classic summary {cursor:pointer;color:var(--ink-2);width:fit-content}\n\n@media (prefers-reduced-motion:no-preference) {\n  .orbit-app[data-look-desktop=true][data-motion=on]:not([data-lite=true],[data-scrolling=true]) :is(\n    .theme-preview-album,.tile-now .now-cover,.collection-card .collection-art\n  ) {transition:transform 210ms cubic-bezier(.2,.75,.4,1)}\n  .orbit-app[data-look-desktop=true][data-motion=on]:not([data-lite=true],[data-scrolling=true]) :is(\n    .studio-theme-card:hover .theme-preview-album,.studio-theme-card:focus-visible .theme-preview-album,\n    .tile-now:focus-within .now-cover\n  ) {transform:translateY(-4px) scale(1.06) rotate(-4deg)}\n  .orbit-app[data-look-desktop=true][data-motion=on]:not([data-lite=true],[data-scrolling=true]) :is(\n    .collection-grid,.home-recent-section\n  ) .collection-card:is(:hover,:focus-visible) .collection-art {\n    transform:translateY(-3px) scale(1.025) rotate(-1.3deg);\n  }\n}\n";
const ORBIT_MARKUP = "<div class=\"native-titlebar\" aria-hidden=\"true\"></div>\n<div class=\"orbit-island\" data-expanded=\"false\" data-dock=\"top\" data-playing=\"false\">\n  <button class=\"island-handle\" type=\"button\" aria-label=\"Abrir a ilha. Puxe para baixo, arraste de lado para mover ou use a seta para baixo.\" aria-expanded=\"false\" aria-controls=\"orbit-island-sheet\"><img alt=\"\"><span class=\"island-title\">Visualizador</span><span class=\"island-bars\" aria-hidden=\"true\"><i></i><i></i><i></i></span></button>\n  <div class=\"island-sheet\" id=\"orbit-island-sheet\" role=\"group\" aria-label=\"Ilha din\u00e2mica\" hidden>\n    <section class=\"dock-media\">\n      <img class=\"dock-cover\" alt=\"\">\n      <div class=\"dock-meta\"><b class=\"dock-title\"></b><span class=\"dock-artist\"></span>\n        <div class=\"island-actions\"><button type=\"button\" class=\"chip\" data-island-action=\"back\" data-icon=\"back\" aria-label=\"Faixa anterior\"></button><button type=\"button\" class=\"chip island-play\" data-island-action=\"toggle\" aria-label=\"Reproduzir ou pausar\">\u25b6</button><button type=\"button\" class=\"chip\" data-island-action=\"next\" data-icon=\"next\" aria-label=\"Pr\u00f3xima faixa\"></button><button type=\"button\" class=\"chip island-return\" data-cmd=\"window-restore\">Restaurar ORBIT</button></div>\n      </div>\n    </section>\n    <section class=\"dock-clock\" aria-label=\"Data e hora\"><span class=\"dock-date\"></span><strong class=\"dock-time\"></strong></section>\n    <canvas width=\"460\" height=\"210\" aria-label=\"Visualizador compacto\"></canvas>\n    <div class=\"dock-tools\">\n      <button type=\"button\" class=\"island-move\" aria-label=\"Mover a ilha. Arraste ou use Alt e as setas.\" title=\"Mover\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3v18M3 12h18M12 3l-3 3m3-3 3 3M12 21l-3-3m3 3 3-3M3 12l3-3m-3 3 3 3M21 12l-3-3m3 3-3 3\"/></svg></button>\n      <button type=\"button\" class=\"island-place\" aria-label=\"Trocar de posi\u00e7\u00e3o\" title=\"Trocar de posi\u00e7\u00e3o\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M9 8h6\"/></svg></button>\n      <button type=\"button\" class=\"island-detach\" aria-pressed=\"false\" aria-label=\"Destacar a ilha para outra tela\" title=\"Outra tela\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M14 4h6v6M20 4l-8 8M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4\"/></svg></button>\n      <button type=\"button\" class=\"island-screen\" aria-label=\"Enviar a ilha para a pr\u00f3xima tela\" title=\"Pr\u00f3xima tela\" hidden><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/></svg></button>\n      <button type=\"button\" class=\"island-min\" data-cmd=\"window-minimize\" aria-label=\"Recolher o ORBIT na ilha\" title=\"Recolher o ORBIT\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14\"/></svg></button>\n      <button type=\"button\" class=\"island-exit\" data-cmd=\"close\" aria-label=\"Voltar ao Spotify\" title=\"Voltar ao Spotify\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6 6 18\"/></svg></button>\n    </div>\n    <div class=\"island-progress\" aria-hidden=\"true\"><i class=\"t-now\">0:00</i><i class=\"t-end\">0:00</i></div>\n    <span class=\"dock-note\" role=\"status\"></span>\n    <button type=\"button\" class=\"dock-grab\" aria-label=\"Recolher a ilha\"></button>\n  </div>\n</div>\n<div class=\"shell\">\n<div class=\"workspace\"><nav class=\"rail\" aria-label=\"Navega\u00e7\u00e3o principal\"><div class=\"brand\"><button type=\"button\" class=\"brand-button\" data-brand-button aria-label=\"Mudar s\u00edmbolo do ORBIT\" title=\"Mudar s\u00edmbolo do ORBIT\"><span class=\"brand-mark\" aria-hidden=\"true\"><span class=\"mark-art\"></span></span></button><span class=\"brand-word\">ORBIT</span></div><div class=\"rail-group rail-primary\" role=\"group\" aria-labelledby=\"orbit-rail-explore\"><span class=\"rail-heading\" id=\"orbit-rail-explore\">Explorar</span><button class=\"rail-main\" data-tab=\"home\" aria-label=\"In\u00edcio\" title=\"In\u00edcio\" aria-pressed=\"true\"><span data-icon=\"home\"></span><span class=\"nav-label\">In\u00edcio</span></button><button class=\"rail-main\" data-tab=\"search\" aria-label=\"Buscar\" title=\"Buscar\" aria-pressed=\"false\"><span data-icon=\"search\"></span><span class=\"nav-label\">Buscar</span></button><button class=\"rail-main\" data-tab=\"library\" aria-label=\"Biblioteca\" title=\"Biblioteca\" aria-pressed=\"false\"><span data-icon=\"library\"></span><span class=\"nav-label\">Biblioteca</span></button><button class=\"rail-sub\" data-tab=\"recent\" aria-label=\"Recentes\" title=\"Recentes\" aria-pressed=\"false\"><span data-icon=\"clock\"></span><span class=\"nav-label\">Recentes</span></button></div><div class=\"rail-group rail-listen\" role=\"group\" aria-labelledby=\"orbit-rail-listen\"><span class=\"rail-heading\" id=\"orbit-rail-listen\">Ouvir</span><button class=\"rail-mid\" data-tab=\"lyrics\" aria-label=\"Letras\" title=\"Letras\" aria-pressed=\"false\"><span data-icon=\"lyrics\"></span><span class=\"nav-label\">Letras</span></button><button class=\"rail-mid\" data-tab=\"listen\" aria-label=\"Visualizador\" title=\"Visualizador\" aria-pressed=\"false\"><span data-icon=\"disc\"></span><span class=\"nav-label\">Visualizador</span></button></div><div class=\"rail-group rail-tools\" role=\"group\" aria-labelledby=\"orbit-rail-tools\"><span class=\"rail-heading\" id=\"orbit-rail-tools\">Ferramentas</span><button class=\"rail-sub\" data-tab=\"neuro\" aria-label=\"Mapa neural\" title=\"Mapa neural\" aria-pressed=\"false\"><span data-icon=\"neuro\"></span><span class=\"nav-label\">Mapa neural</span></button><button class=\"rail-sub\" data-tab=\"companion\" aria-label=\"Companhia\" title=\"Companhia\" aria-pressed=\"false\"><span data-icon=\"orb\"></span><span class=\"nav-label\">Companhia</span></button><button class=\"rail-sub\" data-tab=\"session\" aria-label=\"Sess\u00e3o\" title=\"Sess\u00e3o\" aria-pressed=\"false\"><span data-icon=\"chart\"></span><span class=\"nav-label\">Sess\u00e3o</span></button></div><div class=\"rail-group rail-settings\" role=\"group\" aria-label=\"Configura\u00e7\u00f5es\"><button class=\"rail-sub\" data-tab=\"settings\" aria-label=\"Configura\u00e7\u00f5es\" title=\"Configura\u00e7\u00f5es\" aria-pressed=\"false\"><span data-icon=\"settings\"></span><span class=\"nav-label\">Configura\u00e7\u00f5es</span></button><button class=\"rail-sub\" data-tab=\"atelier\" aria-label=\"Personalizar\" title=\"Personalizar\" aria-pressed=\"false\"><span data-icon=\"settings\"></span><span class=\"nav-label\">Personalizar</span></button><button class=\"rail-sub\" data-tab=\"connect\" aria-label=\"Conex\u00f5es\" title=\"Conex\u00f5es\" aria-pressed=\"false\"><span data-icon=\"link\"></span><span class=\"nav-label\">Conex\u00f5es</span></button></div><div class=\"rail-bottom\"><span class=\"session-clock\">Sess\u00e3o em curso</span><span class=\"environment\">0.25.0</span></div></nav><main class=\"pages\" id=\"orbit-main\"><header class=\"header\"><div class=\"browse-toolbar\"><button class=\"icon-button nav-back\" data-library=\"back\" aria-label=\"Voltar \u00e0 p\u00e1gina anterior\" title=\"Voltar\" data-icon=\"chevron\" disabled></button><form class=\"search-form\" role=\"search\"><span data-icon=\"search\" aria-hidden=\"true\"></span><label class=\"sr-only\" for=\"orbit-search\">Buscar no Spotify</label><input class=\"music-search\" id=\"orbit-search\" type=\"search\" maxlength=\"200\" autocomplete=\"off\" placeholder=\"O que voc\u00ea quer ouvir?\"><button class=\"sr-only\" type=\"submit\">Buscar</button></form></div><div class=\"header-right\"><button class=\"end-session\" data-cmd=\"end\">Encerrar sess\u00e3o</button><div class=\"orbit-window-buttons\"><button type=\"button\" title=\"Recolher no visualizador\" aria-label=\"Minimizar ORBIT\" data-cmd=\"window-minimize\">\u2212</button><button type=\"button\" title=\"Alternar tamanho do ORBIT\" aria-label=\"Alternar tamanho do ORBIT\" aria-pressed=\"false\" data-cmd=\"window-size\">\u25a1</button><button type=\"button\" class=\"close\" data-cmd=\"close\" aria-label=\"Voltar ao Spotify\" title=\"Voltar ao Spotify (Esc)\" data-icon=\"close\"></button></div></div></header>\n<section class=\"page music-page\" data-page=\"home\" aria-label=\"In\u00edcio\"><div class=\"bento\">\n<article class=\"tile tile-hello\"><p class=\"tile-kicker hello-date\"></p><div class=\"page-title\"><h1>In\u00edcio</h1><button class=\"text-button\" data-library=\"native\" data-feed-native hidden>In\u00edcio do Spotify</button></div><p class=\"hello-greeting\"></p><div class=\"hello-actions\"><button type=\"button\" class=\"chip\" data-tab=\"search\"><span data-icon=\"search\" aria-hidden=\"true\"></span>Buscar</button><button type=\"button\" class=\"chip\" data-tab=\"library\"><span data-icon=\"library\" aria-hidden=\"true\"></span>Biblioteca</button><button type=\"button\" class=\"chip\" data-tab=\"neuro\"><span data-icon=\"neuro\" aria-hidden=\"true\"></span>Mapa neural</button></div></article>\n<article class=\"tile tile-now\"><div class=\"now-playing\" hidden><img class=\"now-cover\" src=\"data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22300%22%20viewBox%3D%220%200%20300%20300%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%23242424%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2288%22%20fill%3D%22none%22%20stroke%3D%22%23777%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2218%22%20fill%3D%22none%22%20stroke%3D%22%23aaa%22%20stroke-width%3D%223%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2266%22%20fill%3D%22none%22%20stroke%3D%22%23383838%22%20stroke-width%3D%2212%22%2F%3E%3C%2Fsvg%3E\" alt=\"\"><div class=\"now-meta\"><span class=\"subtle\">Tocando agora</span><h2 class=\"now-title\"></h2><p class=\"now-artist\"></p></div><button class=\"icon-button now-open\" data-tab=\"listen\" aria-label=\"Abrir visualizador\" title=\"Abrir visualizador\" data-icon=\"disc\"></button></div><div class=\"now-empty\"><span class=\"now-empty-icon\" data-icon=\"disc\" aria-hidden=\"true\"></span><div><b>Nada tocando agora</b><p>Toque algo no Spotify ou abra uma playlist abaixo.</p></div></div></article>\n<article class=\"tile tile-activity\"><div class=\"tile-head\"><h2>Atividade de escuta</h2><span class=\"tile-meta\">\u00daltimos 28 dias</span></div><div class=\"heat-wrap\" role=\"img\"><div class=\"heat-days\" aria-hidden=\"true\"></div><div class=\"heat-grid\" aria-hidden=\"true\"></div></div><p class=\"activity-empty tiny\" role=\"status\"></p><div class=\"heat-legend\" aria-hidden=\"true\"><span>Menos</span><i data-level=\"0\"></i><i data-level=\"1\"></i><i data-level=\"2\"></i><i data-level=\"3\"></i><i data-level=\"4\"></i><span>Mais</span></div><div class=\"activity-tools\"><button type=\"button\" class=\"text-button\" data-activity=\"clear\" hidden>Apagar atividade</button><div class=\"activity-confirm\" hidden><span>Apagar o hist\u00f3rico de atividade deste dispositivo?</span><button type=\"button\" class=\"chip\" data-activity=\"confirm-clear\">Apagar</button><button type=\"button\" class=\"text-button\" data-activity=\"cancel-clear\">Cancelar</button></div></div></article>\n<div class=\"tile-stats\"><article class=\"tile tile-stat tile-stat-wide\"><span class=\"stat-label\">Esta semana</span><strong class=\"stat-week\">0 min</strong><span class=\"stat-delta tiny\"></span></article><article class=\"tile tile-stat\"><span class=\"stat-label\">Dias com escuta</span><strong class=\"stat-days\">0</strong><span class=\"stat-sub tiny\">nos \u00faltimos 28 dias</span></article><article class=\"tile tile-stat\"><span class=\"stat-label\">Sess\u00e3o</span><strong class=\"stat-session\">0:00</strong><span class=\"stat-session-count stat-sub tiny\"></span></article></div>\n<article class=\"tile tile-taste\"><div class=\"tile-head\"><h2>Seus gostos</h2><button type=\"button\" class=\"text-button\" data-tab=\"neuro\">Abrir mapa neural</button></div><ul class=\"taste-cloud\" aria-label=\"Gostos registrados no mapa neural\"></ul><p class=\"taste-empty tiny\">Adicione gostos no Mapa neural e eles aparecem aqui.</p></article>\n<article class=\"tile tile-ai\"><div class=\"ai-head\"><span class=\"mini-orb\" aria-hidden=\"true\"></span><div><b class=\"ai-name\">Aura</b><span class=\"ai-state tiny\"></span></div></div><p class=\"ai-copy\">Pe\u00e7a uma m\u00fasica ou conte o que quer ouvir.</p><div class=\"ai-actions\"><button type=\"button\" class=\"primary\" data-tab=\"companion\">Conversar</button><button type=\"button\" class=\"chip\" data-tab=\"neuro\">Descobrir m\u00fasicas</button></div></article>\n</div>\n<section class=\"home-recent-section\" hidden><div class=\"section-heading\"><h2>Vistas no ORBIT</h2><div class=\"home-actions\"><button class=\"chip\" data-library=\"home-recent-more\" hidden>Mostrar mais visitas</button><button class=\"text-button\" data-tab=\"recent\" aria-label=\"Abrir Recentes\">Ver tudo</button></div></div><div class=\"home-recent home-compact\"></div></section>\n<div class=\"home-feed\" aria-live=\"polite\" hidden></div>\n<section><div class=\"section-heading\"><h2>Suas playlists</h2><button class=\"text-button\" data-tab=\"library\" aria-label=\"Abrir Biblioteca\">Ver tudo</button></div><div class=\"home-library\" aria-live=\"polite\"></div><button class=\"chip home-library-more load-more\" data-library=\"home-library-more\" hidden>Carregar mais playlists</button><p class=\"home-library-status subtle\" role=\"status\"></p></section></section>\n<section class=\"page music-page\" data-page=\"search\" aria-label=\"Resultados da busca\" hidden><div class=\"page-title\"><h1>Buscar</h1></div><div class=\"filter-row\" role=\"group\" aria-label=\"Tipo de resultado\"><button class=\"chip\" data-library=\"type\" data-type=\"all\" aria-pressed=\"true\">Tudo</button><button class=\"chip\" data-library=\"type\" data-type=\"track\" aria-pressed=\"false\">M\u00fasicas</button><button class=\"chip\" data-library=\"type\" data-type=\"playlist\" aria-pressed=\"false\">Playlists</button><button class=\"chip\" data-library=\"type\" data-type=\"album\" aria-pressed=\"false\">\u00c1lbuns</button><button class=\"chip\" data-library=\"type\" data-type=\"artist\" aria-pressed=\"false\">Artistas</button></div><div class=\"search-results\" aria-live=\"polite\"></div><button class=\"chip search-more load-more\" data-library=\"more\" hidden>Mais resultados</button></section>\n<section class=\"page music-page\" data-page=\"library\" aria-label=\"Biblioteca\" hidden><div class=\"page-title\"><h1>Sua biblioteca</h1><button type=\"button\" class=\"chip\" data-library=\"create-playlist\" hidden>Criar playlist</button></div><form class=\"playlist-create-form settings-card\" hidden><label>Nome<input type=\"text\" maxlength=\"100\" placeholder=\"Minha playlist\"></label><label class=\"check\"><input type=\"checkbox\"> Incluir faixa atual</label><button type=\"submit\" class=\"primary\">Salvar no Spotify</button></form><div class=\"library-toolbar\"><div class=\"filter-row\" role=\"group\" aria-label=\"Cole\u00e7\u00f5es da biblioteca\"><button class=\"chip\" data-library=\"kind\" data-kind=\"playlist\" aria-pressed=\"true\">Playlists</button><button class=\"chip\" data-library=\"kind\" data-kind=\"album\" aria-pressed=\"false\">\u00c1lbuns</button></div><label class=\"sr-only\" for=\"library-filter\">Filtrar itens carregados</label><input class=\"library-filter\" id=\"library-filter\" type=\"search\" placeholder=\"Filtrar nesta lista\"><label class=\"sr-only\" for=\"library-sort\">Ordenar biblioteca</label><select class=\"library-sort\" id=\"library-sort\"><option value=\"saved\">Ordem do Spotify</option><option value=\"name\">Nome</option></select></div><div class=\"library-results\" aria-live=\"polite\"></div><button class=\"chip library-more load-more\" data-library=\"more\" hidden>Carregar mais</button></section>\n<section class=\"page music-page\" data-page=\"recent\" aria-label=\"Recentes\" hidden><div class=\"page-title\"><h1>Recentes</h1><button class=\"text-button\" data-library=\"clear-recent\">Limpar visitas do ORBIT</button></div><section class=\"recent-spotify-section\" hidden><div class=\"section-heading\"><h2>Recentes do Spotify</h2></div><div class=\"recent-spotify home-compact\"></div></section><section><div class=\"section-heading\"><h2>Vistas no ORBIT</h2></div><div class=\"recent-results home-compact\"></div></section></section>\n<section class=\"page music-page\" data-page=\"collection\" aria-label=\"Conte\u00fado da cole\u00e7\u00e3o\" hidden><button type=\"button\" class=\"chip\" data-library=\"add-current\" hidden>Adicionar faixa atual</button><div class=\"collection-heading\"><div class=\"collection-cover\"></div><div class=\"collection-info\"><p class=\"collection-kind subtle\"></p><h1 class=\"collection-title\"></h1><p class=\"collection-owner\"></p><p class=\"collection-count subtle\"></p></div></div><div class=\"collection-actions\"><button class=\"primary collection-play\" data-library=\"play\">Reproduzir</button><button class=\"chip\" data-library=\"back\">Voltar</button></div><div class=\"collection-results\" aria-live=\"polite\"></div><button class=\"chip collection-more load-more\" data-library=\"more\" hidden>Carregar mais</button></section>\n      <section class=\"page music-page neuro-page\" data-page=\"neuro\" aria-label=\"Mapa neural\" hidden>\n  <div class=\"page-title neuro-title\"><div><h1>Mapa neural</h1><p class=\"subtitle\">Arraste para navegar e selecione um ramo para filtrar as faixas.</p></div>\n  <button type=\"button\" class=\"text-button\" data-neuro=\"clear\">Apagar mapa</button></div>\n  <div class=\"neuro-confirm settings-card\" hidden><p>Apagar gostos, faixas estudadas, hist\u00f3rico de escuta do ORBIT e descobertas deste dispositivo?</p><button type=\"button\" class=\"chip\" data-neuro=\"cancel-clear\">Cancelar</button> <button type=\"button\" class=\"chip\" data-neuro=\"confirm-clear\">Apagar tudo</button></div>\n  <section class=\"neuro-guide settings-card\" hidden>\n    <div class=\"neuro-guide-head\"><div><h2>Comece por tr\u00eas m\u00fasicas que voc\u00ea ama</h2><p class=\"tiny\">Escolha tr\u00eas faixas do Spotify para criar os primeiros neur\u00f4nios.</p></div><button type=\"button\" class=\"text-button\" data-neuro=\"guide-close\">Agora n\u00e3o</button></div>\n    <div class=\"neuro-guide-slots\" aria-label=\"Faixas favoritas escolhidas\"></div>\n    <form class=\"neuro-guide-form\">\n      <label class=\"sr-only\" for=\"orbit-guide-search\">Buscar faixa favorita</label>\n      <input type=\"search\" id=\"orbit-guide-search\" placeholder=\"Nome da m\u00fasica ou artista\" maxlength=\"160\" required>\n      <button type=\"submit\" class=\"chip\">Buscar</button>\n    </form>\n    <p class=\"neuro-guide-status tiny\" role=\"status\"></p>\n    <div class=\"neuro-guide-results\"></div>\n    <button type=\"button\" class=\"primary\" data-neuro=\"guide-save\" disabled>Criar meus neur\u00f4nios</button>\n  </section>\n  <div class=\"neuro-layout\">\n    <div class=\"neuro-map\">\n      <canvas class=\"neuro-canvas\" aria-hidden=\"true\"></canvas>\n      <div class=\"neuro-map-header\"><div class=\"neuro-count\"></div><span class=\"neuro-liked\"></span></div>\n      <div class=\"neuro-map-empty\"><p>Estude a faixa atual, ou\u00e7a m\u00fasicas ou adicione um gosto para criar o primeiro ramo.</p></div>\n      <div class=\"neuro-hint\" aria-hidden=\"true\" hidden></div>\n      <div class=\"neuro-legend\" aria-hidden=\"true\"><span><i></i> Gosto</span><span><i></i> Descoberta</span><span><i></i> Curtida</span><span><i></i> Ouvida</span></div>\n      <div class=\"neuro-zoom\" role=\"group\" aria-label=\"Zoom do mapa\">\n        <button type=\"button\" data-neuro=\"zoom\" data-direction=\"1\" aria-label=\"Aproximar\" title=\"Aproximar\">+</button>\n        <button type=\"button\" data-neuro=\"zoom\" data-direction=\"-1\" aria-label=\"Afastar\" title=\"Afastar\">\u2212</button>\n        <button type=\"button\" data-neuro=\"zoom\" data-direction=\"0\" aria-label=\"Centralizar mapa\" title=\"Centralizar mapa\">\u2316</button>\n        <button type=\"button\" data-neuro=\"expand\" aria-label=\"Expandir mapa\" title=\"Expandir mapa\" aria-pressed=\"false\">\u26f6</button>\n      </div>\n    </div>\n    <aside class=\"neuro-side\" aria-label=\"Controles do mapa\">\n      <section class=\"neuro-discovery settings-card\">\n        <h2>Descobrir m\u00fasicas</h2>\n        <div class=\"neuro-dial\">\n          <label for=\"orbit-neuro-boldness\">Ousadia</label>\n          <output class=\"neuro-boldness-name\" for=\"orbit-neuro-boldness\"></output>\n          <input id=\"orbit-neuro-boldness\" type=\"range\" min=\"0\" max=\"4\" value=\"2\" step=\"1\" aria-describedby=\"orbit-neuro-boldness-help\">\n          <div class=\"neuro-dial-ends\" aria-hidden=\"true\"><span>Zona de conforto</span><span>Me surpreenda</span></div>\n          <p class=\"tiny neuro-boldness-help\" id=\"orbit-neuro-boldness-help\"></p>\n        </div>\n        <button type=\"button\" class=\"primary wide-button\" data-neuro=\"recommend\">Descobrir m\u00fasicas</button>\n        <button type=\"button\" class=\"chip wide-button\" data-neuro=\"queue-all\" disabled>Adicionar descobertas \u00e0 fila</button>\n        <p class=\"neuro-demo-note tiny\" hidden>Abra a extens\u00e3o no Spotify para buscar e tocar as sugest\u00f5es.</p>\n        <p class=\"neuro-status\" role=\"status\"></p>\n        <button type=\"button\" class=\"chip wide-button\" data-neuro=\"save-playlist\" disabled>Salvar em playlist privada</button>\n      </section>\n      <section class=\"neuro-controls settings-card\">\n        <div class=\"neuro-guide-head\"><h2>Seus gostos</h2><button type=\"button\" class=\"text-button\" data-neuro=\"guide-open\">Faixas favoritas</button></div>\n        <form class=\"neuro-preference\">\n          <label class=\"field\">G\u00eanero, artista ou clima<input class=\"neuro-input\" maxlength=\"100\" required placeholder=\"Ex.: metal mel\u00f3dico\"></label>\n          <div class=\"neuro-form-actions\">\n            <label class=\"field\"><span class=\"sr-only\">Tipo de prefer\u00eancia</span><select class=\"neuro-intent\" aria-label=\"Tipo de prefer\u00eancia\"><option value=\"like\">Gosto</option><option value=\"avoid\">Evitar</option></select></label>\n            <button type=\"submit\" class=\"chip\">Adicionar</button>\n          </div>\n        </form>\n        <div class=\"neuro-groups\" aria-label=\"Filtrar descobertas por gosto\"></div>\n        <details class=\"neuro-data\">\n          <summary>Aprendizado e efeitos</summary>\n          <label class=\"check\">Aprender com o que ou\u00e7o<input class=\"neuro-learning\" type=\"checkbox\"></label>\n          <p class=\"neuro-learned-count tiny\"></p>\n          <label class=\"check neuro-motion\">Animar o mapa<input type=\"checkbox\" data-setting=\"neuroEffects\"></label>\n          <p>Pedidos de descoberta enviam \u00e0 IA escolhida seus favoritos, exemplos de escuta, faixa atual, gostos, avalia\u00e7\u00f5es, corre\u00e7\u00f5es e um resumo do hist\u00f3rico de sugest\u00f5es. O cat\u00e1logo do Spotify confirma as faixas. As chaves ficam em mem\u00f3ria no Companion e ficam fora do backup.</p>\n        </details>\n      </section>\n    </aside>\n  </div>\n  <details class=\"neuro-memory settings-card\">\n    <summary>Mem\u00f3ria musical e backup</summary>\n    <p class=\"tiny neuro-memory-summary\"></p>\n    <div class=\"neuro-memory-actions\">\n      <button class=\"chip\" type=\"button\" data-neuro=\"guide-open\">Editar favoritas</button>\n      <button class=\"chip\" type=\"button\" data-neuro=\"backup\">Exportar perfil</button>\n      <button class=\"chip\" type=\"button\" data-neuro=\"import\">Importar perfil</button>\n      <input class=\"neuro-file\" type=\"file\" accept=\"application/json,.json\" hidden>\n    </div>\n    <p class=\"tiny neuro-memory-status\" role=\"status\"></p>\n    <div class=\"neuro-import-confirm\" hidden>\n      <p>Substituir o perfil, o hist\u00f3rico e as descobertas locais pelo arquivo escolhido?</p>\n      <button class=\"chip\" type=\"button\" data-neuro=\"import-confirm\">Substituir perfil</button>\n      <button class=\"text-button\" type=\"button\" data-neuro=\"import-cancel\">Cancelar</button>\n    </div>\n    <ul class=\"neuro-memory-list\"></ul>\n    <button class=\"chip\" type=\"button\" data-neuro=\"memory-more\" hidden>Mostrar mais</button>\n  </details>\n  <section class=\"neuro-songs\" aria-label=\"Faixas do mapa\">\n    <h2 class=\"neuro-results-heading\">Faixas do mapa</h2>\n    <p class=\"neuro-keys tiny\">Com o foco em uma descoberta: 1 Curtir \u00b7 2 N\u00e3o curtir \u00b7 3 Agora n\u00e3o</p>\n    <div class=\"neuro-results\"></div>\n  </section>\n</section>\n<section class=\"page page-lyrics\" data-page=\"lyrics\" aria-labelledby=\"lyrics-title\" hidden>\n  <div class=\"lyrics-ambient\" aria-hidden=\"true\"><i></i><i></i><i></i></div>\n  <header class=\"lyrics-header\">\n    <div class=\"lyrics-meta\">\n      <img class=\"lyrics-cover\" alt=\"\" hidden>\n      <div class=\"lyrics-id\">\n        <h1 class=\"lyrics-eyebrow\" id=\"lyrics-title\">Letras</h1>\n        <p><strong class=\"lyrics-track\"></strong></p>\n        <p class=\"lyrics-artist\"></p>\n        <p class=\"lyrics-credit\"></p>\n      </div>\n    </div>\n    <div class=\"lyrics-actions\">\n      <button type=\"button\" class=\"chip lyrics-follow\" aria-pressed=\"true\" hidden>Acompanhar</button>\n      <button type=\"button\" class=\"chip lyrics-import\" hidden>Importar letra</button>\n      <button type=\"button\" class=\"chip lyrics-remove\" hidden>Remover arquivo</button>\n      <button type=\"button\" class=\"chip lyrics-retry\" hidden>Tentar novamente</button>\n      <button type=\"button\" class=\"text-button lyrics-native\" hidden>Abrir no Spotify</button>\n      <button type=\"button\" class=\"chip lyrics-full\" aria-pressed=\"false\"><span data-icon=\"fullscreen\" aria-hidden=\"true\"></span><span data-lyrics-full-label>Tela cheia</span></button>\n      <input type=\"file\" class=\"lyrics-file\" accept=\".lrc,.txt,text/plain\" aria-label=\"Arquivo de letra\" hidden>\n    </div>\n  </header>\n  <div class=\"lyrics-panel\">\n    <div class=\"lyrics-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Letra da faixa\">\n      <p class=\"lyrics-status\" role=\"status\"></p>\n      <div class=\"lyrics-list\" hidden></div>\n    </div>\n  </div>\n</section>\n<section class=\"page page-listen\" data-page=\"listen\" aria-label=\"Player e visualizadores\" hidden><div class=\"listening\"><div class=\"scene-heading\"><p class=\"eyebrow\"><span class=\"dot\"></span><span class=\"status\">ESCOLHA SUA PR\u00d3XIMA M\u00daSICA</span></p><span class=\"micro mode-caption\">COMPACT DISC / 01</span></div><div class=\"stage\" aria-hidden=\"true\"><canvas class=\"visual-canvas\"></canvas><div class=\"disc-wrap\"><div class=\"rotor\"><img class=\"cover\" src=\"data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22300%22%20viewBox%3D%220%200%20300%20300%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%23242424%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2288%22%20fill%3D%22none%22%20stroke%3D%22%23777%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2218%22%20fill%3D%22none%22%20stroke%3D%22%23aaa%22%20stroke-width%3D%223%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2266%22%20fill%3D%22none%22%20stroke%3D%22%23383838%22%20stroke-width%3D%2212%22%2F%3E%3C%2Fsvg%3E\" alt=\"\" referrerpolicy=\"no-referrer\"><div class=\"disc-shine\"></div></div><div class=\"hub\"></div></div></div><div class=\"track\"><h2 class=\"visual-track-title\"></h2><p class=\"artist\"></p></div><p class=\"tiny playback-note\"></p></div>\n        <aside class=\"panel\"><h2>Visualizador</h2><p class=\"subtitle\">Escolha como o som aparece na tela.</p><div class=\"visual-float-controls\"><button type=\"button\" class=\"chip orbit-pip-button\" data-cmd=\"pip\" aria-pressed=\"false\"><span data-icon=\"pip\"></span><span data-pip-label>Abrir janela flutuante</span></button><button type=\"button\" class=\"chip\" data-cmd=\"floating-settings\">Ajustes</button><a class=\"settings-link\" data-pip-browser hidden href=\"http://127.0.0.1:43822/\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir no navegador</a></div><div class=\"modes\"><button type=\"button\" class=\"mode\" data-mode=\"cd\" aria-pressed=\"true\"><i></i><span>Compact disc</span></button><button type=\"button\" class=\"mode\" data-mode=\"vinyl\" aria-pressed=\"false\"><i></i><span>Vinil</span></button><button type=\"button\" class=\"mode\" data-mode=\"waves\" aria-pressed=\"false\"><i></i><span>Ondas</span></button><button type=\"button\" class=\"mode\" data-mode=\"art\" aria-pressed=\"false\"><i></i><span>Capa</span></button><button type=\"button\" class=\"mode\" data-mode=\"neurons\" aria-pressed=\"false\"><i></i><span>Neur\u00f4nios</span></button><button type=\"button\" class=\"mode\" data-mode=\"terrain\" aria-pressed=\"false\"><i></i><span>Relevo</span></button><button type=\"button\" class=\"mode\" data-mode=\"hifi\" aria-pressed=\"false\"><i></i><span>Hi-Fi</span></button><button type=\"button\" class=\"mode\" data-mode=\"orbit\" aria-pressed=\"false\"><i></i><span>\u00d3rbitas</span></button><button type=\"button\" class=\"mode\" data-mode=\"halo\" aria-pressed=\"false\"><i></i><span>Halo</span></button><button type=\"button\" class=\"mode\" data-mode=\"dots\" aria-pressed=\"false\"><i></i><span>Matriz de pontos</span></button></div><div class=\"setting\"><label class=\"check visual-palette\"><span><i class=\"visual-active-color\" aria-hidden=\"true\"></i> Usar cores da capa</span><input type=\"checkbox\" data-setting=\"visualAuto\"></label><div class=\"swatches\"><button class=\"swatch\" data-color=\"#d9f99b\" style=\"--swatch:#d9f99b\" aria-label=\"Cor lima\"></button><button class=\"swatch\" data-color=\"#ffa477\" style=\"--swatch:#ffa477\" aria-label=\"Cor p\u00eassego\"></button><button class=\"swatch\" data-color=\"#b4a2ff\" style=\"--swatch:#b4a2ff\" aria-label=\"Cor lavanda\"></button><button class=\"swatch\" data-color=\"#93dbe8\" style=\"--swatch:#93dbe8\" aria-label=\"Cor gelo\"></button><input type=\"color\" data-setting=\"accent\" aria-label=\"Cor personalizada\"></div></div><div class=\"setting\"><label class=\"label\" for=\"orbit-speed\">Segundos por volta <span class=\"speed-value\"></span></label><input id=\"orbit-speed\" type=\"range\" data-setting=\"speed\" min=\"8\" max=\"40\" step=\"1\" aria-label=\"Segundos por volta\"><label class=\"check\">Modo leve<input type=\"checkbox\" data-setting=\"lite\"></label><label class=\"check\">Anima\u00e7\u00e3o<input type=\"checkbox\" data-setting=\"motion\"></label></div><button class=\"companion-mini\" data-tab=\"companion\"><span class=\"mini-orb\"></span><span><b class=\"companion-name\">Aura</b><small class=\"companion-state\">Conhe\u00e7a sua companhia</small></span><span>\u2197</span></button><div class=\"visual-audio\"><label class=\"field visual-reaction\">Reagir a<select data-setting=\"visualFocus\"><option value=\"auto\">Autom\u00e1tico por visualizador</option><option value=\"bass\">Graves</option><option value=\"drums\">Percuss\u00e3o</option><option value=\"melody\">Melodia</option></select></label><p class=\"visual-source note\" role=\"status\"></p><label class=\"check visual-system\" hidden>\u00c1udio do Windows<input type=\"checkbox\" data-setting=\"visualWindowsAudio\"></label><button type=\"button\" class=\"chip visual-live\" hidden>Reconectar \u00e1udio</button></div></aside>\n      </section>\n      <section class=\"page\" data-page=\"companion\" aria-label=\"Companhia IA\" hidden><div class=\"page-title\"><div><h1>Companhia</h1></div><span class=\"pill ai-status\">Roteiro local \u00b7 demonstra\u00e7\u00e3o</span></div><div class=\"companion-layout\"><div class=\"companion-scene\"><div class=\"avatar\" data-avatar=\"fluid\" data-state=\"idle\" aria-hidden=\"true\"><div class=\"avatar-glow\"></div><div class=\"avatar-orbit\"></div><div class=\"avatar-core\"></div><div class=\"avatar-layer one\"></div><div class=\"avatar-layer two\"></div><div class=\"avatar-particles\"></div><div class=\"avatar-numbers\"></div><div class=\"avatar-signal\"><i></i><i></i><i></i><i></i><i></i></div></div><p class=\"micro avatar-label\" role=\"status\">Aura \u00b7 Aguardando</p><div class=\"reply\">Escolha uma apar\u00eancia e experimente a voz. Para conversar, configure um provedor em Conex\u00f5es.</div><span class=\"sr-only reply-announcement\" aria-live=\"polite\"></span><p class=\"tiny voice-feedback\" role=\"status\"></p><div class=\"companion-actions\"><button class=\"text-button\" data-cmd=\"stop-speech\" hidden>Parar voz e anima\u00e7\u00e3o de texto</button><button class=\"text-button\" data-cmd=\"cancel-chat\" hidden>Cancelar pedido</button></div><form class=\"chat-form\"><label class=\"sr-only\" for=\"orbit-message\">Mensagem para a IA</label><input id=\"orbit-message\" maxlength=\"1200\" placeholder=\"Ex.: toca algo diferente\" autocomplete=\"off\"><button class=\"primary\" type=\"submit\">Enviar</button></form><p class=\"tiny chat-feedback\" role=\"status\"></p><div class=\"quick-actions\"><button class=\"chip\" data-tab=\"neuro\">Abrir mapa neural</button><button class=\"chip\" data-cmd=\"voice-test\">Experimentar voz</button><button class=\"chip\" data-cmd=\"study-track\">Estudar faixa atual</button><button class=\"chip\" data-neuro=\"companion-find\" data-cmd=\"discover\">Descobrir m\u00fasicas</button><button class=\"chip\" data-neuro=\"companion-queue\" disabled>Enfileirar descobertas</button></div><p class=\"tiny chat-note\">O roteiro local usa frases prontas. A IA usa o provedor que voc\u00ea escolheu no Companion.</p></div><aside class=\"settings-card\"><label class=\"field\">Nome<input data-setting=\"aiName\" maxlength=\"30\"></label><label class=\"field\">Personalidade<textarea data-setting=\"personality\" maxlength=\"800\" rows=\"3\"></textarea></label><label class=\"field\">Representa\u00e7\u00e3o<select data-setting=\"avatar\"><option value=\"fluid\">Bolha fluida</option><option value=\"aura\">Aur\u014d \u00b7 luz suave</option><option value=\"particles\">Nuvem de part\u00edculas</option><option value=\"numbers\">Esfera de n\u00fameros</option></select></label><div class=\"color-pair\"><label>Cor principal<input type=\"color\" data-setting=\"aiPrimary\"></label><label>Cor secund\u00e1ria<input type=\"color\" data-setting=\"aiSecondary\"></label></div><div class=\"preset-row\"><button class=\"chip\" data-persona=\"calm\">Calma</button><button class=\"chip\" data-persona=\"bright\">Energ\u00e9tica</button><button class=\"chip\" data-persona=\"cosmic\">C\u00f3smica</button></div><label class=\"field\">Comunica\u00e7\u00e3o<select data-setting=\"voiceMode\"><option value=\"beeps\">Boops e beeps + texto</option><option value=\"speech\">Voz do navegador + texto</option><option value=\"piper\">Voz baixada \u00b7 Piper ou Kokoro</option><option value=\"silent\">Somente texto</option></select></label><div class=\"browser-voice\" hidden><label class=\"field\">Tom da voz<input type=\"range\" data-setting=\"voicePitch\" min=\"0\" max=\"2\" step=\"0.05\"></label><label class=\"field\">Voz dispon\u00edvel<select class=\"voice-list\" aria-label=\"Voz do navegador\"></select></label><label class=\"field\">Velocidade<input type=\"range\" data-setting=\"voiceRate\" min=\"0.5\" max=\"2\" step=\"0.05\"></label></div><div class=\"beep-settings\"><label class=\"field\">Tom dos beeps<input type=\"range\" data-setting=\"beepPitch\" min=\"180\" max=\"1400\" step=\"10\"></label><button class=\"text-button\" data-cmd=\"beep-file\">Importar beep de \u00e1udio</button><span class=\"tiny beep-name\">Sintetizador original do ORBIT</span></div><div class=\"piper-settings\" hidden><p class=\"tiny managed-voice-note\"></p><label class=\"field\">Velocidade da voz baixada<input type=\"range\" min=\"0.6\" max=\"1.6\" step=\"0.05\" data-setting=\"voiceRate\"></label><button type=\"button\" class=\"chip\" data-tab=\"connect\">Escolher vozes baix\u00e1veis</button><label class=\"field\">Voz instalada<select class=\"piper-list\" aria-label=\"Voz Piper\"></select></label><button class=\"chip\" data-cmd=\"voices\">Carregar vozes e cat\u00e1logo</button><label class=\"field\">Vozes para baixar<select class=\"catalog-list\" aria-label=\"Cat\u00e1logo de vozes\"></select></label><button class=\"chip\" data-cmd=\"download-voice\">Baixar voz selecionada</button><p class=\"tiny\">As op\u00e7\u00f5es acima s\u00e3o do Piper externo. Use \u201cEscolher vozes baix\u00e1veis\u201d para o cat\u00e1logo gerenciado pelo ORBIT.</p></div><label class=\"field\">Volume da voz<input type=\"range\" data-setting=\"voiceVolume\" min=\"0\" max=\"1\" step=\"0.05\"></label></aside></div></section>\n      <section class=\"page\" data-page=\"session\" aria-label=\"Estat\u00edsticas da sess\u00e3o\" hidden><div class=\"page-title\"><div><h1>Sess\u00e3o</h1></div><button class=\"chip\" data-cmd=\"start-session\">Nova sess\u00e3o</button></div><div class=\"session-metrics\"><article><span class=\"micro\">Tempo acompanhado</span><strong class=\"metric-time\">0:00</strong></article><article><span class=\"micro\">M\u00fasicas ouvidas</span><strong class=\"metric-count\">00</strong></article><article><span class=\"micro\">Revela\u00e7\u00e3o</span><strong class=\"metric-type\">M\u00fasica</strong></article></div><div class=\"session-content\"><div><h3>Mais ouvidas</h3><div class=\"ranking\" role=\"list\"></div><p class=\"note\">Contagem local enquanto a sess\u00e3o estiver ativa e o Spotify estiver aberto. Pausas, saltos na faixa e o trecho da revela\u00e7\u00e3o ficam fora do ranking.</p></div><aside class=\"settings-card\"><h3>Revela\u00e7\u00e3o da sess\u00e3o</h3><label class=\"field\">O que revelar<select data-setting=\"revealType\"><option value=\"track\">M\u00fasica mais ouvida</option><option value=\"album\">\u00c1lbum mais ouvido</option></select></label><label class=\"check\">Bateria de suspense<input type=\"checkbox\" data-setting=\"revealSound\"></label><label class=\"check\">Tocar o trecho ao revelar<input type=\"checkbox\" data-setting=\"revealAuto\"></label><button class=\"primary wide-button\" data-cmd=\"end\">Encerrar e revelar</button><button class=\"text-button\" data-cmd=\"example\">Ver exemplo fict\u00edcio</button><button class=\"text-button\" data-cmd=\"review\" hidden>Rever \u00faltimo encerramento</button></aside></div></section>\n      <section class=\"page\" data-page=\"atelier\" aria-label=\"Personalizar ORBIT\" hidden><div class=\"page-title\"><div><h1>Personalizar</h1></div><button class=\"chip\" data-cmd=\"reset\">Restaurar visual padr\u00e3o</button></div><div class=\"studio-shortcut\"><button type=\"button\" class=\"chip\" data-cmd=\"appearance-settings\">Abrir configura\u00e7\u00f5es de apar\u00eancia</button></div><article class=\"settings-card appearance-card\" aria-labelledby=\"orbit-atelier-title\"><div class=\"appearance-head\"><div><h3 id=\"orbit-atelier-title\">Apar\u00eancia</h3><p class=\"subtitle\">Escolha a superf\u00edcie, a cor de destaque e o espa\u00e7amento dos blocos.</p></div></div>\n<div class=\"appearance-grid\"><div class=\"appearance-col\"><span class=\"field-label\" id=\"orbit-surface-label\">Superf\u00edcie</span>\n<div class=\"segmented\" role=\"group\" aria-labelledby=\"orbit-surface-label\"><button type=\"button\" data-surface=\"graphite\" aria-pressed=\"true\">Grafite</button><button type=\"button\" data-surface=\"ink\" aria-pressed=\"false\">Tinta</button><button type=\"button\" data-surface=\"copper\" aria-pressed=\"false\">Cobre</button><button type=\"button\" data-surface=\"glass\" aria-pressed=\"false\">Vidro</button></div>\n<p class=\"tiny surface-note\">Vidro usa desfoque e s\u00f3 aparece com o Modo leve desligado. Com ele ligado, a superf\u00edcie vira Tinta s\u00f3lida.</p>\n<span class=\"field-label\" id=\"orbit-accent-label\">Cor de destaque</span>\n<div class=\"accent-row\" role=\"group\" aria-labelledby=\"orbit-accent-label\"><button type=\"button\" class=\"swatch swatch-lg\" data-color=\"#d9f99b\" style=\"--swatch:#d9f99b\" aria-label=\"Cor lima\" title=\"Lima\" aria-pressed=\"false\"></button><button type=\"button\" class=\"swatch swatch-lg\" data-color=\"#6ea8ff\" style=\"--swatch:#6ea8ff\" aria-label=\"Cor azul\" title=\"Azul\" aria-pressed=\"false\"></button><button type=\"button\" class=\"swatch swatch-lg\" data-color=\"#4fdc8f\" style=\"--swatch:#4fdc8f\" aria-label=\"Cor verde\" title=\"Verde\" aria-pressed=\"false\"></button><button type=\"button\" class=\"swatch swatch-lg\" data-color=\"#ffd54a\" style=\"--swatch:#ffd54a\" aria-label=\"Cor amarelo\" title=\"Amarelo\" aria-pressed=\"false\"></button><button type=\"button\" class=\"swatch swatch-lg\" data-color=\"#ff9d4d\" style=\"--swatch:#ff9d4d\" aria-label=\"Cor laranja\" title=\"Laranja\" aria-pressed=\"false\"></button><button type=\"button\" class=\"swatch swatch-lg\" data-color=\"#ff6b6b\" style=\"--swatch:#ff6b6b\" aria-label=\"Cor vermelho\" title=\"Vermelho\" aria-pressed=\"false\"></button><button type=\"button\" class=\"swatch swatch-lg\" data-color=\"#ff8a7a\" style=\"--swatch:#ff8a7a\" aria-label=\"Cor coral\" title=\"Coral\" aria-pressed=\"false\"></button><button type=\"button\" class=\"swatch swatch-lg\" data-color=\"#b47bff\" style=\"--swatch:#b47bff\" aria-label=\"Cor roxo\" title=\"Roxo\" aria-pressed=\"false\"></button><button type=\"button\" class=\"swatch swatch-lg\" data-color=\"#5ce1e6\" style=\"--swatch:#5ce1e6\" aria-label=\"Cor ciano\" title=\"Ciano\" aria-pressed=\"false\"></button><input type=\"color\" data-setting=\"accent\" aria-label=\"Cor personalizada\"></div>\n<p class=\"tiny\">Escolher uma cor desliga a paleta autom\u00e1tica da capa.</p></div>\n<div class=\"appearance-col\"><div class=\"slider-field\"><label class=\"field-label\" for=\"orbit-density\">Densidade <output data-density-name></output></label><input id=\"orbit-density\" type=\"range\" min=\"0\" max=\"2\" step=\"1\" data-setting=\"density\"><div class=\"slider-ends\" aria-hidden=\"true\"><span>Relaxada</span><span>Padr\u00e3o</span><span>Compacta</span></div></div>\n<div class=\"slider-field\"><label class=\"field-label\" for=\"orbit-radius\">Raio dos cantos <output data-setting-value=\"radius\" data-unit=\" px\"></output></label><input id=\"orbit-radius\" type=\"range\" min=\"6\" max=\"30\" step=\"2\" data-setting=\"radius\"><div class=\"slider-ends\" aria-hidden=\"true\"><span>Retos</span><span>Arredondados</span></div></div>\n<label class=\"check\">An\u00e9is de foco em destaque<input type=\"checkbox\" data-setting=\"boldFocus\"></label><label class=\"check\">Modo leve (sem desfoque e brilho externo)<input type=\"checkbox\" data-setting=\"lite\"></label><label class=\"check\">Anima\u00e7\u00e3o<input type=\"checkbox\" data-setting=\"motion\"></label></div></div></article>\n<div class=\"atelier-grid\"><article class=\"settings-card intro-card\"><h3>Cometa de abertura</h3><div class=\"symbol-preview\" aria-hidden=\"true\"></div><button class=\"primary\" data-cmd=\"intro\">Rever abertura</button><label class=\"check\">Abrir ORBIT com o Spotify<input type=\"checkbox\" data-setting=\"openOnStartup\"></label><label class=\"check\">Exibir cometa ao abrir<input type=\"checkbox\" data-setting=\"introEnabled\"></label><label class=\"field\">Origem do cometa<select data-setting=\"introCorner\"><option value=\"bottom-right\">Inferior direita</option><option value=\"bottom-left\">Inferior esquerda</option><option value=\"top-right\">Superior direita</option><option value=\"top-left\">Superior esquerda</option></select></label><label class=\"field\">S\u00edmbolo<select data-setting=\"symbol\"><option value=\"star\">Estrela de quatro pontas</option><option value=\"spark\">Centelha</option><option value=\"diamond\">Diamante</option><option value=\"custom\">Minha imagem</option></select></label><button class=\"chip\" data-cmd=\"symbol-file\">Importar s\u00edmbolo</button><p class=\"tiny symbol-info\">PNG, JPG, WebP ou SVG \u00b7 at\u00e9 4 MB. Recorte e centraliza\u00e7\u00e3o autom\u00e1ticos.</p><label class=\"field\">Dura\u00e7\u00e3o da abertura<input type=\"range\" data-setting=\"introDuration\" min=\"1200\" max=\"5000\" step=\"100\"></label><label class=\"field\">Brilho<input type=\"range\" data-setting=\"introGlow\" min=\"0.1\" max=\"1\" step=\"0.05\"></label><label class=\"field\">Comprimento do rastro<input type=\"range\" data-setting=\"introTrail\" min=\"0.1\" max=\"1\" step=\"0.05\"></label><button class=\"text-button\" data-cmd=\"suggest-style\">Pedir acabamento \u00e0 IA</button><div class=\"style-candidate\" hidden><p class=\"tiny suggestion-text\"></p><button class=\"chip\" data-cmd=\"apply-style\">Usar sugest\u00e3o</button></div></article><div><article class=\"settings-card\"><h3>Encerramento</h3><label class=\"field\">Dura\u00e7\u00e3o do suspense<input type=\"range\" data-setting=\"revealDuration\" min=\"2000\" max=\"8000\" step=\"250\"></label><label class=\"field\">Volume da bateria<input type=\"range\" data-setting=\"revealVolume\" min=\"0\" max=\"0.8\" step=\"0.05\"></label><p class=\"note\">O degrad\u00ea tenta usar as cores da capa. Quando a imagem n\u00e3o permite extrair cores, usa uma paleta de apoio.</p><button class=\"chip\" data-cmd=\"example\">Experimentar revela\u00e7\u00e3o</button></article><article class=\"settings-card performance-card\"><h3>Desempenho e movimento</h3><p class=\"subtitle\">Anima\u00e7\u00f5es por transforma\u00e7\u00f5es e opacidade, acompanhando a atualiza\u00e7\u00e3o da sua tela. 120 fps \u00e9 uma meta em hardware compat\u00edvel.</p><p class=\"tiny\">Use Modo leve ou desligue Anima\u00e7\u00e3o no Player. A abertura respeita movimento reduzido do sistema.</p></article><article class=\"settings-card demo-tools\" hidden><h3>Sua m\u00fasica na pr\u00e9via</h3><button class=\"chip\" data-cmd=\"cover-file\">Escolher capa</button><button class=\"chip\" data-cmd=\"audio-file\">Abrir m\u00fasicas locais</button><p class=\"tiny\">\u00c1udios e capas ficam neste navegador. Os arquivos de \u00e1udio precisam ser escolhidos de novo ap\u00f3s fechar a p\u00e1gina.</p></article></div></div></section>\n      <section class=\"page\" data-page=\"connect\" aria-label=\"Configurar conex\u00f5es\" hidden><div class=\"page-title\"><div><h1>Conex\u00f5es</h1></div><span class=\"pill connection-status\">Servi\u00e7o local desconectado</span></div><div class=\"setup-dashboard\" hidden>\n<div class=\"setup-section-heading\"><div><h2>Escolher IA</h2><p class=\"setup-detection\" role=\"status\"></p></div><button type=\"button\" class=\"chip setup-detect\">Detectar novamente</button></div>\n<div class=\"setup-providers\"></div>\n<form class=\"setup-provider-form settings-card\" hidden>\n<h3 class=\"setup-form-title\"></h3>\n<label class=\"field setup-url-field\">Servidor local<select class=\"setup-url\"></select></label>\n<label class=\"field setup-model-field\">Modelo<select class=\"setup-model\"></select></label>\n<label class=\"field setup-custom-model-field\" hidden>Identificador do modelo<input type=\"text\" class=\"setup-custom-model\" maxlength=\"250\" autocomplete=\"off\" placeholder=\"Identificador do provedor\"></label>\n<div class=\"setup-form-actions\"><button type=\"button\" class=\"chip setup-load-models\" hidden>Listar modelos da conta</button><a class=\"setup-key-link\" target=\"_blank\" rel=\"noopener noreferrer\" hidden>Obter chave de API</a><button type=\"button\" class=\"chip setup-open-auth\" hidden>Abrir login do OpenCode</button></div>\n<label class=\"field setup-secret-field\"><span class=\"setup-secret-label\"></span><input type=\"password\" class=\"setup-secret\" autocomplete=\"off\" maxlength=\"4000\"></label>\n<p class=\"setup-provider-terms tiny\" hidden><span></span> <a class=\"setup-key-link\" target=\"_blank\" rel=\"noopener noreferrer\">Ver termos do provedor</a></p>\n<p class=\"setup-form-note subtitle\" role=\"status\"></p><button type=\"submit\" class=\"primary\">Usar esta IA</button>\n</form>\n<div class=\"setup-section-heading\"><div><h2>Vozes locais</h2><p class=\"setup-voice-status\" role=\"status\"></p></div><button type=\"button\" class=\"chip setup-refresh-voices\">Atualizar vozes</button></div>\n<div class=\"setup-voices\"></div>\n</div><div class=\"connections-grid\"><article class=\"settings-card\"><div class=\"connection-graphic\" aria-hidden=\"true\"><span></span><i></i><span></span></div><h3>Conectar IA</h3><p class=\"subtitle\">Abra <b>Conectar-IA.cmd</b> e escolha o provedor no menu que abrir. A instala\u00e7\u00e3o atual pareia o Spotify automaticamente. Se precisar, use o c\u00f3digo do menu.</p><form class=\"connect-form\"><label class=\"field\" for=\"orbit-token\">C\u00f3digo de conex\u00e3o local<input id=\"orbit-token\" type=\"password\" autocomplete=\"off\" maxlength=\"120\" placeholder=\"Cole o c\u00f3digo mostrado no terminal\"></label><button class=\"primary\" type=\"submit\">Conectar servi\u00e7o local</button></form><button type=\"button\" data-cmd=\"copy-connection\" class=\"chip setup-copy\" hidden>Copiar c\u00f3digo para o Spotify</button><p class=\"tiny\">O c\u00f3digo fica s\u00f3 na mem\u00f3ria desta abertura. O servi\u00e7o responde em 127.0.0.1:43821.</p><label class=\"field\">Respostas da companhia<select data-setting=\"aiMode\"><option value=\"demo\">Roteiro local \u00b7 demonstra\u00e7\u00e3o</option><option value=\"opencode\">Provedor local \u00b7 requer conex\u00e3o</option></select></label><p class=\"note\">Ao enviar uma mensagem, o texto, a personalidade e os dados da faixa atual v\u00e3o para o provedor configurado no terminal. Ao encerrar uma sess\u00e3o com OpenCode selecionado, o resumo tamb\u00e9m pode ser enviado para criar o coment\u00e1rio. A conex\u00e3o n\u00e3o altera suas playlists.</p></article><article class=\"settings-card\"><h3>Servi\u00e7os dispon\u00edveis</h3><dl class=\"roles\"><dt>ORBIT</dt><dd>Capas, visualizadores, sess\u00f5es, abertura e revela\u00e7\u00e3o.</dd><dt>IA</dt><dd>Conversa e sugest\u00f5es de acabamento usando o provedor escolhido no Companion.</dd><dt>Voz do navegador</dt><dd>Fala com as vozes dispon\u00edveis no seu sistema e navegador.</dd><dt>Vozes baix\u00e1veis</dt><dd>Piper e Kokoro falam em PT-BR usando a CPU. O cat\u00e1logo mostra a \u00faltima medi\u00e7\u00e3o.</dd><dt>Boops e beeps</dt><dd>Sons gerados pelo ORBIT, com op\u00e7\u00e3o de importar um efeito curto.</dd></dl><p class=\"tiny\">Sem conex\u00e3o, o player, a personaliza\u00e7\u00e3o, as sess\u00f5es e os efeitos continuam dispon\u00edveis.</p></article></div></section>\n\n<section class=\"page orbit-settings\" data-page=\"settings\" aria-labelledby=\"orbit-settings-title\" hidden>\n  <header class=\"settings-header\"><span class=\"settings-header-icon\" data-icon=\"settings\" aria-hidden=\"true\"></span><h1 id=\"orbit-settings-title\">Configura\u00e7\u00f5es</h1></header>\n  <div class=\"settings-layout\">\n    <nav class=\"settings-nav\" aria-label=\"Categorias das configura\u00e7\u00f5es\">\n      <button type=\"button\" data-settings-tab=\"audio\" aria-pressed=\"true\"><span data-icon=\"volume\"></span>\u00c1udio</button>\n      <button type=\"button\" data-settings-tab=\"eq\" aria-pressed=\"false\"><span data-icon=\"chart\"></span>Equalizador</button>\n      <button type=\"button\" data-settings-tab=\"appearance\" aria-pressed=\"false\"><span data-icon=\"spark\"></span>Apar\u00eancia</button>\n      <button type=\"button\" data-settings-tab=\"visual\" aria-pressed=\"false\"><span data-icon=\"disc\"></span>Visualizador</button>\n      <button type=\"button\" data-settings-tab=\"floating\" aria-pressed=\"false\"><span data-icon=\"pip\"></span>Janela flutuante</button>\n      <button type=\"button\" data-settings-tab=\"performance\" aria-pressed=\"false\"><span data-icon=\"chart\"></span>Desempenho</button>\n      <button type=\"button\" data-settings-tab=\"general\" aria-pressed=\"false\"><span data-icon=\"spark\"></span>Geral</button>\n      <button type=\"button\" data-settings-tab=\"spotify\" aria-pressed=\"false\"><span data-icon=\"spotify\"></span>Spotify</button>\n      <button type=\"button\" data-settings-tab=\"advanced\" aria-pressed=\"false\"><span data-icon=\"settings\"></span>Avan\u00e7ado</button>\n    </nav>\n    <div class=\"settings-content\">\n      <p class=\"settings-feedback\" role=\"status\" hidden></p>\n      <section data-settings-panel=\"audio\" aria-labelledby=\"orbit-settings-audio\">\n        <h2 id=\"orbit-settings-audio\">\u00c1udio</h2>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>Volume da m\u00fasica</strong><small>Ajusta o player em uso.</small></span><span class=\"settings-range\"><input type=\"range\" min=\"0\" max=\"100\" data-settings-player=\"volume\" disabled><output data-settings-value=\"volume\">\u2014</output></span></label>\n          <label class=\"settings-row\"><span><strong>Volume da companhia</strong><small>Voz e beeps.</small></span><input type=\"range\" min=\"0\" max=\"1\" step=\"0.01\" data-setting=\"voiceVolume\"></label>\n          <label class=\"settings-row\"><span><strong>Volume da revela\u00e7\u00e3o</strong><small>Som de prepara\u00e7\u00e3o ao encerrar uma sess\u00e3o.</small></span><input type=\"range\" min=\"0\" max=\"0.8\" step=\"0.01\" data-setting=\"revealVolume\"></label>\n        </div>\n        <h3>Companhia</h3>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>Modo de voz</strong><small>Escolha como a companhia responde.</small></span><select data-setting=\"voiceMode\"><option value=\"beeps\">Beeps</option><option value=\"speech\">Voz do sistema</option><option value=\"piper\">Voz local baixada</option><option value=\"silent\">S\u00f3 texto</option></select></label>\n          <label class=\"settings-row\"><span><strong>Velocidade da fala</strong><small>Voz do sistema e motores de voz locais.</small></span><span class=\"settings-range\"><input type=\"range\" min=\"0.5\" max=\"2\" step=\"0.05\" data-setting=\"voiceRate\"><output data-setting-value=\"voiceRate\" data-unit=\"\u00d7\"></output></span></label>\n          <label class=\"settings-row\"><span><strong>Tom dos beeps</strong><small>Frequ\u00eancia base dos sons da companhia.</small></span><span class=\"settings-range\"><input type=\"range\" min=\"180\" max=\"1400\" step=\"10\" data-setting=\"beepPitch\"><output data-setting-value=\"beepPitch\" data-unit=\" Hz\"></output></span></label>\n        </div>\n        <h3>Transi\u00e7\u00f5es e som</h3>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>Normalizar volume</strong><small>Equilibra o volume entre faixas no Spotify.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-settings-spotify=\"normalize\" disabled></label>\n          <label class=\"settings-row\"><span><strong>\u00c1udio mono</strong><small>Combina os canais esquerdo e direito.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-settings-spotify=\"mono\" disabled></label>\n          <label class=\"settings-row\"><span><strong>Transi\u00e7\u00e3o gradual</strong><small>Sobrep\u00f5e o fim de uma faixa ao come\u00e7o da pr\u00f3xima.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-settings-spotify=\"crossfade\" disabled></label>\n          <label class=\"settings-row\"><span><strong>Reprodu\u00e7\u00e3o sem intervalos</strong><small>Mant\u00e9m a continuidade entre faixas compat\u00edveis.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-settings-spotify=\"gapless\" disabled></label>\n          <div class=\"settings-row\"><span><strong>Equalizador e dura\u00e7\u00e3o da transi\u00e7\u00e3o</strong><small>Abra os controles completos no Spotify.</small></span><button class=\"chip\" data-settings-native>Abrir Spotify</button></div>\n        </div>\n      </section>\n      <section class=\"appearance-studio\" data-settings-panel=\"appearance\" aria-labelledby=\"orbit-appearance-title\" hidden>\n  <h2 id=\"orbit-appearance-title\">Apar\u00eancia</h2>\n  <div class=\"studio-tabs\" role=\"group\" aria-label=\"Categorias de apar\u00eancia\">\n    <button class=\"chip\" type=\"button\" data-studio-tab=\"interface\" aria-pressed=\"true\">Interface</button>\n    <button class=\"chip\" type=\"button\" data-studio-tab=\"symbol\" aria-pressed=\"false\">S\u00edmbolo</button>\n    <button class=\"chip\" type=\"button\" data-studio-tab=\"screens\" aria-pressed=\"false\">Telas</button>\n    <button class=\"chip\" type=\"button\" data-studio-tab=\"advanced\" aria-pressed=\"false\">Avan\u00e7ado</button>\n  </div>\n  <section data-studio-panel=\"interface\" aria-label=\"Interface\">\n    <div class=\"settings-card studio-themes\">\n      <div><h3>Temas</h3><p class=\"subtitle\">Escolha uma base e ajuste cada cor abaixo.</p></div>\n      <div class=\"studio-presets\" role=\"group\" aria-label=\"Temas\"></div>\n    </div>\n    <div class=\"studio-columns\">\n      <div class=\"settings-card studio-card\">\n        <h3>Paleta da interface</h3>\n        <div class=\"studio-colors\" data-studio-fields=\"colors\"></div>\n        <label class=\"studio-field\">Cor de destaque<input type=\"color\" data-setting=\"accent\"></label>\n        <label class=\"studio-field\">Cores da capa no visualizador<input class=\"settings-switch\" type=\"checkbox\" data-setting=\"visualAuto\"></label>\n      </div>\n      <div class=\"settings-card studio-card\">\n        <h3>Layout e tipografia</h3>\n        <label class=\"studio-field\">Superf\u00edcie<select data-setting=\"surface\"><option value=\"graphite\">Grafite</option><option value=\"ink\">Tinta</option><option value=\"copper\">Cobre</option><option value=\"glass\">Vidro</option></select></label>\n        <label class=\"studio-field\">Densidade<select data-setting=\"density\"><option value=\"0\">Relaxada</option><option value=\"1\">Padr\u00e3o</option><option value=\"2\">Compacta</option></select></label>\n        <label class=\"studio-field\">Raio dos cantos<span class=\"settings-range\"><input type=\"range\" min=\"6\" max=\"30\" step=\"2\" data-setting=\"radius\"><output data-setting-value=\"radius\" data-unit=\" px\"></output></span></label>\n        <div data-studio-fields=\"layout\"></div>\n        <label class=\"studio-field\">An\u00e9is de foco em destaque<input class=\"settings-switch\" type=\"checkbox\" data-setting=\"boldFocus\"></label>\n        <label class=\"studio-field\">Anima\u00e7\u00e3o<input class=\"settings-switch\" type=\"checkbox\" data-setting=\"motion\"></label>\n        <label class=\"studio-field\">Modo leve<input class=\"settings-switch\" type=\"checkbox\" data-setting=\"lite\"></label>\n      </div>\n    </div>\n  </section>\n  <section data-studio-panel=\"symbol\" aria-label=\"S\u00edmbolo\" hidden>\n    <div class=\"settings-card studio-logo-card\">\n      <div class=\"studio-logo-stage\">\n        <button type=\"button\" class=\"brand-button studio-logo-button\" data-brand-button aria-label=\"Experimentar s\u00edmbolo do ORBIT\"><span class=\"brand-mark\" aria-hidden=\"true\"><span class=\"mark-art\"></span></span></button>\n        <div><h3 data-brand-name>Planeta</h3><p class=\"subtitle\">Clique no s\u00edmbolo para experimentar o quique.</p></div>\n      </div>\n      <div data-studio-fields=\"symbol\"></div>\n    </div>\n    <div class=\"settings-card studio-card\">\n      <h3>Formas na rota\u00e7\u00e3o</h3>\n      <p class=\"subtitle\">Marque as formas que entram na sequ\u00eancia ou no sorteio.</p>\n      <div class=\"studio-shapes\" role=\"group\" aria-label=\"Formas do s\u00edmbolo\"></div>\n      <div class=\"studio-actions\"><label class=\"chip studio-upload\">Importar imagem para o s\u00edmbolo<input type=\"file\" accept=\"image/png,image/jpeg,image/webp,image/svg+xml,.svg\" data-studio-file=\"logo\"></label><button type=\"button\" class=\"chip\" data-studio-action=\"remove-logo\" hidden>Remover imagem do s\u00edmbolo</button></div>\n    </div>\n  </section>\n  <section data-studio-panel=\"screens\" aria-label=\"Telas\" hidden>\n    <div class=\"studio-columns\">\n      <div class=\"settings-card studio-card\">\n        <h3>Papel de parede</h3>\n        <div class=\"studio-wallpaper\" aria-hidden=\"true\"></div>\n        <div class=\"studio-actions\"><label class=\"chip studio-upload\">Escolher imagem de fundo<input type=\"file\" accept=\"image/png,image/jpeg,image/webp\" data-studio-file=\"wallpaper\"></label><button type=\"button\" class=\"chip\" data-studio-action=\"remove-wallpaper\" hidden>Remover fundo</button></div>\n        <div data-studio-fields=\"wallpaper\"></div>\n      </div>\n      <div class=\"settings-card studio-card\">\n        <h3>Letras</h3>\n        <div class=\"studio-lyrics\" aria-hidden=\"true\"><span>Uma linha de cada vez</span><b>A faixa ganha vida</b></div>\n        <div data-studio-fields=\"lyrics\"></div>\n      </div>\n      <div class=\"settings-card studio-card\">\n        <h3>Visualizador e Companhia</h3>\n        <div data-studio-fields=\"player\"></div>\n        <div class=\"studio-actions\"><button type=\"button\" class=\"chip\" data-cmd=\"visual-settings\">Ajustar visualizador</button><button type=\"button\" class=\"chip\" data-tab=\"companion\">Ajustar avatar</button></div>\n      </div>\n      <div class=\"settings-card studio-card\">\n        <h3>Abertura e revela\u00e7\u00e3o</h3>\n        <div data-studio-fields=\"scenes\"></div>\n        <div class=\"studio-actions\"><button type=\"button\" class=\"chip\" data-cmd=\"intro\">Rever abertura</button><button type=\"button\" class=\"chip\" data-tab=\"atelier\">Ajustar cometa</button></div>\n      </div>\n    </div>\n  </section>\n  <section data-studio-panel=\"advanced\" aria-label=\"CSS e temas salvos\" hidden>\n    <div class=\"settings-card studio-card\">\n      <h3>CSS personalizado</h3>\n      <p class=\"subtitle\">Escreva regras para as telas do ORBIT. Use Alt + Shift + Backspace para desligar o CSS se uma regra esconder os controles.</p>\n      <textarea class=\"studio-css\" aria-label=\"CSS personalizado\" maxlength=\"20000\" rows=\"7\" spellcheck=\"false\" placeholder=\".orbit-app .tile { border-width: 2px; }\"></textarea>\n      <div class=\"studio-actions\"><button type=\"button\" class=\"primary\" data-studio-action=\"apply-css\">Aplicar CSS</button><label class=\"studio-inline\">CSS ativo<input class=\"settings-switch\" type=\"checkbox\" data-look=\"cssOn\"></label></div>\n    </div>\n    <div class=\"settings-card studio-card\">\n      <h3>Exportar e restaurar</h3>\n      <p class=\"subtitle\">Salve seu visual em JSON para usar em outra instala\u00e7\u00e3o.</p>\n      <div class=\"studio-actions\"><button type=\"button\" class=\"chip\" data-studio-action=\"export\">Exportar apar\u00eancia</button><label class=\"chip studio-upload\">Importar apar\u00eancia<input type=\"file\" accept=\".json,application/json\" data-studio-file=\"theme\"></label><button type=\"button\" class=\"chip\" data-studio-action=\"reset\">Restaurar apar\u00eancia</button></div>\n    </div>\n  </section>\n  <p class=\"sr-only studio-status\" role=\"status\"></p>\n</section>\n\n      <section data-settings-panel=\"eq\" aria-labelledby=\"orbit-eq-title\" hidden>\n  <h2 id=\"orbit-eq-title\">Equalizador</h2>\n  <div class=\"settings-card orbit-eq\">\n    <p class=\"eq-source subtitle\"></p>\n    <div class=\"eq-actions\">\n      <button type=\"button\" class=\"chip\" data-eq-mode=\"simple\" aria-pressed=\"true\">Simples</button>\n      <button type=\"button\" class=\"chip\" data-eq-mode=\"advanced\" aria-pressed=\"false\">Param\u00e9trico</button>\n      <label>Preset <select class=\"eq-preset\"><option value=\"\">Personalizado</option></select></label>\n      <button type=\"button\" class=\"chip eq-ab\" aria-pressed=\"false\">Com EQ</button>\n      <label class=\"check\"><input class=\"eq-match\" type=\"checkbox\" checked> Igualar n\u00edvel A/B</label>\n    </div>\n    <canvas class=\"eq-curve\" width=\"720\" height=\"252\" aria-label=\"Curva de ganho por frequ\u00eancia e espectro do \u00e1udio local\"></canvas>\n    <p class=\"eq-hint tiny\">20 Hz \u00b7 31 Hz \u00b7 125 Hz \u00b7 500 Hz \u00b7 2 kHz \u00b7 8 kHz \u00b7 20 kHz</p>\n    <div class=\"eq-simple\"></div>\n    <div class=\"eq-advanced\" hidden>\n      <p class=\"tiny\">Arraste um n\u00f3 para mover frequ\u00eancia e ganho. Use a roda sobre o n\u00f3 para mudar o Q. Os mesmos ajustes est\u00e3o dispon\u00edveis nos campos.</p>\n      <label class=\"eq-band-picker\">Banda <select class=\"eq-band-select\"></select></label>\n      <div class=\"eq-bands\"></div>\n    </div>\n    <label class=\"eq-pre\">Pr\u00e9-ganho manual (dB) <input class=\"eq-preamp\" type=\"number\" min=\"-36\" max=\"0\" step=\".5\"></label>\n    <output class=\"eq-headroom\"></output>\n  </div>\n  <div class=\"settings-card orbit-eq eq-apo-card\" hidden>\n    <h3>EQ no Spotify</h3>\n    <p class=\"eq-apo-status tiny\" role=\"status\"></p>\n    <div class=\"eq-actions\">\n      <label class=\"check\"><input class=\"eq-apo-live\" type=\"checkbox\"> Aplicar a curva ao Spotify automaticamente</label>\n      <button type=\"button\" class=\"chip eq-apo-now\">Aplicar agora</button>\n      <button type=\"button\" class=\"chip eq-apo-check\">Verificar de novo</button>\n    </div>\n    <p class=\"tiny\">O Equalizer APO atua na sa\u00edda de som inteira do Windows, n\u00e3o s\u00f3 no Spotify. A curva s\u00f3 \u00e9 aplicada depois que voc\u00ea liga esta op\u00e7\u00e3o.</p>\n  </div>\n  <div class=\"settings-card orbit-eq eq-quality-card\" hidden>\n    <h3>Qualidade do \u00e1udio</h3>\n    <label class=\"eq-pre\">Processamento <select class=\"eq-quality\"><option value=\"high\">Alta fidelidade \u00b7 limitador com 4x de sobreamostragem</option><option value=\"balanced\">Equilibrada \u00b7 2x</option><option value=\"light\">Econ\u00f4mica \u00b7 sem sobreamostragem</option></select></label>\n    <div class=\"eq-actions\"><button type=\"button\" class=\"chip eq-optimize-spotify\" hidden>Otimizar qualidade no Spotify</button></div>\n    <p class=\"tiny\">No Spotify, escolha Muito alta em Configura\u00e7\u00f5es \u2192 Qualidade do \u00e1udio e desligue Normalizar volume para manter a din\u00e2mica original.</p>\n  </div>\n  <div class=\"settings-card orbit-eq\">\n    <h3>Perfis</h3>\n    <form class=\"eq-profile-form\">\n      <select class=\"eq-context\" aria-label=\"Contexto do perfil\"><option value=\"fone\">Fone</option><option value=\"artista\">Artista</option><option value=\"g\u00eanero\">G\u00eanero</option></select>\n      <input class=\"eq-profile-name\" aria-label=\"Nome do perfil\" maxlength=\"80\" placeholder=\"Nome\">\n      <button type=\"submit\" class=\"chip\">Salvar perfil</button>\n    </form>\n    <div class=\"eq-actions\">\n      <select class=\"eq-profiles\" aria-label=\"Perfis salvos\"></select>\n      <button class=\"chip eq-load\" type=\"button\">Carregar</button><button class=\"chip eq-delete\" type=\"button\">Remover</button>\n      <label class=\"check\"><input class=\"eq-artist\" type=\"checkbox\"> Alternar pelo artista no player local</label>\n    </div>\n    <div class=\"eq-actions\">\n      <button type=\"button\" class=\"chip eq-export\">Exportar JSON</button><button type=\"button\" class=\"chip eq-apo\">Exportar para Equalizer APO</button>\n      <label class=\"chip studio-upload\">Importar JSON, APO ou AutoEq<input type=\"file\" class=\"eq-file\" accept=\".json,.txt,.apo,text/plain,application/json\"></label>\n    </div>\n  </div>\n  <div class=\"settings-card orbit-eq\">\n    <h3>Companhia</h3>\n    <form class=\"eq-ask\">\n      <input type=\"text\" maxlength=\"240\" aria-label=\"Pedido de equaliza\u00e7\u00e3o\" placeholder=\"Quero mais quente\" required>\n      <button class=\"chip\" type=\"submit\">Propor ajustes</button>\n    </form>\n    <div class=\"eq-candidate eq-actions\" hidden><button type=\"button\" class=\"chip eq-accept\">Aplicar curva proposta</button><button type=\"button\" class=\"chip eq-discard\">Descartar</button></div>\n    <p class=\"eq-feedback tiny\" role=\"status\"></p>\n  </div>\n</section>\n\n      <section data-settings-panel=\"visual\" aria-labelledby=\"orbit-settings-visual\" hidden>\n        <h2 id=\"orbit-settings-visual\">Visualizador</h2>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>Modo ativo</strong><small>Tamb\u00e9m muda o desenho na janela flutuante.</small></span><select data-setting=\"mode\"><option value=\"cd\">Compact disc</option><option value=\"vinyl\">Vinil</option><option value=\"waves\">Ondas</option><option value=\"art\">Capa</option><option value=\"neurons\">Neur\u00f4nios</option><option value=\"terrain\">Relevo</option><option value=\"hifi\">Hi-Fi</option><option value=\"orbit\">\u00d3rbitas</option><option value=\"halo\">Halo</option><option value=\"dots\">Matriz de pontos</option></select></label>\n          <label class=\"settings-row\"><span><strong>Cores da capa</strong><small>Extrai o tom dos efeitos compat\u00edveis da arte do \u00e1lbum.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"visualAuto\"></label>\n          <label class=\"settings-row\"><span><strong>Cor personalizada</strong><small>Escolher uma cor desliga a paleta autom\u00e1tica.</small></span><input type=\"color\" data-setting=\"accent\"></label>\n          <label class=\"settings-row\"><span><strong>Velocidade do disco</strong><small>Segundos por volta do CD e do vinil.</small></span><span class=\"settings-range\"><input type=\"range\" min=\"8\" max=\"40\" step=\"1\" data-setting=\"speed\"><output data-setting-value=\"speed\" data-unit=\" s\"></output></span></label>\n        </div>\n        <h3>Resposta ao som</h3>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>Reagir a</strong><small>Seleciona a parte da m\u00fasica que ganha destaque.</small></span><select data-setting=\"visualFocus\"><option value=\"auto\">Autom\u00e1tico</option><option value=\"bass\">Graves</option><option value=\"drums\">Bateria</option><option value=\"melody\">Melodia</option></select></label>\n          <label class=\"settings-row\"><span><strong>Sensibilidade</strong><small>Define o quanto os efeitos se movem com o sinal.</small></span><span class=\"settings-range\"><input type=\"range\" min=\"0.5\" max=\"2\" step=\"0.05\" data-setting=\"visualGain\"><output data-setting-value=\"visualGain\" data-unit=\"\u00d7\"></output></span></label>\n          <label class=\"settings-row\"><span><strong>Suavizar rea\u00e7\u00e3o</strong><small>Interpola os movimentos entre batidas. Desligue para uma resposta mais seca.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"visualSmooth\"></label>\n        </div>\n      </section>\n      <section data-settings-panel=\"floating\" aria-labelledby=\"orbit-settings-floating\" hidden>\n        <h2 id=\"orbit-settings-floating\">Janela flutuante</h2>\n        <div class=\"settings-card settings-list\">\n          <div class=\"settings-row\"><span><strong>Visualizador sobre os apps</strong><small data-pip-help>No Windows, arraste o desenho para mover. Clique com o bot\u00e3o direito para fechar.</small></span><button type=\"button\" class=\"chip orbit-pip-button\" data-cmd=\"pip\" aria-pressed=\"false\"><span data-icon=\"pip\"></span><span data-pip-label>Abrir janela</span></button></div>\n          <label class=\"settings-row\" data-native-overlay><span><strong>Tipo de janela</strong><small>A janela do Windows usa transpar\u00eancia. O modo do navegador tem moldura pr\u00f3pria.</small></span><select data-setting=\"pipBackend\"><option value=\"windows\">Transparente \u00b7 Windows</option><option value=\"browser\">Picture-in-Picture do navegador</option></select></label>\n          <label class=\"settings-row\"><span><strong>Tamanho inicial</strong><small>Aplicado ao abrir a janela.</small></span><select data-setting=\"pipSize\"><option value=\"compact\">Compacta</option><option value=\"roomy\">Ampla</option><option value=\"large\">Grande</option></select></label>\n          <label class=\"settings-row\" data-native-overlay><span><strong>Canto inicial</strong><small>Usado quando n\u00e3o h\u00e1 posi\u00e7\u00e3o salva.</small></span><select data-setting=\"pipCorner\"><option value=\"bottom-right\">Inferior direito</option><option value=\"bottom-left\">Inferior esquerdo</option><option value=\"top-right\">Superior direito</option><option value=\"top-left\">Superior esquerdo</option></select></label>\n          <label class=\"settings-row\" data-native-overlay><span><strong>Lembrar onde deixei a janela</strong><small>Salva a posi\u00e7\u00e3o depois que voc\u00ea termina de arrastar.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"pipRemember\"></label>\n          <label class=\"settings-row\" data-native-overlay><span><strong>Quadros da janela transparente</strong><small>Um limite menor reduz o trabalho do Windows.</small></span><select data-setting=\"pipRate\"><option value=\"15\">15 FPS</option><option value=\"24\">24 FPS</option><option value=\"30\">30 FPS</option></select></label>\n        </div>\n        <h3>Ilha</h3>\n        <div class=\"settings-card settings-list\">\n          <div class=\"settings-row\" data-native-island><span><strong>Ilha na \u00e1rea de trabalho</strong><small>Janela do Windows com capa, controles e progresso. Arraste para qualquer tela. Clique no \u00d7 ou com o bot\u00e3o direito para fechar.</small></span><button type=\"button\" class=\"chip\" data-cmd=\"island-native\">Abrir ou fechar</button></div>\n          <label class=\"settings-row\" data-native-island><span><strong>Mostrar a ilha ao minimizar o Spotify</strong><small>A ilha abre sozinha quando a janela do Spotify some e fecha quando ela volta.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"islandAuto\"></label>\n        </div>\n        <h3>Apar\u00eancia</h3>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>Brilho</strong><small>Intensidade do brilho suave em torno do desenho.</small></span><span class=\"settings-range\"><input type=\"range\" min=\"0\" max=\"1\" step=\"0.05\" data-setting=\"pipGlow\"><output data-setting-value=\"pipGlow\" data-unit=\"%\"></output></span></label>\n          <label class=\"settings-row\"><span><strong>Capa no centro</strong><small>Dispon\u00edvel em \u00d3rbitas, Halo e Matriz de pontos.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"pipCover\"></label>\n          <label class=\"settings-row\"><span><strong>Nome da faixa</strong><small>Mostra o t\u00edtulo abaixo do desenho quando ligado.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"pipTrack\"></label>\n        </div>\n        <div class=\"settings-row\" data-pip-browser hidden><span><strong>Visualizador da sa\u00edda do Windows</strong><small>Abre tamb\u00e9m no Chrome ou Edge.</small></span><a class=\"settings-link\" href=\"http://127.0.0.1:43822/\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir no navegador</a></div>\n      </section>\n      <section data-settings-panel=\"performance\" aria-labelledby=\"orbit-settings-performance\" hidden>\n        <h2 id=\"orbit-settings-performance\">Desempenho</h2>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>Modo leve</strong><small>Reduz a resolu\u00e7\u00e3o e o detalhe dos efeitos. Desligue para ter mais nitidez.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"lite\"></label>\n          <label class=\"settings-row\"><span><strong>Limite de quadros</strong><small>Vale para o visualizador e a janela flutuante do ORBIT.</small></span><select data-setting=\"visualRate\"><option value=\"auto\">Autom\u00e1tico</option><option value=\"24\">24 FPS</option><option value=\"30\">30 FPS</option><option value=\"60\">60 FPS</option></select></label>\n          <label class=\"settings-row\"><span><strong>Resolu\u00e7\u00e3o do visualizador</strong><small>Autom\u00e1tica segue o Modo leve. Os n\u00edveis manuais ajustam a resolu\u00e7\u00e3o da cena principal.</small></span><select data-setting=\"visualQuality\"><option value=\"auto\">Autom\u00e1tica</option><option value=\"low\">Econ\u00f4mica</option><option value=\"balanced\">Equilibrada</option><option value=\"high\">N\u00edtida</option></select></label>\n          <label class=\"settings-row\"><span><strong>Movimento e efeitos</strong><small>Controla as anima\u00e7\u00f5es do ORBIT, inclusive a rea\u00e7\u00e3o do visualizador.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"motion\"></label>\n          <label class=\"settings-row\"><span><strong>Anima\u00e7\u00e3o do mapa neural</strong><small>Controla os movimentos do mapa de gostos.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"neuroEffects\"></label>\n        </div>\n      </section>\n      <section data-settings-panel=\"general\" aria-labelledby=\"orbit-settings-general\" hidden>\n        <h2 id=\"orbit-settings-general\">Geral</h2>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>Abrir junto do Spotify</strong><small>Carrega a interface do ORBIT ao iniciar o Spotify.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"openOnStartup\"></label>\n          <label class=\"settings-row\"><span><strong>Tela ao abrir</strong><small>P\u00e1gina inicial do ORBIT.</small></span><select data-setting=\"startupPage\"><option value=\"home\">In\u00edcio</option><option value=\"listen\">Visualizador</option><option value=\"lyrics\">Letras</option><option value=\"library\">Biblioteca</option></select></label>\n          <label class=\"settings-row\"><span><strong>Anima\u00e7\u00e3o do cometa</strong><small>Mostra a abertura na pr\u00f3xima vez que o ORBIT iniciar.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"introEnabled\"></label>\n          <label class=\"settings-row\"><span><strong>Entrada do cometa</strong><small>Canto de origem da anima\u00e7\u00e3o.</small></span><select data-setting=\"introCorner\"><option value=\"bottom-right\">Inferior direito</option><option value=\"bottom-left\">Inferior esquerdo</option><option value=\"top-right\">Superior direito</option><option value=\"top-left\">Superior esquerdo</option></select></label>\n        </div>\n        <h3>Encerramento de sess\u00e3o</h3>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>O que revelar</strong><small>Mostra a faixa ou o \u00e1lbum mais ouvido na sess\u00e3o.</small></span><select data-setting=\"revealType\"><option value=\"track\">Faixa</option><option value=\"album\">\u00c1lbum</option></select></label>\n          <label class=\"settings-row\"><span><strong>Tempo de prepara\u00e7\u00e3o</strong><small>Dura\u00e7\u00e3o da anima\u00e7\u00e3o antes da revela\u00e7\u00e3o.</small></span><span class=\"settings-range\"><input type=\"range\" min=\"2000\" max=\"8000\" step=\"100\" data-setting=\"revealDuration\"><output data-setting-value=\"revealDuration\" data-unit=\" s\"></output></span></label>\n          <label class=\"settings-row\"><span><strong>Som da revela\u00e7\u00e3o</strong><small>Toca a prepara\u00e7\u00e3o no fim da sess\u00e3o.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"revealSound\"></label>\n          <label class=\"settings-row\"><span><strong>Reproduzir o trecho da sess\u00e3o</strong><small>Inicia o trecho automaticamente depois da revela\u00e7\u00e3o.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"revealAuto\"></label>\n          <div class=\"settings-row\"><span><strong>Personaliza\u00e7\u00e3o</strong><small>Capas, cores, cometa e avatar.</small></span><button type=\"button\" class=\"chip\" data-tab=\"atelier\">Personalizar</button></div>\n          <div class=\"settings-row\"><span><strong>Companhia e vozes</strong><small>Provedores de IA e vozes locais.</small></span><button type=\"button\" class=\"chip\" data-tab=\"connect\">Conex\u00f5es</button></div>\n        </div>\n      </section>\n      <section data-settings-panel=\"spotify\" aria-labelledby=\"orbit-settings-spotify\" hidden>\n        <h2 id=\"orbit-settings-spotify\">Spotify</h2>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>Modo aleat\u00f3rio</strong><small>Embaralha a fila atual quando ligado.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-settings-player=\"shuffle\" disabled></label>\n          <label class=\"settings-row\"><span><strong>Repeti\u00e7\u00e3o</strong><small>Repete a fila ou a faixa em reprodu\u00e7\u00e3o.</small></span><select data-settings-player=\"repeat\" disabled><option value=\"\">Indispon\u00edvel</option><option value=\"0\">Desligada</option><option value=\"1\">Fila</option><option value=\"2\">Faixa</option></select></label>\n          <label class=\"settings-row\"><span><strong>Qualidade do streaming</strong><small>As op\u00e7\u00f5es dependem da sua conta e do cliente.</small></span><select data-settings-spotify=\"streaming\" disabled><option value=\"\">Indispon\u00edvel</option><option value=\"0\">Autom\u00e1tica</option><option value=\"1\">Baixa</option><option value=\"2\">Normal</option><option value=\"3\">Alta</option><option value=\"4\">Muito alta</option><option value=\"5\" hidden>Sem perdas</option></select></label>\n          <label class=\"settings-row\"><span><strong>Qualidade dos downloads</strong><small>Define a qualidade para os pr\u00f3ximos downloads.</small></span><select data-settings-spotify=\"download\" disabled><option value=\"\">Indispon\u00edvel</option><option value=\"0\">Autom\u00e1tica</option><option value=\"1\">Baixa</option><option value=\"2\">Normal</option><option value=\"3\">Alta</option><option value=\"4\">Muito alta</option><option value=\"5\" hidden>Sem perdas</option></select></label>\n          <label class=\"settings-row\"><span><strong>Ajustar qualidade automaticamente</strong><small>Reduz a qualidade quando a conex\u00e3o oscila.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-settings-spotify=\"autoQuality\" disabled></label>\n          <label class=\"settings-row\"><span><strong>Automix</strong><small>Usa transi\u00e7\u00f5es autom\u00e1ticas nas playlists compat\u00edveis.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-settings-spotify=\"automix\" disabled></label>\n          <div class=\"settings-row\"><span><strong>Prefer\u00eancias do Spotify</strong><small>Conta, dispositivo, downloads e op\u00e7\u00f5es adicionais.</small></span><button class=\"chip\" data-settings-native>Abrir Spotify</button></div>\n        </div>\n      </section>\n      <section data-settings-panel=\"advanced\" aria-labelledby=\"orbit-settings-advanced\" hidden>\n        <h2 id=\"orbit-settings-advanced\">Avan\u00e7ado</h2>\n        <div class=\"settings-card settings-list\">\n          <label class=\"settings-row\"><span><strong>Usar \u00e1udio do Windows</strong><small>Faz os efeitos reagirem \u00e0 sa\u00edda de som em tempo real quando o servi\u00e7o de \u00e1udio do ORBIT estiver dispon\u00edvel.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"visualWindowsAudio\"></label>\n          <label class=\"settings-row\"><span><strong>Usar an\u00e1lise do Spotify</strong><small>Usa os dados dispon\u00edveis da faixa quando a captura de som n\u00e3o est\u00e1 ativa.</small></span><input class=\"settings-switch\" type=\"checkbox\" data-setting=\"visualAnalysis\"></label>\n          <div class=\"settings-row\"><span><strong>Fonte ativa do visualizador</strong><small data-visual-diagnostic>Abra o visualizador para iniciar a captura.</small></span><button type=\"button\" class=\"chip\" data-tab=\"listen\">Ir ao visualizador</button></div>\n        </div>\n      </section>\n    </div>\n  </div>\n</section>\n</main></div>\n<footer class=\"player-bar\" aria-label=\"Controles de reprodu\u00e7\u00e3o\"><div class=\"player-track\"><button class=\"playing-art\" data-tab=\"listen\" aria-label=\"Abrir visualizador\"><img class=\"player-cover\" src=\"data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22300%22%20viewBox%3D%220%200%20300%20300%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%23242424%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2288%22%20fill%3D%22none%22%20stroke%3D%22%23777%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2218%22%20fill%3D%22none%22%20stroke%3D%22%23aaa%22%20stroke-width%3D%223%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2266%22%20fill%3D%22none%22%20stroke%3D%22%23383838%22%20stroke-width%3D%2212%22%2F%3E%3C%2Fsvg%3E\" alt=\"Capa da m\u00fasica atual\"></button><div class=\"playing-meta\"><b class=\"playing-title\"></b><span class=\"playing-artist\"></span></div></div><div class=\"player-center\"><div class=\"transport\"><button data-action=\"back\" aria-label=\"Faixa anterior\" title=\"Faixa anterior\" data-icon=\"back\"></button><button data-action=\"toggle\" class=\"play\" aria-label=\"Reproduzir\" title=\"Reproduzir/Pausar\"></button><button data-action=\"next\" aria-label=\"Pr\u00f3xima faixa\" title=\"Pr\u00f3xima faixa\" data-icon=\"next\"></button></div><div class=\"progress-row\"><span class=\"time elapsed\">0:00</span><input class=\"progress\" type=\"range\" aria-label=\"Posi\u00e7\u00e3o da m\u00fasica\" min=\"0\" max=\"1000\" value=\"0\"><span class=\"time duration\">0:00</span></div></div><div class=\"player-tools\"><div class=\"tool-group\"><button class=\"icon-button player-lyrics\" data-tab=\"lyrics\" aria-label=\"Abrir letras\" title=\"Letras\" data-icon=\"lyrics\"></button><button class=\"icon-button player-order\" type=\"button\" aria-pressed=\"false\" aria-label=\"Modo aleat\u00f3rio\" title=\"Ordem de reprodu\u00e7\u00e3o\" data-icon=\"sequence\"></button><button class=\"icon-button player-visualizer\" data-tab=\"listen\" title=\"Visualizador\" aria-label=\"Abrir visualizador\" data-icon=\"disc\"></button><button class=\"icon-button mark\" data-cmd=\"mark\" title=\"Marcar trecho da revela\u00e7\u00e3o\" aria-label=\"Marcar trecho de 30 segundos\" data-icon=\"bookmark\"></button></div><div class=\"player-volume\"><button type=\"button\" class=\"icon-button volume-button\" aria-label=\"Silenciar\" title=\"Silenciar\" data-icon=\"volume\"></button><input class=\"volume-slider\" type=\"range\" aria-label=\"Volume da m\u00fasica\" min=\"0\" max=\"100\" value=\"100\"></div></div></footer>\n</div>\n<div class=\"intro-layer\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"Abertura do ORBIT\"><div class=\"intro-glow\"></div><div class=\"comet-frame\"><div class=\"comet-trail\"></div><div class=\"comet-symbol\"></div></div><div class=\"intro-word\">ORBIT</div><button class=\"skip-intro chip\" data-cmd=\"skip-intro\">Pular abertura</button></div>\n<div class=\"reveal-layer\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"Revela\u00e7\u00e3o da sess\u00e3o\" data-phase=\"prepare\"><div class=\"reveal-gradient\"></div><div class=\"reveal-top\"><span class=\"micro reveal-label\">O SEU ENCERRAMENTO</span><button class=\"chip\" data-cmd=\"close-reveal\">Fechar</button></div><div class=\"reveal-content\"><p class=\"section-number reveal-kicker\">Mais ouvida</p><p class=\"reveal-suspense\">Sua sess\u00e3o, em uma m\u00fasica.</p><div class=\"reveal-cover-wrap\"><img class=\"reveal-cover\" src=\"data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22300%22%20viewBox%3D%220%200%20300%20300%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%23242424%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2288%22%20fill%3D%22none%22%20stroke%3D%22%23777%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2218%22%20fill%3D%22none%22%20stroke%3D%22%23aaa%22%20stroke-width%3D%223%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2266%22%20fill%3D%22none%22%20stroke%3D%22%23383838%22%20stroke-width%3D%2212%22%2F%3E%3C%2Fsvg%3E\" alt=\"Capa da m\u00fasica ou \u00e1lbum revelado\" referrerpolicy=\"no-referrer\"></div><h2 class=\"reveal-title\"></h2><p class=\"reveal-artist\"></p><p class=\"reveal-stat\"></p><p class=\"reveal-comment\"></p><button class=\"primary snippet-button\" data-cmd=\"snippet\">Ouvir trecho de at\u00e9 30 s</button><p class=\"tiny snippet-note\"></p></div><div class=\"reveal-bottom\"><button class=\"text-button\" data-cmd=\"skip-reveal\">Pular suspense \u2192</button><span class=\"micro reveal-id\"></span></div></div>\n<div class=\"toast\" role=\"status\" hidden></div>\n<input class=\"symbol-file\" type=\"file\" accept=\"image/png,image/jpeg,image/webp,image/svg+xml\" hidden><input class=\"cover-file\" type=\"file\" accept=\"image/png,image/jpeg,image/webp\" hidden><input class=\"audio-file\" type=\"file\" accept=\"audio/*\" multiple hidden><input class=\"beep-file\" type=\"file\" accept=\"audio/*\" hidden>\n";
/* ORBIT 0.2: settings, session accounting and deterministic excerpt selection. */
const OrbitCore = (() => {
  'use strict';
  const KEY='orbit:settings:v1', SESSION_KEY='orbit:session:v2';
  const FALLBACK='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="#242424"/><circle cx="150" cy="150" r="88" fill="none" stroke="#777" stroke-width="2"/><circle cx="150" cy="150" r="18" fill="none" stroke="#aaa" stroke-width="3"/><circle cx="150" cy="150" r="66" fill="none" stroke="#383838" stroke-width="12"/></svg>');
  const clamp=(v,min,max,fallback=min)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):fallback;
  const choice=(v,options,fallback)=>options.includes(v)?v:fallback;
  const str=(v,max=200)=>typeof v==='string'?v.slice(0,max):'';
  const hex=(v,fallback)=>/^#[0-9a-f]{6}$/i.test(v||'')?v:fallback;
  const png=v=>typeof v==='string'&&v.length<200000&&/^data:image\/(png|webp|jpeg);base64,[a-z0-9+/=]+$/i.test(v)?v:'';
  function normalizeSettings(value,reduced=false){
    const v=value&&typeof value==='object'?value:{};
    const bool=(key,fallback)=>typeof v[key]==='boolean'?v[key]:fallback;
    return {mode:choice(v.mode,['cd','vinyl','waves','art','neurons','terrain','hifi','orbit','halo','dots'],'cd'),visualFocus:choice(v.visualFocus,['auto','bass','drums','melody'],'auto'),visualAuto:bool('visualAuto',true),visualWindowsAudio:bool('visualWindowsAudio',true),accent:hex(v.accent,'#d9f99b'),speed:clamp(v.speed,8,40,18),lite:bool('lite',true),visualRate:choice(v.visualRate,['auto','24','30','60'],'auto'),visualQuality:choice(v.visualQuality,['auto','low','balanced','high'],'auto'),visualGain:clamp(v.visualGain,.5,2,1),visualSmooth:bool('visualSmooth',true),visualAnalysis:bool('visualAnalysis',true),
      pipSize:choice(v.pipSize,['compact','roomy','large'],'compact'),pipGlow:clamp(v.pipGlow,0,1,.32),pipTrack:bool('pipTrack',false),
      pipCover:bool('pipCover',true),pipRemember:bool('pipRemember',true),islandAuto:bool('islandAuto',true),pipCorner:choice(v.pipCorner,['bottom-right','bottom-left','top-right','top-left'],'bottom-right'),
      pipRate:choice(v.pipRate,['15','24','30'],'24'),pipBackend:choice(v.pipBackend,['windows','browser'],'windows'),neuroEffects:bool('neuroEffects',true),surface:choice(v.surface,['graphite','ink','copper','glass'],'graphite'),density:Math.round(clamp(v.density,0,2,1)),radius:Math.round(clamp(v.radius,6,30,20)),boldFocus:bool('boldFocus',false),motion:bool('motion',!reduced),
      openOnStartup:bool('openOnStartup',true),startupPage:choice(v.startupPage,['home','listen','lyrics','library'],'home'),introEnabled:bool('introEnabled',true),introCorner:choice(v.introCorner,['bottom-right','bottom-left','top-right','top-left'],'bottom-right'),introDuration:clamp(v.introDuration,1200,5000,2400),introGlow:clamp(v.introGlow,.1,1,.7),introTrail:clamp(v.introTrail,.1,1,.6),symbol:choice(v.symbol,['star','spark','diamond','custom'],'star'),symbolData:png(v.symbolData),
      avatar:choice(v.avatar,['fluid','aura','particles','numbers'],'fluid'),aiName:str(v.aiName,30)||'Aura',personality:str(v.personality,800)||orbitText('Calma, curiosa e próxima. Fale em português brasileiro, com respostas curtas sobre música.'),
      aiPrimary:hex(v.aiPrimary,'#b4a2ff'),aiSecondary:hex(v.aiSecondary,'#ffa477'),aiMode:choice(v.aiMode,['demo','opencode'],'demo'),voiceMode:choice(v.voiceMode,['beeps','speech','silent','piper'],'beeps'),localVoice:str(v.localVoice,100),voiceURI:str(v.voiceURI,300),voiceRate:clamp(v.voiceRate,.5,2,1),voicePitch:clamp(v.voicePitch,0,2,1),voiceVolume:clamp(v.voiceVolume,0,1,.35),beepPitch:clamp(v.beepPitch,180,1400,520),
      revealType:choice(v.revealType,['track','album'],'track'),revealDuration:clamp(v.revealDuration,2000,8000,4500),revealSound:bool('revealSound',true),revealVolume:clamp(v.revealVolume,0,.8,.3),revealAuto:bool('revealAuto',true)};
  }
  function coverURL(value){
    if(typeof value!=='string')return FALLBACK;
    if(value===FALLBACK||png(value))return value;
    if(/^spotify:image:[a-f0-9]+$/i.test(value))return 'https://i.scdn.co/image/'+value.split(':')[2];
    try{const u=new URL(value);if((u.protocol==='https:'&&!u.username&&!u.password)||u.protocol==='blob:')return u.href;}catch(_){}
    return FALLBACK;
  }
  function time(ms){const n=Math.max(0,Math.floor((Number(ms)||0)/1000));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');}
  function durationLabel(ms){return ms<60000?Math.max(0,Math.floor(ms/1000))+' s':Math.floor(ms/60000)+' min '+Math.floor(ms/1000%60)+' s';}
  function safeRead(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback;}catch(_){return fallback;}}
  function safeWrite(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(_){return false;}}
  function trackInfo(s){return {id:str(s?.id||s?.uri,200),uri:str(s?.uri,200),title:str(s?.title)||orbitText('Sem título'),artist:str(s?.artist)||orbitText('Artista desconhecido'),album:str(s?.album)||orbitText('Sem álbum'),albumId:str(s?.albumId)||str(s?.album)+'|'+str(s?.artist),cover:coverURL(s?.cover),duration:clamp(s?.duration,0,21600000,0),heardMs:0,bins:{},mark:null};}
  function playbackCredit(previous,state,now,id){
    if(!previous?.playing)return 0;
    const elapsed=now-previous.now;
    if(elapsed<=0||elapsed>12000)return 0;
    if(previous.id!==id)return id&&elapsed<=2000?elapsed:0;
    const delta=(Number(state.progress)||0)-previous.progress;
    return delta>=0&&Math.abs(delta-elapsed)<=1600?Math.min(elapsed,delta):0;
  }
  class SessionTracker{
    constructor(saved=null){this.active=false;this.startedAt=null;this.tracks=new Map();this.prev=null;this.lastSummary=null;
      if(saved&&saved.active===true&&Array.isArray(saved.tracks)){this.active=true;this.startedAt=clamp(saved.startedAt,0,Date.now(),Date.now());for(const row of saved.tracks.slice(0,200)){const t=trackInfo(row);if(!t.id)continue;t.heardMs=clamp(row.heardMs,0,129600000,0);t.mark=Number.isFinite(row.mark)?clamp(row.mark,0,t.duration,0):null;for(const [k,v] of Object.entries(row.bins||{}).slice(0,1440)){if(/^\d{1,4}$/.test(k)&&Number(k)<1440)t.bins[k]=clamp(v,0,129600000,0);}this.tracks.set(t.id,t);}}
    }
    start(){if(!this.active){this.active=true;this.startedAt=Date.now();this.tracks.clear();this.prev=null;}return this;}
    sample(s,now=performance.now()){
      if(!this.active){this.prev=null;return;}
      const t=trackInfo(s);const old=this.prev;
      if(t.id&&!this.tracks.has(t.id)&&this.tracks.size<200)this.tracks.set(t.id,t);
      const current=this.tracks.get(t.id);if(current){for(const key of ['title','artist','album','albumId','cover','duration','uri'])current[key]=t[key];}
      const credit=playbackCredit(old,s,now,t.id);
      const previous=credit?this.tracks.get(old.id):null;
      if(previous){
        previous.heardMs+=credit;if(typeof OrbitActivity!=='undefined')OrbitActivity.add(credit);
        const bucket=Math.min(1439,Math.floor(old.progress/15000));
        previous.bins[bucket]=(previous.bins[bucket]||0)+credit;
      }
      this.prev={id:t.id,playing:Boolean(s?.playing),progress:clamp(s?.progress,0,21600000,0),now};
    }
    mark(id,position){const t=this.tracks.get(id);if(t)t.mark=clamp(position,0,Math.max(0,t.duration-30000),0);}
    summary(type='track'){
      const tracks=[...this.tracks.values()].filter(t=>t.heardMs>0).sort((a,b)=>b.heardMs-a.heardMs||a.id.localeCompare(b.id));
      const albums=new Map();for(const t of tracks){const id=t.albumId||t.album+'|'+t.artist;const a=albums.get(id)||{id,title:t.album,artist:t.artist,cover:t.cover,heardMs:0,track:t};a.heardMs+=t.heardMs;albums.set(id,a);}
      const album=[...albums.values()].sort((a,b)=>b.heardMs-a.heardMs||a.id.localeCompare(b.id))[0]||null;
      return {startedAt:this.startedAt,endedAt:Date.now(),type,totalMs:tracks.reduce((n,t)=>n+t.heardMs,0),count:tracks.length,tracks,album,winner:type==='album'?album?.track||null:tracks[0]||null};
    }
    finish(type='track'){this.lastSummary=this.summary(type);this.active=false;this.prev=null;return this.lastSummary;}
    serialize(){return {active:this.active,startedAt:this.startedAt,tracks:[...this.tracks.values()]};}
  }
  function excerpt(track){const duration=clamp(track?.duration,0,21600000,0),length=Math.min(30000,duration);let start=Number.isFinite(track?.mark)?track.mark:null;let reason=orbitText('Trecho marcado por você');
    if(start===null){const best=Object.entries(track?.bins||{}).sort((a,b)=>b[1]-a[1]||Number(a[0])-Number(b[0]))[0];start=best?Number(best[0])*15000:duration*.25;reason=best?orbitText('Parte com mais tempo acompanhado'):orbitText('Trecho sugerido');}
    return {start:clamp(start,0,Math.max(0,duration-length),0),length,reason};
  }
  const DEMO=()=>{const t={id:'demo:after-hours',uri:'demo:after-hours',title:orbitText('Depois da meia-noite'),artist:'ORBIT SESSIONS',album:'After Hours · Vol. 02',albumId:'demo:album',cover:FALLBACK,duration:228000,heardMs:463000,bins:{4:40000,5:80000,6:60000},mark:null};return {demo:true,type:'track',totalMs:1145000,count:7,tracks:[t],winner:t,album:{title:t.album,artist:t.artist,cover:FALLBACK,heardMs:780000,track:t}};};
  return {KEY,SESSION_KEY,FALLBACK,normalizeSettings,coverURL,time,durationLabel,safeRead,safeWrite,playbackCredit,SessionTracker,excerpt,DEMO,clamp,hex,str};
})();

/* Synthesized UI sounds and speech. No external sound assets. */
const OrbitSound=(()=>{
  class Sound{
    constructor(){this.context=null;this.nodes=new Set();this.timers=new Set();this.speech=null;this.cancelled=false;this.generation=0;}
    async unlock(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!this.context)this.context=new C();if(this.context.state==='suspended')await this.context.resume();return this.context;}
    tone(pitch=520,volume=.15,length=.06,delay=0){const c=this.context;if(!c||c.state!=='running')return;const osc=c.createOscillator(),g=c.createGain(),start=c.currentTime+delay;osc.type='sine';osc.frequency.setValueAtTime(pitch,start);osc.frequency.exponentialRampToValueAtTime(pitch*.75,start+length);g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(Math.max(.0001,volume),start+.008);g.gain.exponentialRampToValueAtTime(.0001,start+length);osc.connect(g);g.connect(c.destination);osc.start(start);osc.stop(start+length+.02);this.nodes.add(osc);osc.onended=()=>{this.nodes.delete(osc);g.disconnect();};}
    async drums(duration,volume){const run=this.generation;await this.unlock();const c=this.context;if(!c||this.cancelled||run!==this.generation||volume<=0)return;const count=18;for(let i=0;i<count;i++){const at=duration*(1-Math.pow(1-i/count,1.8));this.tone(i%4===0?88:145+22*(i%3),volume*(.15+.65*i/count),.1,at);const len=.07,buf=c.createBuffer(1,Math.ceil(c.sampleRate*len),c.sampleRate),data=buf.getChannelData(0);for(let k=0;k<data.length;k++)data[k]=(Math.random()*2-1)*(1-k/data.length);const src=c.createBufferSource(),g=c.createGain(),filter=c.createBiquadFilter();filter.type='highpass';filter.frequency.value=1100;src.buffer=buf;g.gain.value=volume*(.08+.2*i/count);src.connect(filter);filter.connect(g);g.connect(c.destination);this.nodes.add(src);src.start(c.currentTime+at);src.onended=()=>{this.nodes.delete(src);g.disconnect();filter.disconnect();};}}
    stop(){++this.generation;for(const n of this.nodes){try{n.stop();}catch(_){}}this.nodes.clear();for(const t of this.timers)clearTimeout(t);this.timers.clear();if(this.speech&&window.speechSynthesis)window.speechSynthesis.cancel();this.speech=null;}
    async dispose(){this.cancelled=true;this.stop();if(this.context){try{await this.context.close();}catch(_){}}this.context=null;}
  }
  return {Sound};
})();

/* Imported symbols are decoded to a small PNG; SVG source is never inserted into the page. */
const OrbitAssets=(()=>{
  const tags=new Set(['svg','g','path','circle','ellipse','rect','polygon','polyline','line','defs','linearGradient','radialGradient','stop','clipPath']);
  const attrs=new Set(['xmlns','viewBox','width','height','d','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity','fill-opacity','stroke-opacity','transform','cx','cy','r','rx','ry','x','y','x1','x2','y1','y2','points','offset','stop-color','stop-opacity','gradientUnits','gradientTransform','id','clip-path','fill-rule']);
  function sanitizeSVG(source){if(source.length>500000||/<!DOCTYPE|<!ENTITY/i.test(source))throw new Error(orbitText('SVG grande ou com conteúdo incompatível.'));const doc=new DOMParser().parseFromString(source,'image/svg+xml');if(doc.querySelector('parsererror')||doc.documentElement.localName!=='svg')throw new Error(orbitText('SVG inválido.'));
    for(const el of [...doc.querySelectorAll('*')]){if(!tags.has(el.localName)){el.remove();continue;}for(const a of [...el.attributes]){if(!attrs.has(a.name)||/[<>]/.test(a.value)||(/url\s*\(/i.test(a.value)&&!/^url\(#[\w-]+\)$/.test(a.value))||/(?:javascript:|data:|https?:|@import|expression\s*\()/i.test(a.value))el.removeAttribute(a.name);}}
    const root=doc.documentElement;root.setAttribute('xmlns','http://www.w3.org/2000/svg');root.setAttribute('width','512');root.setAttribute('height','512');if(!root.hasAttribute('viewBox'))root.setAttribute('viewBox','0 0 512 512');return new XMLSerializer().serializeToString(root);
  }
  function fileURL(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=()=>reject(new Error(orbitText('Não foi possível ler o arquivo.')));r.readAsDataURL(file);});}
  async function prepareSymbol(file){if(file.size>4000000)throw new Error(orbitText('Use uma imagem de até 4 MB.'));const svg=file.type==='image/svg+xml'||/\.svg$/i.test(file.name);if(!svg&&!/^image\/(png|jpeg|webp)$/.test(file.type))throw new Error(orbitText('Escolha PNG, JPG, WebP ou SVG.'));const src=svg?'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sanitizeSVG(await file.text())):await fileURL(file);return raster(src,true);}
  async function prepareCover(file){if(file.size>8000000||!/^image\/(png|jpeg|webp)$/.test(file.type))throw new Error(orbitText('Escolha uma capa PNG, JPG ou WebP de até 8 MB.'));return raster(await fileURL(file),false);}
  function raster(src,trim){return new Promise((resolve,reject)=>{const img=new Image(),timeout=setTimeout(()=>reject(new Error(orbitText('A imagem demorou para abrir.'))),6000);img.onload=()=>{clearTimeout(timeout);try{const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');if(!ctx)throw new Error(orbitText('Seu navegador não oferece preparação de imagem.'));const fit=Math.min(256/img.width,256/img.height);ctx.drawImage(img,(256-img.width*fit)/2,(256-img.height*fit)/2,img.width*fit,img.height*fit);let x=0,y=0,w=256,h=256;if(trim){const pixels=ctx.getImageData(0,0,256,256).data;let minX=256,minY=256,maxX=0,maxY=0;for(let j=0;j<256;j++)for(let i=0;i<256;i++)if(pixels[(j*256+i)*4+3]>20){minX=Math.min(minX,i);minY=Math.min(minY,j);maxX=Math.max(maxX,i);maxY=Math.max(maxY,j);}if(minX===256)throw new Error(orbitText('A imagem está transparente.'));x=minX;y=minY;w=maxX-minX+1;h=maxY-minY+1;}
      const out=document.createElement('canvas');out.width=out.height=192;const o=out.getContext('2d');const scale=(trim?148:192)/Math.max(w,h);o.drawImage(c,x,y,w,h,(192-w*scale)/2,(192-h*scale)/2,w*scale,h*scale);resolve(out.toDataURL('image/png'));}catch(e){reject(e);}};img.onerror=()=>{clearTimeout(timeout);reject(new Error(orbitText('Esse arquivo não pôde ser convertido.')));};img.src=src;});}
  async function prepareWallpaper(file){
    if(file.size>8000000||!/^image\/(png|jpeg|webp)$/.test(file.type)){
      throw new Error(orbitText('Escolha um fundo PNG, JPG ou WebP de até 8 MB.'));
    }
    const src=await fileURL(file),image=new Image();
    image.src=src;
    try{await image.decode();}
    catch{throw new Error(orbitText('Esse arquivo não pôde ser convertido.'));}
    const canvas=document.createElement('canvas');
    const scale=Math.min(1,1280/Math.max(image.naturalWidth,image.naturalHeight));
    canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
    const context=canvas.getContext('2d');
    if(!context)throw new Error(orbitText('Seu navegador não oferece preparação de imagem.'));
    context.drawImage(image,0,0,canvas.width,canvas.height);
    return canvas.toDataURL('image/webp',.80);
  }
  async function palette(src,fallback){return new Promise(resolve=>{const img=new Image();const timer=setTimeout(()=>resolve([fallback,'#a992e8','#ef9970']),1800);img.crossOrigin='anonymous';img.onload=()=>{clearTimeout(timer);try{const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');x.drawImage(img,0,0,24,24);const p=x.getImageData(0,0,24,24).data,bins=new Map();for(let i=0;i<p.length;i+=4){const r=Math.round(p[i]/48)*48,g=Math.round(p[i+1]/48)*48,b=Math.round(p[i+2]/48)*48;if(Math.max(r,g,b)-Math.min(r,g,b)<25||r+g+b<100)continue;const key=[r,g,b].map(n=>Math.min(255,n).toString(16).padStart(2,'0')).join('');bins.set(key,(bins.get(key)||0)+1);}const colors=[...bins].sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>'#'+x[0]);resolve(colors.length===3?colors:[fallback,'#a992e8','#ef9970']);}catch(_){resolve([fallback,'#a992e8','#ef9970']);}};img.onerror=()=>{clearTimeout(timer);resolve([fallback,'#a992e8','#ef9970']);};img.src=src;});}
  return {sanitizeSVG,prepareSymbol,prepareCover,prepareWallpaper,palette};
})();

/* Local companion client. Pairing token stays in memory. */
const OrbitConnection=(()=>{
  class ConnectionError extends Error {
    constructor(message,code,status) {
      super(message);
      this.code=code;
      this.status=status;
    }
  }

  class Client {
    constructor() {
      this.url='http://127.0.0.1:43821';
      this.requests=new Set();
      this.pairAttempt=0;
      this.token='';
      this.disposed=false;
      this.clearConnection();
    }

    clearConnection() {
      this.connected=false;
      this.ready=false;
      this.provider='';
      this.providerName=orbitText('IA');
      this.model='';
      this.piperReady=false;
    }

    async exchange(path,body,signal,token) {
      if(signal?.aborted||this.disposed)throw new DOMException(orbitText('Cancelado'),'AbortError');
      const abort=new AbortController();
      this.requests.add(abort);
      const onAbort=()=>abort.abort();
      signal?.addEventListener('abort',onAbort,{once:true});
      const duration={
        '/health':5500,'/chat':165000,'/setup/provider':1210000,
        '/setup/voices/install':715000,'/voices/download':150000
      }[path]||100000;
      const timeout=setTimeout(onAbort,duration);
      try {
        const response=await fetch(this.url+path,{
          method:body===undefined?'GET':'POST',
          headers:{Authorization:'Bearer '+token,...(body===undefined?{}:{'Content-Type':'application/json'})},
          body:body===undefined?undefined:JSON.stringify(body),
          signal:abort.signal,credentials:'omit',redirect:'error'
        });
        if(!response.ok) {
          const info=await response.json().catch(()=>null);
          const code=info?.code||(response.status===401?'INVALID_TOKEN':undefined);
          throw new ConnectionError(info?.error||orbitText('O Companion retornou HTTP ')+response.status+'.',code,response.status);
        }
        return path==='/speech'?await response.blob():await response.json();
      } catch(error) {
        if(signal?.aborted||this.disposed)throw new DOMException(orbitText('Cancelado'),'AbortError');
        if(abort.signal.aborted)throw new ConnectionError(orbitText('O Companion demorou demais para responder.'),'TIMEOUT');
        if(error instanceof TypeError)throw new ConnectionError(orbitText('O Companion ficou inacessível. Confira se Conectar-IA está aberto.'),'OFFLINE');
        if(error instanceof SyntaxError)throw new ConnectionError(orbitText('O Companion retornou uma resposta inválida.'),'INVALID_RESPONSE');
        throw error;
      } finally {
        clearTimeout(timeout);
        signal?.removeEventListener('abort',onAbort);
        this.requests.delete(abort);
      }
    }

    async request(path,body,signal) {
      if(signal?.aborted||this.disposed)throw new DOMException(orbitText('Cancelado'),'AbortError');
      if(!this.connected)await this.recover?.();
      const token=this.token;
      if(!this.connected||!token)throw new ConnectionError(orbitText('Conecte o Companion em Conexões ou abra Conectar-IA.'),'UNPAIRED');
      const selection=[this.provider,this.model];
      try {
        return await this.exchange(path,body,signal,token);
      } catch(error) {
        const rejected=error.code==='INVALID_TOKEN',offline=error.code==='OFFLINE';
        if((rejected||offline)&&this.token===token) {
          if(rejected)this.token='';
          this.clearConnection();
          this.onDisconnect?.(error);
        }
        if(!rejected)throw error;
        // Authentication is checked before the server reads or dispatches the operation.
        if(!this.connected)await this.recover?.();
        if(!this.connected||!this.token||this.token===token)throw error;
        if(path==='/chat'&&(selection[0]!==this.provider||selection[1]!==this.model)) {
          throw new ConnectionError(orbitText('A seleção da IA mudou. Confira Conexões e envie novamente.'),'PROVIDER_CHANGED',409);
        }
        return this.exchange(path,body,signal,this.token);
      }
    }

    async connect(value,signal) {
      const token=String(value||'').trim();
      if(!/^[A-Za-z0-9_-]{24,120}$/.test(token)) {
        throw new ConnectionError(orbitText('Cole o código de conexão mostrado no terminal.'),'INVALID_TOKEN');
      }
      const attempt=++this.pairAttempt;
      try {
        const info=await this.exchange('/health',undefined,signal,token);
        if(this.disposed||attempt!==this.pairAttempt)return null;
        if(info?.service!=='ORBIT')throw new ConnectionError(orbitText('A porta local não está respondendo como ORBIT.'),'INVALID_RESPONSE');
        this.token=token;
        this.connected=true;
        this.ready=info.ready===true||info.opencode===true;
        this.provider=info.provider||'';
        this.providerName=info.providerName||orbitText('IA');
        this.model=info.model||'';
        this.piperReady=info.piper===true;
        return info;
      } catch(error) {
        if(attempt===this.pairAttempt&&this.token===token) {
          if(error.code==='INVALID_TOKEN')this.token='';
          this.clearConnection();
          this.onDisconnect?.(error);
        }
        throw error;
      }
    }

    dispose() {
      this.disposed=true;
      for(const request of this.requests)request.abort();
      this.requests.clear();
      this.token='';
      this.clearConnection();
    }
  }
  return {Client,ConnectionError};
})();

/* One owned playback excerpt; no downloading, recording or bypassing Spotify. */
const OrbitSnippet=(()=>{
  class Player{
    constructor(adapter,onEnd=()=>{}){this.adapter=adapter;this.onEnd=onEnd;this.controller=null;this.timer=null;this.off=()=>{};this.track=null;this.generation=0;}
    async start(track,range){this.stop(false);const version=++this.generation;this.track=track;this.controller=new AbortController();const signal=this.controller.signal;
      try{await this.adapter.playItem(track,signal);if(signal.aborted||version!==this.generation)return;await this.adapter.seek(range.start);if(signal.aborted||version!==this.generation)return;await this.adapter.play();if(signal.aborted||version!==this.generation)return;
        const end=range.start+range.length;
        this.off=this.adapter.subscribe(state=>{if(state.id!==track.id){this.stop(false);return;}if(state.progress>=end)this.stop(true);});
        this.timer=setTimeout(()=>this.stop(true),range.length);return true;
      }catch(e){if(!signal.aborted){this.stop(false);throw e;}}
    }
    stop(pause=true){const owned=this.track;++this.generation;this.controller?.abort();this.controller=null;clearTimeout(this.timer);this.timer=null;this.off();this.off=()=>{};this.track=null;if(owned&&pause&&this.adapter.getState().id===owned.id)Promise.resolve(this.adapter.pause()).catch(()=>{});if(owned)this.onEnd();}
  }
  return {Player};
})();

/* Catalog adapter: only Spotify-owned API routes receive the session's Cosmos headers. */
const OrbitMusic=(()=>{
  'use strict';
  const C=OrbitCore,RECENT_KEY='orbit:viewed:v1',RECENT_LIMIT=200,LIKED='spotify:collection:tracks',KINDS=['playlist','album','artist','track'];
  const uriKind=uri=>uri===LIKED?'playlist':/^spotify:(playlist|album|artist|track):[a-z0-9]+$/i.exec(uri||'')?.[1]||(/^spotify:local:/.test(uri||'')?'track':'');
  function image(raw){const value=typeof raw==='string'?raw:raw?.url||raw?.sources?.[0]?.url;const safe=C.coverURL(value);return safe===C.FALLBACK?'':safe;}
  function normalize(raw,kind='',parent={}){
    const uid=C.str(raw?.uid||raw?.track?.uid||raw?.item?.uid,160),position=raw?.position;
    const wrapped=raw?.track||raw?.item||raw?.entity||raw;raw=wrapped?.data||wrapped;if(!raw||typeof raw!=='object')return null;
    const uri=C.str(raw.uri||raw._uri||wrapped?._uri||wrapped?.uri||kind&&typeof raw.id==='string'&&'spotify:'+kind+':'+raw.id,300),type=uriKind(uri)||(/^local:/.test(uri)?(kind||raw.kind||'track'):'');if(!type||kind&&type!==kind)return null;
    const artistList=raw.artists?.items||raw.artists;
    const album=raw.albumOfTrack||raw.album;
    const artists=Array.isArray(artistList)?artistList.map(a=>C.str(a?.name||a?.profile?.name,100)).filter(Boolean).join(', '):C.str(raw.artist);
    const cover=image(raw.images?.[0])||image(raw.images?.items?.[0])||image(album?.images?.[0])||image(album?.coverArt?.sources?.[0])||image(raw.coverArt?.sources?.[0])||image(raw.visuals?.avatarImage?.sources?.[0])||image(raw.cover)||image(parent.cover);
    const duration=Number(raw.duration_ms??raw.duration?.milliseconds??raw.trackDuration?.totalMilliseconds??raw.duration)||0;
    return {uri,id:uri,uid,position,kind:type,title:C.str(raw.title||raw.name||raw.profile?.name,200)||orbitText('Sem título'),artist:artists,album:C.str(album?.name||album,200)||C.str(parent.title,200),albumId:C.str(album?.uri||raw.albumId,300)||parent.uri||'',cover,
      subtitle:artists||C.str(raw.owner?.display_name||raw.owner?.displayName||raw.owner?.name||raw.subtitle,120)||({playlist:'Playlist',album:orbitText('Álbum'),artist:orbitText('Artista'),track:orbitText('Música')})[type],duration:C.clamp(duration,0,21600000,0),playable:raw.playable!==false&&raw.is_playable!==false&&raw.isPlayable!==false&&raw.playability?.playable!==false};
  }
  function recent(){const raw=C.safeRead(RECENT_KEY,[]);return Array.isArray(raw)?raw.slice(0,RECENT_LIMIT).map(x=>normalize(x)).filter(x=>x&&['playlist','album'].includes(x.kind)):[];}
  function remember(item){if(!item||!['playlist','album'].includes(item.kind))return;const normalized=normalize(item);if(normalized)C.safeWrite(RECENT_KEY,[normalized,...recent().filter(x=>x.uri!==item.uri)].slice(0,RECENT_LIMIT));}
  function flatten(rows,depth=0){if(!Array.isArray(rows)||depth>8)return [];const result=[];for(const row of rows.slice(0,1000)){if(row?.type==='folder'||/^spotify:folder:/.test(row?.uri||''))result.push(...flatten(row.items,depth+1));else result.push(row);}return result.slice(0,1000);}
  const unique=items=>[...new Map(items.filter(Boolean).map(item=>[item.uri,item])).values()];
  const sectionUri=uri=>typeof uri==='string'&&/^spotify:section:[a-z0-9]+$/i.test(uri);
  function homeEntity(wrapper,fallbackUri){
    const data=wrapper?.data||wrapper;
    if(!data||['NotFound','UnknownType'].includes(data.__typename))return null;
    const typed=data.typedEntity?.data;
    const uri=data.uri||wrapper?._uri||typed?.uri||fallbackUri;
    const identity=data.identityTrait;
    const visual=data.visualIdentityTrait?.squareCoverImage?.image?.data?.sources;
    const name=data.name||typed?.name||data.profile?.name||data.title?.transformedLabel||identity?.name;
    const cover=data.images?.items?.[0]||data.coverArt?.sources?.[0]||data.visuals?.avatarImage?.sources?.[0]||visual?.[0]||typed?.images?.items?.[0];
    if(!name&&uri!==LIKED)return null;
    return normalize({uri,name:name||orbitText('Músicas curtidas'),cover,owner:data.ownerV2?.data||typed?.ownerV2?.data,
      artists:data.artists?.items||typed?.artists?.items||identity?.contributors?.items,playable:data.playability?.playable});
  }
  function homeSection(raw){
    const list=raw?.sectionItems;
    if(!Array.isArray(list?.items))return null;
    const heading=raw.data||{};
    const title=C.str(heading.title?.transformedLabel||heading.title?.translatedBaseText||heading.title?.text||heading.title,150).trim();
    const type=heading.__typename;
    const layout=type==='HomeRecentlyPlayedSectionData'?'recent':type==='HomeShortsSectionData'?'shortcuts':'shelf';
    const items=unique(list.items.flatMap(item=>{
      const content=item?.content;
      const children=content?.data?.items?.items;
      return Array.isArray(children)?children.map(child=>homeEntity(child?.entity,child?.uri)):[homeEntity(content,item?.uri)];
    }));
    const offset=list.pagingInfo?.nextOffset;
    return {uri:sectionUri(raw.uri)?raw.uri:'',title,layout,items,nextOffset:Number.isInteger(offset)&&offset>0?offset:null};
  }
  function homeFeed(response){
    const root=response?.data||response;
    const sections=root?.home?.sectionContainer?.sections?.items;
    if(!Array.isArray(sections))return null;
    return sections.map(homeSection).filter(section=>section&&(section.items.length||section.nextOffset));
  }
  function spotifyPath(uri){
    const kind=uriKind(uri);
    if(uri===LIKED)return '/collection/tracks';
    if(sectionUri(uri))return '/section/'+uri.split(':')[2];
    return kind&&/^spotify:[^:]+:[a-z0-9]+$/i.test(uri)?'/'+kind+'/'+uri.split(':')[2]:'';
  }
  function nativeHome(location){
    if(location&&location.pathname!=='/'&&location.pathname!=='/home')return [];
    const root=typeof document!=='undefined'&&document.querySelector('.Root__main-view');
    if(!root)return [];
    const sections=[];
    for(const section of root.querySelectorAll('section')){
      const heading=section.querySelector('h2');
      const title=C.str(heading?.textContent,150).trim();
      if(!title||heading.closest('section')!==section)continue;
      const items=unique([...section.querySelectorAll('a[href]')].flatMap(link=>{
        if(link.closest('section')!==section)return [];
        const href=link.getAttribute('href')||'';
        const match=/^(?:https:\/\/open\.spotify\.com)?\/(playlist|album|artist|track)\/([a-z0-9]+)(?:[?#].*)?$/i.exec(href);
        const uri=match?'spotify:'+match[1]+':'+match[2]:/^\/collection\/tracks(?:[?#].*)?$/.test(href)?LIKED:'';
        if(!uri)return [];
        const card=link.closest('[data-testid="card"],[data-testid="grid-item"]');
        const image=(card||link).querySelector('img');
        const name=(link.textContent||link.getAttribute('aria-label')||image?.alt||'').trim();
        return name?[normalize({uri,name,cover:image?.getAttribute('src')})]:[];
      }));
      if(items.length)sections.push({uri:'',title,layout:'shelf',items,nextOffset:null});
    }
    return sections;
  }
  function createSpotify(s){
    const queueContext=uri=>['playlist','album'].includes(uriKind(uri));
    const cache=new Map(),pending=new Map(),cancellations=new Set(),cooldowns=new Map();
    let disposed=false;
    const status=error=>Number(error?.response?.status||error?.error?.status||error?.body?.error?.status||
      error?.extensions?.statusCode||error?.extensions?.status||error?.status||error?.code)||0;
    const isLimited=error=>status(error)===429||
      ['RATE_LIMITED','RATE_LIMIT_EXCEEDED','TOO_MANY_REQUESTS'].includes(error?.extensions?.code);
    const payloadOf=reply=>reply?.body??reply;

    function limitError(retryAt){
      return Object.assign(new Error(orbitText('O Spotify limitou estas consultas. Confira a busca no Spotify ou tente novamente depois.')),
        {status:429,retryAt});
    }

    function rememberLimit(scope,error){
      const headers=error?.headers||error?.response?.headers||error?.extensions?.headers;
      const value=headers?.get?.('Retry-After')??headers?.['retry-after']??headers?.['Retry-After'];
      const text=String(value??'').trim();
      const seconds=/^\d+(?:\.\d+)?$/.test(text)?Number(text):NaN;
      const now=Date.now();
      const date=Number.isFinite(seconds)?now+seconds*1000:Date.parse(text);
      const retryAt=Math.max(cooldowns.get(scope)||0,Number.isFinite(date)?Math.max(now+1000,date):now+60000);
      cooldowns.set(scope,retryAt);
      return limitError(retryAt);
    }

    async function readSpotify(scope,request){
      if(disposed)throw new Error(orbitText('ORBIT fechado.'));
      const until=cooldowns.get(scope)||0;
      if(Date.now()<until)throw limitError(until);
      try{
        const response=await request();
        const payload=payloadOf(response);
        const errors=Array.isArray(payload?.errors)?payload.errors:[];
        const limited=errors.find(isLimited);
        if(isLimited(response)||isLimited(payload)||limited){
          throw limited?{...limited,headers:response?.headers??limited.extensions?.headers}:response;
        }
        if(status(response)>=400)throw response;
        if(status(payload)>=400)throw payload;
        return response;
      }catch(error){
        if(isLimited(error))throw rememberLimit(scope,error);
        throw error;
      }
    }

    function failure(error){
      if(error?.retryAt)return error;
      if(isLimited(error))return limitError(Date.now()+60000);
      if([401,403].includes(status(error)))return new Error(orbitText('O Spotify recusou esta consulta. Use “Abrir no Spotify” ou tente novamente após reiniciar o app.'));
      return new Error(orbitText('Não foi possível carregar os dados do Spotify. Confira sua conexão e tente novamente.'));
    }

    async function cached(key,task){
      if(disposed)throw new Error(orbitText('ORBIT fechado.'));
      const saved=cache.get(key);
      if(saved&&Date.now()-saved.at<60000)return saved.value;
      if(pending.has(key))return pending.get(key);
      const operation=(async()=>{
        let timer,cancel;
        try{
          const value=await Promise.race([
            Promise.resolve().then(()=>{
              if(disposed)throw new Error(orbitText('ORBIT fechado.'));
              return task();
            }),
            new Promise((_,reject)=>{
              cancel=()=>reject(new Error(orbitText('ORBIT fechado.')));
              cancellations.add(cancel);
              timer=setTimeout(()=>reject(new Error('timeout')),12000);
            })
          ]);
          if(disposed)throw new Error(orbitText('ORBIT fechado.'));
          cache.set(key,{at:Date.now(),value});
          if(cache.size>24)cache.delete(cache.keys().next().value);
          return value;
        }catch(error){
          if(disposed)throw new Error(orbitText('ORBIT fechado.'));
          throw failure(error);
        }finally{
          clearTimeout(timer);cancellations.delete(cancel);pending.delete(key);
        }
      })();
      pending.set(key,operation);
      return operation;
    }

    async function web(path){
      if(!/^\/(me\/playlists|me\/albums|me\/tracks|search|albums\/[a-z0-9]+(?:\/tracks)?|artists\/[a-z0-9]+\/albums|playlists\/[a-z0-9]+(?:\/items)?|tracks\/[a-z0-9]+|artists\/[a-z0-9]+)(?:\?|$)/i.test(path))throw new Error(orbitText('Consulta não permitida.'));
      if(typeof s.CosmosAsync?.get!=='function')throw new Error(orbitText('Spotify API indisponível.'));
      return payloadOf(await readSpotify('web',()=>s.CosmosAsync.get('https://api.spotify.com/v1'+path)));
    }
    const size=50,offsetOf=n=>Math.floor(C.clamp(n,0,100000,0));
    function page(data,kind,parent={},offset=0,limit=size){const rows=Array.isArray(data?.items)?data.items:[],items=rows.map((x,index)=>{const item=normalize(x,kind,parent);if(item&&parent.uri&&kind==='track')item.position=offset+index;return item;}).filter(Boolean);const total=Number(data?.totalLength??data?.total),more=Number.isFinite(total)?offset+rows.length<total:Boolean(data?.next)||rows.length>=limit;return {items,total:Number.isFinite(total)?total:null,nextOffset:more&&rows.length?offset+rows.length:null};}
    function homeVariables(){
      return {
        timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC',sp_t:'',facet:'',
        homeEndUserIntegration:'INTEGRATION_WEB_PLAYER',includeHomeChapterVideoCards:false,includeEpisodeContentRatingsV2:true,sectionItemsLimit:10
      };
    }
    async function feed(){
      const gql=s.GraphQL;
      if(gql?.Definitions?.home&&typeof gql.Request==='function'){
        try{
          const sections=await cached('home-feed',async()=>{
            const response=payloadOf(await readSpotify('home',()=>gql.Request(gql.Definitions.home,homeVariables())));
            const feed=homeFeed(response);
            if(!feed)throw new Error('home shape');
            return feed;
          });
          if(sections.length)return {sections,source:'spotify'};
        }catch(error){
          const sections=nativeHome(s.Platform?.History?.location);
          if(sections.length)return {sections,source:'desktop'};
          throw error;
        }
      }
      const sections=nativeHome(s.Platform?.History?.location);
      return {sections,source:sections.length?'desktop':''};
    }
    async function feedMore(uri,offset){
      const gql=s.GraphQL;
      if(!sectionUri(uri)||!Number.isInteger(offset)||offset<1||offset>10000||!gql?.Definitions?.homeSection||typeof gql.Request!=='function')return null;
      return cached('home:'+uri+':'+offset,async()=>{
        const response=payloadOf(await readSpotify('home',()=>gql.Request(gql.Definitions.homeSection,{...homeVariables(),uri,offset,limit:10})));
        const root=response?.data||response;
        const sections=root?.homeSections?.sections;
        const raw=(Array.isArray(sections)?sections:sections?.items)?.[0]||root?.homeSection;
        const result=homeSection(raw);
        if(result&&result.nextOffset<=offset)result.nextOffset=null;
        return result;
      });
    }
    let queuePending=false,playGeneration=0,selectedInCollection=null;
    async function enqueue(items){
      if(queuePending)throw new Error(orbitText('A fila já está sendo atualizada.'));
      const enqueueNative=typeof s.addToQueue==='function'?s.addToQueue.bind(s):
        s.Platform?.PlayerAPI?.addToQueue?.bind(s.Platform.PlayerAPI);
      if(!enqueueNative)throw new Error(orbitText('A fila do Spotify não está disponível neste cliente.'));
      const queued=new Set((s.Queue?.nextTracks||[]).filter(track=>track.provider==='queue')
        .map(track=>track.contextTrack?.uri||track.uri));
      const current=s.Player?.data?.item?.uri;
      const uris=[...new Set(items.map(item=>item?.uri).filter(uri=>/^spotify:track:[a-z0-9]+$/i.test(uri||'')))]
        .filter(uri=>uri!==current&&!queued.has(uri)).slice(0,4);
      if(!uris.length)return [];
      queuePending=true;
      try{
        await enqueueNative(uris.map(uri=>({uri})));
        return uris;
      }catch{
        throw new Error(orbitText('O Spotify não confirmou a atualização da fila. Confira a fila e o dispositivo ativo.'));
      }finally{queuePending=false;}
    }
    async function addPlaylistItems(id,uris){
      if(!/^[a-z0-9]+$/i.test(id)||!uris.length||!uris.every(uri=>/^spotify:track:[a-z0-9]+$/i.test(uri)))throw new Error(orbitText('Faixa ou playlist inválida.'));
      const reply=await readSpotify('web',()=>s.CosmosAsync.post('https://api.spotify.com/v1/playlists/'+id+'/items',{uris}));
      if(!payloadOf(reply)?.snapshot_id)throw new Error(orbitText('O Spotify não confirmou as faixas adicionadas'));
      cache.clear();
    }
    async function savePlaylist(tracks,draft,onDraft,{name,allowEmpty=false}={}){
      const cosmos=s.CosmosAsync;
      if(disposed||typeof cosmos?.post!=='function')throw new Error(orbitText('Este cliente do Spotify não disponibiliza criação de playlists.'));
      const base='https://api.spotify.com/v1';
      const uris=[...new Set(tracks.map(row=>row.uri).filter(uri=>/^spotify:track:[a-z0-9]+$/i.test(uri)))].slice(0,72);
      if(!draft&&!uris.length&&!allowEmpty)throw new Error(orbitText('Descubra pelo menos uma faixa para salvar.'));
      let current=draft,missing=uris;
      try{
        if(!current){
          const created=payloadOf(await readSpotify('web',()=>cosmos.post(base+'/me/playlists',{name:C.str(name,100).trim()||orbitText('Descobertas do ORBIT'),public:false})));
          const id=created?.id||/^spotify:playlist:([a-z0-9]+)$/i.exec(created?.uri||'')?.[1];
          if(typeof id!=='string'||!/^[a-z0-9]+$/i.test(id))throw new Error(orbitText('Criação não confirmada'));
          current={id,uris};
          onDraft(current);
        }else{
          const already=new Set();
          for(let offset=0;offset<400;offset+=50){
            const data=await web('/playlists/'+current.id+'/items?limit=50&offset='+offset);
            if(!Array.isArray(data?.items))throw new Error(orbitText('Não foi possível conferir a playlist criada'));
            for(const row of data.items){
              const track=row?.item||row?.track;
              if(track?.uri)already.add(track.uri);
            }
            if(!data.next&&data.items.length<50)break;
            if(offset===350)throw new Error(orbitText('Playlist excede o limite de conferência'));
          }
          missing=current.uris.filter(uri=>!already.has(uri));
        }
        if(disposed)throw new Error(orbitText('ORBIT fechado.'));
        if(missing.length){
          await addPlaylistItems(current.id,missing);
        }
        cache.clear();
        return current;
      }catch(error){
        if(isLimited(error)&&!error?.retryAt)rememberLimit('web',error);
        throw new Error(current?orbitText('A playlist foi criada. Use “Concluir playlist privada” para conferir e incluir as faixas pendentes.'):
          orbitText('O Spotify não confirmou a criação. Confira sua biblioteca e as permissões do cliente.'));
      }
    }
    const searchTypes=['track','playlist','album','artist'];
    const searchNames={track:['tracksV2','tracks'],playlist:['playlistsV2','playlists'],album:['albumsV2','albums'],artist:['artistsV2','artists']};
    const searchLimit=10;
    function searchSections(payload,types,offset,native){
      const groups=new Map();
      for(const kind of types){
        const keys=native?searchNames[kind]:[kind+'s'];
        const section=keys.map(name=>payload?.[name]).find(entry=>Array.isArray(entry?.items));
        if(!section)continue;
        const rows=section.items,items=unique(rows.map(item=>normalize(item,kind)));
        if(rows.some(Boolean)&&!items.length)continue;
        const total=section.totalCount??section.total??null;
        if(!rows.length&&total>offset)continue;
        const step=native?searchLimit:rows.length;
        const more=Number.isFinite(total)?offset+step<total:Boolean(section.next)||rows.length>=searchLimit;
        groups.set(kind,{kind,items,total,nextOffset:rows.length&&more?offset+step:null});
      }
      return groups;
    }

    async function searchNative(query,offset,definitions){
      const gql=s.GraphQL;
      const variables={
        searchTerm:query,offset,limit:searchLimit,numberOfTopResults:5,includeAudiobooks:false,
        includeArtistHasConcertsField:false,includePreReleases:false,includeAlbumPreReleases:false,
        includeEpisodeContentRatingsV2:true,includeLocalConcertsField:false,includeAuthors:false
      };
      return cached('native-search:'+offset+':'+query,async()=>{
        for(const definition of definitions){
          let timer,timedOut=false;
          try{
            const response=await Promise.race([
              readSpotify('search',()=>gql.Request(definition,variables)),
              new Promise((_,reject)=>{
                timer=setTimeout(()=>{timedOut=true;reject(new Error(orbitText('Busca interna demorou.')));},2600);
              })
            ]);
            const payload=payloadOf(response);
            const data=payload?.data??payload;
            const groups=searchSections(data?.searchV2??data?.search,searchTypes,offset,true);
            if(groups.size)return groups;
          }catch(error){
            if(isLimited(error)||disposed)throw error;
            if(timedOut)break;
          }finally{clearTimeout(timer);}
        }
        throw new Error(orbitText('Busca interna indisponível.'));
      });
    }

    async function search(query,{type='all',offset=0}={}){
      query=C.str(query,200).trim().replace(/\s+/g,' ');
      if(!query)return {groups:[],nextOffset:null};
      offset=Math.min(1000,offsetOf(offset));
      const types=searchTypes.includes(type)?[type]:searchTypes;
      let uri=query;
      if(/^https:\/\/open\.spotify\.com\//i.test(query)){
        const path=new URL(query).pathname;
        uri='spotify:'+path.replace(/^\/(?:intl-[a-z-]+\/)?/i,'').replace(/\/$/,'').replace('/',':');
      }
      const exact=uriKind(uri);
      if(exact&&uri!==LIKED&&!uri.startsWith('spotify:local:')){
        if(offset||!types.includes(exact))return {groups:[],nextOffset:null};
        return cached('exact:'+uri,async()=>{
          const item=normalize(await web('/'+exact+'s/'+uri.split(':')[2]),exact);
          return {groups:[{kind:exact,items:item?[item]:[]}],nextOffset:null};
        });
      }
      return cached('search:'+type+':'+offset+':'+query.toLocaleLowerCase(OrbitLocale.locale),async()=>{
        const gql=s.GraphQL,defs=gql?.Definitions;
        const definitions=[...new Set([defs?.searchDesktop,defs?.search,defs?.searchTracks].filter(Boolean))];
        let sections=new Map(),issue=null;
        if(definitions.length&&typeof gql?.Request==='function'){
          try{
            const groups=await searchNative(query,offset,definitions);
            sections=new Map(types.filter(kind=>groups.has(kind)).map(kind=>[kind,groups.get(kind)]));
          }catch(error){
            if(isLimited(error)||disposed)throw error;
          }
        }
        const missing=types.filter(kind=>!sections.has(kind));
        if(missing.length){
          try{
            const data=await web('/search?q='+encodeURIComponent(query)+'&type='+missing.join(',')+'&limit='+searchLimit+'&offset='+offset);
            const groups=searchSections(data?.data??data,missing,offset,false);
            if(!groups.size)throw new Error(orbitText('Formato de busca inválido.'));
            for(const [kind,section] of groups)sections.set(kind,section);
          }catch(error){
            if(!sections.size)throw error;
            issue=error?.retryAt?{retryAt:error.retryAt}:{};
          }
        }
        const groups=types.map(kind=>sections.get(kind)||{kind,items:[],total:null,nextOffset:null});
        const nextOffset=Math.min(...groups.map(group=>group.nextOffset??Infinity));
        return {groups,nextOffset:nextOffset<=1000?nextOffset:null,...(issue?{issue}:{})};
      });
    }

    // If Spotify restarted a track without a queue, use the next row of an open collection.
    function followingInCollection(uri,contextUri){
      const selected=selectedInCollection;
      if(!selected||selected.track.uri!==uri||contextUri&&contextUri!==selected.source&&contextUri!==uri)return null;
      const rows=[...cache.values()].flatMap(({value})=>value?.entity?.uri===selected.source?value.items:[]);
      const position=selected.track.position??rows.find(row=>row.uri===uri)?.position;
      if(!Number.isInteger(position))return null;
      const item=rows.filter(row=>row.kind==='track'&&row.playable&&row.uri!==uri&&row.position>position)
        .sort((a,b)=>a.position-b.position)[0];
      return item?{item,source:selected.source}:null;
    }

    function searchLocal(query,type){
      const fold=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase('pt-BR');
      const words=fold(query).trim().split(/\s+/).filter(Boolean);
      if(!words.length)return [];
      const items=recent();
      for(const {value} of cache.values()){
        if(value instanceof Map){
          for(const group of value.values())items.push(...group.items);
        }else if(Array.isArray(value)){
          for(const section of value)if(Array.isArray(section?.items))items.push(...section.items);
        }else if(Array.isArray(value?.groups)){
          for(const group of value.groups)items.push(...group.items);
        }else if(Array.isArray(value?.items))items.push(...value.items);
      }
      const matches=unique(items).filter(item=>{
        if(type!=='all'&&item.kind!==type)return false;
        const label=fold([item.title,item.artist,item.album,item.subtitle].join(' '));
        return words.every(word=>label.includes(word));
      });
      return searchTypes.map(kind=>({kind,items:matches.filter(item=>item.kind===kind).slice(0,10)}));
    }

    let playPending=Promise.resolve();
    return {
      addPlaylistItems:typeof s.CosmosAsync?.post==='function'?addPlaylistItems:null,savePlaylist:typeof s.CosmosAsync?.post==='function'?savePlaylist:null,enqueue,feed,feedMore,recent,remember,clearRecent(){C.safeWrite(RECENT_KEY,[]);},
      async library({kind='playlist',offset=0}={}){offset=offsetOf(offset);return cached('library:'+kind+':'+offset,async()=>{if(kind==='album'){const data=await web('/me/albums?limit=50&offset='+offset);return page({...data,items:(data.items||[]).map(x=>x.album)},'album',{},offset);}
        if(s.Platform?.RootlistAPI?.getContents){try{const data=await readSpotify('rootlist',()=>s.Platform.RootlistAPI.getContents({flatten:true,limit:100,offset}));if(!Array.isArray(data?.items))throw new Error('shape');const rows=flatten(data.items);const result=page({...data,items:rows},'playlist',{},offset,100);return result;}catch(error){if(isLimited(error))throw error;}}
        return page(await web('/me/playlists?limit=50&offset='+offset),'playlist',{},offset);
      });},
      search,searchLocal,followingInCollection,
      async contents(item,{offset=0}={}){const normalized=normalize(item);if(!normalized||!['playlist','album','artist'].includes(normalized.kind))throw new Error(orbitText('Coleção inválida.'));offset=offsetOf(offset);const id=normalized.uri.split(':')[2];return cached('contents:'+normalized.uri+':'+offset,async()=>{
        if(normalized.uri===LIKED){
          if(s.Platform?.LibraryAPI?.getTracks){try{
            const data=await readSpotify('liked',()=>s.Platform.LibraryAPI.getTracks({offset,limit:size}));
            if(Array.isArray(data?.items))return {...page(data,'track',normalized,offset),entity:normalized};
          }catch(error){if(isLimited(error))throw error;}}
          return {...page(await web('/me/tracks?limit=50&offset='+offset),'track',normalized,offset),entity:normalized};
        }
        if(normalized.kind==='artist'){const data=await web('/artists/'+id+'/albums?limit=50&offset='+offset);return {...page(data,'album',normalized,offset),entity:normalized};}
        if(normalized.kind==='playlist'&&s.Platform?.PlaylistAPI?.getContents){try{const data=await readSpotify('playlist',()=>s.Platform.PlaylistAPI.getContents(normalized.uri,{offset,limit:100}));if(!Array.isArray(data?.items))throw new Error('shape');return {...page(data,'track',normalized,offset,100),entity:normalized};}catch(error){if(isLimited(error))throw error;}}
        const path=normalized.kind==='playlist'?'/playlists/'+id+'/items?limit=50&offset=':'/albums/'+id+'/tracks?limit=50&offset=';return {...page(await web(path+offset),'track',normalized,offset),entity:normalized};
      });},
      play(item,context){
        const generation=++playGeneration;
        const play=playPending.then(async()=>{
        if(disposed||generation!==playGeneration)return;
        const entity=normalize(item);
        if(!entity||!entity.playable)throw new Error(orbitText('Esta música não está disponível para reprodução.'));
        const player=s.Player,source=context?.uri;
        const active=()=>player.origin?._state?.item||player.data?.item;
        selectedInCollection=entity.kind==='track'&&queueContext(source)?{track:entity,source}:null;
        if(entity.kind!=='track'||!queueContext(source)||source===LIKED){
          return player.playUri(entity.uri);
        }
        const start={trackUri:entity.uri};
        if(Number.isInteger(entity.position)&&entity.position>=0)start.index=entity.position;
        if(entity.uid)start.trackUid=entity.uid;
        // The playable URI is the selected row. The collection only supplies context.
        const previous=active()?.uri;
        try{
          const reply=await player.playUri(entity.uri,{contextURI:source,...start},{skipTo:start});
          if(reply===false||status(reply)>=400)throw Object.assign(new Error('Playback rejected'),{status:status(reply)});
        }catch(error){
          if(disposed||generation!==playGeneration||status(error)===429)throw error;
          return player.playUri(entity.uri);
        }
        if(active()?.uri===previous&&previous!==entity.uri&&player.addEventListener&&player.removeEventListener){
          await new Promise(resolve=>{
            const done=()=>{clearTimeout(timer);player.removeEventListener('songchange',done);cancellations.delete(done);resolve();};
            const timer=setTimeout(done,900);
            cancellations.add(done);
            player.addEventListener('songchange',done);
          });
        }
        const current=active()?.uri;
        if(!disposed&&generation===playGeneration&&current&&current!==entity.uri)await player.playUri(entity.uri);
        });
        playPending=play.catch(()=>{});
        return play;
      },
      invalidate(){cache.clear();},dispose(){disposed=true;cache.clear();for(const cancel of cancellations)cancel();cancellations.clear();}
    };
  }
  return {normalize,uriKind,spotifyPath,createSpotify,recent,remember};
})();

/* Music navigation. Remote metadata is always inserted as text, never as markup. */
const OrbitLibrary=(()=>{
  'use strict';
  const C=OrbitCore,labels={track:orbitText('Músicas'),playlist:orbitText('Playlists'),album:orbitText('Álbuns'),artist:orbitText('Artistas')};
  function mount(app,service,{navigate,notify,signal,demo,onImport,onNative}){
    const $=s=>app.querySelector(s),make=(tag,cls,value)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(value!==undefined)node.textContent=value;return node;};
    let lastPlaybackId='',currentPlayback={},creating=false,adding=false,disposed=false,run=0,current='home',query='',type='all',kind='playlist',next=null,collection=null,libraryItems=[],searchGroups=[],detailItems=[],debounce=null;const history=[];
    const homeBatch=12,visitBatch=9;
    const homeState={playlists:[],playlistLimit:homeBatch,next:null,visitLimit:visitBatch,loading:false,loaded:false};
    const expandedShelves=new Map();
    const combine=(previous,incoming)=>[...new Map([...previous,...incoming].map(item=>[item.uri,item])).values()];
    const isCurrent=id=>!disposed&&id===run;
    const listen=(node,event,fn)=>node.addEventListener(event,fn,{signal});
    function art(item,cls='collection-art'){const box=make('span',cls);if(item.cover){const img=make('img');img.src=C.coverURL(item.cover);img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=()=>{img.remove();box.textContent='♫';};box.append(img);}else{box.textContent='♫';box.setAttribute('aria-hidden','true');}if(item.kind==='artist')box.classList.add('artist-art');return box;}
    function empty(target,title,body,action){target.removeAttribute('aria-busy');target.replaceChildren();const box=make('div','empty-state');box.append(make('h3','',title),make('p','',body));if(action){const b=make('button','chip',action.label);b.dataset.library=action.cmd;box.append(b);}target.append(box);}
    function loading(target){target.replaceChildren(make('p','load-state',orbitText('Carregando…')));target.setAttribute('aria-busy','true');}
    function error(target,e){target.removeAttribute('aria-busy');empty(target,orbitText('Não foi possível carregar'),e.message||orbitText('Tente novamente.'),{cmd:'retry',label:orbitText('Tentar novamente')});if(onNative){const b=make('button','text-button',orbitText('Abrir no Spotify'));b.dataset.library='native';target.firstChild.append(b);}}
    function cards(target,items){target.replaceChildren();const grid=make('div','collection-grid');items.forEach(item=>{const card=make('button','collection-card');card._orbitEntity=item;card.dataset.library=item.kind==='track'?'play':'open';card.disabled=item.kind==='track'&&!item.playable;card.append(art(item));const title=make('b','',item.title);title.title=item.title;card.append(title,make('span','collection-subtitle',item.subtitle));card.setAttribute('aria-label',(item.kind==='track'?orbitText('Tocar '):orbitText('Abrir '))+item.title);grid.append(card);});target.append(grid);target.removeAttribute('aria-busy');}
    function tracks(target,items,offset=0){target.replaceChildren();const list=make('div','track-list');list.setAttribute('role','list');items.forEach((item,i)=>{const row=make('button','music-row');row.dataset.library='play';row._orbitEntity=item;row.disabled=!item.playable;row.dataset.current=String(item.uri===lastPlaybackId);if(item.uri===lastPlaybackId)row.setAttribute('aria-current','true');row.setAttribute('aria-label',orbitText('Tocar ')+item.title+' · '+item.artist);const n=make('span','track-number',String((item.position??offset+i)+1));const meta=make('span','music-meta');meta.append(make('b','',item.title),make('span','',item.artist||item.subtitle));const album=make('span','music-album',item.album);row.append(n,art(item,'row-art'),meta,album,make('span','music-duration',item.duration?C.time(item.duration):'—'));const entry=make('div');entry.setAttribute('role','listitem');entry.append(row);list.append(entry);});target.append(list);target.removeAttribute('aria-busy');}
    async function play(item,button){if(!service?.play){notify(orbitText('A reprodução de coleções não está disponível nesta versão do Spotify.'));return;}if(button)button.disabled=true;try{await service.play(item,current==='collection'&&item.kind==='track'?collection:null);}catch(e){if(!disposed)notify(e.message);}finally{if(button?.isConnected&&!disposed)button.disabled=!item.playable;}}
    const createForm=$('.playlist-create-form'),createButton=$('[data-library=create-playlist]');
    const savedDraftKey='orbit:playlist-editor-draft:v1';
    let draft=C.safeRead(savedDraftKey,null);
    createButton.hidden=!service.savePlaylist;
    if(draft)createButton.textContent=orbitText('Concluir playlist');
    listen(createForm,'submit',async event=>{
      event.preventDefault();
      if(creating||!service.savePlaylist)return;
      const button=createForm.querySelector('button[type=submit]'),name=createForm.querySelector('input[type=text]').value.trim();
      if(!draft&&!name)return;
      creating=true;button.disabled=true;
      try{
        const chosen=createForm.querySelector('input[type=checkbox]').checked?[currentPlayback]:[];
        await service.savePlaylist(chosen,draft,value=>{draft=value;C.safeWrite(savedDraftKey,draft);},{name,allowEmpty:true});
        draft=null;C.safeWrite(savedDraftKey,null);
        createButton.textContent=orbitText('Criar playlist');
        createForm.reset();createForm.hidden=true;
        homeState.loaded=false;show(current);
        notify(orbitText('Playlist privada criada no Spotify.'));
      }catch(error){
        if(!disposed){if(draft)createButton.textContent=orbitText('Concluir playlist');notify(error.message);}
      }finally{creating=false;button.disabled=false;}
    });
    async function addCurrent(){
      const id=/^spotify:playlist:([a-z0-9]+)$/i.exec(collection?.uri||'')?.[1];
      if(adding||!id||!/^spotify:track:[a-z0-9]+$/i.test(currentPlayback.uri||''))return;
      const button=$('[data-library=add-current]');adding=true;button.disabled=true;
      try{await service.addPlaylistItems(id,[currentPlayback.uri]);notify(orbitText('Faixa adicionada à playlist.'));if(collection?.uri==='spotify:playlist:'+id)show(current);}
      catch(error){if(!disposed)notify(error.message);}
      finally{adding=false;button.disabled=false;}
    }
    function more(selector,offset){const b=$(selector);b.hidden=offset===null;b.disabled=false;}
    function homeRecent(){
      const items=service?.recent?.()||[];
      $('.home-recent-section').hidden=!items.length;
      if(items.length)cards($('.home-recent'),items.slice(0,homeState.visitLimit));
      $('[data-library=home-recent-more]').hidden=items.length<=homeState.visitLimit;
    }
    function renderHomePlaylists(){
      const {playlists,playlistLimit,next}=homeState;
      const target=$('.home-library');
      if(playlists.length)cards(target,playlists.slice(0,playlistLimit));
      else empty(target,demo?orbitText('Escolha suas músicas'):orbitText('Nenhuma playlist por aqui'),
        demo?orbitText('Abra arquivos de áudio para experimentar a navegação e o player.'):orbitText('Suas playlists salvas no Spotify aparecem aqui.'),
        demo?{cmd:'import',label:orbitText('Abrir músicas locais')}:{cmd:'native',label:orbitText('Abrir no Spotify')});
      const button=$('.home-library-more');
      button.hidden=playlists.length<=playlistLimit&&next===null;
      button.disabled=false;
    }
    async function homePlaylists(id,append=false){
      if(append&&homeState.loading)return;
      const target=$('.home-library'),status=$('.home-library-status');
      status.textContent='';
      if(append&&homeState.playlistLimit<homeState.playlists.length){
        homeState.playlistLimit+=homeBatch;
        renderHomePlaylists();
        return;
      }
      if(append&&homeState.next===null)return;
      if(!append&&!homeState.playlists.length)loading(target);
      homeState.loading=true;
      $('.home-library-more').disabled=true;
      try{
        const offset=append?homeState.next:0;
        const data=await service.library({kind:'playlist',offset});
        if(!isCurrent(id))return;
        if(append)homeState.playlistLimit+=homeBatch;
        if(append){
          homeState.playlists=combine(homeState.playlists,data.items);
          homeState.next=data.nextOffset>offset?data.nextOffset:null;
        }else{
          homeState.playlists=data.items;
          homeState.next=data.nextOffset;
        }
        homeState.loaded=true;
        renderHomePlaylists();
      }catch(e){
        if(!isCurrent(id))return;
        if(homeState.playlists.length){
          status.textContent=e.message;
          $('.home-library-more').disabled=false;
        }else{
          error(target,e);
          $('.home-library-more').hidden=true;
        }
      }finally{if(isCurrent(id))homeState.loading=false;}
    }
    function shelfActions(container,shelf){
      container.replaceChildren();
      if(shelf.nextOffset!==null&&shelf.uri){
        const more=make('button','chip',orbitText('Carregar mais'));
        more.dataset.library='feed-more';
        more._orbitShelf=shelf;
        container.append(more);
      }
    }
    function appendShelf(target,section){
      const shelf={...section,...expandedShelves.get(section.uri)},wrapper=make('section','home-shelf');
      const heading=make('div','section-heading'), actions=make('div','home-actions');
      const title=shelf.layout==='recent'?orbitText('Recentes do Spotify'):shelf.title||(shelf.layout==='shortcuts'?orbitText('Atalhos do Spotify'):orbitText('Mais do Spotify'));
      const items=make('div',shelf.layout==='shelf'?'home-shelf-items':'home-compact');
      const loadStatus=make('p','subtle');
      loadStatus.setAttribute('role','status');
      shelf.target=items;
      shelf.actions=actions;
      shelf.status=loadStatus;
      heading.append(make('h2','',title),actions);
      wrapper.append(heading,items,loadStatus);
      if(shelf.items.length)cards(items,shelf.items);
      shelfActions(actions,shelf);
      target.append(wrapper);
    }
    async function moreInShelf(button){
      const shelf=button._orbitShelf,id=run,offset=shelf.nextOffset;
      button.disabled=true;
      shelf.status.textContent='';
      try{
        const result=await service.feedMore(shelf.uri,offset);
        if(!isCurrent(id)||!button.isConnected)return;
        if(result){
          const items=combine(shelf.items,result.items);
          if(items.length>shelf.items.length){
            shelf.items=items;
            const rail=shelf.target.firstChild;
            const left=rail?.scrollLeft||0;
            cards(shelf.target,items);
            shelf.target.firstChild.scrollLeft=left;
            shelf.nextOffset=result.nextOffset;
            expandedShelves.set(shelf.uri,{items,nextOffset:result.nextOffset});
            shelfActions(shelf.actions,shelf);
            if(result.nextOffset===null)shelf.status.textContent=orbitText('Todos os itens disponíveis foram carregados.');
            (shelf.actions.firstChild||shelf.target.querySelector('.collection-card:last-child'))?.focus();
            return;
          }
        }
        button.textContent=orbitText('Ver seção no Spotify');
        button.dataset.library='feed-native';
        button.disabled=false;
      }catch(e){
        if(!isCurrent(id)||!button.isConnected)return;
        shelf.status.textContent=e.message;
        button.disabled=false;
      }
    }
    async function showFeed(id,target,recentOnly=false){
      if(demo||!service?.feed)return;
      try{
        const {sections}=await service.feed();
        if(!isCurrent(id))return;
        target.replaceChildren();
        target.removeAttribute('aria-busy');
        if(recentOnly){
          const items=combine([],sections.filter(row=>row.layout==='recent').flatMap(row=>row.items))
            .filter(item=>['playlist','album'].includes(item.kind));
          $('.recent-spotify-section').hidden=!items.length;
          if(items.length)cards(target,items);
          return;
        }
        target.hidden=false;
        for(const layout of ['shortcuts','recent','shelf'])for(const section of sections.filter(row=>row.layout===layout))appendShelf(target,section);
        if(!sections.length)empty(target,orbitText('Recomendações do Spotify'),orbitText('Se o feed ainda estiver carregando, tente novamente. “Início do Spotify” abre a versão nativa.'),{cmd:'feed-retry',label:orbitText('Tentar novamente')});
      }catch(e){
        if(!isCurrent(id)||recentOnly)return;
        target.hidden=false;
        empty(target,orbitText('Recomendações temporariamente indisponíveis'),e.message,{cmd:'feed-retry',label:orbitText('Tentar novamente')});
      }
    }
    function home(id){
      homeState.loading=false;
      homeRecent();
      if(homeState.loaded&&!demo)renderHomePlaylists();else homePlaylists(id);
      if(!demo)showFeed(id,$('.home-feed'));
    }
    async function library(id,append=false){const target=$('.library-results');if(!append)loading(target);$('.library-more').disabled=true;try{const data=await service.library({kind,offset:append?next:0});if(disposed||id!==run)return;libraryItems=append?[...libraryItems,...data.items]:data.items;libraryItems=[...new Map(libraryItems.map(x=>[x.uri,x])).values()];next=data.nextOffset;renderLibrary();more('.library-more',next);}catch(e){if(!disposed&&id===run){error(target,e);$('.library-more').hidden=true;}}}
    function renderLibrary(){const target=$('.library-results'),filter=$('.library-filter').value.toLocaleLowerCase(OrbitLocale.locale),items=libraryItems.filter(x=>(x.title+' '+x.subtitle).toLocaleLowerCase(OrbitLocale.locale).includes(filter));if($('.library-sort').value==='name')items.sort((a,b)=>a.title.localeCompare(b.title,OrbitLocale.locale));if(items.length)cards(target,items);else{target.removeAttribute('aria-busy');empty(target,filter?orbitText('Nenhum resultado nesta lista'):orbitText('Sua biblioteca está vazia'),filter?orbitText('Tente outro nome ou carregue mais itens.'):demo?orbitText('Abra arquivos de áudio para começar.'):orbitText('Salve playlists ou álbuns no Spotify para encontrá-los aqui.'),!filter&&demo?{cmd:'import',label:orbitText('Abrir músicas locais')}:null);}}
    function nativeSearch(target,label='Buscar no Spotify'){
      if(!onNative)return;
      const button=make('button','text-button',label);
      button.type='button';button.dataset.library='native';
      target.append(button);
    }
    function searchNotice(issue,local=false){
      const note=make('div','search-notice');
      note.setAttribute('role','status');
      const message=local
        ? (issue?.retryAt?orbitText('O Spotify limitou a busca. Mostrando itens já carregados no ORBIT.'):orbitText('Mostrando itens já carregados no ORBIT.'))
        : (issue?.retryAt?orbitText('Parte do catálogo está temporariamente limitada.'):orbitText('Algumas categorias do Spotify não responderam.'));
      note.append(make('p','',message));
      nativeSearch(note);
      return note;
    }
    function renderSearch(groups=searchGroups,issue=null,local=false){
      const target=$('.search-results');
      target.replaceChildren();
      target.removeAttribute('aria-busy');
      if(issue||local)target.append(searchNotice(issue,local));
      let count=0;
      for(const group of groups){
        if(!group.items.length)continue;
        count+=group.items.length;
        const section=make('section','result-group');
        section.append(make('h2','',labels[group.kind]));
        const list=make('div');
        if(group.kind==='track')tracks(list,group.items);else cards(list,group.items);
        section.append(list);
        target.append(section);
      }
      if(count)return;
      if(issue){
        empty(target,orbitText('Busca do catálogo incompleta'),orbitText('Abra no Spotify para conferir os resultados desta pesquisa.'));
      }else{
        empty(target,orbitText('Nenhum resultado'),orbitText('Tente outro nome de música, artista, álbum ou playlist.'));
      }
      nativeSearch(target.firstChild);
    }
    function reportSearchError(target,failure,append){
      if(append&&searchGroups.some(group=>group.items.length)){
        renderSearch(searchGroups,failure);
        return;
      }
      const loaded=service.searchLocal?.(query,type);
      if(loaded?.some(group=>group.items.length)){
        renderSearch(loaded,failure,true);
        return;
      }
      if(!failure?.retryAt){error(target,failure);return;}
      const seconds=Math.max(1,Math.ceil((failure.retryAt-Date.now())/1000));
      const wait=seconds<60?seconds+' s':Math.ceil(seconds/60)+' min';
      empty(target,orbitText('Busca temporariamente limitada'),orbitText('O Spotify pediu uma pausa nas consultas. Tente novamente em ')+wait+'.',
        {cmd:'retry',label:orbitText('Tentar novamente')});
      nativeSearch(target.firstChild);
    }
    async function search(id,append=false){
      const target=$('.search-results'),moreButton=$('.search-more');
      if(!query){
        empty(target,orbitText('O que você quer ouvir?'),orbitText('Busque por músicas, artistas, álbuns ou playlists.'));
        moreButton.hidden=true;
        return;
      }
      if(!append){searchGroups=[];next=null;loading(target);}
      moreButton.disabled=true;
      try{
        const data=await service.search(query,{type,offset:append?next:0});
        if(!isCurrent(id))return;
        if(append){
          for(const group of data.groups){
            const existing=searchGroups.find(row=>row.kind===group.kind);
            if(existing)existing.items=combine(existing.items,group.items);
            else searchGroups.push({...group,items:[...group.items]});
          }
        }else searchGroups=data.groups.map(group=>({...group,items:[...group.items]}));
        next=data.nextOffset;
        renderSearch(searchGroups,data.issue);
        more('.search-more',next);
      }catch(failure){
        if(isCurrent(id)){
          reportSearchError(target,failure,append);
          moreButton.hidden=true;
        }
      }
    }
    function recents(id){const items=service?.recent?.()||[];if(items.length)cards($('.recent-results'),items);else empty($('.recent-results'),orbitText('Suas próximas visitas ficam aqui'),orbitText('As playlists e os álbuns que você abrir no ORBIT aparecem aqui.'),{cmd:'browse',label:orbitText('Ver biblioteca')});$('[data-library=clear-recent]').disabled=!items.length;showFeed(id,$('.recent-spotify'),true);}
    async function details(id,append=false){if(!collection)return;const target=$('.collection-results');if(!append)loading(target);$('.collection-more').disabled=true;try{const data=await service.contents(collection,{offset:append?next:0});if(disposed||id!==run)return;detailItems=append?[...detailItems,...data.items]:data.items;next=data.nextOffset;if(detailItems.length){if(collection.kind==='artist')cards(target,detailItems);else tracks(target,detailItems);}else{target.removeAttribute('aria-busy');empty(target,collection.kind==='artist'?orbitText('Nenhum álbum encontrado'):orbitText('Nenhuma faixa disponível'),orbitText('Esta coleção não retornou itens para esta conta.'));}text('.collection-count',collection.kind==='artist'?orbitText('Álbuns e singles'):(data.total!==null?data.total+orbitText(' músicas'):detailItems.length+orbitText(' músicas carregadas')));more('.collection-more',next);}catch(e){if(!disposed&&id===run){error(target,e);$('.collection-more').hidden=true;}}}
    const text=(selector,value)=>{$(selector).textContent=value;};
    function header(){if(!collection)return;$('[data-library=add-current]').hidden=!service.addPlaylistItems||!/^spotify:playlist:/.test(collection.uri);$('.collection-cover').replaceChildren(art(collection));text('.collection-title',collection.title);text('.collection-owner',collection.subtitle);text('.collection-kind',({playlist:'Playlist',album:orbitText('Álbum'),artist:orbitText('Artista')})[collection.kind]);$('.collection-play')._orbitEntity=collection;$('.collection-play').disabled=!collection.playable;text('.collection-count','');}
    function show(name){clearTimeout(debounce);current=name;const id=++run;$('.nav-back').disabled=!history.length;app.dataset.musicPage=name;if(name==='home')home(id);else if(name==='library')library(id);else if(name==='search')search(id);else if(name==='recent')recents(id);else if(name==='collection'){header();details(id);}}
    function open(item){history.push({page:current,entity:collection});collection=item;if(['playlist','album'].includes(item.kind))service.remember?.(item);navigate('collection');}
    function back(){const prev=history.pop();if(prev){collection=prev.entity;navigate(prev.page);}$('.nav-back').disabled=!history.length;}
    listen(app,'click',e=>{const b=e.target.closest('button[data-library]');if(!b||b.disabled)return;switch(b.dataset.library){case 'create-playlist':createForm.hidden=!createForm.hidden;if(!createForm.hidden)createForm.querySelector('input[type=text]').focus();break;case 'add-current':void addCurrent();break;case 'open':open(b._orbitEntity);break;case 'play':play(b._orbitEntity,b);break;case 'back':back();break;case 'retry':service?.invalidate?.();show(current);break;case 'more':{const id=++run;if(current==='search')search(id,true);else if(current==='collection')details(id,true);else library(id,true);break;}case 'kind':kind=b.dataset.kind;$$('[data-library=kind]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));show('library');break;case 'type':type=b.dataset.type;$$('[data-library=type]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));show('search');break;case 'clear-recent':service.clearRecent?.();recents(run);break;
    case 'home-recent-more':homeState.visitLimit+=visitBatch;homeRecent();if(b.hidden)$('.home-recent .collection-card:last-child')?.focus();break;
    case 'home-library-more':homePlaylists(run,true);break;
    case 'feed-more':moreInShelf(b);break;
    case 'feed-native':try{onNative?.(b._orbitShelf);}catch(error){notify(error.message);}break;
    case 'feed-retry':expandedShelves.clear();service?.invalidate?.();showFeed(run,$('.home-feed'));break;case 'browse':navigate('library');break;case 'native':try{onNative?.(current==='collection'?collection:null,current==='search'?query:'');}catch(error){notify(error.message);}break;case 'import':onImport?.();break;}});
    $('[data-feed-native]').hidden=demo||!onNative;
    const $$=selector=>[...app.querySelectorAll(selector)];
    const searchInput=$('.music-search');
    const inputQuery=()=>searchInput.value.trim().slice(0,200);
    listen(searchInput,'input',event=>{
      if(event.isComposing)return;
      query=inputQuery();clearTimeout(debounce);++run;
      $('.search-more').disabled=true;
      debounce=setTimeout(()=>{
        if(!disposed)navigate('search');
      },query.length<=2?720:515);
    });
    listen($('.search-form'),'submit',event=>{
      event.preventDefault();clearTimeout(debounce);
      query=inputQuery();
      navigate('search');
    });
    listen($('.library-filter'),'input',renderLibrary);listen($('.library-sort'),'change',renderLibrary);
    for(const selector of ['.now-cover','.player-cover'])listen($(selector),'error',()=>{if($(selector).getAttribute('src')!==C.FALLBACK)$(selector).src=C.FALLBACK;});
    function paint(state){currentPlayback=state;const available=/^spotify:track:[a-z0-9]+$/i.test(state.uri||'');createForm.querySelector('input[type=checkbox]').disabled=!available;$('[data-library=add-current]').disabled=adding||!available;if(lastPlaybackId!==state.uri){lastPlaybackId=state.uri;$$('.music-row').forEach(row=>{const active=row._orbitEntity?.uri===state.uri;row.dataset.current=String(active);if(active)row.setAttribute('aria-current','true');else row.removeAttribute('aria-current');});}text('.now-title',state.title||orbitText('Escolha uma música'));text('.now-artist',state.artist||orbitText('Abra uma playlist ou faça uma busca'));const src=C.coverURL(state.cover);if($('.now-cover').getAttribute('src')!==src)$('.now-cover').src=src;$('.now-playing').hidden=!state.id;text('.playing-title',state.title||orbitText('Nenhuma música selecionada'));text('.playing-artist',state.artist||'');$('.playing-title').title=state.title||'';$('.playing-artist').title=state.artist||'';$('.now-title').title=state.title||'';$('.now-artist').title=state.artist||'';if($('.player-cover').getAttribute('src')!==src)$('.player-cover').src=src;}
    return {show,paint,refresh(){if(!disposed)show(current);},destroy(){disposed=true;++run;clearTimeout(debounce);}};
  }
  return {mount};
})();

/* Local provider and downloadable voice menu shared by Spotify and the browser launcher. */
const OrbitSetup = (() => {
  const names = {opencode:'OpenCode',codex:'ChatGPT via Codex',gemini:'Gemini',claude:'Claude',local:orbitText('Modelo no PC')};
  const descriptions = {
    opencode:orbitText('Usa um servidor OpenCode v2 neste PC.'),
    codex:orbitText('Usa a conta ChatGPT conectada no Codex CLI.'),
    gemini:orbitText('Usa a API do Google com a sua chave.'),
    claude:orbitText('Usa a API da Anthropic com a sua chave.'),
    local:orbitText('Baixa um modelo Qwen e responde no PC, sem conta nem GPU dedicada.')
  };
  const providerTerms={
    opencode:[orbitText('Consulte as regras e a idade mínima do provedor que fornece o modelo.'), 'https://opencode.ai/docs/providers/'],
    codex:[orbitText('Use apenas com a idade exigida pela OpenAI no seu país. Menores de 18 precisam de autorização do responsável.'), 'https://openai.com/pt-BR/policies/terms-of-use/'],
    gemini:[orbitText('A API do Gemini exige 18 anos ou mais e aplica restrições de uso próprias.'), 'https://ai.google.dev/gemini-api/terms'],
    claude:[orbitText('Confira os termos da sua conta e da API Anthropic. O acesso individual ao Claude exige 18 anos ou mais.'), 'https://www.anthropic.com/legal']
  };
  const formatMs = ms => Number.isFinite(ms) ? (ms / 1000).toLocaleString(OrbitLocale.locale,{maximumFractionDigits:2})+' s' : '—';
  function element(tag, text, className) {
    const node=document.createElement(tag);
    if(text)node.textContent=text;
    if(className)node.className=className;
    return node;
  }
  function mount(root, client, {signal,showMessage,providerChanged,useVoice,previewVoice,getVoice}) {
    const $=selector=>root.querySelector(selector);
    const providerList=$('.setup-providers');
    const voiceList=$('.setup-voices');
    const form=$('.setup-provider-form');
    let data=null, picking='', busy=false, refreshing=false, loadingVoices=false, voiceBusy=false;
    let voiceData=[];
    const listen=(node,event,action)=>node.addEventListener(event,action,{signal});
    function status(selector,message){$(selector).textContent=message;}
    function providerStatus(id) {
      if(id==='opencode') {
        const endpoint=data.endpoints.find(row=>row.ready)||data.endpoints[0];
        if(endpoint)return endpoint.ready?orbitText('Servidor local disponível'):orbitText('Porta respondeu. Senha necessária.');
        return data.apps.opencode?orbitText('Aplicativo em execução. Inicie o servidor local.'):orbitText('Servidor local não detectado');
      }
      if(id==='codex'){
        if(data.codex.ready)return orbitText('Login verificado no CLI');
        if(data.codex.installed)return orbitText('CLI instalado. Rode codex login.');
        return data.apps.codex?orbitText('Aplicativo em execução. Instale ou conecte o CLI.'):orbitText('CLI sem login detectado');
      }
      if(id==='local')return orbitText('Qwen 0.5B ou 1.5B · CPU x64 · funciona offline depois de instalado');
      if(data.configured[id])return orbitText('Chave configurada para esta abertura');
      return data.apps[id]?orbitText('Aplicativo em execução. A integração precisa de chave API.'):orbitText('Chave API necessária');
    }
    function cards(){
      providerList.replaceChildren();
      for(const id of Object.keys(names)){
        const card=element('article',null,'setup-choice');
        const label=element('h3',names[id]);
        const description=element('p',descriptions[id]);
        const state=element('p',providerStatus(id),'setup-state');
        const button=element('button',data.provider===id?orbitText('Selecionado · configurar'):orbitText('Escolher'),'chip');
        button.type='button';button.dataset.chooseProvider=id;
        if(data.provider===id)card.dataset.active='true';
        card.append(label,description,state,button);
        providerList.append(card);
      }
    }
    function addModel(value,label){
      const option=element('option',label);
      option.value=value;
      $('.setup-model').append(option);
    }
    function updateModel(){
      const custom=$('.setup-model').value==='__custom__';
      $('.setup-custom-model-field').hidden=!custom;
      $('.setup-custom-model').required=custom;
      if(picking==='local'){
        const item=data?.localModels?.find(model=>model.id===$('.setup-model').value);
        if(item)status('.setup-form-note',item.description+' Download: '+item.size+orbitText(' para o modelo, mais o motor CPU. Usa até dois threads na CPU. A RAM varia com o contexto e o modelo.'));
      }
    }
    function pick(id){
      picking=id;
      form.hidden=false;
      status('.setup-form-title',names[id]);
      const terms=providerTerms[id],termsLink=$('.setup-provider-terms a');
      $('.setup-provider-terms').hidden=!terms;
      if(terms){status('.setup-provider-terms span',terms[0]);termsLink.href=terms[1];}
      else termsLink.removeAttribute('href');
      const isOC=id==='opencode', isLocal=id==='local', needsKey=['gemini','claude'].includes(id);
      $('.setup-url-field').hidden=!isOC;
      $('.setup-load-models').hidden=!needsKey;
      $('.setup-open-auth').hidden=!isOC;
      const keyLink=$('.setup-key-link');
      keyLink.hidden=!needsKey;
      if(needsKey)keyLink.href=id==='gemini'?'https://aistudio.google.com/apikey':'https://platform.claude.com/';
      $('.setup-secret').value='';
      $('.setup-custom-model').value='';
      status('.setup-secret-label',isOC?orbitText('Senha do servidor detectado'):orbitText('Chave de API'));
      status('.setup-form-note',isOC?orbitText('A opção automática prepara e inicia um OpenCode só para o ORBIT. Use a senha apenas para um servidor que você já abriu.'):
        needsKey?orbitText('Use a chave da sua conta. Ela fica na memória do Companion e a cota é do provedor.'):
        isLocal?orbitText('Escolha o arquivo que deseja baixar.'):orbitText('Se o CLI ou o login estiverem faltando, o ORBIT prepara e abre o login no navegador.'));
      const select=$('.setup-url');
      select.replaceChildren();
      const automatic=element('option',orbitText('Automático · preparar servidor'));
      automatic.value='auto';select.append(automatic);
      for(const url of [...new Set([...data.endpoints.map(entry=>entry.url),data.defaultURL])]){
        const option=element('option',url);option.value=url;select.append(option);
      }
      if(data.provider===id&&isOC&&data.defaultURL)select.value=data.defaultURL;
      $('.setup-secret-field').hidden=!needsKey&&(!isOC||select.value==='auto');
      $('.setup-model').replaceChildren();
      if(!isLocal)addModel('',orbitText('Padrão do provedor'));
      if(isOC){
        addModel('opencode/deepseek-v4.1-flash-free','DeepSeek V4.1 Flash Free');
        addModel('opencode/big-pickle','Big Pickle');
      }
      if(isLocal){
        for(const item of data.localModels||[])addModel(item.id,item.name+' · '+(item.downloaded?'baixado':item.size));
      }else addModel('__custom__',orbitText('Digitar identificador'));
      if(data.provider===id&&data.model){
        if([...$('.setup-model').options].some(option=>option.value===data.model))$('.setup-model').value=data.model;
        else if(!isLocal){$('.setup-model').value='__custom__';$('.setup-custom-model').value=data.model;}
      }
      updateModel();
      form.querySelector('button[type=submit]').disabled=busy;
    }
    async function refresh(){
      if(!client.connected||refreshing||signal.aborted)return;
      refreshing=true;
      status('.setup-detection',orbitText('Procurando serviços locais e verificando o Codex…'));
      try{
        data=await client.request('/setup/providers',undefined,signal);
        if(signal.aborted)return;
        data.apps ||= {};
        cards();
        if(data.provider&&(data.provider!==client.provider||data.model!==undefined&&data.model!==client.model))providerChanged(data);
        status('.setup-detection',data.provider?'Selecionado: '+data.providerName:orbitText('Escolha qual IA vai responder em Companhia.'));
        if(picking)pick(picking);
      }catch(error){
        if(!signal.aborted)status('.setup-detection',error.message);
      }finally{refreshing=false;}
    }
    function printVoices(){
      voiceList.replaceChildren();
      for(const engine of ['piper','kokoro']){
        const group=element('section',null,'voice-engine');
        group.append(
          element('h3',engine==='piper'?'Piper':'Kokoro INT8'),
          element('p',engine==='piper'?orbitText('Síntese local em PT-BR. Uma voz por modelo. Melhor ponto de partida para PCs modestos.'):
            orbitText('Síntese local em PT-BR. Dora, Alex e Santa compartilham o mesmo modelo. Requer mais espaço e pode demorar mais na CPU.')),
          element('p',orbitText('CPU x64 · sem GPU dedicada. O ORBIT usa o Python compatível do PC ou baixa o Python 3.12 automaticamente no Windows. O motor encerra após cada fala.'),'setup-state')
        );
        for(const voice of voiceData.filter(row=>row.engine===engine)){
          const row=element('article',null,'voice-option');
          if(getVoice()===voice.id)row.dataset.active='true';
          row.append(element('h4',voice.name),element('p',voice.quality+' · '+voice.size,'setup-state'));
          const actions=element('div',null,'voice-actions');
          if(voice.installed){
            const test=element('button',orbitText('Ouvir amostra'),'chip');
            test.dataset.voicePreview=voice.id;
            const use=element('button',getVoice()===voice.id?orbitText('Em uso'):orbitText('Usar voz'),'chip');
            use.dataset.voiceUse=voice.id;
            use.disabled=getVoice()===voice.id||voiceBusy;
            test.disabled=voiceBusy;
            actions.append(test,use);
          } else {
            const install=element('button',orbitText('Baixar e instalar'),'chip');
            install.dataset.voiceInstall=voice.id;
            install.disabled=voiceBusy;
            actions.append(install);
          }
          row.append(actions);
          const metrics=voice.last;
          const averageCores=Number.isFinite(metrics?.cpuMs)&&metrics.synthesisMs>0
            ? (metrics.cpuMs/metrics.synthesisMs).toLocaleString(OrbitLocale.locale,{maximumFractionDigits:1}) : '—';
          const detail=metrics
            ? orbitText('Último uso: pico de ')+(metrics.ramMiB??'—')+orbitText(' MiB de RAM, ')+formatMs(metrics.cpuMs)+orbitText(' de CPU (')+averageCores+orbitText(' núcleos em média), ')+formatMs(metrics.totalMs)+orbitText(' até gerar ')+formatMs(metrics.audioMs)+orbitText(' de áudio.')
            : orbitText('RAM e CPU aparecem depois de gerar uma amostra.');
          row.append(element('p',detail,'voice-usage'));
          group.append(row);
        }
        voiceList.append(group);
      }
    }
    async function refreshVoices(){
      if(!client.connected||loadingVoices||signal.aborted)return;
      loadingVoices=true;
      try{
        const result=await client.request('/setup/voices',undefined,signal);
        if(signal.aborted)return;
        voiceData=result.items;
        if(result.activeVoice&&getVoice()!==result.activeVoice)useVoice(result.activeVoice);
        printVoices();
        if(!voiceBusy&&result.job)status('.setup-voice-status',result.job.phase);
      }catch(error){
        if(!signal.aborted)status('.setup-voice-status',error.message);
      }finally{loadingVoices=false;}
    }
    listen($('.setup-detect'),'click',refresh);
    listen($('.setup-refresh-voices'),'click',refreshVoices);
    listen(providerList,'click',event=>{
      const id=event.target.closest('[data-choose-provider]')?.dataset.chooseProvider;
      if(id&&data&&!busy)pick(id);
    });
    listen($('.setup-model'),'change',updateModel);
    listen($('.setup-url'),'change',()=>{
      $('.setup-secret-field').hidden=$('.setup-url').value==='auto';
      if($('.setup-secret-field').hidden)$('.setup-secret').value='';
    });
    listen($('.setup-load-models'),'click',async()=>{
      if(busy)return;
      const name=picking;
      const button=$('.setup-load-models');
      button.disabled=true;
      try {
        const catalogue=await client.request('/setup/models',{provider:name,secret:$('.setup-secret').value},signal);
        if(signal.aborted||name!==picking)return;
        $('.setup-model').replaceChildren();
        addModel('',orbitText('Padrão do provedor'));
        for(const item of catalogue.items)addModel(item.id,item.label);
        addModel('__custom__',orbitText('Digitar identificador'));
        updateModel();
        status('.setup-form-note',catalogue.items.length+orbitText(' modelos disponíveis nesta conta.'));
      }catch(error){if(!signal.aborted)status('.setup-form-note',error.message);}
      finally{button.disabled=false;}
    });
    listen($('.setup-open-auth'),'click',async()=>{
      try{
        await client.request('/setup/opencode/login',{},signal);
        if(!signal.aborted)status('.setup-form-note',orbitText('No OpenCode, use /connect para autorizar o provedor do modelo.'));
      }catch(error){if(!signal.aborted)status('.setup-form-note',error.message);}
    });
    listen(form,'submit',async event=>{
      event.preventDefault();
      if(!picking||busy)return;
      busy=true;
      const button=form.querySelector('button[type=submit]');
      button.disabled=true;
      status('.setup-form-note',orbitText('Preparando…'));
      const timer=setInterval(async()=>{
        try{
          const {job}=await client.request('/setup/progress',undefined,signal);
          if(!busy||signal.aborted||!job)return;
          const count=job.bytes&&job.total?' '+Math.floor(100*job.bytes/job.total)+'%':'';
          status('.setup-form-note',job.phase+count);
        }catch{}
      },2000);
      try{
        const model=$('.setup-model').value==='__custom__'?$('.setup-custom-model').value:$('.setup-model').value;
        const info=await client.request('/setup/provider',{
          provider:picking,url:$('.setup-url').value,model,secret:$('.setup-secret').value
        },signal);
        if(signal.aborted)return;
        if(info.loginRequired){status('.setup-form-note',info.message);return;}
        $('.setup-secret').value='';
        form.hidden=true;picking='';
        providerChanged(info);
        status('.setup-detection',info.providerName+orbitText(' selecionado. Teste em Companhia.'));
        await refresh();
      }catch(error){
        if(!signal.aborted)status('.setup-form-note',error.message);
      }finally{clearInterval(timer);busy=false;button.disabled=false;}
    });
    listen(voiceList,'click',async event=>{
      const button=event.target.closest('button');
      if(!button||voiceBusy)return;
      const {voiceInstall,voicePreview,voiceUse}=button.dataset;
      if(voiceUse){
        voiceBusy=true;printVoices();
        try {
          await client.request('/setup/voices/select',{id:voiceUse},signal);
          if(signal.aborted)return;
          useVoice(voiceUse);
          showMessage(orbitText('Voz selecionada para a Companhia.'));
        } catch(error){if(!signal.aborted)showMessage(error.message);}
        finally{voiceBusy=false;if(!signal.aborted)printVoices();}
        return;
      }
      if(!voiceInstall&&!voicePreview)return;
      voiceBusy=true;printVoices();
      status('.setup-voice-status',voiceInstall?orbitText('Instalando motor e baixando a voz. A primeira instalação pode demorar.'):orbitText('Gerando a amostra e medindo o consumo…'));
      let progressTimer;
      try{
        if(voiceInstall){
          progressTimer=setInterval(async()=>{
            try{
              const progress=await client.request('/setup/voices',undefined,signal);
              if(voiceBusy&&progress.job?.id===voiceInstall&&!signal.aborted)status('.setup-voice-status',progress.job.phase+'…');
            }catch{}
          },3000);
          await client.request('/setup/voices/install',{id:voiceInstall},signal);
          if(!signal.aborted)status('.setup-voice-status',orbitText('Voz pronta. Use “Ouvir amostra” ou “Usar voz”.'));
        }else{
          const started=await previewVoice(voicePreview);
          if(!signal.aborted)status('.setup-voice-status',started?orbitText('Medição da amostra registrada abaixo da voz.'):orbitText('Amostra cancelada.'));
        }
      }catch(error){
        if(!signal.aborted){status('.setup-voice-status',error.message);showMessage(error.message);}
      }
      finally{
        clearInterval(progressTimer);
        voiceBusy=false;
        if(!signal.aborted)await refreshVoices();
      }
    });
    return {
      refresh,refreshVoices,
      open(){
        $('.setup-dashboard').hidden=!client.connected;
        if(client.connected){
          if(!voiceData.length)status('.setup-voice-status',orbitText('Carregando catálogo…'));
          refresh();refreshVoices().then(()=>{
            if(voiceData.length&&$('.setup-voice-status').textContent==='Carregando catálogo…')
              status('.setup-voice-status',orbitText('Escolha uma voz e ouça a amostra para medir o consumo.'));
          });
        }
      }
    };
  }
  return {mount};
})();

/* Local music preferences, listening observations and verified discoveries. */
const OrbitTaste=(()=>{
  const C=OrbitCore,KEY='orbit:neuro:v1',LISTENING_KEY='orbit:listening:v1';
  const MAX_TASTES=12,MAX_LEARNED=6,MAX_TRACKS=72,MAX_HISTORY=2000,MIN_HEARD=30000;
  const isSpotifyTrack=uri=>typeof uri==='string'&&uri.length<160&&/^spotify:track:[a-z0-9]+$/i.test(uri);
  const catalogCover=value=>typeof value==='string'&&value.length<=600&&/^https:\/\/i\.scdn\.co\//i.test(value)?C.coverURL(value):'';
  const normalizeBoldness=value=>Number.isInteger(value)?Math.max(0,Math.min(4,value)):2;
  const safeText=(value,limit)=>C.str(value,limit).replace(/[\u0000-\u001f\u007f]/g,' ').trim();
  const standard=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'')
    .toLocaleLowerCase('pt-BR').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  function trackKey(title,artist){return canonicalTitle(title)+'|'+standard(String(artist||'').split(', ')[0]);}
  function canonicalTitle(title){
    return standard(String(title||'').replace(/\s*\([^)]*(?:remaster|feat\.|ft\.|explicit)[^)]*\)\s*$/i,'')
      .replace(/\s+-\s+(?:\d{4}\s+)?remaster(?:ed)?(?:\s+\d{4})?\s*$/i,''));
  }
  const sameTrack=(a,b)=>a?.uri===b?.uri||trackKey(a?.title,a?.artist)===trackKey(b?.title,b?.artist);
  const knownFeedback=value=>['like','skip','later','known'].includes(value)?value:'';
  function song(value){
    if(!isSpotifyTrack(value?.uri))return null;
    const title=safeText(value.title,160),artist=safeText(value.artist,120);
    return title&&artist?{uri:value.uri,title,artist}:null;
  }
  const artistId=artist=>'heard:'+standard(artist);
  const qualified=row=>row.studied||row.heardMs>=MIN_HEARD;
  function audioFacts(track){
    if(!track||typeof track!=='object')return {};
    const facts={};
    const fields=[['tempo','tempo',25,300],['timeSignature','time_signature',1,12],['key','key',0,11],['mode','mode',0,1]];
    for(const [name,api,min,max] of fields){
      const value=track[api]??track[name];
      if(Number.isFinite(value)&&value>=min&&value<=max&&(name==='tempo'||Number.isInteger(value)))facts[name]=Math.round(value);
    }
    return facts;
  }

  class Listening{
    constructor(saved=C.safeRead(LISTENING_KEY,null)){
      this.enabled=saved?.enabled!==false;
      this.rows=new Map();
      this.previous=null;
      this.revision=0;
      this.dirty=false;
      for(const raw of Array.isArray(saved?.rows)?saved.rows.slice(0,120):[]){
        const track=this.track(raw);
        if(!track)continue;
        const heardMs=C.clamp(raw.heardMs,0,86400000,0);
        this.rows.set(track.uri,{...track,heardMs,studied:raw.studied===true,facts:audioFacts(raw.facts)});
      }
    }
    data(){return {enabled:this.enabled,rows:[...this.rows.values()].filter(qualified)};}
    restore(saved){
      const replacement=new Listening(saved);
      this.rows=replacement.rows;
      this.enabled=replacement.enabled;
      this.resetSample();
      this.dirty=true;
      this.revision++;
      return this.save();
    }
    track(value){
      if(!isSpotifyTrack(value?.uri))return null;
      const title=safeText(value.title,160),artist=safeText(value.artist,120).split(', ')[0];
      if(!title||!artist)return null;
      return {uri:value.uri,title,artist,album:safeText(value.album,160)};
    }
    save(){
      if(!this.dirty)return true;
      const saved=C.safeWrite(LISTENING_KEY,this.data());
      if(saved)this.dirty=false;
      return saved;
    }
    resetSample(){this.previous=null;}
    setEnabled(enabled){
      this.enabled=enabled;
      this.resetSample();
      this.dirty=true;
      this.revision++;
      return this.save();
    }
    clear(){
      this.rows.clear();
      this.resetSample();
      this.dirty=true;
      this.revision++;
      return this.save();
    }
    put(track){
      let row=this.rows.get(track.uri);
      if(row)return row;
      if(this.rows.size>=120){
        const oldest=[...this.rows.values()].find(item=>!qualified(item))||this.rows.values().next().value;
        this.rows.delete(oldest.uri);
        if(qualified(oldest)){this.revision++;this.dirty=true;}
      }
      row={...track,heardMs:0,studied:false,facts:{}};
      this.rows.set(track.uri,row);
      return row;
    }
    sample(state,now=performance.now()){
      if(!this.enabled)return;
      const previous=this.previous;
      const id=isSpotifyTrack(state.uri)?state.uri:'';
      const track=(previous?.id===id&&previous.track)||this.track(state);
      this.previous={id,track,now,playing:state.playing,progress:state.progress};
      const credit=C.playbackCredit(previous,state,now,id);
      if(!credit||!previous?.track)return;
      const row=this.put(previous.track),wasQualified=qualified(row);
      row.heardMs+=credit;
      if(qualified(row))this.dirty=true;
      if(!wasQualified&&qualified(row))this.revision++;
    }
    study(value,facts){
      const track=this.track(value);
      if(!track)return null;
      const row=this.put(track);
      row.studied=true;
      Object.assign(row.facts,audioFacts(facts));
      this.dirty=true;
      this.revision++;
      this.save();
      return row;
    }
    learned(){
      return [...this.rows.values()].filter(qualified).sort((a,b)=>b.heardMs-a.heardMs);
    }
  }

  function matchesTrack(item,idea){
    if(item?.kind!=='track'||!item.playable||OrbitMusic.uriKind(item.uri)!=='track'||!/^spotify:track:[a-z0-9]+$/i.test(item.uri))return false;
    const title=canonicalTitle(idea.title),artist=standard(idea.artist);
    if(!title||!artist||canonicalTitle(item.title)!==title)return false;
    return [item.artist,...String(item.artist||'').split(/,\s+/)].some(name=>standard(name)===artist);
  }
  class Profile{
    constructor(saved=C.safeRead(KEY,null)){
      this.tastes=[];this.tracks=[];this.seeds=[];this.history=new Map();
      this.guideSeen=saved?.guideSeen===true;
      this.boldness=normalizeBoldness(saved?.boldness);
      this.hidden=new Set(Array.isArray(saved?.hidden)?saved.hidden.filter(id=>typeof id==='string'&&id.startsWith('heard:')).slice(0,60):[]);
      for(const raw of Array.isArray(saved?.history)?saved.history.slice(-MAX_HISTORY):[]){
        const entry=song(raw);
        if(entry)this.history.set(entry.uri,{...entry,feedback:knownFeedback(raw.feedback),earlySkip:raw.earlySkip===true});
      }
      for(const raw of Array.isArray(saved?.seeds)?saved.seeds.slice(0,3):[]){
        const entry=song(raw);
        if(entry&&!this.seeds.some(row=>sameTrack(row,entry)))this.seeds.push({...entry,cover:catalogCover(raw.cover)});
      }
      if(this.seeds.length)this.tastes.push({id:'@favorites',label:'Faixas favoritas',avoid:false,source:'seed'});
      const ids=new Set(this.tastes.map(row=>row.id)),uris=new Set();
      for(const row of Array.isArray(saved?.tastes)?saved.tastes.slice(0,MAX_TASTES+MAX_LEARNED+1):[]){
        const label=safeText(row?.label,100),artist=safeText(row?.artist,100);
        const source=row?.source==='heard'&&artist?'heard':row?.source==='discover'?'discover':'';
        const id=source==='heard'?artistId(artist):source==='discover'?'discover':standard(label);
        if(!id||ids.has(id))continue;
        ids.add(id);
        this.tastes.push({id,label,avoid:row.avoid===true,...(source?{source}:{}),...(source==='heard'?{artist}:{})});
      }
      for(const row of Array.isArray(saved?.tracks)?saved.tracks.slice(0,MAX_TRACKS):[]){
        if(!row||typeof row.uri!=='string'||!/^spotify:track:[a-z0-9]+$/i.test(row.uri)||uris.has(row.uri)||!this.tastes.some(t=>t.id===row.taste&&!t.avoid))continue;
        const title=safeText(row.title,160),artist=safeText(row.artist,120);
        if(!title||!artist)continue;
        uris.add(row.uri);
        const entry={
          uri:row.uri,title,artist,taste:row.taste,cover:catalogCover(row.cover),reason:safeText(row.reason,160),
          feedback:knownFeedback(row.feedback),
          earlySkip:row.earlySkip===true,
          correction:safeText(row.correction,180),
          correctedAt:Number.isFinite(row.correctedAt)?row.correctedAt:0
        };
        this.tracks.push(entry);
        if(!this.history.has(entry.uri))this.log(entry);
      }
    }
    data(){
      return {tastes:this.tastes.filter(taste=>taste.source!=='seed'),tracks:this.tracks,seeds:this.seeds,
        history:[...this.history.values()],guideSeen:this.guideSeen,hidden:[...this.hidden].slice(-60),boldness:this.boldness};
    }
    save(){return C.safeWrite(KEY,this.data());}
    log(track){
      this.history.delete(track.uri);
      this.history.set(track.uri,{...song(track),feedback:knownFeedback(track.feedback),earlySkip:track.earlySkip===true});
      if(this.history.size>MAX_HISTORY)this.history.delete(this.history.keys().next().value);
    }
    replaceSeeds(songs){
      this.seeds=[];
      for(const track of songs.slice(0,3)){
        const entry=song(track);
        if(entry&&!this.seeds.some(row=>sameTrack(row,entry)))this.seeds.push({...entry,cover:catalogCover(track.cover)});
      }
      this.tastes=this.tastes.filter(taste=>taste.source!=='seed');
      if(this.seeds.length)this.tastes.unshift({id:'@favorites',label:'Faixas favoritas',avoid:false,source:'seed'});
      else this.tracks=this.tracks.filter(track=>track.taste!=='@favorites');
      this.guideSeen=true;
      return this.save();
    }
    seedTracks(){return this.seeds.map(track=>({...track,taste:'@favorites',source:'seed',feedback:'like'}));}
    forget(uri){
      this.history.delete(uri);
      this.tracks=this.tracks.filter(row=>row.uri!==uri);
      return this.save();
    }
    markEarlySkip(uri){
      const track=this.tracks.find(row=>row.uri===uri);
      if(!track||track.feedback||track.earlySkip)return true;
      track.earlySkip=true;
      this.log(track);
      return this.save();
    }
    add(label,avoid=false){
      label=safeText(label,100);
      const id=standard(label);
      if(!id)throw new Error(orbitText('Escreva um gosto musical primeiro.'));
      const learned=this.tastes.find(t=>t.id===artistId(label)&&t.source==='heard');
      const existing=this.tastes.find(t=>t.id===id);
      if(!existing&&this.tastes.filter(t=>!t.source).length>=MAX_TASTES){
        throw new Error(orbitText('Remova um gosto antes de adicionar outro. O mapa guarda até 12.'));
      }
      if(learned&&avoid){
        this.tastes=this.tastes.filter(t=>t!==learned);
        this.tracks=this.tracks.filter(t=>t.taste!==learned.id);
      }
      if(existing){
        existing.label=label;existing.avoid=avoid;
        if(avoid)this.tracks=this.tracks.filter(t=>t.taste!==id);
      }else{
        this.tastes.push({id,label,avoid});
      }
      return this.save();
    }
    remove(id){
      if(id==='@favorites')return this.replaceSeeds([]);
      if(id.startsWith('heard:'))this.hidden.add(id);
      this.tastes=this.tastes.filter(row=>row.id!==id);
      this.tracks=this.tracks.filter(row=>row.taste!==id);
      return this.save();
    }
    clear(){
      this.tastes=[];this.tracks=[];this.seeds=[];this.history.clear();this.hidden.clear();
      this.boldness=2;this.guideSeen=false;
      return this.save();
    }
    feedback(uri,value){
      const row=this.tracks.find(entry=>entry.uri===uri);
      if(!row||!knownFeedback(value))return true;
      row.feedback=row.feedback===value?'':value;
      this.log(row);
      return this.save();
    }
    setBoldness(value){this.boldness=normalizeBoldness(value);}
    correct(uri,note){
      const row=this.tracks.find(track=>track.uri===uri);
      if(!row)return true;
      row.correction=safeText(note,180);
      row.correctedAt=row.correction?Date.now():0;
      return this.save();
    }
    corrections(){
      return this.tracks.filter(track=>track.correction).sort((a,b)=>b.correctedAt-a.correctedAt)
        .slice(0,6).map(({title,artist,correction})=>({title:title.slice(0,90),artist:artist.slice(0,70),note:correction}));
    }
    syncLearned(listening){
      const slots=MAX_LEARNED-this.tastes.filter(taste=>taste.source==='heard').length;
      if(slots<=0)return [];
      const known=new Set([...this.tastes.map(taste=>taste.artist?artistId(taste.artist):artistId(taste.label)),...this.hidden]);
      const fresh=[];
      for(const row of listening.learned()){
        const id=artistId(row.artist);
        if(known.has(id))continue;
        known.add(id);
        const taste={id,label:safeText(row.artist,100),artist:safeText(row.artist,100),avoid:false,source:'heard'};
        this.tastes.push(taste);
        fresh.push(id);
        if(fresh.length===slots)break;
      }
      if(fresh.length)this.save();
      return fresh;
    }
    discoveryBranch(){
      let branch=this.tastes.find(taste=>taste.id==='discover');
      if(!branch){
        branch={id:'discover',label:'Descobertas',avoid:false,source:'discover'};
        this.tastes.push(branch);
      }
      return branch;
    }
    heardTracks(listening){
      const artists=new Map(this.tastes.filter(t=>!t.avoid).map(t=>[artistId(t.artist||t.label),t.id]));
      const discovered=new Set(this.tracks.map(t=>t.uri));
      return listening.learned().filter(row=>!discovered.has(row.uri)&&artists.has(artistId(row.artist)))
        .slice(0,30).map(row=>({...row,taste:artists.get(artistId(row.artist)),source:'heard'}));
    }
    payload(anchors=this.tastes,listening=null){
      const rows=listening?.learned()||[];
      return anchors.map(({id,label,avoid,source,artist})=>{
        const examples=source==='heard'?rows.filter(row=>artistId(row.artist)===artistId(artist)).slice(0,2)
          .map(row=>({title:row.title.slice(0,90),artist:row.artist.slice(0,70),...row.facts})):[];
        return {
          label,avoid,
          liked:this.tracks.filter(t=>t.taste===id&&t.feedback==='like').length,
          skipped:this.tracks.filter(t=>t.taste===id&&t.feedback==='skip').length,
          ...(examples.length?{examples}:{})
        };
      });
    }
    previousIdeas(){
      const recent=[...this.history.values()].reverse();
      const rejected=recent.filter(row=>row.feedback==='skip').slice(0,10);
      const used=new Set(rejected.map(row=>row.uri));
      return [...rejected,...recent.filter(row=>!used.has(row.uri))].slice(0,32)
        .map(({title,artist,feedback,earlySkip})=>({
          title:title.slice(0,80),artist:artist.slice(0,60),
          ...(feedback==='skip'?{rejected:true}:earlySkip&&!feedback?{earlySkip:true}:{})
        }));
    }
    remember(ideas){
      const past=[...this.history.values(),...this.tracks,...this.seeds];
      const byUri=new Set(past.map(t=>t.uri));
      const byName=new Set(past.map(t=>trackKey(t.title,t.artist)));
      const fresh=[];
      for(const entry of ideas){
        const {track,idea,taste}=entry;
        if(!this.tastes.some(t=>t.id===taste&&!t.avoid)||!matchesTrack(track,idea))continue;
        const name=trackKey(track.title,track.artist);
        if(byUri.has(track.uri)||byName.has(name))continue;
        byUri.add(track.uri);byName.add(name);
        fresh.push({uri:track.uri,title:safeText(track.title,160),artist:safeText(track.artist,120),taste,
          cover:catalogCover(track.cover),reason:safeText(idea.reason,160),feedback:''});
      }
      for(const track of fresh)this.log(track);
      this.tracks=[...fresh,...this.tracks].slice(0,MAX_TRACKS);
      return {fresh,saved:this.save()};
    }
  }
  return {KEY,Listening,Profile,artistId,audioFacts,isSpotifyTrack,matchesTrack,trackKey,standard,sameTrack};
})();

/* Atividade de escuta: minutos acompanhados por dia, guardados só neste dispositivo.
   Só conta quando o ORBIT está rodando dentro do Spotify (a prévia independente não registra nada). */
const OrbitActivity=(()=>{
  'use strict';
  const KEY='orbit:activity:v1',KEEP_DAYS=120,DAY_MS=86400000;
  let days=null,dirty=false,timer=0,enabled=false;
  const pad=n=>String(n).padStart(2,'0');
  const keyOf=date=>date.getFullYear()+'-'+pad(date.getMonth()+1)+'-'+pad(date.getDate());
  const valid=key=>/^\d{4}-\d{2}-\d{2}$/.test(key);
  function load(){
    if(days)return days;
    days=Object.create(null);
    const saved=OrbitCore.safeRead(KEY,null);
    if(saved&&typeof saved==='object'&&saved.days&&typeof saved.days==='object'){
      for(const [key,value] of Object.entries(saved.days))if(valid(key))days[key]=OrbitCore.clamp(value,0,DAY_MS,0);
    }
    prune();
    return days;
  }
  function prune(){
    const keys=Object.keys(days).sort();
    while(keys.length>KEEP_DAYS)delete days[keys.shift()];
  }
  function flush(){
    clearTimeout(timer);timer=0;
    if(!dirty||!days)return;
    if(OrbitCore.safeWrite(KEY,{version:1,days}))dirty=false;
  }
  function add(ms){
    if(!enabled||!(ms>0)||ms>60000)return;
    load();
    const key=keyOf(new Date());
    const isNew=!(key in days);
    days[key]=Math.min(DAY_MS,(days[key]||0)+ms);
    if(isNew)prune();
    dirty=true;
    if(!timer)timer=setTimeout(flush,15000);
  }
  /* Últimos `count` dias terminando hoje. Cada item: {key, date, ms}. */
  function series(count=28,now=new Date()){
    load();
    const list=[];
    for(let i=count-1;i>=0;i--){
      const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);
      const key=keyOf(date);
      list.push({key,date,ms:days[key]||0});
    }
    return list;
  }
  /* Resumo: esta semana (7 dias) contra a anterior, dias ativos em 28 dias e total registrado. */
  function summary(now=new Date()){
    const rows=series(14,now),week=rows.slice(7),before=rows.slice(0,7);
    const sum=list=>list.reduce((n,row)=>n+row.ms,0);
    const month=series(28,now);
    return {weekMs:sum(week),previousMs:sum(before),activeDays:month.filter(row=>row.ms>=60000).length,totalMs:sum(month),hasData:Object.values(load()).some(ms=>ms>0)};
  }
  /* Nível de 0 a 4 para o mapa de calor, relativo ao dia mais forte do período. */
  function levels(rows){
    const max=Math.max(0,...rows.map(row=>row.ms));
    return rows.map(row=>row.ms<60000||!max?0:Math.min(4,1+Math.floor((row.ms/max)*3.999)));
  }
  function clear(){days=Object.create(null);dirty=true;flush();}
  return {add,series,summary,levels,clear,flush,keyOf,get enabled(){return enabled;},set enabled(value){enabled=Boolean(value);}};
})();

/* Neuro·Som effects on top of the live recommendation graph. */
const OrbitNeuroGraph=(()=>{
  const PALETTE=['#83b6ff','#a499ff','#72e0cf','#f9ae89','#d88aea','#8cbdee','#68c8ed','#f299ba'];
  const ANGLES=[-2.7,-.45,-1.97,-1.16,2.93,.22,-3.11,-.02,-2.38,-.77,2.45,.69];
  const TAU=2*Math.PI;
  const ROOT={x:0,y:0};
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  const step=(p,angle,length)=>({x:p.x+Math.cos(angle)*length,y:p.y+Math.sin(angle)*length});
  const blend=(a,b,p)=>({x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p});
  const colorFor=key=>PALETTE[Math.floor(seeded(key||'map')()*PALETTE.length)];
  const quiet=track=>track.feedback==='skip'||track.feedback==='known'||track.feedback==='later';

  function seeded(key){
    let state=2166136261;
    for(const ch of key)state=Math.imul(state^ch.charCodeAt(0),16777619);
    return ()=>{
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      return state/4294967296;
    };
  }
  function filament(origin,angle,length,steps,random){
    const points=[origin];
    let heading=angle;
    for(let index=1;index<=steps;index++){
      heading+=(angle-heading)*.45+(random()-.5)*.3;
      points.push(step(points.at(-1),heading,length/steps*(.78+random()*.44)));
    }
    return points;
  }
  function twigs(path,angle,random,density){
    const offshoots=[];
    for(let i=2;i<path.length-1;i+=density){
      const side=Math.floor((i-2)/density)%2===0?1:-1;
      const fork=angle+side*(.44+random()*.42);
      const length=(path.length-i)*4+8+random()*19;
      const twig=filament(path[i],fork,length,4,random);
      offshoots.push(twig);
      if(length>33)offshoots.push(filament(twig[2],fork+.6,12+random()*12,3,random));
    }
    return offshoots;
  }
  const axon=[ROOT,...Array.from({length:39},(_,i)=>({x:Math.sin(i*.12)*22+Math.sin(i*.047+1)*30,y:14+i*8.1}))];
  const axonTip=axon.at(-1);
  const rootlets=twigs(axon.slice(-14),Math.PI/2,seeded('axon'),3);
  const OPENING=2600,GROWTH=890;

  function topology(tastes,tracks){
    const active=tastes.filter(taste=>!taste.avoid);
    return active.map((taste,index)=>{
      const random=seeded(taste.id);
      const angle=active.length<=ANGLES.length?ANGLES[index]:-Math.PI/2+index*TAU/active.length;
      const radius=118+(index%4)*13+(index<2?20:0)+(active.length>12&&index%2?22:0);
      const path=filament(ROOT,angle,radius,12,random);
      const anchor=path.at(-1);
      const tracksForTaste=tracks.filter(track=>track.taste===taste.id).reverse();
      const songs=tracksForTaste.map((track,slot)=>{
        const rng=seeded(track.uri);
        const angleOffset=(slot%7-3)*.265+(Math.floor(slot/7)%2)*.12;
        const heading=angle+angleOffset;
        const length=Math.min(165,51+Math.floor(slot/7)*13+slot%3*15+rng()*13);
        const branch=filament(anchor,heading,length,6,rng);
        const tip=branch.at(-1);
        const buds=track.feedback==='like'?[-.75,0,.75].map((offset,i)=>filament(tip,heading+offset,13+i*4,3,rng)):[];
        return {track,path:branch,twigs:twigs(branch,heading,rng,4),buds,tip};
      });
      const tendrils=twigs(path,angle,random,3);
      return {taste,anchor,path,twigs:tendrils,songs,color:colorFor(taste.id),depth:.35+random()*.56,
        spines:tendrils.map(twig=>twig.at(-1))};
    });
  }

  function mount({canvas,tooltip,signal,motion,lite,mapTone,onSelect}){
    const sprouts=new Map();
    let hotLink=null,links=[],branches=[],selected='',focused='',hits=[],active=false,frame=0,lastFrame=0,size=null,context;
    let zoom=1,cameraZoom=1,pan=ROOT,pointer=null,drag=null;
    let cursor=null,cameraPan=ROOT,openingStart=null,seenOpening=false;
    const pointers=new Map();
    let pinch=null,likedCount=0;
    const listen=(target,event,handler,options)=>target.addEventListener(event,handler,{signal,...options});

    function schedule(){
      if(active&&!frame&&!signal.aborted&&!document.hidden)frame=requestAnimationFrame(draw);
    }
    function burst(keys){
      if(!motion())return;
      const start=performance.now();
      keys.slice(0,32).forEach((key,index)=>sprouts.set(key,start+Math.min(index,7)*90));
      schedule();
    }
    function progress(key,now){
      if(!motion()||!sprouts.has(key))return 1;
      const time=clamp((now-sprouts.get(key))/GROWTH,0,1);
      return time*time*(3-2*time);
    }
    function impulse(path,key,now,tone,opacity,small=false){
      const started=sprouts.get(key);
      if(started===undefined||now<started)return;
      const phase=clamp((now-started)/GROWTH,0,1);
      const fraction=Math.min(1,phase*1.45)*(path.length-1);
      const index=Math.floor(fraction);
      const point=blend(path[index],path[Math.min(index+1,path.length-1)],fraction-index);
      const fade=opacity*(1-phase);
      if(!small)halo(point,13,tone,fade*.75);
      dot(point,small?2.7:3.9,'#f4fbff',fade);
      if(phase>.69)ring(path.at(-1),6+(phase-.69)*61,tone,fade);
    }
    function stroke(points,tone,alpha,width,end=1){
      if(end<=0)return;
      const count=(points.length-1)*end,complete=Math.floor(count);
      context.beginPath();
      context.moveTo(points[0].x,points[0].y);
      for(let i=1;i<=complete;i++)context.lineTo(points[i].x,points[i].y);
      if(complete<points.length-1){
        const p=blend(points[complete],points[complete+1],count-complete);
        context.lineTo(p.x,p.y);
      }
      context.globalAlpha=alpha;
      context.strokeStyle=tone;
      context.lineWidth=width;
      context.stroke();
    }
    function filamentGlow(path,tone,alpha,width,amount,glow=true){
      if(glow){
        stroke(path,tone,alpha*.08,width*5,amount);
        stroke(path,tone,alpha*.18,width*2.5,amount);
      }
      stroke(path,tone,alpha,width,amount);
    }
    function dot(p,r,tone,alpha){
      context.globalAlpha=alpha;
      context.fillStyle=tone;
      context.beginPath();
      context.arc(p.x,p.y,r,0,TAU);
      context.fill();
    }
    function halo(p,r,tone,alpha){
      const light=context.createRadialGradient(p.x,p.y,0,p.x,p.y,r);
      light.addColorStop(0,tone);
      light.addColorStop(1,'transparent');
      dot(p,r,light,alpha);
    }
    function ring(p,r,tone,alpha){
      context.globalAlpha=alpha;
      context.strokeStyle=tone;
      context.lineWidth=1.1;
      context.beginPath();
      context.arc(p.x,p.y,r,0,TAU);
      context.stroke();
    }
    function pulse(p,tone,alpha,phase){
      const radius=7+Math.sin(phase)*2;
      halo(p,radius*2.8,tone,.39*alpha);
      ring(p,radius,tone,.95*alpha);
      dot(p,radius*.49,'#f2f8ff',alpha);
    }
    function smooth(pts){
      const out=[pts[0]];
      for(let i=1;i<pts.length-1;i++){
        const a=pts[i],b=pts[i+1],m=blend(a,b,.5),p=i===1?pts[0]:blend(pts[i-1],a,.5);
        for(let k=1;k<=6;k++){const t=k/6,u=1-t;out.push({x:u*u*p.x+2*u*t*a.x+t*t*m.x,y:u*u*p.y+2*u*t*a.y+t*t*m.y});}
      }
      out.push(pts.at(-1));
      return out;
    }
    function flare(p,angle,len,tone,alpha){
      context.save();context.translate(p.x,p.y);context.rotate(angle);context.scale(1,.2);
      halo(ROOT,len,tone,alpha);halo(ROOT,len*.5,'#ffffff',alpha*.9);
      context.restore();
    }
    function conduit(path,tone,now){
      const pts=smooth(path),n=pts.length,t=now/900;
      for(const side of [1,-1]){
        const strand=pts.map((p,i)=>{
          const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],d=Math.hypot(b.x-a.x,b.y-a.y)||1;
          const w=Math.sin(Math.PI*i/(n-1))*5.5*Math.sin(i*.34+t*side*1.5+(side>0?0:Math.PI));
          return {x:p.x-(b.y-a.y)/d*w,y:p.y+(b.x-a.x)/d*w};
        });
        stroke(strand,tone,.55,.85);
      }
      stroke(pts,tone,.11,9);stroke(pts,tone,.22,3.4);stroke(pts,'#ffffff',.96,1.1);
      for(const [p,q] of [[pts[0],pts[3]],[pts.at(-1),pts.at(-4)]]){
        flare(p,Math.atan2(q.y-p.y,q.x-p.x),24,tone,.9);dot(p,2.1,'#ffffff',1);
      }
      const spark=pts[Math.floor((now/1500)%1*(n-1))];
      halo(spark,10,'#ffffff',.85);dot(spark,1.8,'#ffffff',1);
    }
    function linkAt(p){
      let best=null,min=9;
      for(const link of links){
        const s=link.screen;
        for(let i=1;i<s.length;i++){
          const a=s[i-1],dx=s[i].x-a.x,dy=s[i].y-a.y;
          const t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);
          const d=Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);
          if(d<min){min=d;best=link;}
        }
      }
      return best;
    }
    function draw(now){
      frame=0;
      if(!active||document.hidden)return;
      const animated=motion(), economy=lite();
      const opening=animated&&openingStart!==null?clamp((now-openingStart)/OPENING,0,1):1;
      const cursorMoving=pointer&&(!cursor||Math.hypot(pointer.x-cursor.x,pointer.y-cursor.y)>.5);
      const continuous=animated&&(opening<1||sprouts.size>0||!economy||Boolean(cursorMoving));
      if(continuous&&now-lastFrame<(economy?30:14)){schedule();return;}
      lastFrame=now;
      const rect=canvas.getBoundingClientRect();
      const width=Math.floor(rect.width),height=Math.floor(rect.height);
      if(width<2||height<2)return;
      context??=canvas.getContext('2d');
      if(!context)return;
      const dpr=Math.min(economy?1:1.5,window.devicePixelRatio||1,(economy?720:1100)/Math.max(width,height));
      const pixelWidth=Math.round(width*dpr),pixelHeight=Math.round(height*dpr);
      if(canvas.width!==pixelWidth||canvas.height!==pixelHeight){canvas.width=pixelWidth;canvas.height=pixelHeight;}
      const ease=animated&&!drag?.moved&&!pinch ? .24 : 1;
      cameraZoom+=(zoom-cameraZoom)*ease;
      cameraPan=blend(cameraPan,pan,ease);
      if(Math.abs(zoom-cameraZoom)<.003)cameraZoom=zoom;
      if(Math.hypot(pan.x-cameraPan.x,pan.y-cameraPan.y)<.5)cameraPan=pan;
      if(pointer)cursor=blend(cursor||pointer,pointer,animated?.24:1);
      else if(!animated||economy)cursor=null;
      const scale=Math.min(width/690,height/535)*cameraZoom;
      const phase=animated&&!economy?now:0;
      const depth=animated&&cursor&&!drag?{x:(cursor.x/width-.5)*32,y:(cursor.y/height-.5)*23}:ROOT;
      size={width,height,x:width*.5+cameraPan.x,y:height*.365+cameraPan.y};
      const layer=(z=.5)=>{
        const x=size.x+depth.x*z+(phase?Math.sin(phase/1700+z*6)*3:0);
        const y=size.y+depth.y*z+(phase?Math.cos(phase/1900+z*5)*3:0);
        context.setTransform(dpr*scale,0,0,dpr*scale,dpr*x,dpr*y);
        return p=>({x:p.x*scale+x,y:p.y*scale+y});
      };
      context.setTransform(dpr,0,0,dpr,0,0);
      context.globalCompositeOperation='source-over';
      context.clearRect(0,0,width,height);
      context.globalCompositeOperation=animated?'lighter':'source-over';
      context.lineCap='round';
      context.lineJoin='round';
      hits=[];links=[];
      const axonProjection=layer();
      filamentGlow(axon,'#677edc',.68,1.85,opening,animated);
      if(opening===1){
        for(const twig of rootlets)stroke(twig,'#5aaef9',.3,1.15);
        for(let i=0;i<Math.min(8,likedCount);i++){
          const segment=axon.slice(3+i*4,7+i*4);
          filamentGlow(segment,'#ff9a39',.82,3.4,1,animated);
        }
        pulse(axonTip,'#71c1ff',.95,phase/320);
        hits.push({screen:axonProjection(axonTip),discovery:true,label:orbitText('Descobrir músicas')});
      }
      for(const branch of branches){
        const project=layer(branch.depth),tone=branch.color;
        const selectedBranch=selected===branch.taste.id;
        const hotBranch=hotLink?.taste===branch.taste.id;
        const alpha=selected&&!selectedBranch?.24:hotLink&&!hotBranch?.2:1;
        const growth=progress(branch.taste.id,now);
        links.push({taste:branch.taste.id,label:branch.taste.label,screen:branch.path.map(project)});
        const visible=opening<1?Math.min(growth,Math.max(.04,opening*1.45-.35)):growth;
        const glowing=animated&&alpha===1;
        filamentGlow(branch.path,tone,.84*alpha,selectedBranch?3:2.05,visible,glowing&&(selectedBranch||hotBranch));
        if(animated)impulse(branch.path,branch.taste.id,now,tone,alpha,economy);
        for(const twig of branch.twigs)stroke(twig,tone,(selectedBranch||hotBranch?.5:.13)*alpha,1.03,Math.max(0,(visible-.22)/.78));
        if(visible<1)continue;
        if(selectedBranch||hotBranch)for(const tip of branch.spines)dot(tip,1.15,tone,.78*alpha);
        for(const song of branch.songs){
          const track=song.track,liked=track.feedback==='like',fade=quiet(track)?.31:1;
          const c=liked?'#ffb075':track.source==='heard'?'#8bdac9':tone,p=progress(track.uri,now),screen=project(song.tip);
          const near=cursor&&Math.hypot(screen.x-cursor.x,screen.y-cursor.y)<88;
          links.push({taste:branch.taste.id,uri:track.uri,label:track.title+' · '+track.artist,screen:song.path.map(project)});
          filamentGlow(song.path,c,.54*alpha*fade,liked?1.55:1.04,p,glowing&&(liked||near));
          if(near||selectedBranch||hotBranch)for(const twig of song.twigs)stroke(twig,c,.4*alpha*fade,.85,Math.max(0,(p-.32)/.68));
          if(animated)impulse(song.path,track.uri,now,c,alpha,economy);
          if(p<1)continue;
          for(const bud of song.buds){
            stroke(bud,c,.78*alpha,1.12);
            dot(bud.at(-1),1.4,c,.8*alpha);
          }
          const highlighted=track.uri===focused;
          dot(song.tip,highlighted?4.8:liked?4.1:2.75,c,alpha*fade);
          if(highlighted)ring(song.tip,9,c,alpha);
          if((!economy&&liked)||near)halo(song.tip,liked?18:14,c,.47*alpha);
          hits.push({screen,taste:branch.taste.id,uri:track.uri,label:track.title+' · '+track.artist});
        }
        const tail=branch.path.at(-2);
        flare(branch.anchor,Math.atan2(branch.anchor.y-tail.y,branch.anchor.x-tail.x),26,tone,.55*alpha);
        if(hotBranch)conduit(hotLink.uri?branch.songs.find(s=>s.track.uri===hotLink.uri)?.path||branch.path:branch.path,tone,animated?now:0);
        pulse(branch.anchor,tone,alpha,phase/320+branch.depth*3);
        if(alpha===1&&scale>=.54&&(!economy||selectedBranch||branches.length<=6)){
          context.globalAlpha=.68;
          context.font='12px system-ui,sans-serif';
          context.fillStyle=tone;
          const side=branch.anchor.x<0?-1:1;
          context.textAlign=side<0?'right':'left';
          context.textBaseline='middle';
          const mode=context.globalCompositeOperation,lx=branch.anchor.x+side*13;
          context.globalCompositeOperation='source-over';
          context.lineJoin='round';context.lineWidth=4;context.strokeStyle='#090b17';
          context.globalAlpha=.8*alpha;context.strokeText(branch.taste.label,lx,branch.anchor.y,108);
          context.globalAlpha=.92*alpha;context.fillText(branch.taste.label,lx,branch.anchor.y,108);
          context.globalCompositeOperation=mode;
        }
        hits.push({screen:project(branch.anchor),taste:branch.taste.id,label:branch.taste.label});
      }
      layer();
      const soma=11+Math.min(6,likedCount),swell=1+Math.sin(phase/670)*.08;
      const customTone=mapTone?.();
      ring(ROOT,soma*3.15,customTone||'#91a3ff',.23);
      ring(ROOT,soma*2.23,'#b4c0ff',.37);
      halo(ROOT,soma*3.8*swell,customTone||'#5858db',.65);
      for(const [x,y] of [[0,0],[3.8,-2.2],[-3,2.7]])halo({x,y},soma*1.9*swell,'#8bbdff',.48);
      flare(ROOT,0,soma*5,'#8bbdff',.42);flare(ROOT,Math.PI/2.6,soma*3.6,'#a499ff',.3);
      dot(ROOT,soma*.47,customTone||'#e3f4ff',.98);
      for(const p of [{x:-4,y:3},{x:5,y:1},{x:-1,y:-6},{x:3,y:5}])dot(p,1.38,'#ffac62',.95);
      if(animated&&pointer&&cursor){
        context.setTransform(dpr,0,0,dpr,0,0);
        halo(cursor,90,'#71aaff',.22);
      }
      const nodeHit=hitAt(pointer),prev=hotLink;
      hotLink=pointer&&!drag?.moved&&!pinch&&!nodeHit?linkAt(pointer):null;
      updateHint(nodeHit||hotLink);
      if((prev?.uri||prev?.taste||'')!==(hotLink?.uri||hotLink?.taste||''))schedule();
      for(const [key,start] of sprouts){if(now-start>=GROWTH||!animated)sprouts.delete(key);}
      if(opening===1)openingStart=null;
      if(continuous||cameraZoom!==zoom||cameraPan!==pan)schedule();
    }
    function hitAt(p){
      if(!p||!size)return null;
      let nearest=null,distance=15;
      for(const hit of hits){
        const d=Math.hypot(hit.screen.x-p.x,hit.screen.y-p.y);
        if(d<distance){nearest=hit;distance=d;}
      }
      return nearest;
    }
    function updateHint(hit){
      const shown=hit&&!drag?.moved&&!pinch;
      tooltip.hidden=!shown;
      canvas.dataset.pointer=drag?.moved?'drag':shown?'node':'';
      if(!shown)return;
      tooltip.textContent=hit.label;
      const edge=4;
      tooltip.style.left=clamp(pointer.x+12,edge,Math.max(edge,size.width-tooltip.offsetWidth-edge))+'px';
      const top=pointer.y>56?pointer.y-36:pointer.y+18;
      tooltip.style.top=clamp(top,edge,Math.max(edge,size.height-tooltip.offsetHeight-edge))+'px';
    }
    function position(event){
      const r=canvas.getBoundingClientRect();
      return {x:event.clientX-r.left,y:event.clientY-r.top};
    }
    function movePan(x,y){
      const {width,height}=size||{width:0,height:0};
      pan={x:clamp(x,-width*.8*zoom,width*.8*zoom),y:clamp(y,-height*.8*zoom,height*.8*zoom)};
    }
    function changeZoom(direction,at){
      if(!direction){zoom=1;pan=ROOT;}
      else{
        const next=clamp(zoom*1.25**direction,.7,3);
        if(next===zoom)return;
        const factor=next/zoom;
        zoom=next;
        if(at&&size)movePan(pan.x+(at.x-size.x)*(1-factor),pan.y+(at.y-size.y)*(1-factor));
        else movePan(pan.x,pan.y);
      }
      schedule();
    }
    function touchSpan(){
      const [first,second]=pointers.values();
      return {distance:Math.hypot(second.x-first.x,second.y-first.y),
        center:{x:(first.x+second.x)/2,y:(first.y+second.y)/2}};
    }
    listen(canvas,'pointerdown',event=>{
      if(event.button!==0)return;
      if(event.pointerType==='touch'){
        pointers.set(event.pointerId,position(event));
        canvas.setPointerCapture?.(event.pointerId);
        if(pointers.size===2){pinch=touchSpan();drag=null;pointer=null;return;}
      }
      if(drag||pinch)return;
      pointer=position(event);
      drag={id:event.pointerId,start:pointer,origin:pan,moved:false};
      canvas.setPointerCapture?.(drag.id);
    });
    listen(canvas,'pointermove',event=>{
      if(pointers.has(event.pointerId))pointers.set(event.pointerId,position(event));
      if(pinch&&pointers.size>=2){
        const span=touchSpan();
        if(pinch.distance>4&&span.distance>4)changeZoom(Math.log(span.distance/pinch.distance)/Math.log(1.25),span.center);
        pinch=span;
        return;
      }
      if(drag&&drag.id!==event.pointerId)return;
      pointer=position(event);
      if(drag){
        const x=pointer.x-drag.start.x,y=pointer.y-drag.start.y;
        drag.moved ||= Math.hypot(x,y)>5;
        if(drag.moved)movePan(drag.origin.x+x,drag.origin.y+y);
      }
      schedule();
    });
    listen(canvas,'pointerup',event=>{
      pointers.delete(event.pointerId);
      if(pinch){if(!pointers.size)pinch=null;schedule();return;}
      if(drag?.id!==event.pointerId)return;
      pointer=position(event);
      const target=drag.moved?null:hitAt(pointer)||linkAt(pointer);
      drag=null;
      if(target)onSelect(target);
      if(event.pointerType==='touch')pointer=null;
      schedule();
    });
    function clearPointer(){pointer=null;cursor=null;drag=null;pinch=null;pointers.clear();updateHint(null);schedule();}
    listen(canvas,'pointercancel',clearPointer);
    listen(canvas,'lostpointercapture',()=>{if(drag)clearPointer();});
    listen(canvas,'pointerleave',()=>{if(!drag)clearPointer();});
    listen(canvas,'wheel',event=>{
      if((!event.ctrlKey&&!canvas.closest('.neuro-page[data-expanded=true]'))||!event.deltaY)return;
      event.preventDefault();
      changeZoom(event.deltaY>0?-1:1,position(event));
    },{passive:false});
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
    observer?.observe(canvas);
    if(!observer)listen(window,'resize',schedule);
    listen(document,'visibilitychange',schedule);
    signal.addEventListener('abort',()=>{observer?.disconnect();if(frame)cancelAnimationFrame(frame);},{once:true});
    return {
      update(tastes,tracks,focus,track){
        branches=topology(tastes,tracks);
        likedCount=tracks.filter(track=>track.feedback==='like').length;
        selected=focus;
        focused=track;
        schedule();
      },
      refresh:schedule,
      show(value){
        active=value;
        if(active){
          if(!seenOpening&&motion()){openingStart=performance.now();seenOpening=true;}
          schedule();
        }else{
          clearPointer();openingStart=null;sprouts.clear();
          if(frame)cancelAnimationFrame(frame);
          frame=0;hits=[];context=null;
          if(canvas.width!==1||canvas.height!==1){canvas.width=1;canvas.height=1;}
        }
      },
      burst,zoom:changeZoom
    };
  }
  return {mount,colorFor};
})();

/* Connect the music profile and recommendations to the map and its accessible controls. */
const OrbitNeuro=(()=>{
  const T=OrbitTaste;
  const BOLDNESS=[
    [orbitText('Zona de conforto'),orbitText('Faixas novas bem próximas dos seus gêneros e climas.')],
    [orbitText('Perto do gosto'),orbitText('Artistas diferentes dentro do que você costuma ouvir.')],
    [orbitText('Equilíbrio'),orbitText('Mistura faixas familiares e gêneros vizinhos.')],
    [orbitText('Exploração'),orbitText('Busca estilos vizinhos com algo em comum com seu gosto.')],
    [orbitText('Me surpreenda'),orbitText('Busca outros gêneros ou épocas e explica o que os conecta.')]
  ];
  function node(tag,label,className){
    const el=document.createElement(tag);
    if(label)el.textContent=label;
    if(className)el.className=className;
    return el;
  }
  function control(label,action,detail={}){
    const button=node('button',label,'chip');
    button.type='button';
    Object.assign(button.dataset,{neuro:action,...detail});
    return button;
  }
  function initialize(app,{music,client,signal,notify,ensureConnection,isDemo,motion,lite,mapTone,listening=new T.Listening(),audioAnalysis,getTrack}){
    const $=selector=>app.querySelector(selector);
    const panel=$('[data-page=neuro]');
    let profile=new T.Profile();
    const status=$('.neuro-status'),results=$('.neuro-results'),groups=$('.neuro-groups');
    let selected='',focusedTrack='',loading=false,playing=false,visible=false,learningRevision=-1;
    const queued=new Set(),learning=$('.neuro-learning'),dial=$('#orbit-neuro-boldness');
    let shownHeard=new Set(),guidePicks=[],guideResults=new Map(),guideRun=0,guidePrompted=false;
    let memoryLimit=18,pendingImport=null,savingPlaylist=false,playlistDraft=null;
    const guide=$('.neuro-guide'),memory=$('.neuro-memory'),memoryStatus=$('.neuro-memory-status');
    const mutedFeedback=['skip','known','later'];
    const listen=(target,event,handler)=>target.addEventListener(event,handler,{signal});
    const graph=OrbitNeuroGraph.mount({
      canvas:$('.neuro-canvas'),tooltip:$('.neuro-hint'),signal,motion,lite,mapTone,
      onSelect(hit){
        if(hit.discovery){
          ($(canRecommend()?'[data-neuro=recommend]':'.neuro-input')).focus();
          return;
        }
        selected=hit.taste;
        focusedTrack=hit.uri||'';
        graph.burst(focusedTrack?[focusedTrack]:[selected]);
        render();
        if(hit.uri){
          const target=[...results.querySelectorAll('.neuro-track')].find(card=>card.dataset.neuroTrack===hit.uri);
          target?.querySelector('button')?.focus();
        }
      }
    });
    function saveState(saved){if(!saved)notify(orbitText('Seu navegador não conseguiu salvar o mapa. As alterações valem nesta abertura.'));}
    function statusText(text){status.textContent=text;}
    function paintBoldness(){
      const [name,description]=BOLDNESS[profile.boldness];
      dial.value=profile.boldness;
      dial.setAttribute('aria-valuetext',name);
      dial.style.setProperty('--neuro-slider-fill',(profile.boldness*25)+'%');
      $('.neuro-boldness-name').textContent=name;
      $('.neuro-boldness-help').textContent=description;
    }
    function canRecommend(){return !isDemo&&!loading;}
    function updateLearning(force=false){
      if(isDemo||!force&&(!visible||learningRevision===listening.revision))return;
      learningRevision=listening.revision;
      const newBranches=profile.syncLearned(listening);
      const heard=profile.heardTracks(listening).map(row=>row.uri);
      graph.burst([...newBranches,...heard.filter(uri=>!shownHeard.has(uri))]);
      shownHeard=new Set(heard);
      render();
    }
    function outputTracks(){
      const favorites=profile.seedTracks();
      const others=[...profile.tracks,...profile.heardTracks(listening)];
      return [...favorites,...others.filter(row=>!favorites.some(track=>T.sameTrack(track,row)))];
    }
    function usableDiscoveries(){return profile.tracks.filter(row=>!mutedFeedback.includes(row.feedback));}
    function describeFacts(facts){
      const keys=[orbitText('Dó'),orbitText('Dó♯'),orbitText('Ré'),orbitText('Mi♭'),orbitText('Mi'),orbitText('Fá'),orbitText('Fá♯'),orbitText('Sol'),orbitText('Lá♭'),orbitText('Lá'),orbitText('Si♭'),orbitText('Si')];
      const key=keys[facts.key];
      const mode=facts.mode===1?' maior':facts.mode===0?' menor':'';
      return [facts.tempo&&facts.tempo+' BPM',facts.timeSignature&&facts.timeSignature+orbitText(' tempos por compasso'),key&&key+mode].filter(Boolean);
    }
    function renderGroups(){
      paintBoldness();
      const active=profile.tastes.filter(entry=>!entry.avoid);
      const count=profile.tracks.length+profile.seeds.length;
      $('.neuro-keys').hidden=!profile.tracks.length;
      const map=$('.neuro-map');
      map.dataset.hasSelection=String(Boolean(selected));
      map.style.setProperty('--neuro-selection',OrbitNeuroGraph.colorFor(selected));
      $('.neuro-count').textContent=active.length+' '+(active.length===1?'ramo':'ramos')+' · '+count+' '+(count===1?orbitText('música encontrada'):orbitText('músicas encontradas'));
      const likes=profile.tracks.filter(track=>track.feedback==='like').length;
      $('.neuro-liked').textContent=likes+' '+(likes===1?'curtida':'curtidas');
      $('.neuro-map-empty').hidden=active.length>0;
      learning.checked=listening.enabled;
      learning.disabled=isDemo;
      const heard=listening.learned().length;
      $('.neuro-learned-count').textContent=isDemo?orbitText('Aprendizado disponível no Spotify desktop.'):
        heard?heard+(heard===1?orbitText(' faixa no perfil de escuta.'):orbitText(' faixas no perfil de escuta.')):orbitText('O mapa aprende após 30 segundos de reprodução acompanhada ou ao estudar uma faixa.');
      const all=control(orbitText('Todos'),'filter');
      all.setAttribute('aria-pressed',String(!selected));
      groups.replaceChildren(all);
      for(const entry of profile.tastes){
        const chip=node('div',null,'neuro-taste');
        const button=control(entry.label,entry.avoid?'avoid':'filter',{taste:entry.id});
        const color=OrbitNeuroGraph.colorFor(entry.id);
        if(entry.avoid){
          button.textContent='Evitar: '+entry.label;
          button.disabled=true;
        }else{
          button.style.setProperty('--neuro-color',color);
          button.classList.add('neuro-anchor');
          if(entry.source==='heard')button.title=orbitText('Artista aprendido pela escuta');
          button.setAttribute('aria-pressed',String(selected===entry.id));
        }
        const remove=control('×','remove',{taste:entry.id});
        remove.setAttribute('aria-label',orbitText('Remover ')+entry.label);
        remove.disabled=loading;
        chip.append(button,remove);
        groups.append(chip);
      }
      $('[data-neuro=recommend]').disabled=!canRecommend();
      $('[data-neuro=recommend]').textContent=loading?orbitText('Buscando músicas…'):orbitText('Descobrir músicas');
      $('[data-neuro=clear]').disabled=loading||(!profile.tastes.length&&!listening.rows.size&&!profile.history.size);
      $('[data-neuro=queue-all]').disabled=!music.enqueue||!usableDiscoveries().some(row=>!queued.has(row.uri));
      $('[data-neuro=import-confirm]').disabled=loading;
      $('[data-neuro=save-playlist]').disabled=!music.savePlaylist||savingPlaylist||(!usableDiscoveries().length&&!playlistDraft);
      $('[data-neuro=save-playlist]').textContent=playlistDraft?orbitText('Concluir playlist privada'):orbitText('Salvar em playlist privada');
      for(const entry of panel.querySelectorAll('[data-neuro=guide-open]'))entry.disabled=isDemo;
      $('[data-neuro=companion-queue]').disabled=$('[data-neuro=queue-all]').disabled;
      $('[data-neuro=companion-find]').disabled=!canRecommend();
      $('.neuro-preference').querySelector('button[type=submit]').disabled=loading;
    }
    function explanation(track){
      const block=node('div',null,'neuro-explanation');
      block.append(node('span',orbitText('Por que essa?'),'neuro-reason-label'));
      block.append(node('p',track.reason||orbitText('A Companhia não informou o motivo desta descoberta.'),'neuro-reason'));
      const detail=node('details',null,'neuro-correction');
      detail.append(node('summary',track.correction?orbitText('Ver ou editar correção'):orbitText('Corrigir motivo')));
      const form=node('form',null,'neuro-correction-form');
      form.dataset.uri=track.uri;
      const label=node('label',orbitText('O que chamou sua atenção?'),'field');
      const input=node('textarea');
      input.name='correction';
      input.placeholder=orbitText('Ex.: Foi pela batida e pela energia.');
      input.rows=2;
      input.maxLength=180;
      input.value=track.correction||'';
      label.append(input);
      form.append(label);
      const submit=node('button',orbitText('Salvar correção'),'chip');
      submit.type='submit';
      const remove=node('button',orbitText('Apagar correção'),'text-button');
      remove.type='button';
      remove.dataset.neuro='remove-correction';
      remove.hidden=!track.correction;
      form.append(submit,remove);
      detail.append(form);
      block.append(detail);
      return block;
    }
    function renderResults(){
      let tracks=outputTracks();
      if(selected)tracks=tracks.filter(item=>item.taste===selected);
      const focus=profile.tastes.find(entry=>entry.id===selected);
      $('.neuro-results-heading').textContent=focus?.label||orbitText('Faixas do mapa');
      tracks=tracks.slice().sort((a,b)=>Number(mutedFeedback.includes(a.feedback))-Number(mutedFeedback.includes(b.feedback)));
      const editors=new Map([...results.querySelectorAll('.neuro-correction[open] form')].map(form=>{
        return [form.dataset.uri,form.elements.correction.value];
      }));
      results.replaceChildren();
      if(!tracks.length){
        results.append(node('p',selected?orbitText('Ainda não há músicas encontradas neste ramo.'):orbitText('As recomendações encontradas aparecem aqui e no mapa.'),'subtitle'));
        return;
      }
      for(const track of tracks){
        const card=node('article',null,'neuro-track');
        card.dataset.neuroTrack=track.uri;
        card.dataset.focused=String(track.uri===focusedTrack);
        card.style.setProperty('--neuro-track-color',OrbitNeuroGraph.colorFor(track.taste));
        if(mutedFeedback.includes(track.feedback))card.classList.add('neuro-quiet');
        const header=node('div',null,'neuro-track-main');
        const play=control(orbitText('Tocar'),'play',{uri:track.uri});
        play.setAttribute('aria-label',orbitText('Tocar ')+track.title);
        if(track.cover){
          const cover=node('img',null,'neuro-track-art');
          cover.src=track.cover;
          cover.alt='';
          cover.loading='lazy';
          cover.onerror=()=>cover.remove();
          header.append(cover);
        }
        const titles=node('div',null,'neuro-track-titles');
        titles.append(node('h3',track.title),node('p',track.artist));
        header.append(titles,play);
        card.append(header);
        if(track.source==='seed'){
          card.append(node('p',orbitText('Favorita escolhida por você'),'neuro-reason'));
        }else if(track.source==='heard'){
          card.append(node('p',[track.studied?orbitText('Estudada'):orbitText('Ouvida'),...describeFacts(track.facts)].join(' · '),'neuro-reason'));
        }else{
          const reason=explanation(track);
          if(editors.has(track.uri)){
            reason.querySelector('details').open=true;
            reason.querySelector('textarea').value=editors.get(track.uri);
          }
          card.append(reason);
        }
        const actions=node('div',null,'neuro-feedback');
        const queue=control(queued.has(track.uri)?orbitText('Na fila'):orbitText('Adicionar à fila'),'queue',{uri:track.uri});
        queue.disabled=!music.enqueue||queued.has(track.uri);
        actions.append(queue);
        for(const [value,label] of track.source?[]:[['like',orbitText('Curtir')],['skip',orbitText('Não curtir')],['later',orbitText('Agora não')]]){
          const button=control(label,'feedback',{uri:track.uri,feedback:value});
          button.setAttribute('aria-pressed',String(track.feedback===value));
          button.setAttribute('aria-keyshortcuts',String(['like','skip','later'].indexOf(value)+1));
          actions.append(button);
        }
        card.append(actions);results.append(card);
      }
    }
    function render(){
      if(!profile.tastes.some(entry=>entry.id===selected&&!entry.avoid))selected='';
      renderGroups();renderResults();paintMemory();graph.update(profile.tastes,outputTracks(),selected,focusedTrack);
    }
    async function recommend({hint='',current=getTrack?.(),requestSignal=signal}={}){
      if(!canRecommend())return null;
      loading=true;
      $('.neuro-confirm').hidden=true;
      updateLearning(true);
      renderGroups();
      statusText(orbitText('Pedindo recomendações à Companhia…'));
      let failure,ideas=[],fromCatalog=false,unconfirmed=0;
      const boldness=profile.boldness;
      try{
        requestSignal.throwIfAborted();
        const anchors=profile.tastes.slice();
        if(!anchors.some(taste=>!taste.avoid))anchors.push({id:'discover',label:orbitText('Descobertas'),avoid:false,source:'discover'});
        try{
          await ensureConnection();
          requestSignal.throwIfAborted();
          if(!client.connected||!client.ready)throw new Error(orbitText('Conecte e escolha uma IA em Conexões para receber sugestões.'));
          const response=await client.request('/chat',{
            kind:'recommend',boldness,seeds:profile.seeds.map(({title,artist})=>({title:title.slice(0,90),artist:artist.slice(0,70)})),corrections:profile.corrections(),tastes:profile.payload(anchors,listening),previous:profile.previousIdeas(),
            hint,reference:current?.title&&current?.artist?{title:current.title,artist:current.artist}:undefined,
            expectedProvider:client.provider||undefined,expectedModel:client.provider?client.model:undefined
          },requestSignal);
          if(!Array.isArray(response.items))throw new Error(orbitText('Atualize o Companion para usar o mapa neural.'));
          ideas=response.items.slice(0,4);
        }catch(error){requestSignal.throwIfAborted();failure=error;}
        const hits=[],seen=new Set();
        const past=[...profile.history.values(),...profile.tracks,...profile.seeds,...listening.learned()];
        const known=new Set([...past.map(row=>T.trackKey(row.title,row.artist)),T.trackKey(current?.title,current?.artist)]);
        const unavailable=new Set([...past.map(track=>track.uri),current?.uri]);
        const avoid=new Set(profile.tastes.filter(t=>t.avoid).map(t=>T.standard(t.label)));
        const eligible=track=>!unavailable.has(track.uri)&&!avoid.has(T.standard(track.artist))&&
          !known.has(T.trackKey(track.title,track.artist));
        statusText(orbitText('Conferindo as faixas no catálogo do Spotify…'));
        for(const idea of ideas){
          requestSignal.throwIfAborted();
          const anchor=anchors[idea?.taste];
          if(!anchor||anchor.avoid||typeof idea.title!=='string'||typeof idea.artist!=='string')continue;
          const key=T.trackKey(idea.title,idea.artist);
          if(seen.has(key)||known.has(key)||avoid.has(T.standard(idea.artist)))continue;
          seen.add(key);
          try{
            const report=await music.search((idea.title+' '+idea.artist).slice(0,200),{type:'track'});
            const track=report?.groups?.find(group=>group.kind==='track')?.items?.find(item=>T.matchesTrack(item,idea)&&eligible(item));
            if(track){
              hits.push({track,idea,taste:anchor.id});
              unavailable.add(track.uri);known.add(T.trackKey(track.title,track.artist));
            }else unconfirmed++;
          }catch(error){failure=error;break;}
        }
        requestSignal.throwIfAborted();
        if(!hits.length&&!hint&&boldness<=2){
          const learned=profile.tastes.find(taste=>taste.source==='heard');
          const artist=learned?.artist||current?.artist?.split(', ')[0];
          if(artist&&!avoid.has(T.standard(artist))){
            try{
              const found=await music.search(artist,{type:'track'});
              const matches=found.groups?.find(group=>group.kind==='track')?.items||[];
              for(const track of matches){
                const idea={title:track.title,artist,reason:orbitText('Outra faixa de ')+artist};
                if(!eligible(track)||!T.matchesTrack(track,idea))continue;
                hits.push({track,idea,taste:learned?.id||'discover'});
                unavailable.add(track.uri);known.add(T.trackKey(track.title,track.artist));
                if(hits.length===3)break;
              }
              fromCatalog=hits.length>0;
            }catch(error){failure=error;}
          }
        }
        requestSignal.throwIfAborted();
        if(!hits.length&&failure)throw new Error(failure.message+orbitText(' O mapa e os visualizadores continuam disponíveis.'));
        if(hits.some(hit=>hit.taste==='discover'))profile.discoveryBranch();
        const {fresh,saved}=profile.remember(hits);
        saveState(saved);
        if(fresh.length){
          selected='';focusedTrack='';
          graph.burst(fresh.map(track=>track.uri));
          statusText(fromCatalog?(failure?orbitText('Companhia indisponível. Mostrando outras faixas do artista no Spotify.'):orbitText('Mostrando faixas do artista encontradas diretamente no Spotify.')):
            (fresh.length===1?orbitText('Uma descoberta confirmada e adicionada ao mapa.'):fresh.length+orbitText(' descobertas confirmadas e adicionadas ao mapa.'))+
            (unconfirmed?orbitText(' Sugestões sem correspondência ficaram de fora.'):''));
        }else statusText(orbitText('Nenhuma faixa nova confirmada. Tente outro pedido ou adicione um gosto.'));
        return {fresh,fromCatalog};
      }catch(error){
        if(!requestSignal.aborted)statusText(error.message||orbitText('Não consegui buscar músicas agora.'));
        throw error;
      }finally{
        loading=false;
        if(!signal.aborted)render();
      }
    }

    async function study(track,requestSignal){
      if(isDemo||!listening.track(track))throw new Error(orbitText('Toque uma música do catálogo do Spotify para estudar a faixa.'));
      let timer,facts={};
      try{
        const analysis=await Promise.race([
          Promise.resolve().then(()=>audioAnalysis?.(track.uri)),
          new Promise(resolve=>{timer=setTimeout(()=>resolve(null),5000);})
        ]);
        facts=T.audioFacts(analysis?.track);
      }catch{}finally{clearTimeout(timer);}
      requestSignal.throwIfAborted();
      const row=listening.study(track,facts);
      updateLearning(true);
      const details=describeFacts(row.facts);
      return orbitText('Registrei ')+row.title+' de '+row.artist+orbitText(' no perfil. ')+
        (details.length?orbitText('Dados do Spotify: ')+details.join(', ')+'.':orbitText('O Spotify disponibilizou os dados de catálogo; a análise de áudio desta faixa está indisponível.'));
    }

    async function play(track){
      if(!track)throw new Error(orbitText('Nenhuma descoberta nova está disponível para tocar.'));
      await music.play({...track,kind:'track',playable:true});
    }
    async function enqueue(tracks=usableDiscoveries()){
      if(!music.enqueue)throw new Error(orbitText('A fila requer a extensão do ORBIT no Spotify.'));
      const candidates=tracks.filter(track=>!queued.has(track.uri)).slice(0,4);
      if(!candidates.length)throw new Error(orbitText('Não há novas descobertas para adicionar à fila.'));
      const added=await music.enqueue(candidates);
      for(const uri of added)queued.add(uri);
      if(!signal.aborted)render();
      if(!added.length)throw new Error(orbitText('As faixas escolhidas já estão tocando ou estão na fila.'));
      return added;
    }
    function report(error){
      if(!signal.aborted){statusText(error.message);notify(error.message);}
    }
    function paintGuide(){
      const slots=$('.neuro-guide-slots');
      slots.replaceChildren();
      for(let index=0;index<3;index++){
        const track=guidePicks[index],slot=node('div',null,'neuro-slot');
        if(track){
          slot.append(node('b',track.title),node('small',track.artist));
          const remove=control('×','seed-remove',{uri:track.uri});
          remove.setAttribute('aria-label',orbitText('Remover ')+track.title+orbitText(' da seleção'));
          slot.append(remove);
        }else slot.append(node('span',orbitText('Faixa ')+(index+1)));
        slots.append(slot);
      }
      $('[data-neuro=guide-save]').disabled=guidePicks.length!==3;
      $('[data-neuro=guide-save]').textContent=profile.seeds.length?orbitText('Salvar favoritas'):orbitText('Criar meus neurônios');
      const results=$('.neuro-guide-results');
      results.replaceChildren();
      for(const track of guideResults.values()){
        const button=control(track.title+' · '+track.artist,'seed-add',{uri:track.uri});
        button.disabled=guidePicks.length===3||guidePicks.some(row=>T.sameTrack(row,track));
        results.append(button);
      }
    }
    function openGuide(focus=false){
      if(isDemo)return;
      guideRun++;
      guidePicks=profile.seeds.slice();
      guideResults.clear();
      guide.hidden=false;
      $('#orbit-guide-search').value='';
      $('.neuro-guide-status').textContent='';
      paintGuide();
      if(focus){guide.scrollIntoView?.({block:'nearest'});$('#orbit-guide-search').focus();}
    }
    function closeGuide(){
      guideRun++;
      guide.hidden=true;
      profile.guideSeen=true;
      saveState(profile.save());
    }
    listen($('.neuro-guide-form'),'submit',async event=>{
      event.preventDefault();
      const query=$('#orbit-guide-search').value.trim();
      if(!query)return;
      const run=++guideRun,note=$('.neuro-guide-status');
      guideResults.clear();paintGuide();
      note.textContent=orbitText('Buscando no Spotify…');
      try{
        const result=await music.search(query,{type:'track'});
        if(run!==guideRun||signal.aborted)return;
        const tracks=result.groups?.find(group=>group.kind==='track')?.items||[];
        for(const track of tracks.filter(row=>row.playable&&T.isSpotifyTrack(row.uri)&&row.artist).slice(0,6)){
          guideResults.set(track.uri,track);
        }
        note.textContent=guideResults.size?orbitText('Selecione a faixa certa.'):orbitText('Nenhuma faixa disponível para essa busca.');
        paintGuide();
      }catch(error){if(run===guideRun&&!signal.aborted)note.textContent=error.message;}
    });

    function paintMemory(){
      const tastes=profile.tastes.filter(row=>!row.avoid&&row.source!=='seed').map(row=>row.label);
      const summary=$('.neuro-memory-summary');
      summary.textContent=(tastes.length?orbitText('Gostos ativos: ')+tastes.join(', ')+'. ':'')+
        profile.seeds.length+orbitText(' favoritas · ')+profile.history.size+orbitText(' faixas no histórico.');
      if(!memory.open)return;
      const rows=[...profile.history.values()].reverse(),list=$('.neuro-memory-list');
      list.replaceChildren();
      const labels={like:orbitText('Curtida'),skip:orbitText('Rejeitada'),later:orbitText('Agora não'),known:orbitText('Já conhecida')};
      for(const track of rows.slice(0,memoryLimit)){
        const item=node('li');
        const status=labels[track.feedback]||(track.earlySkip?orbitText('Pulada cedo'):orbitText('Já sugerida'));
        item.append(node('span',track.title+' · '+track.artist),node('small',status));
        const forget=control(orbitText('Esquecer'),'forget',{uri:track.uri});
        forget.setAttribute('aria-label',orbitText('Esquecer ')+track.title+orbitText(' no histórico'));
        const actions=node('div',null,'neuro-memory-actions');
        if(profile.tracks.some(row=>row.uri===track.uri)&&!profile.seeds.some(row=>row.uri===track.uri))actions.append(control(orbitText('Motivo'),'memory-reason',{uri:track.uri}));
        actions.append(forget);
        item.append(actions);list.append(item);
      }
      $('[data-neuro=memory-more]').hidden=rows.length<=memoryLimit;
    }
    listen(memory,'toggle',paintMemory);
    function backup(){
      const data={format:'orbit-music-profile',version:1,profile:profile.data(),listening:listening.data()};
      const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
      const link=node('a');
      link.href=url;link.download='ORBIT-perfil-musical.json';
      memory.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),5000);
      memoryStatus.textContent=orbitText('Backup do perfil preparado.');
    }
    listen($('.neuro-file'),'change',async event=>{
      pendingImport=null;
      $('.neuro-import-confirm').hidden=true;
      const file=event.target.files?.[0];
      event.target.value='';
      if(!file)return;
      try{
        if(file.size>3000000)throw new Error(orbitText('O perfil excede o limite de 3 MB.'));
        const data=JSON.parse(await file.text());
        if(signal.aborted)return;
        if(data?.format!=='orbit-music-profile'||data.version!==1||!Array.isArray(data.profile?.tastes)||
            !Array.isArray(data.profile.tracks)||!Array.isArray(data.listening?.rows)){
          throw new Error(orbitText('Escolha um backup válido do ORBIT.'));
        }
        pendingImport={profile:new T.Profile(data.profile),listening:data.listening};
        $('.neuro-import-confirm').hidden=false;
        $('[data-neuro=import-confirm]').focus();
      }catch(error){if(!signal.aborted)memoryStatus.textContent=error instanceof SyntaxError?orbitText('O arquivo não contém um perfil JSON válido.'):error.message;}
    });
    listen(results,'keydown',event=>{
      if(event.repeat||event.ctrlKey||event.altKey||event.metaKey||
          event.target.closest('input,textarea,select,[contenteditable]'))return;
      const rating={'1':'like','2':'skip','3':'later'}[event.key];
      if(!rating)return;
      const button=event.target.closest('.neuro-track')?.querySelector('[data-feedback='+rating+']');
      if(button){event.preventDefault();button.click();}
    });
    listen(dial,'input',()=>{profile.setBoldness(Number(dial.value));paintBoldness();});
    listen(dial,'change',()=>saveState(profile.save()));
    function saveCorrection(form,note){
      saveState(profile.correct(form.dataset.uri,note));
      const row=profile.tracks.find(track=>track.uri===form.dataset.uri);
      const correction=row?.correction||'';
      form.elements.correction.value=correction;
      form.closest('details').querySelector('summary').textContent=correction?orbitText('Ver ou editar correção'):orbitText('Corrigir motivo');
      const remove=form.querySelector('[data-neuro=remove-correction]');
      remove.hidden=!correction;
      if(!correction)form.elements.correction.focus();
      statusText(correction?orbitText('Correção salva. Ela será usada nas próximas descobertas.'):orbitText('Correção apagada.'));
    }
    listen(results,'submit',event=>{
      const form=event.target.closest('.neuro-correction-form');
      if(!form)return;
      event.preventDefault();
      const note=form.elements.correction.value.trim();
      if(!note){form.elements.correction.focus();return;}
      saveCorrection(form,note);
    });
    listen(learning,'change',()=>{saveState(listening.setEnabled(learning.checked));updateLearning(true);});
    listen($('[data-neuro=companion-queue]'),'click',async()=>{
      try{
        const added=await enqueue();
        notify(added.length+(added.length===1?orbitText(' faixa adicionada à fila.'):orbitText(' faixas adicionadas à fila.')));
      }catch(error){report(error);}
    });
    listen($('.neuro-preference'),'submit',event=>{
      event.preventDefault();
      if(loading)return;
      $('.neuro-confirm').hidden=true;
      const input=$('.neuro-input');
      try{
        const active=new Set(profile.tastes.filter(taste=>!taste.avoid).map(taste=>taste.id));
        saveState(profile.add(input.value,$('.neuro-intent').value==='avoid'));
        graph.burst(profile.tastes.filter(taste=>!taste.avoid&&!active.has(taste.id)).map(taste=>taste.id));
        input.value='';
        statusText(orbitText('Preferência registrada no seu mapa.'));
        render();
      }catch(error){statusText(error.message);}
    });
    listen(panel,'click',async event=>{
      const button=event.target.closest('[data-neuro]');
      if(!button||button.disabled)return;
      const {neuro,uri,taste,feedback}=button.dataset;
      if(neuro==='guide-open'){openGuide(true);return;}
      if(neuro==='guide-close'){closeGuide();return;}
      if(neuro==='seed-add'){
        const track=guideResults.get(uri);
        if(track&&guidePicks.length<3&&!guidePicks.some(row=>T.sameTrack(row,track)))guidePicks.push(track);
        paintGuide();return;
      }
      if(neuro==='seed-remove'){guidePicks=guidePicks.filter(row=>row.uri!==uri);paintGuide();return;}
      if(neuro==='guide-save'&&guidePicks.length===3){
        saveState(profile.replaceSeeds(guidePicks));
        graph.burst(['@favorites',...guidePicks.map(row=>row.uri)]);
        selected='@favorites';focusedTrack='';closeGuide();render();
        statusText(orbitText('Suas três favoritas estão no mapa.'));return;
      }
      if(neuro==='memory-reason'){
        selected='';focusedTrack=uri;render();
        const card=[...results.querySelectorAll('.neuro-track')].find(row=>row.dataset.neuroTrack===uri);
        if(card){
          card.querySelector('details').open=true;
          card.querySelector('textarea').focus();
        }
        return;
      }
      if(neuro==='memory-more'){memoryLimit+=18;paintMemory();return;}
      if(neuro==='forget'){
        saveState(profile.forget(uri));render();
        memoryStatus.textContent=orbitText('Faixa removida do histórico e das descobertas.');return;
      }
      if(neuro==='backup'){backup();return;}
      if(neuro==='import'){$('.neuro-file').click();return;}
      if(neuro==='import-cancel'){pendingImport=null;$('.neuro-import-confirm').hidden=true;return;}
      if(neuro==='import-confirm'&&pendingImport&&!loading){
        profile=pendingImport.profile;
        saveState(profile.save());saveState(listening.restore(pendingImport.listening));
        pendingImport=null;$('.neuro-import-confirm').hidden=true;guide.hidden=true;guideRun++;
        selected='';focusedTrack='';shownHeard.clear();updateLearning(true);render();
        memoryStatus.textContent=orbitText('Perfil importado.');return;
      }
      if(neuro==='save-playlist'){
        if(savingPlaylist)return;
        savingPlaylist=true;renderGroups();
        try{
          await music.savePlaylist(usableDiscoveries(),playlistDraft,draft=>{playlistDraft=draft;});
          playlistDraft=null;
          statusText(orbitText('Playlist privada salva na sua biblioteca.'));
        }catch(error){report(error);}
        finally{savingPlaylist=false;if(!signal.aborted)renderGroups();}
        return;
      }
      if(neuro==='remove-correction'){saveCorrection(button.closest('form'),'');return;}
      if(neuro==='recommend'){recommend().catch(report);return;}
      if(neuro==='queue'||neuro==='queue-all'){
        button.disabled=true;
        try{
          const added=await enqueue(neuro==='queue'?outputTracks().filter(track=>track.uri===uri):undefined);
          statusText(added.length+(added.length===1?orbitText(' faixa adicionada à fila.'):orbitText(' faixas adicionadas à fila.')));
        }catch(error){report(error);if(button.isConnected)button.disabled=false;}
        return;
      }
      if(neuro==='zoom'){graph.zoom(Number(button.dataset.direction));return;}
      if(neuro==='expand'){
        const expanded=panel.dataset.expanded!=='true';
        panel.dataset.expanded=String(expanded);
        button.setAttribute('aria-pressed',String(expanded));
        button.setAttribute('aria-label',expanded?orbitText('Reduzir mapa'):orbitText('Expandir mapa'));
        button.title=button.getAttribute('aria-label');
        graph.refresh();
        return;
      }
      if(neuro==='filter'){
        selected=selected===taste?'':(taste||'');
        focusedTrack='';
        if(selected)graph.burst([selected]);
        render();
        [...groups.querySelectorAll('[data-neuro=filter]')].find(item=>(item.dataset.taste||'')===selected)?.focus();
        return;
      }
      if(neuro==='remove'&&!loading){saveState(profile.remove(taste));render();return;}
      if(neuro==='clear'&&!loading){$('.neuro-confirm').hidden=false;$('.neuro-confirm button').focus();return;}
      if(neuro==='cancel-clear'){$('.neuro-confirm').hidden=true;return;}
      if(neuro==='confirm-clear'&&!loading){saveState(profile.clear());saveState(listening.clear());focusedTrack='';shownHeard.clear();$('.neuro-confirm').hidden=true;statusText(orbitText('Mapa apagado neste dispositivo.'));render();return;}
      if(neuro==='feedback'){
        const card=button.closest('.neuro-track');
        saveState(profile.feedback(uri,feedback));
        const row=profile.tracks.find(entry=>entry.uri===uri);
        if(card){
          if(row){
            for(const choice of card.querySelectorAll('[data-feedback]'))choice.setAttribute('aria-pressed',String(choice.dataset.feedback===row.feedback));
            card.classList.toggle('neuro-quiet',mutedFeedback.includes(row.feedback));
          }
        }
        if(row?.feedback==='like')graph.burst([uri]);
        renderGroups();
        graph.update(profile.tastes,outputTracks(),selected,focusedTrack);
        statusText(row?.feedback?orbitText('Feedback registrado.'):orbitText('Feedback removido.'));
        return;
      }
      if(neuro==='play'&&!playing){
        const track=outputTracks().find(entry=>entry.uri===uri);
        if(!track)return;
        playing=true;button.disabled=true;
        try{await play(track);}
        catch(error){if(!signal.aborted)statusText(error.message||orbitText('Não consegui tocar esta faixa.'));}
        finally{playing=false;button.disabled=false;}
      }
    });
    return {
      refresh:graph.refresh,recommend,study,play,enqueue,updateLearning,
      noteSkip(state){
        if(state?.playing&&state.progress>=0&&state.progress<8000){
          saveState(profile.markEarlySkip(state.uri));paintMemory();
        }
      },
      show(page){
        visible=page==='neuro';
        graph.show(visible);
        if(!visible)return;
        $('.neuro-demo-note').hidden=!isDemo;
        if(!guidePrompted&&!profile.guideSeen&&!profile.tastes.length&&!profile.tracks.length){
          guidePrompted=true;openGuide();
        }
        updateLearning(true);
        if(isDemo)render();
      }
    };
  }
  return {initialize};
})();

/* Convert local audio or timed Spotify analysis into a common visual signal. */
const OrbitVisualSignal=(()=>{
  const clamp=(number,min=0,max=1)=>Math.min(max,Math.max(min,Number(number)||0));
  const bands=32,points=96,beatSize=3,segmentSize=17;
  const ranges=new WeakMap();
  const frame=()=>({bins:new Float32Array(bands),wave:new Float32Array(points),energy:0,bass:0,drums:0,melody:0});
  function readLive(analyser,frequency,waveform,out){
    analyser.getByteFrequencyData(frequency);
    analyser.getByteTimeDomainData(waveform);
    let range=ranges.get(analyser);
    if(!range){
      range=new Uint16Array(bands*2);
      const hzPerBin=(analyser.context?.sampleRate||48000)/waveform.length;
      const maxFrequency=Math.min(18000,hzPerBin*frequency.length);
      for(let i=0;i<bands;i++){
        const begin=Math.max(1,Math.floor(45*(maxFrequency/45)**(i/bands)/hzPerBin));
        range[i*2]=begin;
        range[i*2+1]=Math.min(frequency.length,Math.max(begin+1,Math.floor(45*(maxFrequency/45)**((i+1)/bands)/hzPerBin)));
      }
      ranges.set(analyser,range);
    }
    for(let i=0;i<bands;i++){
      const begin=range[i*2],end=range[i*2+1];
      let peak=0;
      for(let k=begin;k<end;k++)peak=Math.max(peak,frequency[k]);
      out.bins[i]=(peak/255)**1.6;
    }
    let sum=0;
    for(let i=0;i<points;i++){
      const sample=(waveform[Math.floor(i*waveform.length/points)]-128)/128;
      out.wave[i]=sample;sum+=sample*sample;
    }
    out.energy=clamp(Math.sqrt(sum/points)*2.8);
    out.bass=0;
    for(let i=0;i<7;i++)out.bass+=out.bins[i]/7;
    return out;
  }
  // Track rises across measured spectral bands, and sustained peaks in the mids.
  // This estimates musical activity from the mix without separating instruments.
  class Features {
    constructor(){this.previous=new Float32Array(bands);this.reset();}
    reset(){this.last=null;this.drum=0;this.melody=0;this.previous.fill(0);}
    update(sample,out,now){
      const elapsed=this.last===null?0:Math.max(0,now-this.last);
      const warmed=elapsed>0&&elapsed<250;
      let lows=0,highs=0,mids=0,peak=0,sustain=0;
      for(let i=0;i<bands;i++){
        const current=sample.bins[i],before=this.previous[i];
        const change=warmed?Math.max(0,current-before):0;
        if(i<7)lows+=change/7;
        else if(i>=18)highs+=change/(bands-18);
        if(i>=7&&i<21){
          mids+=current/14;
          peak=Math.max(peak,current);
          if(warmed)sustain=Math.max(sustain,Math.min(current,before));
        }
        this.previous[i]=current;
      }
      const decay=warmed?Math.exp(-elapsed/135):0;
      const audible=sample.energy>.003||sample.bass>.012||peak>.02;
      const onset=warmed&&audible?clamp(Math.max(lows*4.6,highs*4.4)+(lows+highs)*1.3-.055):0;
      const melodic=warmed&&audible?clamp((peak-mids*1.7)*sustain*2.6)*(1-onset*.68):0;
      this.drum=Math.max(onset,this.drum*decay);
      this.melody=warmed?this.melody+(melodic-this.melody)*(1-Math.exp(-elapsed/225)):0;
      this.last=now;
      out.drums=this.drum;out.melody=this.melody;
      return out;
    }
  }
  function pack(items,size,write){
    const valid=Array.isArray(items)?items.filter(item=>item&&Number.isFinite(item.start)&&item.start>=0):[];
    const flat=new Float32Array(valid.length*size);
    for(let i=0;i<valid.length;i++){
      const item=valid[i],offset=i*size;
      flat[offset]=item.start;
      write(flat,offset,item);
    }
    return flat;
  }
  function prepare(analysis){
    const data=analysis?.body||analysis;
    const beats=pack(data?.beats,beatSize,(flat,i,beat)=>{
      flat[i+1]=Math.max(.06,Number(beat.duration)||.5);
      flat[i+2]=.5+clamp(beat.confidence)*.5;
    });
    const segments=pack(data?.segments,segmentSize,(flat,i,segment)=>{
      flat[i+1]=Math.max(0,Number(segment.duration)||0);
      flat[i+2]=Math.max(.02,Number(segment.loudness_max_time)||.05);
      flat[i+3]=Number.isFinite(segment.loudness_max)?segment.loudness_max:-55;
      flat[i+4]=Number.isFinite(segment.loudness_start)?segment.loudness_start:flat[i+3];
      for(let p=0;p<12;p++)flat[i+5+p]=clamp(segment.pitches?.[p]);
    });
    return beats.length||segments.length?{beats,segments}:null;
  }
  function at(items,size,time){
    let lo=0,hi=items.length/size;
    while(lo<hi){
      const mid=(lo+hi)>>1;
      if(items[mid*size]<=time)lo=mid+1;else hi=mid;
    }
    return (lo-1)*size;
  }
  function readAnalysis(data,position,out){
    const {beats,segments}=data;
    const i=at(beats,beatSize,position),j=at(segments,segmentSize,position);
    const phase=i>=0?clamp((position-beats[i])/beats[i+1]):1;
    const pulse=i>=0?(1-phase)**3*beats[i+2]:0;
    const offset=j>=0?clamp(position-segments[j],0,segments[j+1]):0;
    const mix=j>=0?clamp(offset/segments[j+2]):0;
    const db=j>=0?segments[j+3]+(1-mix)*(segments[j+4]-segments[j+3]):-55;
    const level=clamp((db+55)/55)**1.5;
    for(let i=0;i<bands;i++){
      const harmonic=j>=0?segments[j+5+(i*5)%12]:0;
      out.bins[i]=clamp(level*(.18+.73*harmonic)+pulse*.56*(1-i/bands));
    }
    for(let i=0;i<points;i++){
      const x=i/(points-1);
      const primary=j>=0?segments[j+5]:0;
      out.wave[i]=Math.sin(x*13+position*9)*level*(.29+primary*.44)+Math.sin(x*36-position*13)*pulse*.26;
    }
    out.energy=clamp(level*.78+pulse*.3);
    // This source has beat timing and pitch-class estimates, without a measured spectrum.
    out.bass=0;
    out.drums=pulse;
    let pitchSum=0,pitchPeak=0;
    if(j>=0)for(let p=0;p<12;p++){
      const pitch=segments[j+5+p];
      pitchSum+=pitch;pitchPeak=Math.max(pitchPeak,pitch);
    }
    out.melody=clamp((pitchPeak-pitchSum/12)*level*1.5);
    return out;
  }
  function decodeLive(packet,out){
    if(!Array.isArray(packet?.bins)||packet.bins.length!==bands||!Array.isArray(packet.wave)||packet.wave.length!==points)return false;
    for(let i=0;i<bands;i++)out.bins[i]=clamp(packet.bins[i]);
    for(let i=0;i<points;i++)out.wave[i]=clamp(packet.wave[i],-1,1);
    out.energy=clamp(packet.energy);
    out.bass=clamp(packet.bass);
    return true;
  }
  return {bands,points,frame,Features,readLive,prepare,readAnalysis,decodeLive,clamp};
})();

/* Canvas interpretations of the selected modes from the supplied visualizers. */
const OrbitVisualModes=(()=>{
  const tau=Math.PI*2;
  const color=(style,alpha,light=62,offset=0)=>'hsla('+((style.hue+offset+360)%360)+','+style.saturation+'%,'+light+'%,'+alpha+')';
  const response=(s,natural)=>s[s.focus==='auto'||!s.focus?natural:s.focus]||0;
  function glow(ctx,x,y,r,style,strength){
    const grad=ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,color(style,strength));grad.addColorStop(1,color(style,0));
    ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  // The two radial modes share their frequency layout, and draw their own marks.
  const spokes=Array.from({length:64},(_,index)=>{
    const angle=index*tau/64-Math.PI/2;
    return {x:Math.cos(angle),y:Math.sin(angle),bin:Math.min(31,Math.floor(Math.min(index,64-index)))};
  });
  const dotAngles=Array.from({length:48},(_,index)=>{
    const angle=index*tau/48-Math.PI/2;
    return {x:Math.cos(angle),y:Math.sin(angle),bin:Math.floor(Math.min(index,48-index)*31/24)};
  });
  function halo(ctx,w,h,s,r){
    const attack=response(s,'drums'),first=r*(.347+attack*.012);
    ctx.save();
    ctx.translate(w/2,h/2);
    ctx.lineCap='round';
    for(let group=0;group<5;group++){
      ctx.beginPath();
      for(let i=0;i<spokes.length;i+=s.lite?2:1){
        const {x,y,bin}=spokes[i],value=s.bins[bin];
        if(Math.min(4,Math.floor(value*5))!==group)continue;
        const end=first+r*(.017+value*.114+attack*.048);
        ctx.moveTo(x*first,y*first);ctx.lineTo(x*end,y*end);
      }
      ctx.strokeStyle=color(s,.28+group*.155,54+group*6,group*5);
      ctx.lineWidth=1.2+group*.28+attack*.9;
      ctx.stroke();
    }
    ctx.restore();
  }
  function matrix(ctx,w,h,s,r){
    const beat=response(s,'drums');
    ctx.save();ctx.translate(w/2,h/2);
    for(let row=0;row<4;row++){
      for(let group=0;group<4;group++){
        ctx.beginPath();
        for(let i=0;i<dotAngles.length;i++){
          if(s.lite&&i%2)continue;
          const {x,y,bin}=dotAngles[i],value=s.bins[bin];
          const lit=Math.min(4,Math.floor(value*5))>row;
          const strength=lit?1+Math.min(2,Math.floor(value*3)):0;
          if(strength!==group)continue;
          const offset=r*(.31+row*.045+value*.012);
          const radius=Math.max(1.1,r*.0045)+group*.49+beat*(row+1)*.28;
          ctx.moveTo(x*offset+radius,y*offset);
          ctx.arc(x*offset,y*offset,radius,0,tau);
        }
        ctx.fillStyle=color(s,group===0?.24+row*.035:.45+group*.11+beat*.18,49+group*12,row*8+beat*24);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  function orbits(ctx,w,h,s,r){
    ctx.save();ctx.translate(w/2,h/2);
    const paths=s.lite?2:3,lead=response(s,'melody');
    for(let i=0;i<paths;i++){
      const value=i===0?s.bass:s.bins[i*7+5];
      const major=r*(.326+i*.058+value*.020),minor=major*(1-i*.03-lead*(i+1)*.042);
      const angle=s.time*(i%2?-.63:.48)+i*2.17;
      ctx.beginPath();ctx.ellipse(0,0,major,minor,0,angle-.7,angle+tau-.7);
      ctx.strokeStyle=color(s,.30+value*.54,50+i*9,i*17);
      ctx.lineWidth=1+value*1.4;ctx.stroke();
      const x=Math.cos(angle)*major,y=Math.sin(angle)*minor;
      ctx.beginPath();ctx.arc(x,y,2.3+value*3.1+lead*2.3,0,tau);
      ctx.fillStyle=color(s,.68+value*.29,72+value*15,i*17);ctx.fill();
    }
    ctx.restore();
  }
  function waves(ctx,w,h,s){
    const lead=response(s,'melody');
    for(let line=0;line<3;line++){
      ctx.beginPath();
      for(let i=0;i<s.wave.length;i++){
        const x=i/(s.wave.length-1),envelope=Math.sin(Math.PI*x)**1.6;
        const y=h*(.5+(line-1)*.115)+s.wave[(i+line*7)%s.wave.length]*envelope*h*(.26-line*.043+lead*.14);
        if(i)ctx.lineTo(w*(.04+.92*x),y);else ctx.moveTo(w*.04,y);
      }
      ctx.strokeStyle=color(s,line===0?.94:.54,line===0?80:66,line*20-14+lead*38);
      ctx.lineWidth=line===0?2:1.3;ctx.stroke();
    }
  }
  const stars=Array.from({length:58},(_,i)=>{
    const y=1-2*(i+.5)/58,r=Math.sqrt(1-y*y),depth=.57+(i*.618%1)*.43;
    return [Math.cos(i*2.39996)*r*depth,y*depth,Math.sin(i*2.39996)*r*depth];
  });
  const links=stars.flatMap((point,i)=>stars.map((other,j)=>({j,d:Math.hypot(point[0]-other[0],point[1]-other[1],point[2]-other[2])}))
    .filter(edge=>edge.j!==i).sort((a,b)=>a.d-b.d).slice(0,4).map(edge=>[Math.min(i,edge.j),Math.max(i,edge.j)]))
    .filter(([a,b],index,edges)=>edges.findIndex(edge=>edge[0]===a&&edge[1]===b)===index);
  const xs=new Float32Array(stars.length),ys=new Float32Array(stars.length),depths=new Float32Array(stars.length);
  const edgeLevel=new Uint8Array(links.length);
  function neurons(ctx,w,h,s,radius){
    const impact=response(s,'drums'),r=radius*(.416+impact*.015);
    const yaw=s.time*1.13,pitch=s.time*.67;
    const c=Math.cos(yaw),sin=Math.sin(yaw),tilt=Math.sin(pitch)*.57;
    const cp=Math.cos(tilt),sp=Math.sin(tilt);
    for(let i=0;i<stars.length;i++){
      const [x,y,z]=stars[i],sector=s.bins[(i*7)%32];
      const xr=x*c+z*sin,zr=z*c-x*sin,yr=y*cp-zr*sp;
      const depth=1/(1.04-(y*sp+zr*cp)*.245);
      const reach=depth*r*(1+sector*.12);
      xs[i]=w/2+xr*reach;ys[i]=h/2+yr*reach;depths[i]=depth;
    }
    const hop=s.lite?2:1;
    for(let i=0;i<links.length;i+=hop){
      const [a,b]=links[i],tone=s.bins[(a*3+b)%32];
      edgeLevel[i]=Math.min(3,Math.floor((tone*.81+Math.max(0,depths[a]+depths[b]-1.7)*.22)*4));
    }
    ctx.lineCap='round';
    for(let level=0;level<4;level++){
      ctx.beginPath();
      for(let i=0;i<links.length;i+=hop){
        if(edgeLevel[i]!==level)continue;
        const [a,b]=links[i];
        ctx.moveTo(xs[a],ys[a]);ctx.lineTo(xs[b],ys[b]);
      }
      ctx.strokeStyle=color(s,.16+level*.165,51+level*8,level*13-12);
      ctx.lineWidth=.72+level*.28;ctx.stroke();
    }

    // A moving head and tail follow the connection. With silence there is no traffic.
    if(s.energy>.016||s.bass>.028||impact>.06){
      ctx.beginPath();
      for(let i=1;i<links.length;i+=s.lite?9:6){
        const [a,b]=links[i],strength=s.bins[(a*3+b)%32];
        const travel=(s.time*(.91+(i%5)*.08)+i*.381966)%1;
        const tail=Math.max(0,travel-.18-strength*.12);
        const dx=xs[b]-xs[a],dy=ys[b]-ys[a];
        ctx.moveTo(xs[a]+dx*tail,ys[a]+dy*tail);ctx.lineTo(xs[a]+dx*travel,ys[a]+dy*travel);
      }
      ctx.strokeStyle=color(s,Math.min(.95,.26+s.energy*.46+impact*.6),82,21);
      ctx.lineWidth=1.15+impact*1.65;ctx.stroke();
    }
    for(let level=0;level<3;level++){
      ctx.beginPath();
      for(let i=0;i<stars.length;i++){
        if(Math.min(2,Math.max(0,Math.floor((depths[i]-.72)*5)))!==level)continue;
        const value=s.bins[(i*7)%32],size=(1.15+level*.44+value*2.25)*depths[i];
        ctx.moveTo(xs[i]+size,ys[i]);ctx.arc(xs[i],ys[i],size,0,tau);
      }
      ctx.fillStyle=color(s,.48+level*.23,59+level*13,level*13);
      ctx.fill();
    }
  }
  function terrain(ctx,w,h,s){
    const weight=response(s,'bass');
    s.history.forEach((bins,j)=>{
      const depth=(j+1)/s.history.length,width=w*(.48+depth*.47),x0=(w-width)/2,y0=h*(.43+.43*depth**1.7);
      ctx.beginPath();
      for(let i=0;i<=48;i++){
        const x=i/48,band=x*(bins.length-1),left=Math.floor(band);
        const value=bins[left]+(bins[Math.min(left+1,bins.length-1)]-bins[left])*(band-left);
        const y=y0-value*Math.sin(Math.PI*x)**.65*h*(.15+depth*.17+weight*.10);
        if(i)ctx.lineTo(x0+x*width,y);else ctx.moveTo(x0,y);
      }
      ctx.strokeStyle=color(s,.16+depth*.75,46+depth*28,depth*37-17);ctx.lineWidth=.65+depth;ctx.stroke();
    });
  }
  function meters(ctx,w,h,s){
    const width=w*.33,height=width*.62,top=(h-height)/2;
    for(let side=0;side<2;side++){
      const x=w*(side===0?.07:.60),y=top,cx=x+width/2,cy=y+height*.96,r=height*.72;
      const grad=ctx.createLinearGradient(x,y,x,y+height);
      grad.addColorStop(0,color(s,.42,45,side*12));grad.addColorStop(.48,color(s,.79,65,side*12));grad.addColorStop(1,color(s,.38,35,side*12));
      ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,width,height,6);else ctx.rect(x,y,width,height);ctx.fillStyle=grad;ctx.fill();ctx.strokeStyle=color(s,.63,72);ctx.stroke();
      for(let i=0;i<=24;i++){
        const angle=-2.3+1.46*i/24,edge=r*(i%6?.87:.8);
        ctx.beginPath();ctx.moveTo(cx+Math.cos(angle)*r,cy+Math.sin(angle)*r);
        ctx.lineTo(cx+Math.cos(angle)*edge,cy+Math.sin(angle)*edge);ctx.strokeStyle='#10151d';ctx.lineWidth=1;ctx.stroke();
      }
      const level=side===0?response(s,'bass'):s.energy,angle=-2.3+1.46*level;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(angle)*r*1.06,cy+Math.sin(angle)*r*1.06);
      ctx.strokeStyle='#f5fbff';ctx.lineWidth=1.75;ctx.stroke();
      ctx.fillStyle='#e6eff8';ctx.font='600 '+Math.max(8,width*.075)+'px system-ui';ctx.textAlign='center';
      ctx.fillText(side===0?(s.focus==='drums'?orbitText('PERCUSSÃO'):s.focus==='melody'?orbitText('MELODIA'):orbitText('GRAVES')):orbitText('NÍVEL'),cx,y+height*.78);
    }
  }
  function draw(ctx,w,h,mode,s){
    ctx.clearRect(0,0,w,h);
    const radius=Math.min(w,h);
    switch(mode){
      case 'waves':waves(ctx,w,h,s);break;
      case 'neurons':neurons(ctx,w,h,s,radius);break;
      case 'terrain':terrain(ctx,w,h,s);break;
      case 'hifi':meters(ctx,w,h,s);break;
      case 'art':glow(ctx,w/2,h/2,radius*(.47+response(s,'bass')*.11),s,.08+response(s,'bass')*.36);break;
      case 'halo':halo(ctx,w,h,s,radius);break;
      case 'dots':matrix(ctx,w,h,s,radius);break;
      case 'orbit':orbits(ctx,w,h,s,radius);break;
    }
  }
  return {draw,usesSignal:mode=>mode!=='cd'&&mode!=='vinyl'};
})();

/* The Windows audio process is independent of Companion and uses its own local key. */
const OrbitWindowsAudio=(()=>{
  const base='http://127.0.0.1:43822';
  async function read(key,signal,onFrame,lite=()=>true){
    if(!/^[A-Za-z0-9_-]{43}$/.test(key||''))throw new Error(orbitText('Rode Instalar-ORBIT.cmd para preparar o áudio do Windows.'));
    const headers={Authorization:'Bearer '+key};
    let heard=-Infinity;
    while(!signal.aborted){
      const clock=performance.now();
      let response;
      try{
        const timeout=AbortSignal.any([signal,AbortSignal.timeout(1800)]);
        response=await fetch(base+'/v1/frame',{headers,signal:timeout,cache:'no-store',credentials:'omit',redirect:'error'});
      }catch(error){
        if(signal.aborted)return;
        throw new Error(orbitText('Áudio do ORBIT offline. Abra Ativar-Audio.cmd e tente reconectar.'));
      }
      if(response.status===401)throw new Error(orbitText('A chave de áudio mudou. Rode Instalar-ORBIT.cmd outra vez.'));
      if(!response.ok)throw new Error(orbitText('O áudio do ORBIT não respondeu corretamente.'));
      const packet=await response.json();
      if(signal.aborted)return;
      if(packet.error)throw new Error(packet.error);
      if(packet.status!=='starting'){
        if(packet.energy>.004||packet.bass>.025)heard=clock;
        onFrame(packet);
      }
      const cadence=packet.status==='starting'||clock-heard>700?96:lite()?54:42;
      const delay=Math.max(15,cadence-(performance.now()-clock));
      await new Promise(resolve=>{
        function done(){clearTimeout(timer);signal.removeEventListener('abort',done);resolve();}
        const timer=setTimeout(done,delay);
        signal.addEventListener('abort',done,{once:true});
        if(signal.aborted)done();
      });
    }
  }
  return {read};
})();

/* Sends the ORBIT curve to Equalizer APO through the local Windows audio process. */
const OrbitWindowsEQ=(()=>{
  'use strict';
  const base='http://127.0.0.1:43822/v1/eq/';
  const valid=key=>/^[A-Za-z0-9_-]{43}$/.test(key||'');
  const known={
    'Sem permissao para gravar na pasta config do Equalizer APO.':'Sem permissão para gravar na pasta config do Equalizer APO. Libere a escrita nessa pasta e tente outra vez.',
    'Equalizer APO nao encontrado.':'Equalizer APO não encontrado.',
    'Nao foi possivel gravar o perfil do Equalizer APO.':'Não foi possível gravar o perfil do Equalizer APO.'
  };
  async function call(key,path,body){
    let response;
    try{
      response=await fetch(base+path,{
        method:body===undefined?'GET':'POST',body,
        headers:body===undefined?{Authorization:'Bearer '+key}:{Authorization:'Bearer '+key,'Content-Type':'text/plain'},
        signal:AbortSignal.timeout(3000),cache:'no-store',credentials:'omit',redirect:'error'
      });
    }catch{throw new Error(orbitText('Áudio do ORBIT offline. Abra Ativar-Audio.cmd e tente reconectar.'));}
    if(response.status===401)throw new Error(orbitText('A chave de áudio mudou. Rode Instalar-ORBIT.cmd outra vez.'));
    if(response.status===404)throw new Error(orbitText('O áudio do ORBIT precisa ser atualizado. Rode Instalar-ORBIT.cmd.'));
    let data={};
    try{data=await response.json();}catch{}
    if(!response.ok)throw new Error(orbitText(known[data.error]||'Não foi possível aplicar o equalizador.'));
    return data;
  }
  return {
    supported:valid,
    async status(key){const data=await call(key,'status');return {installed:Boolean(data.installed),linked:Boolean(data.linked)};},
    async apply(key,text){await call(key,'apply',text);}
  };
})();

/* Send only the canvas pixels to the installed Windows audio process. */
const OrbitWindowsOverlay=(()=>{
  const base='http://127.0.0.1:43822/v1/overlay/';
  const offline=orbitText('Janela do Windows indisponível. Rode Instalar-ORBIT.cmd para atualizar o processo de áudio.');
  const sizes={compact:{width:296,height:250},roomy:{width:400,height:320},large:{width:520,height:400}};

  function create({key,getSettings,onChange,onError}){
    let live=null,disposed=false;
    const credential=typeof key==='string'&&/^[A-Za-z0-9_-]{43}$/.test(key);

    function request(path,options={}){
      const {signal,body,keepalive=false,method='POST'}=options;
      const headers={Authorization:'Bearer '+key};
      if(body)headers['Content-Type']='application/octet-stream';
      return fetch(base+path,{
        method,headers,body,signal,keepalive,cache:'no-store',credentials:'omit',redirect:'error'
      });
    }

    function close(session,sendStop=true){
      if(live!==session)return;
      live=null;
      clearTimeout(session.timer);
      session.controller.abort();
      if(sendStop&&session.started){
        request('stop/'+session.id,{keepalive:true,signal:AbortSignal.timeout(1500)}).catch(()=>{});
      }
      onChange(null);
    }

    function fail(session,error){
      if(live!==session)return;
      close(session);
      onError(error);
    }

    function ping(session){
      if(live!==session)return;
      clearTimeout(session.timer);
      session.timer=setTimeout(async()=>{
        if(live!==session)return;
        try{
          const response=await request('status/'+session.id,{
            method:'GET',signal:AbortSignal.any([session.controller.signal,AbortSignal.timeout(1600)])
          });
          if(response.status===410){close(session,false);return;}
          if(!response.ok)throw new Error(offline);
          ping(session);
        }catch{fail(session,new Error(offline));}
      },1600);
    }

    async function present(session){
      if(live!==session||session.sending)return;
      session.sending=true;
      try{
        const {canvas,ctx}=session.output;
        const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
        const response=await request('frame/'+session.id,{
          body:pixels,signal:AbortSignal.any([session.controller.signal,AbortSignal.timeout(1800)])
        });
        if(response.status===410){close(session,false);return;}
        if(!response.ok)throw new Error(offline);
        ping(session);
      }catch{fail(session,new Error(offline));}
      finally{
        session.sending=false;
        const repaint=session.repaint;
        session.repaint=null;
        if(live===session)repaint?.();
      }
    }

    async function open(){
      if(!credential||disposed)throw new Error(offline);
      const settings=getSettings();
      const {width,height}=sizes[settings.pipSize]||sizes.compact;
      // An offscreen surface avoids a second DOM canvas while keeping the same pixels.
      const canvas=typeof OffscreenCanvas==='function'?new OffscreenCanvas(width,height):document.createElement('canvas');
      canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      if(!ctx)throw new Error(offline);
      const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),byte=>byte.toString(16).padStart(2,'0')).join('');
      const session={id,controller:new AbortController(),started:false,sending:false,repaint:null,timer:0};
      session.output={
        canvas,ctx,transparent:true,rate:()=>Number(getSettings().pipRate),present:()=>present(session),
        ready(repaint){
          if(live!==session)return false;
          if(!session.sending)return true;
          session.repaint=repaint;
          return false;
        }
      };
      live=session;
      try{
        const path=['start',id,width,height,settings.pipCorner,settings.pipRemember?'1':'0'].join('/');
        // Once start succeeds, an overlapping close can release this exact window.
        const response=await request(path,{signal:AbortSignal.timeout(1900)});
        if(!response.ok)throw new Error(offline);
        session.started=true;
        if(live!==session){
          request('stop/'+id,{keepalive:true,signal:AbortSignal.timeout(1500)}).catch(()=>{});
          return;
        }
        onChange(session.output);
        ping(session);
      }catch{
        if(live!==session)return;
        close(session);
        throw new Error(offline);
      }
    }

    return {
      supported:()=>credential,
      active:()=>Boolean(live),
      toggle:()=>live?(close(live),Promise.resolve()):open(),
      destroy(){disposed=true;if(live)close(live);}
    };
  }

  return {create};
})();

/* The island drawn into its own Windows window: it outlives a minimized Spotify and can sit on any screen. */
const OrbitIslandWindow=(()=>{
  'use strict';
  const base='http://127.0.0.1:43822/v1/overlay/';
  const W=392,H=92,CY=45,BAR={x:88,y:64,w:152,h:12};
  const targets=[
    {id:'back',x:244,y:26,w:36,h:38},{id:'toggle',x:284,y:22,w:40,h:46},
    {id:'next',x:326,y:26,w:34,h:38},{id:'close',x:362,y:10,w:24,h:24}
  ];
  const offline=()=>orbitText('A ilha do Windows não está disponível. Rode Instalar-ORBIT.cmd para atualizar o áudio do ORBIT.');
  const gone=()=>Object.assign(new Error('gone'),{gone:true});
  const inside=(t,x,y)=>x>=t.x&&x<=t.x+t.w&&y>=t.y&&y<=t.y+t.h;

  function round(ctx,x,y,w,h,r){
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  }
  function clip(ctx,text,width){
    if(ctx.measureText(text).width<=width)return text;
    let end=text.length;
    while(end>1&&ctx.measureText(text.slice(0,end)+'…').width>width)end--;
    return text.slice(0,end).trimEnd()+'…';
  }
  function draw(ctx,state,cover,accent){
    ctx.clearRect(0,0,W,H);
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=14;ctx.shadowOffsetY=3;
    round(ctx,6,6,W-12,H-14,30);ctx.fillStyle='rgba(10,12,11,.97)';ctx.fill();
    ctx.restore();
    round(ctx,6.5,6.5,W-13,H-15,30);ctx.strokeStyle='rgba(255,255,255,.09)';ctx.lineWidth=1;ctx.stroke();
    // Cover
    ctx.save();round(ctx,20,17,56,56,14);ctx.clip();
    if(cover){
      const side=Math.min(cover.naturalWidth,cover.naturalHeight)||56;
      ctx.drawImage(cover,(cover.naturalWidth-side)/2,(cover.naturalHeight-side)/2,side,side,20,17,56,56);
    }else{
      ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(20,17,56,56);
      ctx.fillStyle='rgba(255,255,255,.5)';ctx.font='24px "Segoe UI Symbol",system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('♪',48,46);
    }
    ctx.restore();
    // Text
    ctx.textAlign='left';ctx.textBaseline='alphabetic';
    ctx.font='600 15px "Segoe UI",system-ui,sans-serif';ctx.fillStyle='#f3f6f1';
    ctx.fillText(clip(ctx,state.title||orbitText('Nada tocando'),BAR.w),88,36);
    ctx.font='12px "Segoe UI",system-ui,sans-serif';ctx.fillStyle='rgba(243,246,241,.62)';
    ctx.fillText(clip(ctx,state.artist||'',BAR.w),88,54);
    // Progress
    const ratio=Math.max(0,Math.min(1,(Number(state.progress)||0)/Math.max(1,Number(state.duration)||0)));
    round(ctx,BAR.x,BAR.y+4,BAR.w,4,2);ctx.fillStyle='rgba(255,255,255,.16)';ctx.fill();
    if(ratio>0){round(ctx,BAR.x,BAR.y+4,Math.max(4,BAR.w*ratio),4,2);ctx.fillStyle=accent;ctx.fill();}
    // Controls
    ctx.fillStyle='#f3f6f1';
    const skip=(cx,dir)=>{
      ctx.beginPath();ctx.moveTo(cx-dir*7,CY-8);ctx.lineTo(cx-dir*7,CY+8);ctx.lineTo(cx+dir*6,CY);ctx.closePath();ctx.fill();
      ctx.fillRect(cx+dir*8-1,CY-8,2,16);
    };
    skip(262,-1);skip(343,1);
    ctx.beginPath();ctx.arc(304,CY,19,0,Math.PI*2);ctx.fillStyle=accent;ctx.fill();
    ctx.fillStyle='#0b0d0c';
    if(state.playing){ctx.fillRect(298,CY-8,4,16);ctx.fillRect(306,CY-8,4,16);}
    else{ctx.beginPath();ctx.moveTo(299,CY-9);ctx.lineTo(299,CY+9);ctx.lineTo(312,CY);ctx.closePath();ctx.fill();}
    ctx.strokeStyle='rgba(243,246,241,.55)';ctx.lineWidth=1.6;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(369,17);ctx.lineTo(379,27);ctx.moveTo(379,17);ctx.lineTo(369,27);ctx.stroke();
  }

  function create({key,control,seek,accent,onChange,onError}){
    let live=null,disposed=false,latest={},cover={url:'',image:null};
    const credential=typeof key==='string'&&/^[A-Za-z0-9_-]{43}$/.test(key);

    function request(path,{signal,body,method='POST',keepalive=false}={}){
      const headers={Authorization:'Bearer '+key};
      if(body)headers['Content-Type']='application/octet-stream';
      return fetch(base+path,{method,headers,body,signal,keepalive,cache:'no-store',credentials:'omit',redirect:'error'});
    }
    function close(session,sendStop=true){
      if(live!==session)return;
      live=null;
      session.controller.abort();
      if(sendStop&&session.started)request('stop/'+session.id,{keepalive:true,signal:AbortSignal.timeout(1500)}).catch(()=>{});
      onChange(false);
    }
    function loadCover(url){
      if(cover.url===url)return;
      cover={url,image:null};
      if(!url)return;
      const image=new Image(),mine=cover;
      image.crossOrigin='anonymous';image.referrerPolicy='no-referrer';
      image.onload=()=>{if(cover===mine){mine.image=image;if(live){live.dirty=true;live.poller?.abort();}}};
      image.src=url;
    }
    async function frame(session){
      const state=latest,color=accent()||'#d9f99b';
      loadCover(OrbitCore.coverURL(state.cover)===OrbitCore.FALLBACK?'':OrbitCore.coverURL(state.cover));
      const signature=[state.title,state.artist,cover.url,Boolean(cover.image),Boolean(state.playing),Math.floor((Number(state.progress)||0)/1000),Math.round((Number(state.duration)||0)/1000),color].join('|');
      if(signature===session.signature)return;
      session.signature=signature;
      draw(session.ctx,state,cover.image,color);
      const pixels=session.ctx.getImageData(0,0,W,H).data;
      const response=await request('frame/'+session.id,{body:pixels,signal:AbortSignal.any([session.controller.signal,AbortSignal.timeout(1800)])});
      if(response.status===410)throw gone();
      if(!response.ok)throw new Error('frame');
    }
    // The server holds this request until a click arrives or about a second passes, so it also keeps the window alive.
    async function listen(session){
      if(session.dirty){session.dirty=false;return [];}
      session.poller=new AbortController();
      let response;
      try{
        response=await request('events/'+session.id,{method:'GET',signal:AbortSignal.any([session.controller.signal,session.poller.signal,AbortSignal.timeout(8000)])});
      }catch(error){
        if(live!==session||session.controller.signal.aborted)return [];
        if(session.poller.signal.aborted)return [];
        throw error;
      }
      if(response.status===410)throw gone();
      if(!response.ok)throw new Error('events');
      const list=await response.json();
      return Array.isArray(list)?list:[];
    }
    function act(event){
      if(event?.t!=='click'||!Number.isFinite(event.x)||!Number.isFinite(event.y))return;
      if(event.y>=BAR.y-4&&event.y<=BAR.y+BAR.h&&event.x>=BAR.x&&event.x<=BAR.x+BAR.w&&latest.duration){
        Promise.resolve(seek?.(Math.round((event.x-BAR.x)/BAR.w*latest.duration))).catch(()=>{});
        return;
      }
      const hit=targets.find(t=>inside(t,event.x,event.y));
      if(!hit)return;
      if(hit.id==='close'){if(live)close(live);return;}
      Promise.resolve(control(hit.id)).catch(()=>{});
    }
    async function run(session){
      let failures=0;
      while(live===session){
        try{
          await frame(session);
          const events=await listen(session);
          failures=0;
          if(live!==session)return;
          events.forEach(act);
        }catch(error){
          if(live!==session)return;
          if(error?.gone){close(session,false);return;}
          if(++failures>=6){close(session);onError(new Error(offline()));return;}
          await new Promise(resolve=>setTimeout(resolve,400));
        }
      }
    }
    async function open(){
      if(!credential||disposed)throw new Error(offline());
      const canvas=typeof OffscreenCanvas==='function'?new OffscreenCanvas(W,H):document.createElement('canvas');
      canvas.width=W;canvas.height=H;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      if(!ctx)throw new Error(offline());
      const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
      const session={id,controller:new AbortController(),started:false,ctx,signature:'',poller:null,dirty:false};
      live=session;
      try{
        const response=await request(['start',id,W,H,'top-center','1','island'].join('/'),{signal:AbortSignal.timeout(1900)});
        if(!response.ok)throw new Error('start');
        session.started=true;
        if(live!==session){request('stop/'+id,{keepalive:true,signal:AbortSignal.timeout(1500)}).catch(()=>{});return;}
      }catch{
        if(live===session){live=null;session.controller.abort();}
        throw new Error(offline());
      }
      onChange(true);
      run(session);
    }
    return {
      supported:()=>credential,
      active:()=>Boolean(live),
      toggle:()=>live?(close(live),Promise.resolve()):open(),
      async nextScreen(){
        if(!live)return false;
        const response=await request('screen/'+live.id,{signal:AbortSignal.timeout(1900)});
        return response.ok;
      },
      update(state){latest=state||{};if(live){live.dirty=true;live.poller?.abort();}},
      destroy(){disposed=true;if(live)close(live);}
    };
  }
  return {create};
})();

/* Browser-managed floating surface with a canvas-to-video fallback. */
const OrbitPiP=(()=>{
  'use strict';
  function create({size,onChange,rate}){
    let session=null,disposed=false;
    const message=orbitText('Picture-in-Picture indisponível nesta janela.');
    const doc=()=>window.documentPictureInPicture;
    const videoAvailable=()=>document.pictureInPictureEnabled&&typeof HTMLVideoElement.prototype.requestPictureInPicture==='function';
    const supported=()=>typeof doc()?.requestWindow==='function'||videoAvailable();
    const frameRate=()=>Math.max(1,Math.min(60,Number(rate?.())||24));

    function clear(current){
      if(session!==current)return;
      session=null;
      if(current.window&&!current.window.closed)current.window.close();
      if(current.video){
        if(document.pictureInPictureElement===current.video)document.exitPictureInPicture?.().catch(()=>{});
        current.video.pause();
        current.video.srcObject=null;
        current.video.remove();
      }
      current.stream?.getTracks().forEach(track=>track.stop());
      onChange(null);
    }

    async function open(){
      if(!supported()||disposed)throw new Error(message);
      if(session)return;
      const {width,height}=size(),canvas=document.createElement('canvas');
      canvas.width=width;canvas.height=height;
      canvas.setAttribute('aria-label',orbitText('Visualizador flutuante do ORBIT'));
      const ctx=canvas.getContext('2d');
      if(!ctx)throw new Error(message);
      ctx.fillStyle='#101312';ctx.fillRect(0,0,width,height);
      const current={canvas,ctx,window:null,video:null,stream:null,rate:frameRate};
      session=current;
      try{
        if(typeof doc()?.requestWindow==='function'){
          try{
            const pipWindow=await doc().requestWindow({width,height});
            if(session!==current){pipWindow.close();return;}
            current.window=pipWindow;
            pipWindow.document.title=orbitText('ORBIT · Visualizador');
            pipWindow.document.body.style.cssText='margin:0;display:grid;place-items:center;min-height:100vh;background:#080a0a;';
            canvas.style.cssText='display:block;width:100%;height:100vh;object-fit:contain;';
            pipWindow.document.body.append(canvas);
            pipWindow.addEventListener('pagehide',()=>clear(current),{once:true});
            onChange(current);
            return;
          }catch(error){if(!videoAvailable())throw error;}
        }
        if(session!==current)return;
        if(!videoAvailable()||typeof canvas.captureStream!=='function'||document.pictureInPictureElement)throw new Error(message);
        const video=document.createElement('video');
        current.video=video;
        current.stream=canvas.captureStream(frameRate());
        video.muted=true;video.playsInline=true;
        video.setAttribute('aria-hidden','true');
        video.style.cssText='position:fixed;width:1px;height:1px;pointer-events:none;opacity:0;';
        video.srcObject=current.stream;
        document.body.append(video);
        video.addEventListener('leavepictureinpicture',()=>clear(current),{once:true});
        // Paint again after creating the stream to give the video its first frame.
        ctx.fillRect(0,0,width,height);
        await video.play();
        if(session!==current)return;
        await video.requestPictureInPicture();
        if(session!==current){
          if(document.pictureInPictureElement===video)await document.exitPictureInPicture();
          return;
        }
        onChange(current);
      }catch{
        if(session!==current)return;
        clear(current);
        throw new Error(message);
      }
    }

    return {
      supported,
      active:()=>Boolean(session),
      toggle:()=>session?(clear(session),Promise.resolve()):open(),
      destroy(){disposed=true;if(session)clear(session);}
    };
  }

  return {create};
})();

/* Album colors and one render loop shared by the visualizer modes. */
const OrbitVisual=(()=>{
  const S=OrbitVisualSignal,C=OrbitCore;
  const glowCache=new WeakMap();
  const labels={cd:orbitText('Compact disc'),vinyl:orbitText('Vinil'),waves:orbitText('Ondas'),art:orbitText('Capa'),neurons:orbitText('Neurônios'),terrain:orbitText('Relevo'),hifi:'Hi-Fi',
    orbit:orbitText('Órbitas'),halo:'Halo',dots:orbitText('Matriz de pontos')};
  const withoutCover=new Set(['neurons','waves','terrain','hifi']);
  const optionalCover=new Set(['orbit','halo','dots']);
  const drawCover=settings=>!withoutCover.has(settings.mode)&&(!optionalCover.has(settings.mode)||settings.pipCover);
  const hex=value=>typeof value==='string'&&/^#?[a-f\d]{6}$/i.test(value)?'#'+value.replace('#',''):null;
  function hueOf(value){
    const [r,g,b]=value.slice(1).match(/../g).map(part=>parseInt(part,16)/255);
    const hi=Math.max(r,g,b),lo=Math.min(r,g,b),diff=hi-lo;
    const hue=diff?60*(hi===r?(g-b)/diff:hi===g?2+(b-r)/diff:4+(r-g)/diff):0;
    return [(hue+360)%360,diff?Math.max(32,Math.min(90,100*diff/(1-Math.abs(hi+lo-1)))):0];
  }
  function pickColor(pixels){
    const groups=Array.from({length:24},()=>({mass:0,r:0,g:0,b:0}));
    let gray=0,grayCount=0;
    for(let i=0;i<pixels.length;i+=4){
      const r=pixels[i],g=pixels[i+1],b=pixels[i+2];
      const high=Math.max(r,g,b),low=Math.min(r,g,b),diff=high-low;
      if(pixels[i+3]<190||high<34)continue;
      gray+=(r+g+b)/3;grayCount++;
      if(diff<24)continue;
      const hue=(60*(high===r?(g-b)/diff:high===g?2+(b-r)/diff:4+(r-g)/diff)+360)%360;
      const group=groups[Math.floor(hue/15)],weight=(diff/255)**2;
      group.mass+=weight;group.r+=weight*r;group.g+=weight*g;group.b+=weight*b;
    }
    const best=groups.reduce((a,b)=>b.mass>a.mass?b:a);
    if(!best.mass&&grayCount){
      const light=Math.round(Math.min(212,Math.max(105,gray/grayCount)));
      return '#'+light.toString(16).padStart(2,'0').repeat(3);
    }
    if(!best.mass)return null;
    return '#'+[best.r,best.g,best.b].map(value=>Math.round(value/best.mass).toString(16).padStart(2,'0')).join('');
  }
  async function sampleCover(uri){
    const cover=C.coverURL(uri);
    if(cover===C.FALLBACK)return null;
    return new Promise(resolve=>{
      const image=new Image();
      image.crossOrigin='anonymous';image.referrerPolicy='no-referrer';
      const clock=setTimeout(()=>{image.onload=image.onerror=null;resolve(null);},4500);
      image.onerror=()=>{clearTimeout(clock);resolve(null);};
      image.onload=()=>{
        clearTimeout(clock);
        try{
          const tile=document.createElement('canvas');tile.width=tile.height=32;
          const context=tile.getContext('2d',{willReadFrequently:true});
          context.drawImage(image,0,0,32,32);
          resolve(pickColor(context.getImageData(0,0,32,32).data));
        }catch{resolve(null);}
      };
      image.src=cover;
    });
  }
  function paintFloating(output,{settings,style,state,cover,rotation}){
    const {canvas,ctx,transparent}=output,{mode,pipTrack,pipGlow}=settings;
    const w=canvas.width,h=canvas.height,scene=h-(pipTrack?23:0);
    const r=Math.round(Math.min(w,scene)*.33),x=w/2,y=scene/2;
    const reactive=OrbitVisualModes.usesSignal(mode);
    ctx.clearRect(0,0,w,h);
    ctx.save();
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality=settings.lite?'low':'medium';
    if(reactive&&mode!=='art')OrbitVisualModes.draw(ctx,w,scene,mode,style);
    if(drawCover(settings)){
      ctx.save();
      ctx.translate(x,y);
      if(!reactive)ctx.rotate(rotation);
      const vinyl=mode==='vinyl';
      const art=mode==='art';
      if(!art){
        ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);
        ctx.fillStyle=vinyl?'#101113':'#222627';
        ctx.fill();
        ctx.strokeStyle='#525857';ctx.lineWidth=1;ctx.stroke();
        if(vinyl){
          ctx.strokeStyle='#333536';
          for(let ring=3;ring<13;ring++){ctx.beginPath();ctx.arc(0,0,r*(.34+ring*.05),0,Math.PI*2);ctx.stroke();}
        }
      }
      const inset=vinyl?.41:art?1:.93;
      const a=r*inset;
      ctx.beginPath();
      if(art)ctx.rect(-a,-a,a*2,a*2);else ctx.arc(0,0,a,0,Math.PI*2);
      ctx.clip();
      if(cover?.complete&&cover.naturalWidth)ctx.drawImage(cover,-a,-a,a*2,a*2);
      else{
        ctx.fillStyle=`hsl(${style.hue} ${style.saturation}% 22%)`;
        ctx.fillRect(-a,-a,a*2,a*2);
      }
      if(!reactive){
        ctx.strokeStyle='rgba(255,255,255,.23)';ctx.lineWidth=3;
        ctx.beginPath();ctx.arc(0,0,a*.83,-Math.PI*.87,-Math.PI*.37);ctx.stroke();
        ctx.beginPath();ctx.arc(0,0,r*.10,0,2*Math.PI);ctx.fillStyle='#121615';ctx.fill();ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalCompositeOperation='destination-over';
    if(pipGlow>0){
      const radius=Math.min(w,scene)*.485;
      const light=`${style.hue} ${style.saturation}% 67%`;
      const key=w+'|'+scene+'|'+radius+'|'+light;
      let cached=glowCache.get(ctx);
      if(!cached||cached.key!==key){
        const glow=ctx.createRadialGradient(x,y,0,x,y,radius);
        glow.addColorStop(0,`hsl(${light} / 1)`);
        glow.addColorStop(.63,`hsl(${light} / .42)`);
        glow.addColorStop(1,`hsl(${light} / 0)`);
        cached={key,glow};glowCache.set(ctx,cached);
      }
      const opacity=pipGlow*(.32+style.energy*.13);
      ctx.globalAlpha=opacity;
      ctx.fillStyle=cached.glow;ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
      ctx.globalAlpha=1;
    }
    if(!transparent){ctx.fillStyle='#0d0f0f';ctx.fillRect(0,0,w,h);}
    ctx.globalCompositeOperation='source-over';
    if(pipTrack&&state.title){
      ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='600 12px system-ui,sans-serif';
      ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.65)';ctx.fillStyle='#f5f5f5';
      ctx.strokeText(state.title,x,scene+6,w-22);
      ctx.fillText(state.title,x,scene+6,w-22);
    }
    ctx.restore();
    output.present?.();
  }

  function mount(app,{adapter,signal,getSettings,isDemo,openLive}){
    const page=app.querySelector('.page-listen'),stage=page.querySelector('.stage');
    const canvas=stage.querySelector('.visual-canvas'),button=page.querySelector('.visual-live');
    const diagnostic=app.querySelector('[data-visual-diagnostic]');
    const status=page.querySelector('.visual-source'),swatch=page.querySelector('.visual-active-color');
    const coverArt=stage.querySelector('.disc-wrap');
    const windows=page.querySelector('.visual-system');
    const paletteControls=page.querySelector('.visual-palette').closest('.setting');
    const speedControls=page.querySelectorAll('[for=orbit-speed],#orbit-speed');
    const availableWindows=!isDemo&&Boolean(openLive);
    const terrainRows=Array.from({length:10},()=>new Float32Array(S.bands));
    const style={...S.frame(),time:0,hue:0,saturation:0,lite:false,history:[]};
    const input=S.frame(),live=S.frame(),silence=S.frame();
    const features=new S.Features();
    const paletteCache=new Map(),analysisCache=new Map();
    let state={},playing=false,sampledAt=0,shown=false,context,cancelFrame=null,last=0,frameTick=-Infinity,lastHistory=0,serial=0,analysis=null;
    let key='',analysisKey='',coverKey='',palette=null,accent='',bridge=null,liveAt=-Infinity,heardAt=-Infinity;
    let size=null,resizeNeeded=true,paintedEnergy='',paintedScale='';
    let sourceKind='',bridgeError='',analysisPending=false,retryTimer=0,failures=0,reference=.13;
    let island=null,floating=null,floatCover=null,floatCoverKey='',rotation=0,lastRotation=0,lastFloatPaint=-Infinity;
    const stageVisible=()=>shown&&!document.hidden;
    const active=()=>stageVisible()||Boolean(floating||island&&!document.hidden);
    const motion=()=>getSettings().motion;
    const reactive=()=>OrbitVisualModes.usesSignal(getSettings().mode);
    const wantsWindows=()=>availableWindows&&reactive()&&getSettings().visualWindowsAudio;
    const canCapture=()=>active()&&!signal.aborted&&motion()&&playing&&state.uri&&!state.localAudio&&wantsWindows();
    function memo(cache,id,task,limit=24){
      if(!cache.has(id)){
        cache.set(id,Promise.resolve().then(task).catch(()=>null));
        if(cache.size>limit)cache.delete(cache.keys().next().value);
      }
      return cache.get(id);
    }
    function sourceText(){
      const now=performance.now();
      const fallback=analysis?orbitText(' · usando análise da faixa'):'';
      let note;
      if(!reactive())note=orbitText('O disco gira durante a reprodução.');
      else if(!state.uri)note=orbitText('Escolha uma faixa para ativar os efeitos');
      else if(!motion())note=orbitText('Animação desativada');
      else if(!playing)note=orbitText('Pausado · os efeitos voltam ao reproduzir');
      else if(state.localAudio)note=orbitText('Áudio local · sinal ao vivo');
      else if(bridge&&now-heardAt<850)note=orbitText('Reagindo ao áudio do Windows');
      else if(bridge&&now-liveAt<900)note=orbitText('Saída do Windows sem som')+fallback;
      else if(bridge)note=orbitText('Conectando ao áudio do Windows')+fallback+'…';
      else if(bridgeError&&wantsWindows())note=bridgeError+fallback;
      else if(analysis)note=orbitText('Análise do Spotify · batidas e notas estimadas');
      else if(analysisPending)note=orbitText('Buscando análise da faixa…');
      else note=orbitText('Sem sinal de áudio para esta faixa');
      if(reactive()&&analysis&&getSettings().visualFocus==='bass'&&!(bridge&&now-heardAt<850)&&playing&&motion()){
        note+=orbitText(' · Graves precisam do áudio ao vivo');
      }
      if(status.textContent!==note)status.textContent=note;
      if(diagnostic){
        const summary=active()?note:orbitText('Abra o visualizador para iniciar a captura.');
        if(summary!==diagnostic.textContent)diagnostic.textContent=summary;
      }
      button.hidden=!wantsWindows()||!bridgeError||!!bridge||!playing||!motion();
    }
    function applyColor(){
      const settings=getSettings();
      const selected=(settings.visualAuto&&palette)||settings.accent;
      if(accent===selected)return;
      accent=selected;
      [style.hue,style.saturation]=hueOf(accent);
      stage.style.setProperty('--visual-color',accent);
      swatch.style.backgroundColor=accent;
    }
    function refreshTrack(){
      if(!active()||signal.aborted)return;
      const id=state.uri||'',cover=state.cover||'',stamp=id+'|'+cover;
      if((reactive()||floating)&&coverKey!==stamp){
        coverKey=stamp;palette=null;
        const lookup={...state};
        const cacheKey=cover&&C.coverURL(cover)!==C.FALLBACK?cover:lookup.albumId||id;
        if(cacheKey)memo(paletteCache,cacheKey,async()=>{
          try{
            const tones=await adapter.coverPalette?.(lookup);
            const native=hex(tones?.VIBRANT)||hex(tones?.PROMINENT)||hex(tones?.LIGHT_VIBRANT);
            if(native)return native;
          }catch{}
          return sampleCover(cover);
        }).then(result=>{
          if(coverKey!==stamp||signal.aborted)return;
          palette=result;applyColor();lastFloatPaint=-Infinity;schedule();
        });
      }
      if(key!==id){
        key=id;reference=.13;style.time=0;style.history.length=0;lastHistory=0;
      }
      const requested=getSettings().visualAnalysis&&reactive()&&!state.localAudio&&/^spotify:track:[a-z0-9]+$/i.test(id)&&adapter.audioAnalysis?id:'';
      if(analysisKey!==requested){
        analysisKey=requested;analysis=null;analysisPending=Boolean(requested);
        const run=++serial;
        if(requested)memo(analysisCache,requested,async()=>S.prepare(await adapter.audioAnalysis(requested)),3).then(data=>{
          if(run!==serial||signal.aborted)return;
          analysisPending=false;analysis=data;
          sourceText();schedule();
        });
      }
      if(reactive()||floating)applyColor();
      syncBridge();schedule();
    }
    function cancelDraw(){
      cancelFrame?.();cancelFrame=null;
    }
    function schedule(wait=0){
      if(!active()||!reactive()&&!floating&&!island||signal.aborted||cancelFrame)return;
      const owner=floating?.window;
      if(wait>2&&!stageVisible()){
        const clock=owner||window;
        const id=clock.setTimeout(draw,wait);
        cancelFrame=()=>clock.clearTimeout(id);
      }else if(owner){
        const id=owner.requestAnimationFrame(draw);
        cancelFrame=()=>owner.cancelAnimationFrame(id);
      }else if(document.hidden){
        const id=setTimeout(draw,34);
        cancelFrame=()=>clearTimeout(id);
      }else{
        const id=requestAnimationFrame(draw);
        cancelFrame=()=>cancelAnimationFrame(id);
      }
    }
    function paintStage(settings){
      if(resizeNeeded||!size){
        const width=Math.floor(stage.clientWidth),height=Math.floor(stage.clientHeight);
        if(!width||!height)return;
        const profile=settings.visualQuality==='auto'?(settings.lite?'low':'balanced'):settings.visualQuality;
        const budget={low:420,balanced:680,high:1080}[profile];
        const pixelRatio=window.devicePixelRatio||1;
        const preferred=profile==='low'?pixelRatio:Math.max(1.12,pixelRatio);
        const scale=Math.min(profile==='high'?2:profile==='balanced'?1.4:1,preferred,budget/Math.max(width,height));
        size={width,height,scale};
        const pw=Math.max(1,Math.round(width*scale)),ph=Math.max(1,Math.round(height*scale));
        if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
        resizeNeeded=false;
      }
      context??=canvas.getContext('2d');
      if(!context)return;
      const {width,height,scale}=size;
      if(settings.mode==='art'){
        const response=style[style.focus]??style.bass;
        const light=Math.max(style.energy*.34,response).toFixed(2),zoom=(1+response*.047).toFixed(3);
        if(light!==paintedEnergy){stage.style.setProperty('--visual-energy',light);paintedEnergy=light;}
        if(zoom!==paintedScale){stage.style.setProperty('--visual-scale',zoom);paintedScale=zoom;}
      }
      context.imageSmoothingEnabled=true;
      context.setTransform(scale,0,0,scale,0,0);
      OrbitVisualModes.draw(context,width,height,settings.mode,style);
    }
    function drawFloating(settings,now){
      if(!floating&&!island)return;
      const interval=1000/(floating?.rate?.()||(island?30:60));
      const elapsedSinceFrame=now-lastFloatPaint;
      if(elapsedSinceFrame<interval-1)return;
      if(floating?.ready&&!floating.ready(schedule)&&!island)return;
      lastFloatPaint=elapsedSinceFrame<interval*2?lastFloatPaint+interval:now;
      const elapsed=lastRotation?Math.min(150,now-lastRotation):0;
      lastRotation=now;
      if(motion()&&playing&&!reactive())rotation=(rotation+elapsed*2*Math.PI/(settings.speed*1000))%(2*Math.PI);
      const cover=drawCover(settings)?C.coverURL(state.cover):'';
      if(floatCoverKey!==cover){
        floatCoverKey=cover;
        floatCover=null;
        if(cover){
          const image=new Image();floatCover=image;
          image.crossOrigin='anonymous';
          image.onload=()=>{lastFloatPaint=-Infinity;schedule();};
          image.src=cover;
        }
      }
      if(floating&&(!island||!floating.ready||floating.ready(schedule)))paintFloating(floating,{settings,style,state,cover:floatCover,rotation});
      if(island&&!document.hidden)paintFloating(island,{settings:{...settings,pipTrack:false},style,state,cover:floatCover,rotation});
    }
    function draw(){
      const now=performance.now();
      cancelFrame=null;
      if(!active()||signal.aborted)return;
      if(!stageVisible()&&!island&&floating?.ready&&!floating.ready(schedule))return;
      const settings=getSettings(),animate=motion(),visualSignal=reactive();
      const watching=visualSignal&&animate&&playing&&(!!analysis||state.localAudio||now-heardAt<900);
      const hasTail=visualSignal&&(style.energy>.012||style.bass>.012||style.drums>.012||style.melody>.012);
      const spinning=!visualSignal&&(floating||island)&&animate&&playing;
      const playingNow=watching||hasTail;
      const baseRate=settings.visualRate==='auto'?(settings.lite?30:60):Number(settings.visualRate);
      const rate=stageVisible()?baseRate:Math.min(baseRate,floating?.rate?.()||baseRate);
      const interval=1000/rate,sinceTick=now-frameTick;
      if(playingNow||spinning){
        if(sinceTick<interval-1){schedule(interval-sinceTick);return;}
        // Keep frame timing on the requested cadence when paint lands later in a refresh cycle.
        frameTick=sinceTick<interval*2?frameTick+interval:now;
      }else frameTick=-Infinity;
      if(!visualSignal){
        last=now;drawFloating(settings,now);
        if(spinning)schedule();
        return;
      }
      let target=silence,source='';
      if(animate&&playing){
        if(bridge&&now-liveAt<450&&(now-heardAt<850||!analysis)){
          target=live;source='windows';
        }else if(state.localAudio){
          target=adapter.sampleVisual?.(input)||silence;source=target!==silence?'local':'';
        }else if(analysis){
          const time=Math.min(state.duration||Infinity,Math.max(0,state.progress||0)+Math.min(1000,Math.max(0,now-sampledAt)));
          target=S.readAnalysis(analysis,time/1000,input);source='analysis';
        }
      }
      const elapsed=Math.min(60,Math.max(0,now-last));
      style.lite=settings.lite;style.focus=settings.visualFocus;
      if(sourceKind!==source){features.reset();sourceKind=source;}
      const real=source==='local'||source==='windows';
      if(real){
        features.update(target,target,now);
        reference=Math.max(.10,target.energy,reference*Math.exp(-elapsed/3800));
      }
      const gain=(real?Math.min(4.8,1.05/reference):1)*settings.visualGain;
      const energy=S.clamp(target.energy*gain),bass=S.clamp(target.bass*Math.sqrt(gain));
      const bandGain=Math.sqrt(gain),accentGain=Math.sqrt(settings.visualGain);
      const attack=rate=>settings.visualSmooth?rate:1;
      const drum=S.clamp(target.drums*accentGain),melody=S.clamp(target.melody*accentGain);
      style.energy+=(energy-style.energy)*attack(energy>style.energy?.76:.49);
      style.bass+=(bass-style.bass)*attack(bass>style.bass?.79:.42);
      style.drums+=(drum-style.drums)*attack(drum>style.drums?.94:.43);
      style.melody+=(melody-style.melody)*attack(.39);
      const bandBlend=attack(.61),waveBlend=attack(.72);
      for(let i=0;i<style.bins.length;i++)style.bins[i]+=(S.clamp(target.bins[i]*bandGain)-style.bins[i])*bandBlend;
      for(let i=0;i<style.wave.length;i++)style.wave[i]+=(S.clamp(target.wave[i]*gain,-1,1)-style.wave[i])*waveBlend;
      if(!animate){
        style.bass=style.energy=style.drums=style.melody=0;style.bins.fill(0);style.wave.fill(0);
        style.history.length=0;
      }
      if(animate&&playing&&target!==silence&&(energy>.014||bass>.018)){
        style.time+=elapsed/1000*(.52+style.energy*.46+style.melody*1.35+style.drums*.8);
      }
      if(settings.mode==='terrain'&&(playingNow&&now-lastHistory>=75||!style.history.length)){
        if(!style.history.length){
          for(const row of terrainRows){row.fill(0);style.history.push(row);}
        }
        const row=style.history.shift();
        row.set(style.bins);style.history.push(row);lastHistory=now;
      }
      last=now;
      if(stageVisible())paintStage(settings);
      drawFloating(settings,now);
      if(bridge)sourceText();
      if(animate&&(watching||hasTail))schedule();
    }
    function stopBridge(){
      clearTimeout(retryTimer);
      retryTimer=0;
      if(bridge){bridge.abort();bridge=null;}
      liveAt=heardAt=-Infinity;
      live.energy=live.bass=0;live.bins.fill(0);live.wave.fill(0);
    }
    function syncBridge(){
      if(!canCapture()){
        stopBridge();
        bridgeError='';failures=0;
      }else if(!bridge&&!retryTimer&&failures<3){
        startBridge();
      }
      sourceText();
    }
    async function startBridge(){
      const controller=new AbortController();
      bridge=controller;
      bridgeError='';
      sourceText();
      try{
        await openLive(controller.signal,packet=>{
          if(bridge!==controller||!S.decodeLive(packet,live))return;
          liveAt=performance.now();
          if(live.energy>.004||live.bass>.025){heardAt=liveAt;schedule();}
          failures=0;sourceText();
        });
        if(!controller.signal.aborted)throw new Error(orbitText('A saída de áudio do Windows foi desconectada.'));
      }catch(error){
        if(bridge!==controller)return;
        stopBridge();
        bridgeError=error.message;
        failures++;
        if(canCapture()&&failures<3){
          retryTimer=setTimeout(()=>{retryTimer=0;syncBridge();},failures*2000);
        }
        sourceText();schedule();
      }
    }
    button.addEventListener('click',()=>{
      clearTimeout(retryTimer);retryTimer=0;failures=0;syncBridge();
    },{signal});
    function resize(){resizeNeeded=true;schedule();}
    function clearCanvas(){
      context=null;size=null;resizeNeeded=true;
      if(!floating){
        cancelDraw();last=0;frameTick=-Infinity;
        features.reset();sourceKind='';style.energy=style.bass=style.drums=style.melody=0;style.history.length=0;
      }
      if(canvas.width!==1||canvas.height!==1){canvas.width=1;canvas.height=1;}
    }
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
    observer?.observe(stage);
    window.addEventListener('resize',resize,{signal});
    document.addEventListener('visibilitychange',()=>{
      cancelDraw();
      if(document.hidden)clearCanvas();
      if(active())refreshTrack();else syncBridge();
    },{signal});
    signal.addEventListener('abort',()=>{stopBridge();observer?.disconnect();floating=null;floatCover=null;clearCanvas();analysisCache.clear();paletteCache.clear();},{once:true});
    return {
      paint(next){
        const changed=next.uri!==state.uri||next.cover!==state.cover;
        const titleChanged=next.title!==state.title;
        const playChanged=playing!==Boolean(next.playing);
        if(next.progress!==state.progress||changed||playChanged)sampledAt=performance.now();
        state=next;playing=Boolean(next.playing);
        if(changed){
          lastFloatPaint=-Infinity;features.reset();reference=.13;style.history.length=0;
          refreshTrack();schedule();
        }
        else if(active()&&playChanged){lastFloatPaint=-Infinity;lastRotation=0;syncBridge();schedule();}
        else if(floating&&titleChanged){lastFloatPaint=-Infinity;schedule();}
      },
      show(value){
        if(shown===value)return;
        shown=value;
        if(shown){resizeNeeded=true;refreshTrack();return;}
        if(!floating&&!island){stopBridge();bridgeError='';failures=0;sourceText();}
        clearCanvas();
      },
      setIsland(output){
        island=output;lastFloatPaint=-Infinity;
        if(active())refreshTrack();else{cancelDraw();stopBridge();}
      },
      setFloating(output){
        cancelDraw();
        floating=output;floatCover=null;floatCoverKey='';lastRotation=0;lastFloatPaint=-Infinity;
        if(active()){applyColor();refreshTrack();}
        else {stopBridge();clearCanvas();sourceText();}
      },
      refresh(){
        lastFloatPaint=-Infinity;
        const mode=getSettings().mode,hasVisual=reactive();
        coverArt.hidden=withoutCover.has(mode);
        canvas.hidden=!hasVisual;
        windows.hidden=!availableWindows||!hasVisual;
        paletteControls.hidden=!hasVisual;
        page.querySelector('.visual-reaction').hidden=!hasVisual;
        for(const control of speedControls)control.hidden=hasVisual;
        if(!hasVisual){clearCanvas();if(!floating)coverKey='';}
        if(active()){resizeNeeded=true;refreshTrack();}
      }
    };
  }
  return {mount,labels,pickColor};
})();

/* The lyric panel uses the player's position and never stores provider lyrics on disk. */
const OrbitLyrics = (() => {
  'use strict';
  const maximumLines = 800;
  const maximumFileSize = 512 * 1024;
  const fileCacheLimit = 12;
  const clockTag = /\[(\d{1,4}):([0-5]?\d)(?:[.:](\d{1,3}))?\]/g;

  function lineTime(minutes, seconds, fraction = '') {
    return Number(minutes) * 60000 + Number(seconds) * 1000 + Number(fraction.padEnd(3, '0'));
  }

  function normalize(rows, timed, source) {
    const lines = rows.slice(0, maximumLines).flatMap(({text, time}) => {
      const value = typeof text === 'string' ? text.trim().slice(0, 1200) : '';
      return value ? [{text:value, time:typeof time === 'number' && Number.isFinite(time) && time >= 0 ? time : null}] : [];
    });
    if (!lines.length) return null;
    const synchronized = timed && lines.every(line => line.time !== null);
    if (synchronized) lines.sort((a, b) => a.time - b.time);
    return {source, timed:synchronized, lines};
  }

  function fromSpotify(response) {
    let payload = response?.body ?? response;
    if (typeof payload === 'string') {
      if (payload.length > 2000000) return null;
      try { payload = JSON.parse(payload); } catch { return null; }
    }
    const lyrics = payload?.lyrics;
    if (!lyrics) return null;
    const limited = lyrics.capStatus === 'CAPPED';
    const lines = limited ? lyrics.previewLines : lyrics.lines;
    if (!Array.isArray(lines) && !limited) return null;
    const rows = (Array.isArray(lines) ? lines : []).slice(0, maximumLines).map(line => {
      const value = line?.startTimeMs;
      return {text:line?.words, time:value === '' || value == null ? null : Number(value)};
    });
    const timed = !limited && ['LINE_SYNCED', 'SYLLABLE_SYNCED'].includes(lyrics.syncType);
    const result = normalize(rows, timed, limited ? orbitText('Prévia do Spotify') : 'Spotify');
    return limited ? {...(result || {source:'Spotify', timed:false, lines:[]}), limited:true} : result;
  }

  function fromFile(value) {
    const plain = [];
    const timed = [];
    const offset = Number(/^\s*\[offset:\s*([+-]?\d{1,7})\s*\]\s*$/im.exec(value)?.[1] || 0);
    for (const row of value.replace(/^\uFEFF/, '').split(/\r?\n|\r/)) {
      if (plain.length >= maximumLines || timed.length >= maximumLines) break;
      const tags = [...row.matchAll(clockTag)];
      const text = row.replace(clockTag, '').replace(/<\d{1,4}:[0-5]?\d(?:[.:]\d{1,3})?>/g, '').trim();
      if (!text || /^\[[a-z]+:.*\]$/i.test(text)) continue;
      plain.push({text});
      for (const [, minutes, seconds, fraction] of tags) {
        timed.push({text, time:Math.max(0, lineTime(minutes, seconds, fraction) - offset)});
        if (timed.length >= maximumLines) break;
      }
    }
    return timed.length ? normalize(timed, true, orbitText('Arquivo LRC')) : normalize(plain, false, orbitText('Arquivo de texto'));
  }

  function lineIndex(lines, progress) {
    let low = 0;
    let high = lines.length;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (lines[middle].time <= progress) low = middle + 1;
      else high = middle;
    }
    return low - 1;
  }

  function remember(map, id, value) {
    map.delete(id);
    map.set(id, value);
    if (map.size > fileCacheLimit) map.delete(map.keys().next().value);
  }

  function mount(app, {adapter, signal, notify}) {
    const page = app.querySelector('[data-page=lyrics]');
    const $ = selector => page.querySelector(selector);
    const list = $('.lyrics-list');
    const scroll = $('.lyrics-scroll');
    const status = $('.lyrics-status');
    const currentTrack = $('.lyrics-track');
    const currentArtist = $('.lyrics-artist');
    const cover = $('.lyrics-cover');
    const fullButton = $('.lyrics-full');
    const followButton = $('.lyrics-follow');
    const importButton = $('.lyrics-import');
    const retryButton = $('.lyrics-retry');
    const nativeButton = $('.lyrics-native');
    const removeButton = $('.lyrics-remove');
    const file = $('.lyrics-file');
    const providerCache = new Map();
    const localFiles = new Map();
    const pending = new Map();
    const colorCache = new Map();
    const core = OrbitCore;
    let state = adapter.getState();
    let full = false, nativeFull = false;
    let shown = false, follow = true, data = null, active = -1;
    let rows = [], run = 0, paletteRun = 0, coverKey = '', scrollFrame = null;

    const motion = () => app.dataset.motion === 'on' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const listen = (target, event, callback, options = {}) => target.addEventListener(event, callback, {...options, signal});

    const ownsFullscreen = () => page.getRootNode().fullscreenElement === page || document.fullscreenElement === page;

    function setFull(value) {
      full = value;
      app.dataset.lyricsFull = String(value);
      for (const selector of ['.rail', '.header', '.player-bar', '.mobile-nav']) {
        const element = app.querySelector(selector);
        if (element) element.inert = value;
      }
      fullButton.setAttribute('aria-pressed', String(value));
      fullButton.querySelector('[data-lyrics-full-label]').textContent = value ? orbitText('Sair da tela cheia') : orbitText('Tela cheia');
      center(active, 'auto');
    }

    function exitFull() {
      if (!full) return false;
      setFull(false);
      if (ownsFullscreen()) document.exitFullscreen?.().catch(() => {});
      if (shown) fullButton.focus();
      return true;
    }

    listen(fullButton, 'click', async () => {
      if (exitFull()) return;
      setFull(true);
      if (typeof page.requestFullscreen !== 'function' || document.fullscreenElement) return;
      try {
        await page.requestFullscreen();
        if (!full && ownsFullscreen()) await document.exitFullscreen();
      } catch {}
    });
    listen(document, 'fullscreenchange', () => {
      const owns = ownsFullscreen();
      if (nativeFull && !owns && full) exitFull();
      nativeFull = owns;
    });

    function feedback(message, allowRetry = false) {
      status.textContent = message;
      status.hidden = !message;
      retryButton.hidden = !allowRetry;
    }

    function updateControls() {
      followButton.hidden = !data?.timed;
      followButton.setAttribute('aria-pressed', String(follow));
      importButton.hidden = !state.id;
      removeButton.hidden = !localFiles.has(state.id);
      nativeButton.hidden = !adapter.openNativeLyrics || !state.uri?.startsWith('spotify:track:');
    }

    function center(index, behavior) {
      if (!follow || index < 0 || !shown) return;
      if (scrollFrame !== null) cancelAnimationFrame(scrollFrame);
      const row = rows[index];
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = null;
        if (!shown || !follow || rows[index] !== row || active !== index) return;
        const top = Math.max(0, scroll.scrollTop + row.getBoundingClientRect().top -
          scroll.getBoundingClientRect().top - (scroll.clientHeight - row.offsetHeight) * .38);
        if (typeof scroll.scrollTo === 'function') scroll.scrollTo({top, behavior});
        else scroll.scrollTop = top;
      });
    }

    function sync(instant = false) {
      if (!shown || !data?.timed) return;
      const next = lineIndex(data.lines, Math.max(0, Number(state.progress) || 0));
      if (next === active) return;
      if (rows[active]) rows[active].removeAttribute('aria-current');
      const previous = active;
      active = next;
      if (next < 0) {
        if (follow) scroll.scrollTop = 0;
        return;
      }
      rows[next].setAttribute('aria-current', 'true');
      center(next, instant || !motion() || Math.abs(next - previous) > 2 ? 'auto' : 'smooth');
    }

    function render(lyrics) {
      data = lyrics;
      active = -1;
      list.replaceChildren();
      rows = [];
      list.hidden = !data;
      page.dataset.synced = String(Boolean(data?.timed));
      $('.lyrics-credit').textContent = lyrics
        ? lyrics.source + (lyrics.timed ? orbitText(' · Letra sincronizada') : orbitText(' · Letra sem marcação de tempo')) : '';
      if (data) {
        const fragment = document.createDocumentFragment();
        for (const [index, line] of data.lines.entries()) {
          const element = document.createElement(data.timed ? 'button' : 'p');
          element.className = 'lyrics-line';
          element.textContent = line.text;
          if (data.timed) {
            element.type = 'button';
            element.dataset.lyricIndex = String(index);
          }
          rows.push(element);
          fragment.append(element);
        }
        list.append(fragment);
      }
      scroll.scrollTop = 0;
      updateControls();
      sync(true);
    }

    function applyColors(colors) {
      page.style.setProperty('--lyrics-color-1', core.hex(colors?.[0], '#334740'));
      // Os outros tons da capa alimentam o fundo ambiente; sem eles, a tela usa só o primeiro.
      for (const [name, index] of [['--lyrics-color-2', 1], ['--lyrics-color-3', 2]]) {
        const value = core.hex(colors?.[index], '');
        if (value) page.style.setProperty(name, value);
        else page.style.removeProperty(name);
      }
    }

    function paintTrack() {
      currentTrack.textContent = state.title || orbitText('Nenhuma faixa selecionada');
      currentArtist.textContent = state.artist || '';
      const image = core.coverURL(state.cover);
      cover.hidden = !state.id || image === core.FALLBACK;
      if (!cover.hidden && cover.getAttribute('src') !== image) cover.src = image;
      const key = cover.hidden ? '' : image;
      if (key === coverKey) return;
      coverKey = key;
      const version = ++paletteRun;
      if (!key) { applyColors(null); return; }
      if (colorCache.has(key)) { applyColors(colorCache.get(key)); return; }
      applyColors(null);
      const track = state;
      Promise.resolve().then(async () => {
        try {
          const palette = await adapter.coverPalette?.(track);
          const colors = [palette?.DARK_VIBRANT, palette?.VIBRANT || palette?.PROMINENT, palette?.LIGHT_VIBRANT || palette?.MUTED];
          if (colors.filter(value => core.hex(value, '')).length >= 2) return colors;
        } catch {}
        return OrbitAssets.palette(image, '#334740');
      }).then(colors => {
        if (signal.aborted) return;
        remember(colorCache, key, colors);
        if (shown && version === paletteRun) applyColors(colors);
      }).catch(() => {});
    }

    function getProviderLyrics(track) {
      const id = track.id;
      if (providerCache.has(id)) return Promise.resolve(providerCache.get(id));
      if (pending.has(id)) return pending.get(id);
      const operation = Promise.resolve().then(() => adapter.getLyrics(track)).then(result => {
        if (result && !result.limited && !signal.aborted) remember(providerCache, id, result);
        return result;
      }).finally(() => pending.delete(id));
      pending.set(id, operation);
      return operation;
    }

    async function load() {
      if (!shown) return;
      const id = state.id;
      const version = ++run;
      paintTrack();
      render(localFiles.get(id) || null);
      if (data) { feedback(''); return; }
      if (!id) { feedback(orbitText('Escolha uma música para ver a letra.')); return; }
      if (!adapter.getLyrics || !/^spotify:track:[a-z0-9]+$/i.test(id)) {
        feedback(orbitText('Importe um arquivo .lrc para acompanhar a música ou .txt para ler a letra.')); return;
      }
      feedback(orbitText('Buscando a letra…'));
      try {
        const result = await getProviderLyrics(state);
        if (!shown || signal.aborted || version !== run) return;
        render(result?.lines.length ? result : null);
        if (result?.limited) feedback(orbitText('O Spotify só disponibilizou uma prévia da letra nesta conta.'));
        else feedback(result ? '' : orbitText('Letra indisponível nesta consulta ao Spotify. Você pode tentar novamente ou conferir no player original.'), !result);
      } catch (error) {
        if (shown && !signal.aborted && version === run) feedback(error.message || orbitText('Não consegui abrir a letra.'), true);
      }
    }

    listen(list, 'click', async event => {
      const row = event.target.closest('button[data-lyric-index]');
      if (!row || !data?.timed) return;
      const line = data.lines[Number(row.dataset.lyricIndex)];
      try { await adapter.seek(line.time); }
      catch (error) { notify(error.message || orbitText('Não consegui avançar a música.')); }
    });
    listen(followButton, 'click', () => {
      follow = !follow;
      updateControls();
      center(active, motion() ? 'smooth' : 'auto');
    });
    for (const event of ['wheel', 'touchmove']) listen(scroll, event, () => {
      if (!follow || !data?.timed) return;
      follow = false;
      updateControls();
    }, {passive:true});
    listen(cover, 'error', () => { cover.hidden = true; });
    listen(retryButton, 'click', () => load());
    listen(nativeButton, 'click', () => {
      try { adapter.openNativeLyrics(); } catch (error) { notify(error.message); }
    });
    listen(importButton, 'click', () => file.click());
    listen(removeButton, 'click', () => { localFiles.delete(state.id); load(); });
    listen(file, 'change', async () => {
      const imported = file.files?.[0];
      const id = state.id;
      file.value = '';
      if (!id || !imported) return;
      try {
        if (!/\.(lrc|txt)$/i.test(imported.name) || imported.size > maximumFileSize) {
          throw new Error(orbitText('Escolha um .lrc ou .txt de até 512 KB.'));
        }
        const contents = fromFile(await imported.text());
        if (!contents) throw new Error(orbitText('Esse arquivo não tem linhas de letra.'));
        if (signal.aborted) return;
        remember(localFiles, id, contents);
        if (shown && id === state.id) load();
      } catch (error) { if (!signal.aborted) notify(error.message); }
    });
    signal.addEventListener('abort', () => {
      exitFull();
      if (scrollFrame !== null) cancelAnimationFrame(scrollFrame);
      for (const cache of [providerCache, localFiles, pending, colorCache]) cache.clear();
    }, {once:true});

    return {
      exitFull,
      show(value) {
        if (value === shown) return;
        shown = value;
        if (shown) { coverKey = ''; follow = true; load(); }
        else { exitFull(); ++run; ++paletteRun; }
      },
      paint(next) {
        const changed = state.id !== next.id;
        const metadataChanged = state.title !== next.title || state.artist !== next.artist || state.cover !== next.cover;
        state = next;
        if (!shown) return;
        if (changed) { follow = true; load(); }
        else {
          if (metadataChanged) paintTrack();
          sync();
        }
      }
    };
  }
  return {mount, fromFile, fromSpotify, lineIndex};
})();

/* Appearance preferences and the clickable ORBIT mark. */
const OrbitAppearance=(()=>{
  'use strict';
  const KEY='orbit:appearance:v1';
  const shapes={
    planet:'Planeta', eclipse:'Eclipse', gel:'Gel iridescente', spectrum:'Espectro',
    flare:'Erupção solar', halo:'Halo cromado', gem:'Cristal', pearl:'Pérola',
    vortex:'Vórtice', prism:'Prisma', bloom:'Flor de luz', pixel:'Pixel'
  };
  const shapeKeys=Object.keys(shapes);
  const palette={
    bg:['Fundo principal','#121212'], rail:['Barra lateral','#0d0d0d'], surface:['Cartões','#1a1a1a'],
    raised:['Superfícies elevadas','#222222'], control:['Controles','#2b2b2b'],
    ink:['Texto principal','#f5f5f5'], muted:['Texto secundário','#b8b8b8'],
    faint:['Texto discreto','#939393'], line:['Bordas','#434343'], player:['Barra do player','#181818'],
    search:['Campo de busca','#222222'], transport:['Botão de reprodução','#ffffff'],
    transportInk:['Ícone de reprodução','#121212'], good:['Indicadores positivos','#6fe3a0'],
    bad:['Indicadores de erro','#ff8a80'], hover:['Realce ao passar o mouse','#363636']
  };
  const surfaces={
    graphite:{},ink:{bg:'#0e0e16',rail:'#0a0a11',surface:'#171722',raised:'#1f1f2d',control:'#29293b'},
    copper:{bg:'#110f0d',rail:'#0c0a09',surface:'#1b1714',raised:'#241f1b',control:'#2f2823'},
    glass:{bg:'#0f1114',rail:'#191b1e',surface:'#1f2124',raised:'#25272a',control:'#2e3033'}
  };
  const classicPresets=[
    {id:'original',name:'Original',colors:{}},
    {id:'obsidian',name:'Obsidiana',colors:{bg:'#07090b',rail:'#0b0d10',surface:'#11151a',raised:'#1a2028',control:'#232a34',faint:'#8f9da9',line:'#2e3846',player:'#10151c'}},
    {id:'blue',name:'Noite azul',colors:{bg:'#0c1423',rail:'#10192c',surface:'#16213a',raised:'#1e2d49',control:'#263c58',ink:'#edf4ff',muted:'#b4c8e8',faint:'#9aaece',line:'#344f72',player:'#101e33',transport:'#b5d6ff'}},
    {id:'ember',name:'Brasa',colors:{bg:'#190f11',rail:'#1d1014',surface:'#2a181c',raised:'#382023',control:'#502b30',ink:'#fff0e6',muted:'#e3bcb2',faint:'#c59d96',line:'#643c3d',player:'#2a161a',transport:'#ffb891'}},
    {id:'forest',name:'Bosque',colors:{bg:'#0c1712',rail:'#0e1b14',surface:'#14271e',raised:'#20372b',control:'#2b4437',ink:'#eaf6e9',muted:'#bed7c2',faint:'#96b39d',line:'#355542',player:'#13241b',transport:'#c6efb8'}},
    {id:'lavender',name:'Lavanda',colors:{bg:'#161120',rail:'#1a1328',surface:'#231a33',raised:'#322347',control:'#422f58',ink:'#f5ebff',muted:'#d6c5e8',faint:'#b2a0c5',line:'#514265',player:'#221832',transport:'#ead2ff'}}
  ];
  const desktopPresets=[
    {id:'dunes',name:'Dunas Rosadas',description:'Arenito, rosa e vidro fosco',light:true,accent:'#913c51',colors:{
      bg:'#f1e2d9',rail:'#f7eee8',surface:'#fff5ec',raised:'#f2ddd4',control:'#e9c8c1',
      ink:'#2d2024',muted:'#67464d',faint:'#785a5c',line:'#d7afa7',player:'#fbede4',
      search:'#fff5ee',transport:'#352329',transportInk:'#fff5ee',hover:'#ebd2cb',good:'#265b47',bad:'#9e2c42'
    }},
    {id:'eclipse',name:'Eclipse',description:'Preto, azul profundo e âmbar',accent:'#f0b780',colors:{
      bg:'#0c0e16',rail:'#10111a',surface:'#161922',raised:'#1e2332',control:'#292f42',
      ink:'#f6f2ec',muted:'#c1c3d2',faint:'#a1a5bd',line:'#363d53',player:'#151822',
      transport:'#f0b780',transportInk:'#1d151b',hover:'#303548'
    }},
    {id:'onyx',name:'Onyx',description:'Grafite mineral',accent:'#e5e0d8',colors:{
      bg:'#020202',rail:'#0a0a0a',surface:'#101010',raised:'#191919',control:'#252525',
      ink:'#f4f1ec',muted:'#bcbab6',faint:'#a2a09d',line:'#353535',player:'#0d0d0d',
      transport:'#e5e0d8',transportInk:'#111111',hover:'#292929'
    }},
    {id:'candy-blue',name:'Candy Blue',description:'Azul glacê e branco frio',light:true,accent:'#235871',colors:{
      bg:'#dbeaf4',rail:'#e9f4fa',surface:'#eff8fc',raised:'#d4e7f1',control:'#b2d5e5',
      ink:'#142e3c',muted:'#375768',faint:'#476375',line:'#97b9cf',player:'#e5f2f8',
      search:'#f4faff',transport:'#b2d5e5',transportInk:'#102e3d',hover:'#c9e1ef',good:'#1d6456',bad:'#97334a'
    }},
    {id:'golden-hour',name:'Hora Dourada',description:'Campo pintado e títulos serifados',accent:'#ecc587',colors:{
      bg:'#141918',rail:'#181e1b',surface:'#202721',raised:'#2b342b',control:'#39463a',
      ink:'#faf0dc',muted:'#cdc8b2',faint:'#b1ae98',line:'#485443',player:'#1d2520',
      transport:'#f2d193',transportInk:'#22261c',hover:'#3b483c'
    }},
    {id:'pixel-grid',name:'Pixel Grid',description:'Planeta em pixels e verde-lima',accent:'#b6ff83',colors:{
      bg:'#111613',rail:'#161b17',surface:'#1b221d',raised:'#232d26',control:'#303c33',
      ink:'#eef8ec',muted:'#b5c9b6',faint:'#9fb5a1',line:'#44594a',player:'#1b251e',
      transport:'#b6ff83',transportInk:'#102011',hover:'#304236'
    }},
    {id:'cloudline',name:'Linha do Céu',description:'Nuvens pintadas sobre azul noturno',accent:'#a4d5fb',colors:{
      bg:'#111823',rail:'#141f2a',surface:'#1a2836',raised:'#233547',control:'#30465c',
      ink:'#f0f7fc',muted:'#bdccdd',faint:'#9db3c9',line:'#415872',player:'#182635',
      transport:'#a4d5fb',transportInk:'#102634',hover:'#304962'
    }}
  ];
  const range=(key,label,min,max,step,value,unit)=>({key,label,min,max,step,value,unit,type:'range'});
  const select=(key,label,options)=>({key,label,options,value:Object.keys(options)[0],type:'select'});
  const check=(key,label,value=true)=>({key,label,value,type:'checkbox'});
  const color=(key,label,value)=>({key,label,value,type:'color'});
  const groups={
    layout:[
      select('font','Família da fonte',{system:'Sistema',segoe:'Segoe UI',humanist:'Humanista',serif:'Serifada',mono:'Monoespaçada'}),
      range('textSize','Escala do texto',85,125,1,100,'%'),
      range('railSize','Largura da barra lateral',175,300,1,232,' px'),
      select('railMode','Navegação lateral',{normal:'Ícones e texto',icons:'Só ícones'}),
      select('windowStyle','Botões da janela',{plain:'Discretos',round:'Redondos',dots:'Coloridos'}),
      select('dock','Posição do player',{floating:'Flutuante',wide:'Largura inteira',flush:'Encostado na base'}),
      range('dockSize','Altura do player',70,110,1,80,' px'),
      range('cardGap','Distância entre blocos',6,28,1,14,' px'),
      range('cardPad','Espaço dentro dos cartões',10,32,1,20,' px'),
      range('borderSize','Espessura das bordas',0,3,1,1,' px'),
      range('coverRadius','Cantos das capas',0,30,1,12,' px'),
      select('cardShape','Proporção dos cartões de coleção',{square:'Quadrada',wide:'Panorâmica',portrait:'Vertical'}),
      range('shadow','Sombra dos cartões',0,50,1,0,'%'),
      check('railLabels','Mostrar títulos das seções'),
      check('wordmark','Mostrar texto ORBIT'),
      check('version','Mostrar versão'),
      check('sessionClock','Mostrar relógio da sessão')
    ],
    symbol:[
      select('logoMode','Troca de forma',{cycle:'Em sequência',shuffle:'Aleatória',fixed:'Forma fixa'}),
      select('form','Forma atual',{...shapes,custom:'Imagem própria'}),
      select('logoTint','Paleta do símbolo',{original:'De cada forma',accent:'Cor de destaque',custom:'Duas cores próprias'}),
      color('logoA','Primeira cor do símbolo','#72efff'),color('logoB','Segunda cor do símbolo','#ec9645'),
      select('logoMotion','Estilo do quique',{spring:'Mola',soft:'Suave',flip:'Giro curto'}),
      range('logoSize','Tamanho do símbolo',24,44,1,30,' px'),
      range('bounce','Altura do quique',0,20,1,10,' px'),
      range('bounceTime','Duração do quique',160,780,10,450,' ms'),
      range('logoGlow','Brilho do símbolo',0,100,1,32,'%')
    ],
    wallpaper:[
      range('wallpaperStrength','Intensidade do fundo',0,100,1,28,'%'),
      select('wallpaperFit','Enquadramento do fundo',{cover:'Preencher',contain:'Ajustar',repeat:'Repetir'})
    ],
    lyrics:[
      color('lyricsBg','Fundo das letras','#151817'),color('lyricsInk','Versos inativos','#a1a9a2'),
      color('lyricsActive','Verso em destaque','#ffffff'),range('lyricsSize','Tamanho dos versos',75,130,1,100,'%'),
      range('lyricsGap','Espaço entre versos',6,28,1,12,' px'),
      select('lyricsAlign','Alinhamento dos versos',{left:'Esquerda',center:'Centro',right:'Direita'}),
      check('lyricsAlbum','Usar cores da capa nas letras')
    ],
    player:[
      color('stageBg','Fundo do visualizador','#0b0e12'),range('stageSize','Escala do visualizador',70,115,1,100,'%'),
      range('stageLight','Brilho atrás do visualizador',0,100,1,100,'%'),
      range('avatarSize','Tamanho do avatar',150,420,5,290,' px'),
      color('mapDot','Brilho do mapa neural','#d9f99b')
    ],
    scenes:[
      color('introBg','Fundo da abertura','#000000'),color('introMark','Cor do cometa','#d9f99b'),
      range('cometSize','Escala do cometa',60,140,1,100,'%'),
      color('revealBg','Fundo da revelação','#000000'),color('revealInk','Texto da revelação','#f5f5f5'),
      range('revealArt','Tamanho da capa na revelação',120,360,5,260,' px'),
      range('revealLight','Intensidade do degradê da revelação',0,100,1,100,'%')
    ]
  };
  const defs=Object.values(groups).flat();
  const fonts={
    system:'system-ui,-apple-system,"Segoe UI",sans-serif',segoe:'"Segoe UI",system-ui,sans-serif',
    humanist:'"Trebuchet MS",Verdana,system-ui,sans-serif',serif:'Georgia,"Times New Roman",serif',
    mono:'"Cascadia Mono",Consolas,ui-monospace,monospace'
  };
  const layoutVars={
    textSize:['type-scale','ratio'],railSize:['rail-size','px'],dockSize:['dock-size','px'],
    cardGap:['gap','px'],cardPad:['pad','px'],borderSize:['border-size','px'],coverRadius:['cover-radius','px'],
    shadow:['card-shadow','pct'],lyricsGap:['lyrics-gap','px'],lyricsSize:['lyrics-size','ratio'],
    stageSize:['stage-size','ratio'],stageLight:['stage-light','ratio'],avatarSize:['avatar-size','px'],
    cometSize:['comet-size','ratio'],revealArt:['reveal-art','px'],revealLight:['reveal-light','pct'],
    logoSize:['mark-size','px'],logoGlow:['mark-glow','pct'],wallpaperStrength:['wallpaper-strength','pct']
  };
  const sharedVisual=[
    'accent','surface','density','radius','boldFocus','motion','lite','mode','speed','visualAuto',
    'visualFocus','visualRate','visualQuality','visualGain','visualSmooth','neuroEffects','pipSize',
    'pipGlow','pipTrack','pipCover','pipRate','introEnabled','introCorner','introDuration','introGlow',
    'introTrail','symbol','symbolData','avatar','aiPrimary','aiSecondary','revealDuration'
  ];
  const themeAccent=check('themeAccent','Usar a cor de destaque do tema');
  const specKeys=new Set([...defs.map(def=>def.key),'themeAccent','cssOn']);
  const isObject=value=>value&&typeof value==='object'&&!Array.isArray(value);
  const validColor=value=>typeof value==='string'&&/^#[\da-f]{6}$/i.test(value);
  const imageData=(value,max)=>typeof value==='string'&&value.length<=max&&/^data:image\/(png|webp|jpeg);base64,[\da-z+/=]+$/i.test(value)?value:'';
  const colorValue=(record,key,fallback)=>validColor(record[key])?record[key]:fallback;
  const colorVar=key=>key.replace(/[A-Z]/g,letter=>'-'+letter.toLowerCase());
  const displayShape=key=>orbitText(shapes[key]||'Imagem própria');

  function safeCSS(source){
    if(typeof source!=='string'||source.length>20000)return null;
    const check=source.replace(/\/\*[\s\S]*?\*\//g,'');
    // Keep the sheet local to the extension. Paths and remote images go through the file pickers.
    if(/[\\]/.test(check)||/@\s*(?:import|font-face|namespace|document)\b|:host\b|::slotted\b|\b(?:url|src|image|(?:-webkit-)?image-set)\s*\(/i.test(check))return null;
    return source.trim();
  }
  function normalize(data,presets){
    const raw=isObject(data)?data:{},values=isObject(raw.values)?raw.values:{},colors=isObject(raw.colors)?raw.colors:{};
    const clean={values:{},colors:{},shapes:[],logo:imageData(raw.logo,200000),wallpaper:imageData(raw.wallpaper,550000),
      css:safeCSS(raw.css)||'',theme:presets.some(p=>p.id===raw.theme)?raw.theme:'original'};
    for(const key of Object.keys(palette))if(validColor(colors[key]))clean.colors[key]=colors[key];
    for(const def of defs){
      const value=values[def.key];
      if(def.type==='range'&&typeof value==='number'&&Number.isFinite(value))clean.values[def.key]=Math.min(def.max,Math.max(def.min,Math.round(value)));
      if(def.type==='select'&&typeof value==='string'&&Object.hasOwn(def.options,value))clean.values[def.key]=value;
      if(def.type==='checkbox'&&typeof value==='boolean')clean.values[def.key]=value;
      if(def.type==='color'&&validColor(value))clean.values[def.key]=value;
    }
    if(!clean.logo&&clean.values.form==='custom')delete clean.values.form;
    const available=clean.logo?[...shapeKeys,'custom']:shapeKeys;
    clean.shapes=Array.isArray(raw.shapes)?raw.shapes.filter((key,index,all)=>available.includes(key)&&all.indexOf(key)===index):[...available];
    if(!clean.shapes.length)clean.shapes=[...available];
    if(typeof values.themeAccent==='boolean')clean.values.themeAccent=values.themeAccent;
    clean.values.cssOn=Boolean(clean.css&&values.cssOn===true);
    return clean;
  }

  function mount(app,{signal,preferences,commitPreferences,motion,notify,desktop}){
    const root=app.getRootNode(),studio=app.querySelector('.appearance-studio');
    const presets=desktop?[classicPresets[0],...desktopPresets,...classicPresets.slice(1)]:classicPresets;
    const controls=desktop?[...defs,themeAccent]:defs;
    app.dataset.lookDesktop=String(desktop);
    const style=document.createElement('style');
    root.append(style);
    let look=normalize(OrbitCore.safeRead(KEY,null),presets),imageRun=0,wallpaperRun=0,themeRun=0,saveTimer;
    const find=selector=>studio.querySelector(selector);
    const nodes=selector=>[...studio.querySelectorAll(selector)];
    const logoButtons=[...app.querySelectorAll('[data-brand-button]')];
    const animation=new Map();
    let themeReveal;
    const cssEditor=find('.studio-css');
    function setProp(key,value){
      const current=app.style.getPropertyValue(key);
      if(value===undefined){if(current)app.style.removeProperty(key);}
      else if(value!==current)app.style.setProperty(key,value);
    }
    const report=message=>{find('.studio-status').textContent=orbitText(message);notify(orbitText(message));};
    const on=(target,event,fn)=>target.addEventListener(event,fn,{signal});
    const form=()=>look.values.form||'planet';
    function save(){
      clearTimeout(saveTimer);saveTimer=undefined;
      if(!OrbitCore.safeWrite(KEY,look)&&!signal.aborted)report('Não foi possível salvar a aparência.');
    }
    function saveSoon(){
      clearTimeout(saveTimer);
      saveTimer=setTimeout(save,140);
    }

    function control(def){
      const row=document.createElement('label');
      row.className='studio-field';
      const title=document.createElement('span');
      title.textContent=orbitText(def.label);
      row.append(title);
      const input=document.createElement(def.type==='select'?'select':'input');
      input.dataset.look=def.key;
      if(def.options){
        for(const [value,label] of Object.entries(def.options)){
          const option=document.createElement('option');
          option.value=value;option.textContent=orbitText(label);input.append(option);
        }
      }else input.type=def.type;
      if(def.type==='checkbox')input.className='settings-switch';
      if(def.type==='range'){
        for(const key of ['min','max','step'])input[key]=def[key];
        const value=document.createElement('output'),wrap=document.createElement('span');
        value.dataset.lookValue=def.key;wrap.className='settings-range';
        wrap.append(input,value);row.append(wrap);
      }else row.append(input);
      return row;
    }

    for(const [group,list] of Object.entries(groups))find('[data-studio-fields='+group+']').append(...list.map(control));
    if(desktop)find('[data-studio-fields=colors]').after(control(themeAccent));
    for(const [key,[name]] of Object.entries(palette)){
      const row=document.createElement('div'),label=document.createElement('label');
      row.className='studio-color';
      label.className='studio-field';
      label.textContent=orbitText(name);
      const input=document.createElement('input');
      input.type='color';input.dataset.paint=key;
      label.append(input);
      const reset=document.createElement('button');
      reset.type='button';reset.className='studio-revert';reset.dataset.revertPaint=key;
      reset.textContent='↶';reset.title=orbitText('Restaurar cor')+' · '+orbitText(name);
      reset.setAttribute('aria-label',reset.title);
      row.append(label,reset);find('.studio-colors').append(row);
    }
    const gallery=find('.studio-presets');
    let classics=gallery;
    if(desktop){
      const details=document.createElement('details'),summary=document.createElement('summary');
      summary.textContent=orbitText('Paletas clássicas');
      classics=document.createElement('div');classics.className='studio-presets';
      details.className='studio-classic';details.append(summary,classics);gallery.after(details);
      details.open=classicPresets.slice(1).some(preset=>preset.id===look.theme);
    }
    for(const preset of presets){
      const button=document.createElement('button'),swatches=document.createElement('span');
      button.type='button';button.className='studio-preset';button.dataset.theme=preset.id;
      const featured=desktop&&(preset.id==='original'||preset.description);
      if(featured){
        const sample=document.createElement('span');
        sample.className='theme-preview';
        sample.setAttribute('aria-hidden','true');
        sample.style.setProperty('--preview-bg',colorValue(preset.colors,'bg',palette.bg[1]));
        sample.style.setProperty('--preview-surface',colorValue(preset.colors,'surface',palette.surface[1]));
        sample.style.setProperty('--preview-ink',colorValue(preset.colors,'ink',palette.ink[1]));
        sample.style.setProperty('--preview-accent',preset.accent||'#d9f99b');
        const chip=document.createElement('span');chip.className='theme-preview-album';
        sample.append(chip);
        const name=document.createElement('strong');name.textContent=orbitText(preset.name);
        const description=document.createElement('span');description.className='theme-description';
        description.textContent=orbitText(preset.description||'O visual padrão do ORBIT');
        button.classList.add('studio-theme-card');
        button.append(sample,name,description);gallery.append(button);
        continue;
      }
      swatches.className='studio-preset-palette';
      swatches.setAttribute('aria-hidden','true');
      for(const key of ['bg','surface','control','transport']){
        const chip=document.createElement('i');
        chip.style.background=colorValue(preset.colors,key,palette[key][1]);swatches.append(chip);
      }
      button.append(swatches,orbitText(preset.name));classics.append(button);
    }
    for(const key of [...shapeKeys,'custom']){
      const button=document.createElement('button');
      button.type='button';button.className='studio-shape';button.dataset.shapePick=key;button.dataset.shape=key;
      const mark=document.createElement('span'),art=document.createElement('span'),name=document.createElement('span');
      mark.className='brand-mark';mark.setAttribute('aria-hidden','true');art.className='mark-art';mark.append(art);
      name.textContent=displayShape(key);
      const used=document.createElement('span');used.className='studio-shape-check';used.textContent='✓';used.setAttribute('aria-hidden','true');
      button.append(mark,name,used);find('.studio-shapes').append(button);
    }
    function styleSymbol(){
      const key=form(),gallery=find('[data-shape-pick=custom]');
      for(const button of logoButtons){
        button.dataset.shape=key;
        const label=orbitText(button.classList.contains('studio-logo-button')?'Experimentar símbolo do ORBIT':'Mudar símbolo do ORBIT')+' · '+displayShape(key);
        button.setAttribute('aria-label',label);
        button.title=label;
      }
      for(const target of [...logoButtons,gallery]){
        const mark=target.querySelector('.mark-art');
        if(look.logo&&(target===gallery||key==='custom')){
          const image=mark.querySelector('img')||document.createElement('img');
          image.alt='';if(image.getAttribute('src')!==look.logo)image.src=look.logo;
          if(!mark.contains(image))mark.append(image);
        }else if(mark.firstChild)mark.replaceChildren();
      }
      gallery.hidden=!look.logo;
      find('[data-look=form] option[value=custom]').hidden=!look.logo;
      find('[data-brand-name]').textContent=displayShape(key);
    }

    function refresh(){
      const v=look.values,surface=preferences().surface;
      const theme=presets.find(item=>item.id===look.theme);
      const paints={...theme.colors,...look.colors};
      app.dataset.lookTheme=theme.id;
      app.dataset.lookLight=String(Boolean(theme.light));
      const accent=v.themeAccent!==false?theme.accent:undefined;
      app.dataset.lookThemeAccent=String(Boolean(accent));
      setProp('--look-theme-accent',accent);
      setProp('--look-theme-accent-ink',accent?(theme.light?'#ffffff':'#101610'):undefined);
      for(const key of Object.keys(palette))setProp('--look-'+colorVar(key),paints[key]);
      for(const [key,[name,unit]] of Object.entries(layoutVars)){
        const value=v[key];
        setProp('--look-'+name,value===undefined?undefined:
          unit==='ratio'?String(value/100):value+(unit==='pct'?'%':'px'));
      }
      for(const def of defs.filter(def=>def.type==='color'))setProp('--look-'+colorVar(def.key),v[def.key]);
      setProp('--look-font',v.font?fonts[v.font]:undefined);
      setProp('--look-lyrics-align',v.lyricsAlign);setProp('--look-wallpaper',look.wallpaper?'url("'+look.wallpaper+'")':undefined);
      app.dataset.lookBg=String(Boolean(paints.bg));
      app.dataset.lookTextSize=String(v.textSize!==undefined);
      app.dataset.lookCoverRadius=String(v.coverRadius!==undefined);
      app.dataset.lookStageSize=String(v.stageSize!==undefined);
      app.dataset.lookRevealArt=String(v.revealArt!==undefined);
      app.dataset.lookRevealLight=String(v.revealLight!==undefined);
      app.dataset.lookRail=v.railMode||'normal';app.dataset.windowStyle=v.windowStyle||'plain';app.dataset.lookDock=v.dock||'floating';
      app.dataset.lookCard=v.cardShape||'square';app.dataset.lookTint=v.logoTint||'original';
      app.dataset.lookWallpaper=look.wallpaper?v.wallpaperFit||'cover':'off';
      for(const [key,name] of [['wordmark','Wordmark'],['railLabels','RailLabels'],['version','Version'],['sessionClock','Clock'],['lyricsAlbum','LyricsAlbum']]){
        app.dataset['look'+name]=String(v[key]!==false);
      }
      const applied=v.cssOn?look.css:'';
      if(style.textContent!==applied)style.textContent=applied;
      for(const input of nodes('[data-paint]')){
        const key=input.dataset.paint;
        if(root.activeElement!==input)input.value=paints[key]||surfaces[surface]?.[key]||palette[key][1];
      }
      for(const button of nodes('[data-revert-paint]'))button.disabled=!Object.hasOwn(look.colors,button.dataset.revertPaint);
      const number=new Intl.NumberFormat(OrbitLocale.locale);
      for(const def of controls){
        const input=find('[data-look='+def.key+']'),value=v[def.key]??def.value;
        if(def.type==='checkbox')input.checked=value;
        else if(root.activeElement!==input)input.value=value;
        if(def.type==='range')find('[data-look-value='+def.key+']').value=number.format(value)+def.unit;
      }
      if(desktop)find('[data-look=themeAccent]').disabled=!theme.accent;
      find('[data-look=cssOn]').checked=v.cssOn===true;
      find('[data-look=cssOn]').disabled=!look.css;
      for(const button of nodes('[data-theme]'))button.setAttribute('aria-pressed',String(button.dataset.theme===look.theme));
      for(const button of nodes('[data-shape-pick]'))button.setAttribute('aria-pressed',String(look.shapes.includes(button.dataset.shapePick)));
      find('[data-studio-action=remove-logo]').hidden=!look.logo;
      find('[data-studio-action=remove-wallpaper]').hidden=!look.wallpaper;
      styleSymbol();
      if(!motion())stopBounce();
      if(!motion()||preferences().lite)themeReveal?.cancel();
    }

    function stopBounce(){
      for(const run of animation.values())run.cancel();
      animation.clear();
    }

    function bounce(button){
      const mark=button.querySelector('.brand-mark'),height=look.values.bounce??10;
      if(!motion()||!height||typeof mark.animate!=='function')return;
      const previous=animation.get(button),style=look.values.logoMotion||'spring';
      const start=previous?getComputedStyle(mark).transform:'none';
      previous?.cancel();
      const turn=style==='flip'?30:style==='soft'?0:9;
      const land=style==='soft'?0:height*.18;
      const frames=[
        {transform:start,opacity:.9,offset:0,easing:'cubic-bezier(.2,.75,.45,1)'},
        {transform:'translateY(2px) scale(1.11,.82)',opacity:1,offset:.11,easing:'cubic-bezier(.1,.56,.32,1)'},
        {transform:'translateY(-'+height+'px) rotate(-'+turn+'deg) scale(.94,1.07)',offset:.43,easing:'cubic-bezier(.61,.01,.9,.55)'},
        {transform:'translateY(1px) scale(1.08,.89)',offset:.72,easing:'cubic-bezier(.2,.66,.34,1)'},
        {transform:'translateY(-'+land+'px) scale(1,1.025)',offset:.86,easing:'ease-in'},
        {transform:'none',offset:1}
      ];
      const run=mark.animate(frames,{duration:look.values.bounceTime??450});
      animation.set(button,run);
      run.onfinish=()=>{if(animation.get(button)===run)animation.delete(button);};
    }
    function cycle(button){
      const mode=look.values.logoMode||'cycle',current=form(),list=look.shapes;
      let next=current;
      if(mode==='cycle')next=list[(list.indexOf(current)+1)%list.length];
      if(mode==='shuffle'){
        const others=list.filter(key=>key!==current);
        if(others.length)next=others[Math.floor(Math.random()*others.length)];
      }
      if(next!==current){
        look.values.form=next;styleSymbol();saveSoon();
        find('[data-look=form]').value=next;
      }
      bounce(button);
    }

    function exportTheme(){
      const all=preferences(),visual=Object.fromEntries(sharedVisual.map(key=>[key,all[key]]));
      const file=new Blob([JSON.stringify({format:'orbit-appearance',version:1,studio:look,visual},null,2)],{type:'application/json'});
      const url=URL.createObjectURL(file),download=document.createElement('a');
      download.href=url;download.download='ORBIT-aparencia.json';studio.append(download);download.click();download.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      report('Aparência exportada.');
    }
    async function loadFile(kind,file){
      const run=kind==='logo'?++imageRun:kind==='wallpaper'?++wallpaperRun:++themeRun;
      try{
        if(kind==='theme'){
          if(file.size>1200000)throw new Error(orbitText('O arquivo de aparência é grande demais.'));
          const data=JSON.parse(await file.text());
          if(data?.format!=='orbit-appearance'||data.version!==1||!isObject(data.studio))throw new Error(orbitText('Escolha um JSON de aparência do ORBIT.'));
          if(signal.aborted||run!==themeRun)return;
          ++imageRun;++wallpaperRun;
          look=normalize(data.studio,presets);
          const visual=isObject(data.visual)?data.visual:{};
          commitPreferences(Object.fromEntries(sharedVisual.filter(key=>Object.hasOwn(visual,key)).map(key=>[key,visual[key]])));
          cssEditor.value=look.css;
          report('Aparência importada.');
        }else{
          const result=kind==='logo'?await OrbitAssets.prepareSymbol(file):await OrbitAssets.prepareWallpaper(file);
          if(signal.aborted||run!==(kind==='logo'?imageRun:wallpaperRun))return;
          const accepted=imageData(result,kind==='logo'?200000:550000);
          if(!accepted)throw new Error(orbitText('A imagem preparada ficou grande demais.'));
          look[kind]=accepted;
          if(kind==='logo'){
            if(!look.shapes.includes('custom'))look.shapes.push('custom');
            look.values.form='custom';
          }
          report(kind==='logo'?'Imagem do símbolo aplicada.':'Papel de parede aplicado.');
        }
        refresh();save();
      }catch(error){
        if(!signal.aborted&&run===(kind==='logo'?imageRun:kind==='wallpaper'?wallpaperRun:themeRun)){
          report(error instanceof SyntaxError?'Escolha um JSON de aparência do ORBIT.':error.message);
        }
      }
    }

    for(const button of logoButtons)on(button,'click',()=>cycle(button));
    on(studio,'click',event=>{
      const button=event.target.closest('button');
      if(!button||button.disabled)return;
      const {studioTab,theme,revertPaint,shapePick,studioAction}=button.dataset;
      if(studioTab){
        for(const tab of nodes('[data-studio-tab]'))tab.setAttribute('aria-pressed',String(tab===button));
        for(const panel of nodes('[data-studio-panel]'))panel.hidden=panel.dataset.studioPanel!==studioTab;
        return;
      }
      const themeChanged=theme&&look.theme!==theme;
      if(theme)look.theme=theme;
      else if(revertPaint)delete look.colors[revertPaint];
      else if(shapePick){
        if(look.shapes.includes(shapePick)){
          if(look.shapes.length===1){report('Mantenha pelo menos uma forma na rotação.');return;}
          look.shapes=look.shapes.filter(key=>key!==shapePick);
        }else look.shapes.push(shapePick);
      }else if(studioAction==='remove-logo'){
        ++imageRun;look.logo='';look.shapes=look.shapes.filter(key=>key!=='custom');
        if(!look.shapes.length)look.shapes=['planet'];
        if(form()==='custom')look.values.form='planet';
      }else if(studioAction==='remove-wallpaper'){++wallpaperRun;look.wallpaper='';}
      else if(studioAction==='apply-css'){
        const code=safeCSS(cssEditor.value);
        if(code===null){report('Use CSS local sem referências externas.');return;}
        look.css=code;look.values.cssOn=Boolean(code);report('CSS atualizado.');
      }else if(studioAction==='export'){
        exportTheme();return;
      }else if(studioAction==='reset'){
        if(!window.confirm(orbitText('Restaurar as configurações visuais do ORBIT?')))return;
        ++imageRun;++wallpaperRun;++themeRun;
        look=normalize(null,presets);cssEditor.value='';
        const defaults=OrbitCore.normalizeSettings(null,matchMedia('(prefers-reduced-motion: reduce)').matches);
        commitPreferences(Object.fromEntries(sharedVisual.map(key=>[key,defaults[key]])));
        report('Aparência original restaurada.');
      }else return;
      refresh();save();
      if(themeChanged&&motion()&&!preferences().lite){
        const preview=button.querySelector('.theme-preview');
        themeReveal?.cancel();
        themeReveal=preview?.animate?.(
          [{clipPath:'inset(0 11% 0 0 round 8px)',opacity:.65},{clipPath:'inset(0 0% 0 0 round 8px)',opacity:1}],
          {duration:230,easing:'cubic-bezier(.2,.75,.4,1)'}
        );
      }
    });
    on(studio,'input',event=>{
      const input=event.target,key=input.dataset.look,paint=input.dataset.paint;
      if(paint&&Object.hasOwn(palette,paint)&&validColor(input.value))look.colors[paint]=input.value;
      else if(specKeys.has(key)){
        look.values[key]=input.type==='checkbox'?input.checked:input.type==='range'?Number(input.value):input.value;
        if(key==='logoA'||key==='logoB')look.values.logoTint='custom';
      }
      else return;
      refresh();
    });
    on(studio,'change',event=>{
      const input=event.target;
      if(input.dataset.look||input.dataset.paint)save();
      else if(input.dataset.studioFile&&input.files?.[0]){
        const file=input.files[0];input.value='';loadFile(input.dataset.studioFile,file);
      }
    });
    on(document,'keydown',event=>{
      if(event.altKey&&event.shiftKey&&event.code==='Backspace'&&look.values.cssOn){
        event.preventDefault();look.values.cssOn=false;refresh();save();report('CSS personalizado desligado.');
      }
    });
    on(window,'pagehide',()=>{if(saveTimer!==undefined)save();});
    signal.addEventListener('abort',()=>{
      stopBounce();
      themeReveal?.cancel();
      if(saveTimer!==undefined)save();
    },{once:true});
    cssEditor.value=look.css;
    refresh();
    return {sync:refresh,stopBounce};
  }
  return {mount};
})();

const OrbitSettings=(()=>{
  'use strict';

  function mount(app,{adapter,signal,notify}){
    const page=app.querySelector('.orbit-settings');
    const tabs=[...page.querySelectorAll('[data-settings-tab]')];
    const panels=[...page.querySelectorAll('[data-settings-panel]')];
    const player=[...page.querySelectorAll('[data-settings-player]')];
    const spotify=[...page.querySelectorAll('[data-settings-spotify]')];
    const unavailable=page.querySelector('.settings-feedback');
    const volumeValue=page.querySelector('[data-settings-value=volume]');
    const pending=new Set();
    let current='audio',shown=false,run=0,native=null,state={},volumeQueued=null;

    function setControl(control,value){
      const available=control.type==='checkbox'?typeof value==='boolean':Number.isFinite(value);
      control.disabled=!available;
      if(control.type==='checkbox')control.checked=available&&value;
      else if(control.tagName==='SELECT')control.value=available?String(value):'';
      else if(available&&control!==app.getRootNode().activeElement)control.value=String(value);
    }

    function paintPlayer(next){
      state=next;
      if(!shown)return;
      for(const control of player){
        if(pending.has(control))continue;
        const key=control.dataset.settingsPlayer;
        const value=key==='volume'&&Number.isFinite(next.volume)?Math.round(next.volume*100):next[key];
        setControl(control,value);
        if(key==='volume'&&control!==app.getRootNode().activeElement)volumeValue.value=Number.isFinite(value)?value+'%':'—';
      }
    }

    function paintSpotify(){
      const usesSpotify=current==='audio'||current==='spotify';
      const available=spotify.filter(control=>control.closest('[data-settings-panel]').dataset.settingsPanel===current);
      const missing=available.some(control=>native?.[control.dataset.settingsSpotify]===undefined);
      unavailable.hidden=!usesSpotify||!missing;
      if(!unavailable.hidden){
        unavailable.textContent=!adapter.readSpotifySettings?orbitText('Preferências do Spotify disponíveis na extensão para PC.'):
          !native?orbitText('Lendo preferências do Spotify…'):orbitText('Opções indisponíveis aqui podem aparecer nas preferências do Spotify.');
      }
      for(const control of spotify){
        if(pending.has(control))continue;
        setControl(control,native?.[control.dataset.settingsSpotify]);
      }
    }

    async function refreshSpotify(){
      paintSpotify();
      if(!adapter.readSpotifySettings)return;
      const id=++run;
      try{
        const result=await adapter.readSpotifySettings();
        if(!signal.aborted&&id===run)native=result||{};
      }catch{
        if(!signal.aborted&&id===run)native={};
      }
      if(shown&&!signal.aborted&&id===run)paintSpotify();
    }

    function select(category){
      if(current!==category)page.closest('.pages').scrollTop=0;
      current=category;
      for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.settingsTab===category));
      for(const panel of panels)panel.hidden=panel.dataset.settingsPanel!==category;
      if(category==='audio'||category==='spotify')refreshSpotify();
      else paintSpotify();
    }

    async function save(control,action,repaint){
      pending.add(control);
      // Keep a range keyboard-focusable so successive arrow keys can adjust it.
      if(control.type!=='range')control.disabled=true;
      try{await action();}
      catch(error){if(!signal.aborted)notify(error.message||orbitText('O Spotify recusou a alteração.'));}
      finally{
        pending.delete(control);
        if(!signal.aborted)await repaint();
      }
    }

    for(const tab of tabs)tab.addEventListener('click',()=>select(tab.dataset.settingsTab),{signal});
    const setters={volume:adapter.setVolume,shuffle:adapter.setShuffle,repeat:adapter.setRepeat};
    for(const control of player){
      const key=control.dataset.settingsPlayer;
      if(key==='volume'){
        control.addEventListener('input',()=>{volumeValue.value=control.value+'%';},{signal});
        control.addEventListener('blur',()=>{if(!pending.has(control))paintPlayer(state);},{signal});
      }
      control.addEventListener('change',()=>{
        if(!setters[key])return;
        if(key==='volume'){
          // Serialize volume writes, coalescing updates made while a write is in flight.
          volumeQueued=Number(control.value)/100;
          if(!pending.has(control))save(control,async()=>{
            while(volumeQueued!==null&&!signal.aborted){
              const value=volumeQueued;
              volumeQueued=null;
              await setters.volume(value);
            }
          },()=>{volumeQueued=null;paintPlayer(adapter.getState());});
          return;
        }
        save(control,()=>setters[key](control.type==='checkbox'?control.checked:Number(control.value)),()=>paintPlayer(adapter.getState()));
      },{signal});
    }
    for(const control of spotify)control.addEventListener('change',()=>{
      if(!adapter.writeSpotifySetting)return;
      const key=control.dataset.settingsSpotify;
      const value=control.type==='checkbox'?control.checked:Number(control.value);
      save(control,async()=>{
        await adapter.writeSpotifySetting(key,value);
        // Discard any earlier read before refreshing the settings that the client accepted.
        ++run;
      },refreshSpotify);
    },{signal});
    for(const button of page.querySelectorAll('[data-settings-native]')){
      button.disabled=!adapter.openNativeSettings;
      button.addEventListener('click',()=>{
        try{adapter.openNativeSettings?.();}
        catch(error){notify(error.message);}
      },{signal});
    }

    return {
      paint:paintPlayer,select,
      show(value){
        shown=value;
        if(shown){paintPlayer(adapter.getState());select(current);}
      }
    };
  }

  return {mount};
})();

/* Offline presets and the Web Audio graph for sources owned by ORBIT. */
const OrbitEQ=(()=>{
  'use strict';
  const centers=[31.5,63,125,250,500,1000,2000,4000,8000,16000];
  const types=['peaking','lowshelf','highshelf','highpass','lowpass'];
  // Each preset lists ten gains (dB) for the centers above. `bands` may override type, frequency or Q of a band.
  const presetList=[
    {id:'flat',group:'Básicos',name:'Plano',gains:[0,0,0,0,0,0,0,0,0,0]},
    {id:'vocal',group:'Básicos',name:'Mais vocal',gains:[-3,-3,-2,-1,1,2,3,2,0,-1]},
    {id:'bass',group:'Básicos',name:'Grave sem embolar',gains:[2,4,2,-2,-2,0,0,0,0,0]},
    {id:'warm',group:'Básicos',name:'Mais quente',gains:[1,2,2,1,0,0,-1,-2,-2,-2]},
    {id:'bright',group:'Básicos',name:'Mais brilho',gains:[0,0,0,0,0,0,1,2,4,5]},
    {id:'loudness',group:'Básicos',name:'Loudness (volume baixo)',gains:[6,5,3,0,-1,0,0,1,4,5]},
    {id:'rock',group:'Gêneros',name:'Rock',gains:[4,3,2,-1,-2,-1,2,3,4,4]},
    {id:'pop',group:'Gêneros',name:'Pop',gains:[-1,2,4,4,2,0,-1,-1,1,2]},
    {id:'electronic',group:'Gêneros',name:'Eletrônica',gains:[5,4,1,0,-2,2,1,2,4,5]},
    {id:'hiphop',group:'Gêneros',name:'Hip-hop e funk',gains:[5,4,2,3,-1,-1,2,-1,2,3]},
    {id:'jazz',group:'Gêneros',name:'Jazz',gains:[3,2,1,2,-2,-2,0,1,2,3]},
    {id:'classical',group:'Gêneros',name:'Clássica',gains:[2,2,1,0,0,0,0,1,2,3]},
    {id:'acoustic',group:'Gêneros',name:'Acústico',gains:[3,3,2,1,1,0,1,2,2,1]},
    {id:'podcast',group:'Uso',name:'Podcast e voz',gains:[0,0,-2,-1,1,2,3,3,1,-2],bands:{0:{type:'highpass',frequency:80,q:.707}}},
    {id:'night',group:'Uso',name:'Escuta à noite',gains:[-5,-4,-3,-1,1,2,1,0,-2,-4]},
    {id:'cinema',group:'Uso',name:'Cinema',gains:[4,3,1,0,0,1,2,1,2,3]},
    {id:'gaming',group:'Uso',name:'Jogos',gains:[2,1,0,-1,0,2,3,4,3,1]},
    {id:'headphones',group:'Dispositivo',name:'Fones equilibrados',gains:[4,3,2,0,0,0,1,2,-1,-1]},
    {id:'laptop',group:'Dispositivo',name:'Caixas pequenas e notebook',gains:[-6,-5,-3,-1,0,1,1,0,0,0],bands:{0:{type:'highpass',frequency:90,q:.707}}},
    {id:'softhighs',group:'Dispositivo',name:'Suavizar agudos',gains:[0,0,0,0,0,0,-1,-3,-4,-3]},
    {id:'sertanejo',group:'Gêneros',name:'Sertanejo',gains:[2,3,1,0,1,2,3,2,1,0]},
    {id:'reggaeton',group:'Gêneros',name:'Reggaeton',gains:[5,4,3,1,-1,0,1,2,3,3]},
    {id:'lofi',group:'Gêneros',name:'Lo-fi / Chill',gains:[1,2,2,0,-1,-1,0,1,2,1]},
    {id:'metal',group:'Gêneros',name:'Metal',gains:[5,4,2,0,-3,-2,1,3,5,4]},
    {id:'rnb',group:'Gêneros',name:'R&B e Soul',gains:[3,4,3,1,0,1,2,2,1,0]},
    {id:'reggae',group:'Gêneros',name:'Reggae',gains:[0,1,0,-1,-1,0,2,3,1,0]},
    {id:'kpop',group:'Gêneros',name:'K-pop',gains:[-1,1,3,4,2,1,0,2,3,3]},
    {id:'country',group:'Gêneros',name:'Country',gains:[2,2,1,1,0,1,2,3,2,1]},
    {id:'edm',group:'Gêneros',name:'EDM / Festival',gains:[6,5,2,-1,-2,1,2,3,5,5]},
    {id:'trap',group:'Gêneros',name:'Trap',gains:[6,5,3,2,0,-1,0,1,3,4]},
    {id:'mpb',group:'Gêneros',name:'MPB',gains:[1,2,1,0,1,2,2,1,1,0]},
    {id:'pagode',group:'Gêneros',name:'Pagode e Samba',gains:[2,3,2,1,0,1,2,2,1,0]},
    {id:'drill',group:'Gêneros',name:'Drill e Grime',gains:[5,5,3,1,-1,0,1,2,4,3]},
    {id:'study',group:'Uso',name:'Foco e estudo',gains:[-2,-1,0,0,0,1,1,0,-1,-2]},
    {id:'asmr',group:'Uso',name:'ASMR',gains:[-4,-3,-1,0,2,3,4,3,2,0]},
    {id:'karaoke',group:'Uso',name:'Karaokê (reduz voz)',gains:[2,3,2,0,-5,-6,-5,0,2,3]},
    {id:'car',group:'Dispositivo',name:'Carro / som automotivo',gains:[5,4,2,0,-1,0,1,2,3,3]},
    {id:'tv',group:'Dispositivo',name:'TV e soundbar',gains:[3,2,1,0,-1,0,1,2,2,1]},
    {id:'earbud',group:'Dispositivo',name:'Fones intra-auriculares',gains:[3,2,1,0,0,1,1,0,-2,-3]},
    {id:'monitor',group:'Dispositivo',name:'Monitores de estúdio',gains:[0,0,0,0,0,0,0,0,0,0],bands:{0:{type:'highpass',frequency:35,q:.707}}},
    {id:'bass-boost',group:'Ajustes',name:'Turbo grave',gains:[8,6,3,0,-2,-1,0,0,0,0]},
    {id:'treble-boost',group:'Ajustes',name:'Turbo agudo',gains:[0,0,0,0,0,0,2,4,6,8]},
    {id:'mid-scoop',group:'Ajustes',name:'Corte em V (Smile)',gains:[5,3,1,-2,-4,-4,-2,1,3,5]},
    {id:'presence',group:'Ajustes',name:'Presença vocal',gains:[-2,-1,0,0,2,4,4,2,0,-1]},
    {id:'wide',group:'Ajustes',name:'Abertura espacial',gains:[2,1,0,-1,-1,0,1,2,3,2]},
    {id:'de-esser',group:'Ajustes',name:'Reduzir sibilância',gains:[0,0,0,0,0,0,0,-2,-5,-4]},
    {id:'warmnight',group:'Ajustes',name:'Noite aconchegante',gains:[2,3,2,1,0,0,-1,-2,-3,-4]}
  ];
  const presets=Object.fromEntries(presetList.map(p=>[p.id,p.gains]));
  const db=value=>10**(value/20);
  const bounded=(value,min,max,fallback)=>typeof value==='number'&&Number.isFinite(value)?Math.min(max,Math.max(min,value)):fallback;
  function normalize(raw={}){
    return {
      preamp:bounded(raw?.preamp,-36,0,0),
      bands:centers.map((frequency,index)=>{
        const band=Array.isArray(raw?.bands)?raw.bands[index]:null;
        return {frequency:bounded(band?.frequency,20,20000,frequency),
          gain:bounded(band?.gain,-12,12,0),q:bounded(band?.q,.15,12,1.4),
          type:types.includes(band?.type)?band.type:'peaking'};
      })
    };
  }
  function preset(key){
    const entry=presetList.find(p=>p.id===key)||presetList[0];
    return normalize({preamp:entry.preamp||0,bands:entry.gains.map((gain,i)=>({gain,...(entry.bands?.[i]||{})}))});
  }
  const apoTypes={PK:'peaking',LS:'lowshelf',HS:'highshelf',LSC:'lowshelf',HSC:'highshelf',HPQ:'highpass',LPQ:'lowpass',HP:'highpass',LP:'lowpass'};
  function read(text){
    if(typeof text!=='string'||text.length>40000)throw new Error('Arquivo de EQ grande demais.');
    if(text.trimStart().startsWith('{')){
      const parsed=JSON.parse(text);
      if(!Array.isArray(parsed?.bands)||!parsed.bands.length||parsed.bands.length>10)throw new Error('JSON de EQ inválido.');
      return normalize(parsed);
    }
    const bands=[];
    let preamp=0;
    for(const line of text.split(/\r?\n/)){
      const pre=/^\s*Preamp:\s*([-+]?\d+(?:\.\d+)?)\s*dB\s*$/i.exec(line);
      if(pre){preamp+=Number(pre[1]);continue;}
      const filter=/^\s*Filter(?:\s+\d+)?:\s+ON\s+(PK|LSC|HSC|LS|HS|HPQ|LPQ|HP|LP)\s+Fc\s+([\d.]+)\s+Hz(?:\s+Gain\s+([-+\d.]+)\s+dB)?(?:\s+Q\s+([\d.]+))?\s*$/i.exec(line);
      if(!filter){
        if(/^(?:\s*(?:#.*)?|\s*Filter(?:\s+\d+)?:\s+OFF\b.*)$/i.test(line))continue;
        throw new Error('Use um perfil AutoEq paramétrico ou filtros APO básicos.');
      }
      bands.push({type:apoTypes[filter[1].toUpperCase()],frequency:Number(filter[2]),gain:Number(filter[3]||0),q:Number(filter[4]||.707)});
    }
    if(!bands.length||bands.length>10)throw new Error('Escolha um perfil com 1 a 10 filtros.');
    return normalize({preamp,bands});
  }
  // Magnitude of one RBJ biquad at frequency f. It follows the Web Audio filter definitions (shelf slope 1).
  function magnitude(band,f,rate){
    const w0=2*Math.PI*Math.min(band.frequency,rate*.49)/rate,cos=Math.cos(w0),sin=Math.sin(w0);
    const A=10**(band.gain/40),Q=Math.max(.05,band.q),alpha=sin/(2*Q),root=2*Math.sqrt(A)*(sin/Math.SQRT2);
    let b,a;
    switch(band.type){
      case 'lowshelf':
        b=[A*((A+1)-(A-1)*cos+root),2*A*((A-1)-(A+1)*cos),A*((A+1)-(A-1)*cos-root)];
        a=[(A+1)+(A-1)*cos+root,-2*((A-1)+(A+1)*cos),(A+1)+(A-1)*cos-root];break;
      case 'highshelf':
        b=[A*((A+1)+(A-1)*cos+root),-2*A*((A-1)+(A+1)*cos),A*((A+1)+(A-1)*cos-root)];
        a=[(A+1)-(A-1)*cos+root,2*((A-1)-(A+1)*cos),(A+1)-(A-1)*cos-root];break;
      case 'highpass':
        b=[(1+cos)/2,-(1+cos),(1+cos)/2];a=[1+alpha,-2*cos,1-alpha];break;
      case 'lowpass':
        b=[(1-cos)/2,1-cos,(1-cos)/2];a=[1+alpha,-2*cos,1-alpha];break;
      default:
        b=[1+alpha*A,-2*cos,1-alpha*A];a=[1+alpha/A,-2*cos,1-alpha/A];
    }
    const w=2*Math.PI*f/rate,c1=Math.cos(w),s1=Math.sin(w),c2=Math.cos(2*w),s2=Math.sin(2*w);
    const nr=b[0]+b[1]*c1+b[2]*c2,ni=-(b[1]*s1+b[2]*s2),dr=a[0]+a[1]*c1+a[2]*c2,di=-(a[1]*s1+a[2]*s2);
    return Math.sqrt((nr*nr+ni*ni)/(dr*dr+di*di));
  }
  // Highest boost (dB) of the whole chain. Used to choose a preamp that cannot clip, without an AudioContext.
  function peak(raw,rate=48000){
    const {bands}=normalize(raw);
    let top=0;
    for(let i=0;i<192;i++){
      const f=20*(Math.min(20000,rate*.49)/20)**(i/191);
      let total=0;
      for(const band of bands)total+=20*Math.log10(Math.max(1e-6,magnitude(band,f,rate)));
      top=Math.max(top,total);
    }
    return top;
  }
  function apo(raw,{bypass=false}={}){
    const {bands,preamp}=normalize(raw);
    if(bypass)return ['# ORBIT EQ (desligado)','Preamp: 0.00 dB',''].join('\r\n');
    const safe=Math.min(preamp,-peak({preamp,bands})-.5);
    const lines=bands.flatMap((b,i)=>{
      if(!b.type.endsWith('pass')&&b.gain===0)return [];
      const type={peaking:'PK',lowshelf:'LS',highshelf:'HS',highpass:'HPQ',lowpass:'LPQ'}[b.type];
      const gain=b.type.endsWith('pass')?'':' Gain '+b.gain.toFixed(2)+' dB';
      const q=b.type.endsWith('shelf')?'':' Q '+b.q.toFixed(3);
      return ['Filter '+(i+1)+': ON '+type+' Fc '+b.frequency.toFixed(1)+' Hz'+gain+q];
    });
    return ['# ORBIT EQ','Preamp: '+safe.toFixed(2)+' dB',...lines,''].join('\r\n');
  }
  const frequencies=(max,count)=>Float32Array.from({length:count},(_,i)=>20*(max/20)**(i/(count-1)));
  function filters(context){
    return centers.map(()=>context.createBiquadFilter());
  }
  function applyBands(nodes,settings,rate,time=null){
    settings.bands.forEach((band,index)=>{
      const node=nodes[index];
      if(node.type!==band.type)node.type=band.type;
      for(const [param,value] of [[node.frequency,Math.min(band.frequency,rate*.49)],[node.gain,band.gain],[node.Q,band.type.endsWith('pass')?20*Math.log10(band.q):band.q]]){
        if(time===null)param.value=value;
        else{param.cancelScheduledValues(time);param.setTargetAtTime(value,time,.018);}
      }
    });
  }
  function response(nodes,freq){
    const curve=new Float32Array(freq.length).fill(1),mag=new Float32Array(freq.length),phase=new Float32Array(freq.length);
    for(const node of nodes){
      node.getFrequencyResponse(freq,mag,phase);
      for(let i=0;i<curve.length;i++)curve[i]*=mag[i];
    }
    return curve;
  }
  function limiterCurve(){
    const limit=db(-1),knee=db(-4);
    return Float32Array.from({length:2049},(_,i)=>{
      const x=i/1024-1,a=Math.abs(x);
      return a<knee?x:Math.sign(x)*(knee+(limit-knee)*Math.tanh((a-knee)/(limit-knee)));
    });
  }
  const oversampling={high:'4x',balanced:'2x',light:'none'};
  function connect(context,source,output,quality='high'){
    const raw=context.createAnalyser(),wet=context.createAnalyser(),pre=context.createGain(),dryGain=context.createGain(),wetGain=context.createGain(),limiter=context.createWaveShaper(),sum=context.createGain();
    const stages=filters(context),reference=filters(context);
    const rate=context.sampleRate,axis=frequencies(Math.min(20000,rate*.49),768);
    for(const meter of [raw,wet])meter.fftSize=1024;
    const buffer=new Float32Array(raw.fftSize);
    limiter.curve=limiterCurve();
    // Oversampling keeps the soft clipper from folding harmonics back into the audible band.
    limiter.oversample=oversampling[quality]||'4x';
    dryGain.gain.value=0;
    source.connect(raw);raw.connect(dryGain);dryGain.connect(sum);
    source.connect(pre);
    let last=pre;
    for(const filter of stages){last.connect(filter);last=filter;}
    last.connect(wet);wet.connect(wetGain);wetGain.connect(sum);
    sum.connect(limiter);limiter.connect(output);
    let original=false,headroom=0,estimate=1,match=false;
    function target(param,value){
      const time=context.currentTime;
      param.cancelScheduledValues(time);
      param.setTargetAtTime(value,time,.022);
    }
    function levels(){
      target(dryGain.gain,original?(match?Math.min(1,estimate):1):0);
      target(wetGain.gain,original?0:(match?Math.min(1,1/estimate):1));
    }
    function rms(node){
      node.getFloatTimeDomainData(buffer);
      return Math.sqrt(buffer.reduce((sum,x)=>sum+x*x,0)/buffer.length);
    }
    return {
      update(rawSettings,bypass,matchVolume){
        const settings=normalize(rawSettings);
        original=bypass;match=matchVolume;
        applyBands(reference,settings,rate);
        const peak=Math.max(1,...response(reference,axis));
        headroom=Math.min(settings.preamp,-20*Math.log10(peak)-1);
        target(pre.gain,db(headroom));
        applyBands(stages,settings,rate,context.currentTime);
        levels();
      },
      meter(){
        if(!match)return;
        const input=rms(raw),processed=rms(wet);
        if(input>.002&&processed>.001){
          estimate+=.22*(Math.max(.08,Math.min(3,processed/input))-estimate);
          levels();
        }
      },
      quality(value){limiter.oversample=oversampling[value]||'4x';},
      headroom:()=>headroom,
      spectrum(){
        if(!wet)return null;
        const freqData=new Uint8Array(wet.frequencyBinCount);
        wet.getByteFrequencyData(freqData);
        return {bins:freqData,rate,fft:wet.fftSize};
      }
    };
  }
  /* Intercept a <audio>/<video> element's output via Web Audio to apply the EQ chain.
     Spicetify's player uses a standard <audio> element; we capture it once and wire in. */
  function intercept(audioElement,quality='high'){
    const Context=window.AudioContext||window.webkitAudioContext;
    if(!Context)return null;
    let ctx,source,analyser,graph,freqData,waveData;
    function ensure(){
      if(ctx)return true;
      try{
        try{ctx=new Context({latencyHint:quality==='light'?'balanced':'playback'});}catch{ctx=new Context();}
        analyser=ctx.createAnalyser();
        analyser.fftSize=2048;
        analyser.smoothingTimeConstant=.68;
        freqData=new Uint8Array(analyser.frequencyBinCount);
        waveData=new Uint8Array(analyser.fftSize);
        source=ctx.createMediaElementSource(audioElement);
        graph=connect(ctx,source,analyser,quality);
        analyser.connect(ctx.destination);
        return true;
      }catch{ctx=null;return false;}
    }
    return {
      update(config,bypass,matchVolume){if(ensure())graph.update(config,bypass,matchVolume);},
      quality(value){quality=value;graph?.quality(value);},
      meter(){graph?.meter();},
      headroom:()=>graph?.headroom()??0,
      spectrum(){
        if(!analyser||!ctx||ctx.state!=='running')return null;
        analyser.getByteFrequencyData(freqData);
        return {bins:freqData,rate:ctx.sampleRate,fft:analyser.fftSize};
      },
      resume(){if(ctx?.state==='suspended')ctx.resume().catch(()=>{});},
      context:()=>ctx
    };
  }
  return {centers,types,presets,presetList,preset,peak,normalize,read,apo,frequencies,filters,applyBands,response,connect,intercept,limiterCurve};
})();

const OrbitEQPanel=(()=>{
  'use strict';
  const E=OrbitEQ,C=OrbitCore,key='orbit:eq:v1';
  const typeNames={peaking:'Sino',lowshelf:'Prateleira grave',highshelf:'Prateleira aguda',highpass:'Passa-alta',lowpass:'Passa-baixa'};
  function mount(app,{adapter,signal,propose,audioKey=''}){
    const panel=app.querySelector('[data-settings-panel=eq]'),find=s=>panel.querySelector(s),on=(el,event,fn)=>el.addEventListener(event,fn,{signal});
    const canvas=find('.eq-curve'),stored=C.safeRead(key,{})||{};
    let current=E.normalize(stored.eq),profiles=Array.isArray(stored.profiles)?stored.profiles.filter(p=>p&&typeof p.name==='string'&&typeof p.id==='string').slice(0,40):[];
    let original=false,match=stored.match!==false,auto=stored.auto===true,quality=['high','balanced','light'].includes(stored.quality)?stored.quality:'high',apoLive=stored.apoLive!==false,apoState='unknown',apoTimer,apoRun=0,lastArtist='',artistBase=null,candidate=null,mode='simple',selected=0,drag=-1,draft=false;
    let sampleContext,reference,compare,frequency,actual,comparison,ctx,dirty=true,saveTimer;
    const simple=find('.eq-simple'),bands=find('.eq-bands'),list=find('.eq-profiles'),text=find('.eq-feedback');
    const model=()=>current;
    const say=value=>{text.textContent=orbitText(value);};
    const persist=()=>{
      clearTimeout(saveTimer);saveTimer=undefined;
      if(!C.safeWrite(key,{eq:artistBase||current,profiles,match,auto,quality,apoLive}))say('Não foi possível salvar o EQ.');
    };
    const saveSoon=()=>{clearTimeout(saveTimer);saveTimer=setTimeout(persist,170);};
    const apoSupported=OrbitWindowsEQ.supported(audioKey);
    const hasWebEQ=Boolean(adapter.equalizer);
    find('.eq-source').textContent=orbitText(apoSupported?'EQ do Spotify · o ORBIT envia a curva ao Equalizer APO, que processa a saída de som do Windows.':hasWebEQ?'EQ do áudio local · os filtros atuam durante a reprodução.':'Editor para Equalizer APO · rode Instalar-ORBIT.cmd para ligar o EQ ao Spotify.');
    const apoCard=find('.eq-apo-card'),apoStatus=find('.eq-apo-status'),apoSwitch=find('.eq-apo-live');
    apoCard.hidden=!apoSupported;
    find('.eq-quality-card').hidden=!hasWebEQ&&!apoSupported;
    const ab=find('.eq-ab');ab.hidden=!hasWebEQ&&!apoSupported;
    find('.eq-match').checked=match;find('.eq-match').closest('label').hidden=!hasWebEQ;
    find('.eq-artist').checked=auto;find('.eq-artist').closest('label').hidden=!hasWebEQ;
    const optimizeBtn=find('.eq-optimize-spotify');
    if(optimizeBtn){
      optimizeBtn.hidden=!adapter.writeSpotifySetting;
      on(optimizeBtn,'click',async()=>{
        optimizeBtn.disabled=true;
        try{
          await adapter.writeSpotifySetting('streaming',4);
          await adapter.writeSpotifySetting('normalize',false);
          say('Qualidade do Spotify ajustada para Muito alta e normalização desligada.');
        }catch(error){
          say(error.message||'Abra as preferências do Spotify para ajustar a qualidade.');
        }finally{optimizeBtn.disabled=false;}
      });
    }

    function input(type,target,min,max,step){
      const el=document.createElement('input');
      Object.assign(el,{type,min,max,step});el.dataset.param=target;return el;
    }
    function label(caption,el){
      const row=document.createElement('label');row.append(orbitText(caption),el);return row;
    }
    const groups=[[0,4,'Graves'],[4,7,'Médios'],[7,10,'Agudos']];
    for(const [start,end,title] of groups){
      const slider=input('range','gain',-12,12,.5);
      simple.append(label(title,slider));
      on(slider,'input',()=>{
        for(let i=start;i<end;i++)current.bands[i].gain=Number(slider.value);
        custom();changed();
      });
    }
    const presetSelect=find('.eq-preset');
    for(const group of [...new Set(E.presetList.map(p=>p.group))]){
      const section=document.createElement('optgroup');section.label=orbitText(group);
      for(const entry of E.presetList.filter(p=>p.group===group)){
        const option=document.createElement('option');option.value=entry.id;option.textContent=orbitText(entry.name);section.append(option);
      }
      presetSelect.append(section);
    }
    const custom=()=>{presetSelect.value='';};
    const bandSelect=find('.eq-band-select');
    for(const [i,center] of E.centers.entries()){
      const field=document.createElement('fieldset'),legend=document.createElement('legend'),select=document.createElement('select');
      legend.textContent=orbitText('Banda')+' '+(i+1);field.append(legend);select.dataset.param='type';
      const entry=document.createElement('option');entry.value=i;entry.textContent=center+' Hz';bandSelect.append(entry);
      for(const type of E.types){const option=document.createElement('option');option.value=type;option.textContent=orbitText(typeNames[type]);select.append(option);}
      for(const [caption,el] of [['Tipo',select],['Hz',input('number','frequency',20,20000,1)],
        ['dB',input('number','gain',-12,12,.1)],['Q',input('number','q',.15,12,.05)]]){
        field.append(label(caption,el));
        on(el,'change',()=>{if(el.value!=='')current.bands[i][el.dataset.param]=el.type==='number'?Number(el.value):el.value;custom();changed();});
      }
      bands.append(field);
    }
    function chooseBand(index){
      selected=index;bandSelect.value=index;dirty=true;
      [...bands.children].forEach((row,i)=>{row.hidden=i!==selected;});
    }
    on(bandSelect,'change',()=>chooseBand(Number(bandSelect.value)));
    function setMode(value){
      mode=value;
      for(const b of panel.querySelectorAll('[data-eq-mode]'))b.setAttribute('aria-pressed',String(b.dataset.eqMode===mode));
      simple.hidden=mode!=='simple';bands.parentElement.hidden=mode!=='advanced';
      canvas.dataset.drag=String(mode==='advanced');dirty=true;
    }
    function sync(){
      [...simple.querySelectorAll('input')].forEach((el,i)=>{
        const [start,end]=groups[i],group=current.bands.slice(start,end);
        el.value=group.reduce((sum,b)=>sum+b.gain,0)/group.length;
        el.setAttribute('aria-valuetext',Number(el.value).toFixed(1)+' dB');
      });
      [...bands.children].forEach((row,i)=>{
        const band=current.bands[i];
        for(const el of row.querySelectorAll('[data-param]')){
          el.value=band[el.dataset.param];
          if(el.dataset.param==='q')el.disabled=band.type.endsWith('shelf');
          if(el.dataset.param==='gain')el.disabled=band.type.endsWith('pass');
        }
      });
      find('.eq-preamp').value=current.preamp;
      const webHeadroom=adapter.equalizer?.headroom?.();
      const value=Number.isFinite(webHeadroom)?webHeadroom:apoSupported&&!original?Math.min(current.preamp,-E.peak(current)-.5):NaN;
      find('.eq-headroom').textContent=Number.isFinite(value)?orbitText('Pré-ganho efetivo')+' '+value.toFixed(1)+' dB':'';
      find('.eq-candidate').hidden=!candidate;
    }
    function compute(){
      if(!reference)return;
      E.applyBands(reference,current,sampleContext.sampleRate);
      actual=E.response(reference,frequency);dirty=true;
      comparison=null;
      if(candidate){
        E.applyBands(compare,candidate,sampleContext.sampleRate);
        comparison=E.response(compare,frequency);
      }
    }
    function changed(save=true){
      current=E.normalize(current);
      adapter.equalizer?.update(current,original,match);
      sync();compute();
      if(apoSupported&&apoLive)scheduleApo();
      if(save)saveSoon();
    }
    function paintApo(text){apoStatus.textContent=orbitText(text);}
    function scheduleApo(){clearTimeout(apoTimer);apoTimer=setTimeout(()=>{applyApo();},320);}
    async function applyApo(){
      if(!apoSupported||signal.aborted)return;
      const run=++apoRun;
      try{
        await OrbitWindowsEQ.apply(audioKey,E.apo(current,{bypass:original}));
        if(run!==apoRun||signal.aborted)return;
        apoState='on';paintApo(original?'Equalizer APO ligado, com a curva do ORBIT desligada (original).':'Curva enviada ao Equalizer APO. O Spotify já toca com ela.');
      }catch(error){if(run===apoRun&&!signal.aborted){apoState='error';paintApo(error.message);}}
    }
    async function checkApo(){
      if(!apoSupported)return;
      paintApo('Procurando o Equalizer APO…');
      try{
        const info=await OrbitWindowsEQ.status(audioKey);
        if(signal.aborted)return;
        if(!info.installed){apoState='missing';apoSwitch.checked=false;apoSwitch.disabled=true;paintApo('Equalizer APO não encontrado. Instale o Equalizer APO (gratuito), marque a saída de som que o Spotify usa no Configurator e use Verificar de novo.');return;}
        apoSwitch.disabled=false;apoState='ready';
        if(apoLive)applyApo();
        else paintApo(info.linked?'Equalizer APO encontrado. Ligue a opção abaixo para o Spotify usar a curva do ORBIT.':'Equalizer APO encontrado. Ligue a opção abaixo para o ORBIT incluir o ORBIT-EQ.txt na configuração dele.');
      }catch(error){if(!signal.aborted){apoState='error';paintApo(error.message);}}
    }
    apoSwitch.checked=apoLive;
    on(apoSwitch,'change',()=>{apoLive=apoSwitch.checked;persist();if(apoLive)applyApo();else{apoRun++;paintApo('Aplicação automática desligada. O último perfil enviado continua ativo no Equalizer APO até você ligar de novo e escolher Plano.');}});
    on(find('.eq-apo-now'),'click',()=>{apoLive=true;apoSwitch.checked=true;persist();applyApo();});
    on(find('.eq-apo-check'),'click',checkApo);
    const qualitySelect=find('.eq-quality');qualitySelect.value=quality;
    adapter.equalizer?.quality?.(quality);
    on(qualitySelect,'change',()=>{quality=qualitySelect.value;adapter.equalizer?.quality?.(quality);persist();});
    const xMap=f=>Math.log(f/20)/Math.log(1000)*canvas.width;
    const yMap=db=>(18-db)/36*canvas.height;
    function context(){
      if(ctx)return;
      const VisualContext=window.OfflineAudioContext||window.webkitOfflineAudioContext;
      if(!VisualContext){canvas.hidden=true;return;}
      try{
        ctx=canvas.getContext('2d');
        if(!ctx)return;
        sampleContext=new VisualContext(1,4,48000);
        reference=E.filters(sampleContext);compare=E.filters(sampleContext);
        frequency=E.frequencies(20000,256);compute();
      }catch{canvas.hidden=true;}
    }
    function curve(values,color){
      if(!values)return;
      ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=2;
      for(let i=0;i<values.length;i++){
        const y=yMap(Math.max(-18,Math.min(18,20*Math.log10(values[i]))));
        if(i)ctx.lineTo(xMap(frequency[i]),y);else ctx.moveTo(xMap(frequency[i]),y);
      }
      ctx.stroke();
    }
    chooseBand(0);
    const shown=()=>!panel.hidden&&!panel.closest('[data-page]').hidden&&app.dataset.visible!=='false'&&!document.hidden;
    function render(){
      if(!shown())return;
      context();
      if(!ctx||!frequency)return;
      const spectrum=adapter.equalizer?.spectrum();
      if(!dirty&&!spectrum)return;
      dirty=Boolean(spectrum);
      const w=canvas.width,h=canvas.height;
      ctx.clearRect(0,0,w,h);
      ctx.strokeStyle='#ffffff17';ctx.lineWidth=1;ctx.beginPath();
      for(const hz of [31.5,125,500,2000,8000]){ctx.moveTo(xMap(hz),0);ctx.lineTo(xMap(hz),h);}
      for(const db of [-12,-6,0,6,12]){ctx.moveTo(0,yMap(db));ctx.lineTo(w,yMap(db));}
      ctx.stroke();
      if(spectrum){
        ctx.fillStyle='#81b9f53b';ctx.beginPath();ctx.moveTo(0,h);
        for(const f of frequency)ctx.lineTo(xMap(f),h*(1-(spectrum.bins[Math.round(f/spectrum.rate*spectrum.fft)]||0)/255));
        ctx.lineTo(w,h);ctx.closePath();ctx.fill();
      }
      const accent=getComputedStyle(app).getPropertyValue('--accent').trim()||'#d9f99b';
      curve(actual,accent);curve(comparison,'#b6a0ff');
      if(mode==='advanced')for(const [index,b] of current.bands.entries()){
        ctx.beginPath();ctx.fillStyle=index===selected?'#f1ffe0':accent;ctx.arc(xMap(b.frequency),yMap(b.gain),index===selected?6:4,0,Math.PI*2);ctx.fill();
      }
    }
    function point(e){
      const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*canvas.width,y:(e.clientY-r.top)/r.height*canvas.height};
    }
    function nearest(p){
      let index=-1,distance=22;
      current.bands.forEach((b,i)=>{const d=Math.hypot(p.x-xMap(b.frequency),p.y-yMap(b.gain));if(d<distance){index=i;distance=d;}});
      return index;
    }
    on(canvas,'pointerdown',e=>{
      if(mode!=='advanced')return;
      drag=nearest(point(e));if(drag>=0){e.preventDefault();chooseBand(drag);canvas.setPointerCapture(e.pointerId);}
    });
    on(canvas,'pointermove',e=>{
      if(drag<0)return;
      const p=point(e),b=current.bands[drag];b.frequency=Math.round(20*1000**(p.x/canvas.width));b.gain=Math.round((18-p.y/canvas.height*36)*10)/10;custom();changed();
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture'])on(canvas,event,()=>{drag=-1;});
    canvas.addEventListener('wheel',e=>{
      if(mode!=='advanced')return;
      const i=nearest(point(e));if(i<0||current.bands[i].type.endsWith('shelf'))return;
      e.preventDefault();current.bands[i].q=+(current.bands[i].q*(e.deltaY<0?1.12:.89)).toFixed(2);changed();
    },{signal,passive:false});

    function profileList(){
      const selection=list.value;
      list.replaceChildren();
      for(const profile of profiles){
        const option=document.createElement('option');option.value=profile.id;option.textContent=profile.context+' · '+profile.name;list.append(option);
      }
      if(profiles.some(p=>p.id===selection))list.value=selection;
      for(const selector of ['.eq-load','.eq-delete'])find(selector).disabled=!profiles.length;
    }
    function selectArtist(state){
      const artist=String(state?.artist||'').trim();
      if(!adapter.equalizer||!auto||lastArtist===artist)return;
      lastArtist=artist;
      const profile=profiles.find(p=>p.context==='artista'&&p.name.toLocaleLowerCase()===artist.toLocaleLowerCase());
      if(profile){
        artistBase??=current;current=E.normalize(profile.eq);changed(false);
      }else if(artistBase){current=artistBase;artistBase=null;changed(false);}
    }
    on(find('.eq-profile-form'),'submit',e=>{
      e.preventDefault();
      const name=find('.eq-profile-name').value.trim(),context=find('.eq-context').value;
      if(!name){say('Dê um nome ao perfil.');return;}
      const id=context+'/'+name.toLocaleLowerCase();
      profiles=[{id,name,context,eq:E.normalize(current)},...profiles.filter(p=>p.id!==id)].slice(0,40);
      profileList();list.value=id;persist();
    });
    on(find('.eq-load'),'click',()=>{const profile=profiles.find(p=>p.id===list.value);if(profile){artistBase=null;current=E.normalize(profile.eq);changed();}});
    on(find('.eq-delete'),'click',()=>{profiles=profiles.filter(p=>p.id!==list.value);profileList();persist();});
    on(find('.eq-artist'),'change',e=>{
      auto=e.target.checked;lastArtist='';
      if(!auto&&artistBase){current=artistBase;artistBase=null;changed(false);}
      selectArtist(adapter.getState());persist();
    });
    for(const b of panel.querySelectorAll('[data-eq-mode]'))on(b,'click',()=>setMode(b.dataset.eqMode));
    on(presetSelect,'change',e=>{if(e.target.value){current=E.preset(e.target.value);changed();}});
    on(find('.eq-preamp'),'change',e=>{current.preamp=Number(e.target.value);changed();});
    on(find('.eq-match'),'change',e=>{match=e.target.checked;changed();});
    on(ab,'click',()=>{original=!original;ab.setAttribute('aria-pressed',String(original));ab.textContent=orbitText(original?'Original':'Com EQ');changed(false);});
    function download(name,body){
      const url=URL.createObjectURL(new Blob([body],{type:'text/plain'})),a=document.createElement('a');
      a.href=url;a.download=name;panel.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
    on(find('.eq-export'),'click',()=>download('ORBIT-EQ.json',JSON.stringify(model(),null,2)));
    on(find('.eq-apo'),'click',()=>download('ORBIT-EQ.txt',E.apo(model())));
    on(find('.eq-file'),'change',async e=>{
      const file=e.target.files?.[0];e.target.value='';if(!file)return;
      try{if(file.size>40000)throw new Error('Arquivo de EQ grande demais.');const loaded=E.read(await file.text());if(!signal.aborted){current=loaded;changed();say('Preset importado.');}}
      catch(error){say(error.message);}
    });
    on(find('.eq-ask'),'submit',async e=>{
      e.preventDefault();if(draft)return;
      draft=true;candidate=null;changed(false);say('Preparando uma proposta…');
      try{
        const raw=await propose(e.target.querySelector('input').value.trim(),current);
        if(!raw)throw new Error('Conecte a Companhia para propor um EQ.');
        const obj=JSON.parse(raw.replace(/^\s*```(?:json)?|\s*```\s*$/gi,'').trim());
        if(!Array.isArray(obj.gains)||obj.gains.length!==10||!obj.gains.every(n=>typeof n==='number'&&Number.isFinite(n)))throw new Error('A Companhia devolveu uma curva inválida.');
        if(signal.aborted)return;
        candidate=E.normalize({...current,bands:current.bands.map((b,i)=>({...b,gain:obj.gains[i]}))});
        sync();compute();say('A curva lilás mostra a proposta. Aplique para ouvir.');
      }catch(error){if(!signal.aborted)say(error.message);}
      finally{draft=false;}
    });
    on(find('.eq-accept'),'click',()=>{if(candidate){current=candidate;candidate=null;changed();say('Curva aplicada.');}});
    on(find('.eq-discard'),'click',()=>{candidate=null;changed(false);say('Proposta descartada.');});
    const tick=setInterval(render,65);
    signal.addEventListener('abort',()=>{clearInterval(tick);clearTimeout(apoTimer);if(saveTimer!==undefined)persist();},{once:true});
    profileList();setMode('simple');changed(false);checkApo();
    return {paint:selectArtist};
  }
  return {mount};
})();

/* DockBar-style island: docks to the top, moves freely and detaches to a floating window. */
const OrbitIsland=(()=>{
  const KEY='orbit:island:v1';
  const PRESETS=[{dock:'top',x:.5,y:0},{dock:'top',x:.84,y:0},{dock:'top',x:.16,y:0},{dock:'float',x:.5,y:.74},{dock:'float',x:.9,y:.2},{dock:'float',x:.1,y:.2}];
  const mmss=ms=>{const s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
  function mount(app,{signal,visual,reduced,motion,native=null,auto=()=>true}){
    const island=app.querySelector('.orbit-island'),handle=island.querySelector('.island-handle');
    const canvas=island.querySelector('canvas'),sheet=island.querySelector('.island-sheet');
    const q=s=>island.querySelector(s),arts=island.querySelectorAll('img');
    const title=q('.island-title'),fill=q('.island-progress'),note=q('.dock-note');
    const C=OrbitCore,on=(el,name,fn)=>el.addEventListener(name,fn,{signal});
    let expanded=false,autoOpened=false,hideTimer,nativeBroken=false,latest={},drag=null,move=null,skipUntil=0,opening=null,visible=true,animation,pip=null,marker=null,bank=null,pos;
    const bar=()=>app.querySelector('.native-titlebar')?.offsetHeight||0;
    function load(){
      const v=C.safeRead(KEY,null);
      return v&&['top','float'].includes(v.dock)&&Number.isFinite(v.x)&&Number.isFinite(v.y)?{dock:v.dock,x:C.clamp(v.x,0,1),y:C.clamp(v.y,0,1)}:{...PRESETS[0]};
    }
    pos=load();
    function place(next=pos,save=false){
      if(pip)return;
      const w=app.clientWidth,h=app.clientHeight;if(!w||!h)return;
      const top0=bar(),box=island.getBoundingClientRect(),half=Math.min(box.width,w-16)/2,docked=next.dock==='top';
      const x=C.clamp(next.x*w,half+8,Math.max(half+8,w-half-8));
      const top=docked?top0:C.clamp(next.y*h,top0+8,Math.max(top0+8,h-42));
      island.dataset.dock=docked?'top':'float';
      island.dataset.flip=String(!docked&&top>h*.5);
      island.style.setProperty('--ix',x+'px');island.style.setProperty('--iy',top+'px');island.style.setProperty('--ib',(h-top-34)+'px');
      pos={dock:island.dataset.dock,x:x/w,y:top/h};
      if(save)C.safeWrite(KEY,pos);
    }
    function begin(id,sx,sy,target){
      const r=island.getBoundingClientRect();
      move={id,sx,sy,dx:sx-(r.left+r.width/2),dy:sy-r.top,a:app.getBoundingClientRect(),moved:false};
      target.setPointerCapture?.(id);
    }
    function track(e){
      if(!move||move.id!==e.pointerId)return false;
      if(!move.moved&&Math.hypot(e.clientX-move.sx,e.clientY-move.sy)<6)return true;
      move.moved=true;island.dataset.moving='true';
      // If dragged outside the app window, detach to a floating window so it can move to other monitors.
      const outX=e.clientX<move.a.left-24||e.clientX>move.a.right+24;
      const outY=e.clientY<move.a.top-24||e.clientY>move.a.bottom+24;
      if((outX||outY)&&!pip&&!(nativeReady()&&native.active())){
        end(e);detach();return true;
      }
      const x=(e.clientX-move.a.left-move.dx)/move.a.width,top=e.clientY-move.a.top-move.dy;
      place({dock:top<bar()+26?'top':'float',x:Math.abs(x-.5)<.03?.5:x,y:top/move.a.height});
      return true;
    }
    function end(e){
      if(!move||move.id!==e.pointerId)return false;
      const moved=move.moved;move=null;delete island.dataset.moving;
      if(moved){skipUntil=performance.now()+300;C.safeWrite(KEY,pos);}
      return moved;
    }
    function nudge(e){
      const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if(!e.altKey||!(k||e.key==='Home'))return false;
      e.preventDefault();
      const w=app.clientWidth,h=app.clientHeight;
      if(!k)place(PRESETS[0],true);
      else{const top=pos.y*h+k[1]*24;place({dock:top<bar()+26?'top':'float',x:pos.x+k[0]*24/w,y:top/h},true);}
      return true;
    }
    function show(value,animate=true){
      const focused=handle.matches(':focus');
      expanded=value;animation?.cancel();
      island.dataset.expanded=String(value);handle.setAttribute('aria-expanded',String(value));
      island.style.removeProperty('--pull');sheet.hidden=!value;
      if(value&&animate&&!reduced.matches&&motion()&&sheet.animate){
        const up=island.dataset.flip==='true'?1:-1;
        animation=sheet.animate([
          {transform:`translateY(${up*24}px) scale(.94,.77)`,opacity:.35},
          {transform:`translateY(${-up*3}px) scale(1.012,1.015)`,opacity:1,offset:.7},
          {transform:'none',opacity:1}
        ],{duration:315,easing:'cubic-bezier(.19,.74,.3,1)'});
      }
      if(value&&visible){
        if(!opening){try{const ctx=canvas.getContext('2d');if(ctx)opening={canvas,ctx,transparent:true};}catch{}}
        visual.setIsland(opening);
      }else visual.setIsland(null);
      if(value&&focused)requestAnimationFrame(()=>q('.dock-grab').focus({preventScroll:true}));
      tick();requestAnimationFrame(()=>place());
    }
    const dateEl=q('.dock-date'),timeEl=q('.dock-time');
    function tick(){
      const d=new Date(),lang=document.documentElement.lang||undefined;
      dateEl.textContent=d.toLocaleDateString(lang,{weekday:'short',day:'numeric',month:'short'});
      timeEl.textContent=d.toLocaleTimeString(lang,{hour:'2-digit',minute:'2-digit'});
    }
    const flash=text=>{note.textContent=text;clearTimeout(flash.t);flash.t=setTimeout(()=>{note.textContent='';},2800);};
    // Buttons that leave the app tree lose delegated clicks, so hidden twins inside the app receive them.
    function relay(kind,name){
      if(!bank){bank=document.createElement('div');bank.hidden=true;}
      if(!bank.isConnected)app.append(bank);
      let twin=[...bank.children].find(c=>c.dataset[kind]===name);
      if(!twin){twin=document.createElement('button');twin.type='button';twin.dataset[kind]=name;bank.append(twin);}
      twin.click();
    }
    const pipApi=()=>window.documentPictureInPicture;
    // The Windows island is a separate window: it stays when Spotify is minimized and moves to any screen.
    const nativeReady=()=>Boolean(native?.supported())&&!nativeBroken;
    async function toggleNative(){
      try{await native.toggle();return true;}
      catch(error){nativeBroken=true;flash(error.message);return false;}
    }
    async function detach(){
      if(pip){pip.close();return;}
      if(nativeReady()&&await toggleNative())return;
      if(typeof pipApi()?.requestWindow!=='function'){relay('cmd','pip');flash(orbitText('Abrindo a janela flutuante.'));return;}
      try{
        const win=await pipApi().requestWindow({width:Math.min(680,screen.availWidth-40),height:184});
        for(const s of app.getRootNode().querySelectorAll('style'))win.document.head.append(s.cloneNode(true));
        const wrap=win.document.createElement('div');
        wrap.className=app.className;wrap.style.cssText=app.style.cssText;
        Object.assign(wrap.dataset,app.dataset,{detached:'true'});
        for(const k of ['window','visible','lyricsFull'])delete wrap.dataset[k];
        win.document.title='ORBIT';win.document.body.style.margin='0';win.document.body.append(wrap);
        marker=document.createComment('orbit-island');island.before(marker);
        wrap.append(island);
        pip=win;island.dataset.detached='true';
        q('.island-detach').setAttribute('aria-pressed','true');
        q('.island-screen').hidden=typeof window.getScreenDetails!=='function';
        show(true,false);
        win.document.addEventListener('click',e=>{
          const b=e.target.closest('button[data-island-action],button[data-cmd]');
          if(b){e.preventDefault();b.dataset.islandAction?relay('islandAction',b.dataset.islandAction):relay('cmd',b.dataset.cmd);}
        });
        win.addEventListener('pagehide',reattach,{once:true});
        // Allow moving the PiP window to another monitor via drag or the screen button.
        // Keep the window alive by preventing accidental close on focus loss.
        win.addEventListener('blur',()=>{/* do not close on blur — allow dragging to other monitors */});
      }catch{flash(orbitText('Não foi possível abrir outra tela.'));}
    }
    function reattach(){
      if(!pip)return;
      pip=null;
      if(marker?.parentNode){marker.parentNode.insertBefore(island,marker);marker.remove();}else app.prepend(island);
      marker=null;delete island.dataset.detached;
      q('.island-detach').setAttribute('aria-pressed','false');q('.island-screen').hidden=!(nativeReady()||typeof window.getScreenDetails==='function');
      show(false,false);place();
    }
    on(q('.island-detach'),'click',detach);
    function visibility(){
      clearTimeout(hideTimer);
      hideTimer=setTimeout(async()=>{
        if(!auto())return;
        if(document.hidden){
          // Priority: native island window > PiP detach > do nothing
          if(nativeReady()&&!native.active()&&latest.title){
            if(await toggleNative())autoOpened=true;
          }else if(!nativeReady()&&!pip&&latest.title){
            // Fallback: detach to PiP so the island survives a minimized Spotify window
            try{await detach();autoOpened=true;}catch{}
          }
        }else if(autoOpened){
          if(native?.active()){autoOpened=false;native.toggle().catch(()=>{});}
          else if(pip){autoOpened=false;reattach();}
        }
      },document.hidden?450:250);
    }
    document.addEventListener('visibilitychange',visibility,{signal});
    on(q('.island-screen'),'click',async()=>{
      try{
        if(nativeReady()){
          if(!native.active())await toggleNative();
          if(native.active()&&await native.nextScreen?.())return;
        }
        const d=await window.getScreenDetails(),list=d.screens;
        if(!pip||list.length<2)throw new Error('single');
        const next=list[(Math.max(0,list.indexOf(d.currentScreen))+1)%list.length];
        pip.moveTo(Math.round(next.availLeft+(next.availWidth-pip.outerWidth)/2),Math.round(next.availTop+24));
      }catch{flash(orbitText('Arraste a janela para outra tela.'));}
    });
    if(nativeReady()||typeof window.getScreenDetails==='function')q('.island-screen').hidden=false;
    on(q('.island-place'),'click',()=>{
      const i=PRESETS.findIndex(p=>p.dock===pos.dock&&Math.abs(p.x-pos.x)<.05&&Math.abs(p.y-pos.y)<.05);
      place(PRESETS[(i+1)%PRESETS.length],true);
    });
    on(q('.dock-grab'),'click',()=>{show(false);handle.focus();});
    on(handle,'click',()=>{if(performance.now()<skipUntil)return;show(!expanded);});
    on(handle,'pointerdown',e=>{
      if(e.button!==0)return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,pull:false};
      handle.setPointerCapture?.(e.pointerId);
    });
    on(handle,'pointermove',e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!move&&!drag.pull&&Math.hypot(dx,dy)>8){if(Math.abs(dx)>Math.abs(dy)*1.2)begin(drag.id,drag.x,drag.y,handle);else drag.pull=true;}
      if(move){track(e);return;}
      if(drag.pull){
        const amount=expanded?Math.min(0,Math.max(-32,dy)):Math.max(0,Math.min(64,dy));
        if(!reduced.matches&&motion())island.style.setProperty('--pull',amount+'px');
      }
    });
    on(handle,'pointerup',e=>{
      if(drag?.id!==e.pointerId)return;
      const dy=e.clientY-drag.y,moved=end(e);drag=null;
      island.style.removeProperty('--pull');
      if(moved||Math.abs(dy)<=12)return;
      skipUntil=performance.now()+300;
      const up=island.dataset.flip==='true',open=up?dy<-24:dy>24,close=up?dy>24:dy<-24;
      if(open&&!expanded)show(true);else if(close&&expanded)show(false);
    });
    for(const name of ['pointercancel','lostpointercapture'])on(handle,name,e=>{end(e);drag=null;island.style.removeProperty('--pull');});
    on(handle,'keydown',e=>{
      if(nudge(e))return;
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();show(e.key==='ArrowDown');}
    });
    const grip=q('.island-move');
    on(grip,'pointerdown',e=>{if(e.button===0)begin(e.pointerId,e.clientX,e.clientY,grip);});
    on(grip,'pointermove',track);
    for(const name of ['pointerup','pointercancel','lostpointercapture'])on(grip,name,end);
    on(grip,'keydown',nudge);
    const clock=setInterval(tick,15000),resize=typeof ResizeObserver==='function'?new ResizeObserver(()=>place()):null;
    resize?.observe(app);
    signal.addEventListener('abort',()=>{clearInterval(clock);clearTimeout(hideTimer);resize?.disconnect();pip?.close();native?.destroy();},{once:true});
    place();tick();
    return {
      paint(state){
        latest=state;native?.update(state);
        const name=state.title||orbitText('Visualizador'),cover=C.coverURL(state.cover);
        const duration=Number(state.duration)||0,played=Number(state.progress)||0;
        title.textContent=name;q('.dock-title').textContent=name;q('.dock-artist').textContent=state.artist||'';
        for(const art of arts)if(art.getAttribute('src')!==cover)art.src=cover;
        fill.style.setProperty('--played',(C.clamp(played/Math.max(1,duration),0,1,0)*100)+'%');
        q('.t-now').textContent=mmss(played);q('.t-end').textContent=duration?mmss(duration):'--:--';
      },
      playing(value){island.dataset.playing=String(Boolean(value));},
      nativeChanged(active){
        island.dataset.native=String(active);
        q('.island-detach').setAttribute('aria-pressed',String(active||Boolean(pip)));
        q('.island-screen').hidden=!(active||nativeReady()||(pip&&typeof window.getScreenDetails==='function'));
        if(!active)autoOpened=false;
        else if(expanded&&app.dataset.window!=='minimized')show(false,false);
      },
      async toggleNative(){if(nativeReady())return toggleNative();flash(orbitText('A ilha do Windows precisa do áudio do ORBIT. Rode Instalar-ORBIT.cmd.'));return false;},
      collapse(){if(pip||!expanded)return false;show(false);handle.focus();return true;},
      open(){show(true);q('.dock-grab').focus({preventScroll:true});},
      visible(value){visible=value;if(!value)show(false,false);}
    };
  }
  return {mount};
})();

/* Ease notched wheel input where ORBIT owns the scroll surface.
   - One writer per frame: scrollTop is written once per animation frame, from the frame's own timestamp.
   - Critically damped follower: velocity is continuous, also when a new notch arrives mid-glide.
   - Positions snap to whole device pixels, so text does not shimmer at 125% / 150% scaling.
   - While anything scrolls, app[data-scrolling=true] lets the stylesheet drop costly effects. */
const OrbitComfort=(()=>{
  'use strict';

  const FOLLOW=.095;      // seconds the follower takes to close most of the gap (95% in ~2.4x this)
  const MAX_STEP=.1;      // longest frame (s) trusted as one step; a stall must not teleport the scroll
  const REST_DISTANCE=.4; // px
  const REST_SPEED=12;    // px/s
  const REACH=3;          // furthest the goal may run ahead, in viewport heights
  const IDLE=140;         // ms without scroll events before the page counts as still

  function mount(app,{signal,enabled}){
    let element=null,frame=null,position=0,goal=0,velocity=0,last=0,written=0,transition=null;
    let scrolling=false,idle=0;

    const snap=value=>{const ratio=window.devicePixelRatio||1;return Math.round(value*ratio)/ratio;};

    function stopScroll(){
      if(frame!==null)cancelAnimationFrame(frame);
      frame=null;element=null;last=0;velocity=0;
    }

    function paint(time){
      frame=null;
      if(!element?.isConnected||!enabled()||document.hidden){stopScroll();return;}
      // Another writer moved the surface (scrollbar, scrollTo, page change): let go instead of fighting it.
      if(Math.abs(element.scrollTop-written)>2){stopScroll();return;}
      const seconds=last?Math.min(MAX_STEP,Math.max(.001,(time-last)/1000)):1/60;
      last=time;
      const limit=Math.max(0,element.scrollHeight-element.clientHeight);
      if(goal>limit)goal=limit;
      // Critically damped spring (smooth-damp), exact enough for any refresh rate.
      const omega=2/FOLLOW,x=omega*seconds,decay=1/(1+x+.48*x*x+.235*x*x*x);
      const change=position-goal,carry=(velocity+omega*change)*seconds;
      velocity=(velocity-omega*carry)*decay;
      position=Math.max(0,Math.min(limit,goal+(change+carry)*decay));
      if(Math.abs(goal-position)<REST_DISTANCE&&Math.abs(velocity)<REST_SPEED){
        element.scrollTop=snap(goal);
        stopScroll();
        return;
      }
      written=snap(position);
      element.scrollTop=written;
      frame=requestAnimationFrame(paint);
    }

    app.addEventListener('wheel',event=>{
      if(event.defaultPrevented||!event.cancelable)return;
      const target=event.target;
      if(!target?.closest||!enabled()||event.ctrlKey||event.shiftKey||event.altKey||event.metaKey||
        Math.abs(event.deltaX)>Math.abs(event.deltaY)*.2||
        target.closest('input,select,textarea,[contenteditable=true],.neuro-canvas')){
        stopScroll();return;
      }
      const unit=event.deltaMode,delta=event.deltaY;
      const wheelTick=Math.abs(event.wheelDeltaY||0);
      const coarse=wheelTick>=120&&wheelTick%120===0;
      const notched=unit===1||unit===2||Number.isInteger(delta)&&Math.abs(delta)>=48&&
        (coarse||[53,100,120].includes(Math.abs(delta)));
      if(!notched||!delta){stopScroll();return;}
      const scroll=target.closest('.lyrics-scroll,.pages,.rail');
      if(!scroll||scroll.clientHeight===0)return;
      const limit=scroll.scrollHeight-scroll.clientHeight;
      const current=scroll.scrollTop;
      const gliding=element===scroll&&Math.abs(current-written)<=2;
      const base=gliding?goal:current;
      const pixels=delta*(unit===1?19:unit===2?scroll.clientHeight:1);
      const reach=scroll.clientHeight*REACH;
      const destination=Math.max(0,Math.min(limit,Math.max(current-reach,Math.min(current+reach,base+pixels))));
      if(Math.abs(destination-current)<1&&!gliding)return;
      event.preventDefault();
      if(!gliding){stopScroll();element=scroll;position=current;written=current;}
      goal=destination;
      if(frame===null)frame=requestAnimationFrame(paint);
    },{signal,passive:false});

    for(const event of ['pointerdown','touchstart','keydown'])app.addEventListener(event,stopScroll,{signal,passive:true});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopScroll();},{signal});

    // Scroll events do not bubble, but a capturing listener still sees every scroller inside the app.
    // Wheel glides, trackpads, the scrollbar and keyboard all count, so the stylesheet can lighten
    // the frame while anything moves and restore the full look once it rests.
    function rest(){
      idle=0;
      if(scrolling){scrolling=false;app.removeAttribute('data-scrolling');}
    }
    app.addEventListener('scroll',()=>{
      if(!scrolling){scrolling=true;app.setAttribute('data-scrolling','true');}
      clearTimeout(idle);
      idle=setTimeout(rest,IDLE);
    },{signal,passive:true,capture:true});

    function stop(){
      stopScroll();
      transition?.cancel();
      transition=null;
    }

    signal.addEventListener('abort',()=>{stop();clearTimeout(idle);},{once:true});
    return {
      stop,
      enter(page,animate){
        stop();
        if(animate&&enabled()&&typeof page.animate==='function'){
          transition=page.animate([{opacity:.89},{opacity:1}],{
            duration:145,easing:'cubic-bezier(.2,.65,.35,1)'
          });
        }
      }
    };
  }

  return {mount};
})();

/* Start the opening clock only once the animation is on a visible surface. */
const OrbitIntro=(()=>{
  'use strict';

  function mount(app,{signal,settings,reduced,onBefore,onDone}){
    const layer=app.querySelector('.intro-layer');
    const comet=layer.querySelector('.comet-frame');
    const skipButton=layer.querySelector('[data-cmd=skip-intro]');
    const shell=app.querySelector('.shell');
    let pending=false,frame=null,timer=null;

    function clearSchedule(){
      if(frame!==null)cancelAnimationFrame(frame);
      clearTimeout(timer);
      frame=timer=null;
    }

    function skip(restoreFocus=true){
      const showing=pending||!layer.hidden;
      pending=false;
      clearSchedule();
      layer.hidden=true;
      layer.classList.remove('animate','static-intro','is-still');
      if(!showing)return;
      shell.inert=false;
      if(restoreFocus&&!signal.aborted)onDone();
    }

    function queuePaint(){
      if(!pending||document.hidden||!app.isConnected||frame!==null)return;
      layer.hidden=false;
      const still=!settings().motion||reduced.matches;
      layer.classList.toggle('is-still',still);
      layer.classList.toggle('static-intro',!still);
      shell.inert=true;
      skipButton.focus({preventScroll:true});
      frame=requestAnimationFrame(()=>{
        frame=requestAnimationFrame(()=>{
          frame=null;
          if(!pending||document.hidden||!app.isConnected)return;
          const current=settings();
          const animate=current.motion&&!reduced.matches;
          layer.style.setProperty('--intro-duration',current.introDuration+'ms');
          layer.classList.remove('static-intro');
          layer.classList.toggle('is-still',!animate);
          layer.classList.toggle('animate',animate);
          timer=setTimeout(()=>skip(),animate?current.introDuration+160:650);
        });
      });
    }

    function show(){
      skip(false);
      onBefore();
      pending=true;
      // Paint the overlay before applying the animation, including at Spotify startup.
      queuePaint();
    }

    function syncVisibility(){
      if(!pending)return;
      if(document.hidden){
        clearSchedule();
        layer.classList.remove('animate');
        layer.classList.add('static-intro');
      }else queuePaint();
    }

    comet.addEventListener('animationend',event=>{
      if(event.target===comet&&event.animationName==='orbit-comet'&&pending&&!document.hidden)skip();
    },{signal});
    document.addEventListener('visibilitychange',syncVisibility,{signal});
    signal.addEventListener('abort',()=>skip(false),{once:true});

    return {
      show,skip,
      refresh(){
        if(!pending||!layer.classList.contains('animate')||(settings().motion&&!reduced.matches))return;
        clearSchedule();
        layer.classList.remove('animate');
        queuePaint();
      }
    };
  }

  return {mount};
})();

/* Início em blocos: saudação, tocando agora, atividade, números, gostos e companhia.
   Só mostra dados que o ORBIT realmente tem; sem dado, mostra um estado vazio honesto. */
const OrbitDashboard=(()=>{
  'use strict';
  const C=OrbitCore;
  const WEEKDAY_BASE=2024,WEEKDAY_MONTH=0,WEEKDAY_DAY=1; /* 1 jan 2024 foi uma segunda-feira */
  const minutes=ms=>{const m=Math.round(ms/60000);return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0')+' min':'');};
  function greeting(date=new Date()){
    const hour=date.getHours();
    return hour<5?orbitText('Boa madrugada'):hour<12?orbitText('Bom dia'):hour<18?orbitText('Boa tarde'):orbitText('Boa noite');
  }
  /* Posição de cada dia no mapa de calor: coluna = semana, linha = dia da semana (segunda primeiro). */
  function heatCells(rows){
    const offset=(rows[0].date.getDay()+6)%7;
    const cells=Array.from({length:offset},()=>null).concat(rows);
    while(cells.length%7)cells.push(null);
    return cells;
  }
  function mount(app,options={}){
    const $=selector=>app.querySelector(selector);
    const settings=options.getSettings||(()=>({}));
    const locale=OrbitLocale.locale;
    const dayName=new Intl.DateTimeFormat(locale,{weekday:'short',day:'numeric',month:'short'});
    const longDate=new Intl.DateTimeFormat(locale,{weekday:'long',day:'numeric',month:'long'});
    const narrow=new Intl.DateTimeFormat(locale,{weekday:'narrow'});
    let heatSignature='',tasteSignature='',statSignature='',lastDay='';
    const put=(selector,value)=>{const el=$(selector);if(el&&el.textContent!==String(value))el.textContent=String(value);};

    function paintHello(){
      const now=new Date(),key=OrbitActivity.keyOf(now)+':'+now.getHours();
      if(key===lastDay)return;
      lastDay=key;
      put('.hello-greeting',greeting(now));
      put('.hello-date',longDate.format(now));
    }
    function paintNow(){
      const playing=$('.now-playing'),empty=$('.now-empty');
      if(empty&&playing)empty.hidden=!playing.hidden;
    }
    function paintHeat(){
      const grid=$('.heat-grid');
      if(!grid)return;
      const rows=OrbitActivity.series(28),levels=OrbitActivity.levels(rows),summary=OrbitActivity.summary();
      const signature=JSON.stringify([rows.map(row=>Math.floor(row.ms/60000)),summary.hasData,OrbitActivity.enabled]);
      if(signature===heatSignature)return;
      heatSignature=signature;
      const cells=heatCells(rows),byKey=new Map(rows.map((row,index)=>[row.key,index]));
      const fragment=document.createDocumentFragment();
      const todayKey=OrbitActivity.keyOf(new Date());
      for(const row of cells){
        const cell=document.createElement('span');cell.className='heat-cell';
        if(row){
          const level=levels[byKey.get(row.key)];
          cell.dataset.level=String(level);
          if(row.key===todayKey)cell.dataset.today='true';
          cell.title=dayName.format(row.date)+' · '+(row.ms<60000?orbitText('sem escuta registrada'):minutes(row.ms));
        }else cell.dataset.level='x';
        fragment.append(cell);
      }
      grid.replaceChildren(fragment);
      const labels=$('.heat-days');
      if(labels&&!labels.childElementCount){
        for(let i=0;i<7;i++){const span=document.createElement('span');span.textContent=narrow.format(new Date(WEEKDAY_BASE,WEEKDAY_MONTH,WEEKDAY_DAY+i));labels.append(span);}
      }
      const active=rows.filter(row=>row.ms>=60000).length;
      const wrap=$('.heat-wrap');
      if(wrap)wrap.setAttribute('aria-label',orbitText('Atividade dos últimos 28 dias: ')+active+(active===1?orbitText(' dia com escuta'):orbitText(' dias com escuta')));
      const empty=$('.activity-empty');
      if(empty){
        empty.hidden=summary.hasData;
        empty.textContent=OrbitActivity.enabled?orbitText('O mapa se preenche conforme você ouve música com o ORBIT aberto. O registro começa nesta versão e fica só neste dispositivo.'):orbitText('Abra o ORBIT no Spotify para registrar sua atividade. A prévia não guarda esse histórico.');
      }
      const clear=$('[data-activity=clear]');if(clear)clear.hidden=!summary.hasData;
    }
    function paintStats(){
      const week=OrbitActivity.summary(),session=options.adapter?.getSummary?.(settings().revealType)||{totalMs:0,count:0};
      const signature=JSON.stringify([Math.floor(week.weekMs/1000),Math.floor(week.previousMs/60000),week.activeDays,Math.floor(session.totalMs/1000),session.count]);
      if(signature===statSignature)return;
      statSignature=signature;
      put('.stat-week',week.weekMs?minutes(week.weekMs):'0 min');
      const delta=$('.stat-delta');
      if(delta){
        if(week.previousMs>=60000&&week.weekMs>0){
          const percent=Math.round((week.weekMs-week.previousMs)/week.previousMs*100);
          delta.textContent=(percent>0?'+':'')+percent+'% '+orbitText('em relação à semana anterior');
          delta.dataset.trend=percent>0?'up':percent<0?'down':'flat';
        }else{delta.textContent=orbitText('Ainda sem semana anterior para comparar');delete delta.dataset.trend;}
      }
      put('.stat-days',String(week.activeDays));
      put('.stat-session',C.time(session.totalMs));
      put('.stat-session-count',session.count+' '+(session.count===1?orbitText('música'):orbitText('músicas')));
    }
    function paintTaste(){
      const list=$('.taste-cloud');
      if(!list)return;
      const saved=C.safeRead('orbit:neuro:v1',null),tastes=Array.isArray(saved?.tastes)?saved.tastes.slice(0,12):[];
      const signature=JSON.stringify(tastes.map(t=>[t.label,t.avoid===true]));
      if(signature===tasteSignature)return;
      tasteSignature=signature;
      const fragment=document.createDocumentFragment();
      for(const taste of tastes){
        const label=C.str(taste?.label,60);if(!label)continue;
        const item=document.createElement('li');item.className='taste-chip';if(taste.avoid===true)item.dataset.avoid='true';
        item.textContent=label;
        if(taste.avoid===true){const note=document.createElement('small');note.textContent=orbitText('evitar');item.append(note);}
        fragment.append(item);
      }
      list.replaceChildren(fragment);
      const empty=$('.taste-empty');if(empty)empty.hidden=list.childElementCount>0;
    }
    function paintCompanion(){
      const name=settings().aiName||'Aura';
      put('.tile-ai .ai-name',name);
      const status=$('.ai-status');
      if(status)put('.tile-ai .ai-state',status.textContent);
    }
    function refresh(){paintHello();paintNow();paintHeat();paintStats();paintTaste();paintCompanion();}
    function onClick(event){
      const button=event.target.closest('[data-activity]');
      if(!button)return;
      const box=$('.activity-confirm');
      if(button.dataset.activity==='clear'&&box){box.hidden=false;box.querySelector('[data-activity=confirm-clear]')?.focus();}
      if(button.dataset.activity==='cancel-clear'&&box){box.hidden=true;$('[data-activity=clear]')?.focus();}
      if(button.dataset.activity==='confirm-clear'){OrbitActivity.clear();heatSignature='';statSignature='';if(box)box.hidden=true;refresh();options.notify?.(orbitText('Atividade apagada neste dispositivo.'));}
    }
    app.addEventListener('click',onClick,{signal:options.signal});
    refresh();
    return {refresh,live(){paintHello();paintNow();paintStats();paintHeat();paintCompanion();}};
  }
  return {mount,greeting,heatCells,minutes};
})();

/* Shared interface for the standalone preview and the Spotify extension. */
const OrbitUI=(()=>{
  'use strict';
  const C=OrbitCore;
  /* Ícones de traço (24×24, traço 1,75, pontas arredondadas). Os de mídia são sólidos. */
  const SOLID=new Set(['play','pause','back','next']);
  const ICONS={
    home:'M4 10.8 12 4l8 6.8V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z',
    search:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.4 15.4 20 20',
    library:'M4.5 4.5h3v15h-3zM10 4.5h3v15h-3zM15.5 5.7l2.9-.8 3.2 13.4-2.9.8z',
    lyrics:'M6 4h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6.5L7 20v-4H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 8.5h8M8 11.8h5',
    clock:'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 1.8',
    neuro:'M12 9.6V7.4M10.3 13.6 7.2 16.2M13.7 13.6l3.1 2.6M12 9.8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 3a2.2 2.2 0 1 0 0 4.4A2.2 2.2 0 0 0 12 3zM5.6 16a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM18.4 16a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z',
    disc:'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM6.8 8.2a6.3 6.3 0 0 1 2.6-2',
    orb:'M12 3.5c4.7 0 8.5 3.6 8.5 8.4 0 4.6-3.8 8.6-8.5 8.6S3.5 16.5 3.5 11.9C3.5 7.1 7.3 3.5 12 3.5zM9.2 10h.01M14.8 10h.01M9 14c.9 1.2 1.9 1.8 3 1.8s2.1-.6 3-1.8',
    chart:'M5 20v-6M12 20V5M19 20v-9',
    settings:'M4 7h8.5M17 7h3M4 17h3M11.5 17H20M14.7 4.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM9.3 14.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z',
    link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    chevron:'M14.5 5.5 8 12l6.5 6.5',
    close:'M6.5 6.5l11 11M17.5 6.5l-11 11',
    sequence:'M4 12h14M13 7l5 5-5 5',
    shuffle:'M4 7h3.5c2.5 0 4 1.5 5 3.5l1.5 3c1 2 2.5 3.5 5 3.5H20M4 17h3.5c1.4 0 2.5-.5 3.4-1.4M20 7h-3.5c-1.4 0-2.5.5-3.4 1.4M17 4l3 3-3 3M17 14l3 3-3 3',
    spotify:'M3.6 12a8.4 8.4 0 1 0 16.8 0 8.4 8.4 0 1 0-16.8 0zM7.7 9.9c3.2-.8 6.2-.5 8.7 1M8.2 12.7c2.6-.6 5.1-.3 7.4.9M8.8 15.3c2.1-.4 4-.1 5.8.8',
    fullscreen:'M9 4H4v5M15 4h5v5M20 15v5h-5M9 20H4v-5',
    pip:'M20 11V6a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4M12 13h8v6h-8z',
    volume:'M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9a4 4 0 0 1 0 6M18.2 6.3a8 8 0 0 1 0 11.4',
    muted:'M4 9.5h3.5L12 6v12l-4.5-3.5H4zM16 9.5l5 5M21 9.5l-5 5',
    bookmark:'M7 4h10v16l-5-3.8L7 20z',
    spark:'M12 3.5l2.1 6.4 6.4 2.1-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1z',
    play:'M8 5.5v13l11-6.5z',
    pause:'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z',
    back:'M6 5v14M19 6v12l-10-6z',
    next:'M18 5v14M5 6v12l10-6z'
  };
  function musicCommand(message){
    const phrase=OrbitTaste.standard(message);
    if(/^(?:estuda|estude|analisa|analise) (?:a |essa |esta )?(?:musica|faixa)(?: atual| que esta tocando)?(?: por favor)?$/.test(phrase)){
      return {kind:'study'};
    }
    const match=/^(?:(?:por favor |quero que voce )?)(me recomenda|me recomende|recomenda|recomende|sugere|sugira|descobre|descubra|toca|toque|bota|bote|coloca|coloque|poe|ponha|enfileira|enfileire|adiciona|adicione) (.+)$/.exec(phrase);
    if(!match)return null;
    const [,verb,request]=match;
    const inQueue=/\b(?:na|pra|para a) fila\b/.test(request)||/^(?:enfileir|adicion)/.test(verb);
    const play=/^(?:toc|bot|coloc|poe|ponha)/.test(verb);
    if(!/\b(?:outr[oa]s?|nov[oa]s?|diferente[s]?|parecid[oa]s?|descobertas?|algo|musicas?|faixas?)\b/.test(request))return null;
    const hint=request
      .replace(/\b(?:na fila|pra fila|para a fila|no (?:seu )?player|no (?:seu )?play|por favor|pra mim)\b/g,' ')
      .replace(/^(?:(?:umas?|algumas?|duas|tres|quatro|mais|outras?|novas?|diferentes?|musicas?|faixas?|algo|descobertas?)\b\s*)+/,'')
      .replace(/^(?:de|com|do genero) /,'').trim();
    const useSaved=inQueue&&/^((as|minhas) )?descobertas(?: na fila)?$/.test(request);
    return {kind:useSaved?'queue-saved':inQueue?'queue':play?'play-discovery':'discover',hint};
  }
  const symbols={star:'M12 0 15 9 24 12 15 15 12 24 9 15 0 12 9 9z',spark:'m13 0-2 8 8-3-5 7 10 2-10 3 3 7-7-6-6 6 3-9-7-3 9-2z',diamond:'m12 0 10 12-10 12L2 12z'};
  const icon=name=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"${SOLID.has(name)?' data-solid':''}><path d="${ICONS[name]||ICONS.disc}"></path></svg>`;
  const fill=el=>el.style.setProperty('--fill',((el.value-(el.min||0))/((el.max||100)-(el.min||0))*100)+'%');
  function mount(host,css,adapter,options={}){
    const shadow=host.attachShadow({mode:'open'}),style=document.createElement('style');style.textContent=css;shadow.append(style);
    const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
    const reduced=motionPreference.matches;
    let settings=C.normalizeSettings(C.safeRead(C.KEY,null),reduced),state=adapter.getState(),disposed=false,visible=true,page='home',toastTimer,typingTimer,revealTimer,lastPaint=-Infinity,lastProgressPaint=-Infinity,lastPlaying,lastRank=null;
    let autoPairTimer,autoPairing=null,autoPairAttempts=0,manualPairing=false;
    let chatRequest=null,chatInteractive=false,conversation='',voiceRequest=null,replyInProgress='',voiceWatchdog;
    let revealRun=0,speechRun=0,lastSummary=adapter.getLastSummary?.()||null,currentReveal=null,styleCandidate=null,customBeep=null,piperVoice='',voiceAudio=null,voiceAudioURL='',scrubbing=false;
    const controller=new AbortController(),client=new OrbitConnection.Client(),voiceSound=new OrbitSound.Sound(),drums=new OrbitSound.Sound();
    const app=document.createElement('div');app.className='orbit-app';app.tabIndex=-1;app.setAttribute('role','dialog');app.setAttribute('aria-modal','true');app.setAttribute('aria-label','ORBIT');app.dataset.nativeFrame=String(Boolean(options.nativeFrame));app.dataset.page=page;app.lang=OrbitLocale.locale;app.innerHTML=ORBIT_MARKUP;OrbitLocale.markup(app);shadow.append(app);
    const $=s=>app.querySelector(s),$$=s=>[...app.querySelectorAll(s)];
    const pages=$('.pages'),views=new Map($$('[data-page]').map(element=>[element.dataset.page,element]));
    const appearance=OrbitAppearance.mount(app,{desktop:!options.mobile,signal:controller.signal,preferences:()=>settings,
      commitPreferences(values){settings={...settings,...values};persist();apply();},
      motion:()=>visible&&settings.motion&&!motionPreference.matches,notify});
    const comfort=OrbitComfort.mount(app,{signal:controller.signal,enabled:()=>settings.motion&&!motionPreference.matches});
    const opening=OrbitIntro.mount(app,{
      signal:controller.signal,settings:()=>settings,reduced:motionPreference,
      onBefore(){stopSpeech();closeReveal();},
      onDone(){app.focus({preventScroll:true});}
    });
    motionPreference.addEventListener?.('change',()=>{
      if(motionPreference.matches)comfort.stop();
      opening.refresh();appearance.sync();
    },{signal:controller.signal});

    const order=$('.player-order'),volume=$('.volume-slider'),volumeButton=$('.volume-button');
    let previousVolume=.6,paintedVolume,paintedShuffle;
    function paintTransport(){
      const shuffle=state.shuffle??null;
      if(shuffle!==paintedShuffle){
        paintedShuffle=shuffle;
        order.disabled=typeof shuffle!=='boolean';
        order.innerHTML=icon(shuffle?'shuffle':'sequence');
        order.setAttribute('aria-pressed',String(shuffle===true));
        order.title=shuffle?orbitText('Aleatório · alternar para sequência'):orbitText('Em sequência · alternar para aleatório');
      }
      const value=state.volume??null;
      if(value!==paintedVolume){
        paintedVolume=value;
        volume.disabled=volumeButton.disabled=!Number.isFinite(value);
        if(!volume.disabled){
          if(value>0)previousVolume=value;
          volume.value=Math.round(value*100);
          fill(volume);
          volume.setAttribute('aria-valuetext',volume.value+'%');
          volumeButton.innerHTML=icon(value===0?'muted':'volume');
          volumeButton.title=value===0?orbitText('Restaurar volume'):orbitText('Silenciar');
          volumeButton.setAttribute('aria-label',volumeButton.title);
        }
      }
    }
    const snippet=new OrbitSnippet.Player(adapter,()=>{if(!disposed){text('.snippet-button',orbitText('Ouvir trecho novamente'));$('.snippet-button').dataset.active='false';}});
    const setup=OrbitSetup.mount(app,client,{
      signal:controller.signal,
      showMessage:notify,
      providerChanged(info) {
        Object.assign(client,{ready:true,provider:info.provider,model:info.model||'',providerName:info.providerName});
        updateConnection();
      },
      useVoice(id){settings.localVoice=id;settings.voiceMode='piper';persist();apply();},
      getVoice:()=>settings.localVoice,
      previewVoice(id){
        return present(orbitText('Olá! Esta é minha voz no ORBIT. Qual música vamos ouvir hoje?'),id);
      }
    });
    const library=OrbitLibrary.mount(app,adapter.music,{navigate:tab,notify,signal:controller.signal,demo:options.demo,onImport:()=>$('.audio-file').click(),onNative:adapter.openNative});
    const dashboard=OrbitDashboard.mount(app,{adapter,getSettings:()=>settings,notify,signal:controller.signal});
    const neuro=OrbitNeuro.initialize(app,{
      music:adapter.music,client,signal:controller.signal,notify,isDemo:!!options.demo,
      listening:adapter.listening,audioAnalysis:adapter.audioAnalysis,getTrack:()=>state,
      motion:()=>settings.motion&&settings.neuroEffects&&!reduced,
      lite:()=>settings.lite,mapTone:()=>app.style.getPropertyValue('--look-map-dot'),
      async ensureConnection(){
        await ensureConnection();
      }
    });
    const visual=OrbitVisual.mount(app,{adapter,signal:controller.signal,getSettings:()=>settings,isDemo:options.demo,
      openLive:options.nativeFrame?(signal,onFrame)=>OrbitWindowsAudio.read(options.audioKey,signal,onFrame,()=>settings.lite):null
    });
    const nativeIsland=options.nativeFrame?OrbitIslandWindow.create({
      key:options.audioKey,control:name=>transport(name),seek:ms=>adapter.seek?.(ms),
      accent:()=>getComputedStyle(app).getPropertyValue('--accent').trim(),
      onChange:active=>island.nativeChanged(active),onError:error=>{if(!disposed)notify(error.message);}
    }):null;
    const island=OrbitIsland.mount(app,{signal:controller.signal,visual,reduced:motionPreference,motion:()=>settings.motion,native:nativeIsland,auto:()=>settings.islandAuto});
    const eq=OrbitEQPanel.mount(app,{adapter,signal:controller.signal,audioKey:options.nativeFrame?options.audioKey:'',
      propose:(request,config)=>ask('Pedido: '+request+' | Ganhos atuais em dB: '+config.bands.map(b=>b.gain).join(', '),'eq')
    });
    const settingsPanel=OrbitSettings.mount(app,{adapter,signal:controller.signal,notify});
    const pipButtons=$$('[data-cmd=pip]'),pipFallbacks=$$('[data-pip-browser]');
    function syncFloating(output){
      visual.setFloating(output);
      for(const button of pipButtons){
        button.setAttribute('aria-pressed',String(Boolean(output)));
        button.querySelector('[data-pip-label]').textContent=output?orbitText('Fechar janela flutuante'):orbitText('Abrir janela flutuante');
      }
      options.onFloatChange?.(Boolean(output));
    }
    const browserPiP=OrbitPiP.create({
      size:()=>({compact:{width:336,height:224},roomy:{width:480,height:300},large:{width:560,height:350}})[settings.pipSize],
      rate:()=>Number(settings.pipRate),
      onChange:syncFloating
    });
    const windowsPiP=options.nativeFrame?OrbitWindowsOverlay.create({
      key:options.audioKey,getSettings:()=>settings,onChange:syncFloating,
      onError(error){if(!disposed){showPiPFallback();notify(error.message);}}
    }):null;
    let openingPiP=false;
    function floatingActive(){return browserPiP.active()||Boolean(windowsPiP?.active());}
    function showPiPFallback(){
      if(options.nativeFrame)for(const entry of pipFallbacks)entry.hidden=false;
    }
    function paintPiPHelp(){
      const native=windowsPiP&&settings.pipBackend==='windows';
      const help=native?orbitText('Arraste o desenho ou a alça para mover. Botão direito fecha.'):orbitText('A moldura e o movimento da janela são controlados pelo navegador.');
      for(const element of $$('[data-pip-help]'))element.textContent=help;
    }
    $$('[data-native-overlay]').forEach(el=>el.hidden=!windowsPiP);
    $$('[data-native-island]').forEach(el=>el.hidden=!nativeIsland);
    async function togglePiP(){
      if(openingPiP)return;
      const selected=windowsPiP?.active()?windowsPiP:browserPiP.active()?browserPiP:
        windowsPiP&&settings.pipBackend==='windows'?windowsPiP:browserPiP;
      if(!selected.supported()){
        showPiPFallback();
        notify(selected===windowsPiP?orbitText('Rode Instalar-ORBIT.cmd para instalar a janela transparente.'):
          options.nativeFrame?orbitText('Use Abrir no navegador para ver a janela flutuante.'):orbitText('Picture-in-Picture indisponível nesta janela.'));
        return;
      }
      openingPiP=true;
      try{await selected.toggle();}
      catch(error){if(!disposed){showPiPFallback();notify(error.message);}}
      finally{openingPiP=false;}
    }
    if(options.nativeFrame&&!windowsPiP?.supported()&&!browserPiP.supported())showPiPFallback();
    const lyrics=OrbitLyrics.mount(app,{adapter,signal:controller.signal,notify});
    const listen=(target,event,fn)=>target.addEventListener(event,fn,{signal:controller.signal});
    function updateConnection() {
      const selection=client.provider+'\n'+client.model;
      if(conversation!==selection){
        chatHistory.length=0;
        conversation=selection;
      }
      if(client.ready&&settings.aiMode!=='opencode'){
        settings.aiMode='opencode';
        persist();
      }
      paintConnection();
    }

    async function pair(code) {
      const info=await client.connect(code,controller.signal);
      if(!info||disposed)return;
      updateConnection();
      clearTimeout(autoPairTimer);
      autoPairAttempts=0;
      if(page==='connect')setup.open();
      return info;
    }

    function autoPair(retry=false) {
      if(disposed||client.connected||manualPairing)return;
      const key=options.installKey||'';
      if(!client.token&&!/^[A-Za-z0-9_-]{43}$/.test(key))return;
      if(autoPairing)return autoPairing;
      clearTimeout(autoPairTimer);
      autoPairing=(async()=>{
        if(client.token){
          try{await pair(client.token);if(client.connected)return;}catch{}
        }
        if(!/^[A-Za-z0-9_-]{43}$/.test(key)||manualPairing||disposed)return;
        try{
          const signal=AbortSignal.any([controller.signal,AbortSignal.timeout(2600)]);
          const response=await fetch(client.url+'/setup/spotify',{
            method:'POST',headers:{Authorization:'Bearer '+key},credentials:'omit',redirect:'error',signal
          });
          if(response.ok){
            const info=await response.json();
            if(!disposed&&!manualPairing&&!client.connected)await pair(info.code);
          }
        }catch{}
      })().finally(()=>{
        autoPairing=null;
        if(retry&&!disposed&&!client.connected&&++autoPairAttempts<6){
          autoPairTimer=setTimeout(()=>{if(!document.hidden)autoPair(true);},3500);
        }
      });
      return autoPairing;
    }

    async function ensureConnection() {
      if(!client.connected)await autoPair();
      else if(!client.ready)await pair(client.token).catch(()=>{});
    }
    client.recover=autoPair;
    client.onDisconnect=()=>{
      if(disposed)return;
      paintConnection();
      if(page==='connect')setup.open();
      if(!autoPairing&&!manualPairing){
        autoPairAttempts=0;
        clearTimeout(autoPairTimer);
        autoPairTimer=setTimeout(()=>{if(!document.hidden)autoPair(true);},1000);
      }
    };
    const text=(selector,value)=>{const el=$(selector);if(el&&el.textContent!==String(value))el.textContent=String(value);};
    function notify(message){if(disposed)return;text('.toast',message);$('.toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('.toast').hidden=true;},4500);}
    function persist(){settings=C.normalizeSettings(settings,reduced);if(!C.safeWrite(C.KEY,settings))notify(orbitText('Seu navegador não conseguiu salvar as preferências.'));}
    let paintedSymbol,paintedSymbolData;
    function paintSymbols(){
      const source=settings.symbolData;
      if(settings.symbol===paintedSymbol&&source===paintedSymbolData)return;
      paintedSymbol=settings.symbol;paintedSymbolData=source;
      svgSymbol($('.symbol-preview'));svgSymbol($('.comet-symbol'));
    }
    function svgSymbol(target){target.replaceChildren();if(settings.symbol==='custom'&&settings.symbolData){const image=document.createElement('img');image.src=settings.symbolData;image.alt='';target.append(image);}else{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',symbols[settings.symbol]||symbols.star);path.setAttribute('fill','currentColor');svg.append(path);target.append(svg);}}
    const settingControls=$$('[data-setting]');
    const settingValues=$$('[data-setting-value]');
    const formatNumber=new Intl.NumberFormat(OrbitLocale.locale,{maximumFractionDigits:2});
    function apply(){neuro.refresh();visual.refresh();app.dataset.mode=settings.mode;app.dataset.lite=String(settings.lite);app.dataset.motion=settings.motion?'on':'off';app.dataset.surface=settings.surface;app.dataset.density=String(settings.density);app.dataset.focus=settings.boldFocus?'bold':'normal';app.style.setProperty('--radius',settings.radius+'px');app.style.setProperty('--accent',settings.accent);const channels=settings.accent.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);app.style.setProperty('--accent-ink',channels[0]*.2126+channels[1]*.7152+channels[2]*.0722>.179?'#000000':'#ffffff');app.style.setProperty('--speed',settings.speed+'s');app.style.setProperty('--ai-primary',settings.aiPrimary);app.style.setProperty('--ai-secondary',settings.aiSecondary);app.style.setProperty('--intro-duration',settings.introDuration+'ms');app.style.setProperty('--intro-glow',String(settings.introGlow));app.style.setProperty('--entry-x',settings.introCorner.endsWith('left')?'-48vw':'48vw');app.style.setProperty('--entry-y',settings.introCorner.startsWith('top')?'-42vh':'42vh');app.style.setProperty('--trail',String(settings.introTrail));const cornerAngle={'bottom-right':39,'bottom-left':141,'top-right':-39,'top-left':-141};app.style.setProperty('--entry-angle',cornerAngle[settings.introCorner]+'deg');app.style.setProperty('--reveal-duration',settings.revealDuration+'ms');
      settingControls.forEach(el=>{if(el.type==='checkbox')el.checked=Boolean(settings[el.dataset.setting]);else if(shadow.activeElement!==el)el.value=settings[el.dataset.setting];});
      for(const output of settingValues){
        const key=output.dataset.settingValue,unit=output.dataset.unit,value=settings[key];
        const display=unit==='%'?value*100:key==='revealDuration'?value/1000:value;
        output.value=formatNumber.format(display)+unit;
      }
      paintPiPHelp();
      $$('.mode').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===settings.mode)));$$('.swatch').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===settings.accent)));
      $$('[data-surface]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.surface===settings.surface)));text('[data-density-name]',[orbitText('Relaxada'),orbitText('Padrão'),orbitText('Compacta')][settings.density]);text('.speed-value',settings.speed+' s');text('.mode-caption',OrbitVisual.labels[settings.mode]);text('.companion-name',settings.aiName);paintConnection();
      $('.avatar').dataset.avatar=settings.avatar;if(page==='companion')prepareAvatar();$('.browser-voice').hidden=settings.voiceMode!=='speech';$('.beep-settings').hidden=settings.voiceMode!=='beeps';$('.piper-settings').hidden=settings.voiceMode!=='piper';text('.managed-voice-note',settings.localVoice?orbitText('Voz baixada selecionada: ')+settings.localVoice:orbitText('Escolha uma voz local em Conexões.'));
      text('.metric-type',settings.revealType==='album'?orbitText('Álbum'):orbitText('Música'));paintSymbols();appearance.sync();opening.refresh();setAvatar($('.avatar').dataset.state||'idle');
    }
    function paintConnection(){
      const label=client.connected
        ?(client.ready?client.providerName+orbitText(' · conectado'):client.provider?client.providerName+orbitText(' · indisponível'):orbitText('Escolha uma IA em Conexões'))
        :(settings.aiMode==='demo'?orbitText('Roteiro local · demonstração'):orbitText('Companion desconectado'));
      text('.companion-state',label);text('.ai-status',label);
      text('.connection-status',client.connected?label:orbitText('Aguardando o Companion'));
    }

    function setAvatar(phase){
      const phases={idle:orbitText('Aguardando'),connecting:orbitText('Conectando'),thinking:orbitText('Preparando resposta'),
        preparing:orbitText('Preparando voz'),speaking:orbitText('Falando'),typing:orbitText('Respondendo'),done:orbitText('Resposta pronta'),error:orbitText('Precisa de atenção')};
      $('.avatar').dataset.state=phase;
      text('.avatar-label',settings.aiName+' · '+phases[phase]);
      $('[data-cmd=stop-speech]').hidden=!['preparing','speaking','typing'].includes(phase);
    }
    function markPlayback(value){
      const v=String(value);
      if(app.dataset.playing!==v)app.dataset.playing=v;
    }
    function updateVisibility(){
      const v=String(!document.hidden),running=String(Boolean(state.playing)&&!document.hidden&&page==='listen'&&visible);
      if(app.dataset.visible!==v)app.dataset.visible=v;
      if(app.dataset.running!==running)app.dataset.running=running;
    }
    function paint(next){
      eq.paint(next);island.paint(next);
      if(disposed)return;
      const previous=state,initial=lastPlaying===undefined;
      const trackChanged=initial||previous.uri!==next.uri||previous.id!==next.id||previous.title!==next.title||previous.artist!==next.artist||previous.cover!==next.cover;
      state=next;visual.paint(state);
      if(!visible)return;
      lyrics.paint(state);paintTransport();settingsPanel.paint(state);neuro.updateLearning();
      const isPlaying=Boolean(state.playing),playChanged=lastPlaying!==isPlaying;
      if(trackChanged){
        library.paint(state);
        text('.visual-track-title',state.title||orbitText('Escolha uma música'));
        text('.artist',state.artist||orbitText('Escolha uma música no Spotify'));
        const image=$('.cover'),src=C.coverURL(state.cover);
        if(image.getAttribute('src')!==src)image.src=src;
        $('.mark').classList.toggle('marked',Number.isFinite(adapter.getMark?.(state.id)));
      }
      if(playChanged){
        lastPlaying=isPlaying;updateVisibility();markPlayback(isPlaying);
        const toggle=$('.player-bar [data-action=toggle]');
        toggle.innerHTML=icon(isPlaying?'pause':'play');
        $('.island-play').innerHTML=icon(isPlaying?'pause':'play');island.playing(isPlaying);
        toggle.setAttribute('aria-label',isPlaying?orbitText('Pausar'):orbitText('Reproduzir'));
      }
      const now=performance.now(),duration=Number(state.duration)||0;
      if(trackChanged||playChanged||duration!==previous.duration||now-lastProgressPaint>=90||Math.abs(state.progress-previous.progress)>1000){
        lastProgressPaint=now;
        const progress=$('.progress');
        progress.disabled=!duration;
        if(!scrubbing)progress.value=duration?Math.min(1000,Math.max(0,state.progress/duration*1000)):0;
        if(!scrubbing)fill(progress);
        text('.elapsed',C.time(state.progress));text('.duration',C.time(duration));
      }
      if(trackChanged||playChanged||previous.localAudio!==next.localAudio){
        text('.status',options.demo?(state.localAudio?(isPlaying?orbitText('ÁUDIO LOCAL / TOCANDO'):orbitText('ÁUDIO LOCAL / PAUSADO')):orbitText('PRÉVIA VISUAL / SEM ÁUDIO')):(isPlaying?orbitText('TOCANDO AGORA'):orbitText('EM PAUSA')));
        text('.playback-note',options.demo?(state.localAudio?orbitText('ARQUIVO LOCAL · SEM ENVIO DE ÁUDIO'):orbitText('Abra suas músicas em Personalizar para experimentar com áudio.')):'');
      }
      if(now-lastPaint>=1000){lastPaint=now;renderSession();}
    }
    function renderSession(){if(page==='home')dashboard.live();const summary=adapter.getSummary(settings.revealType);text('.metric-time',C.time(summary.totalMs));text('.metric-count',String(summary.count).padStart(2,'0'));text('.session-clock',adapter.sessionActive()?orbitText('Sessão · ')+C.time(summary.totalMs):orbitText('Sessão encerrada'));$('[data-cmd=review]').hidden=!lastSummary?.winner;
      if(page!=='session')return;
      const visibleTracks=summary.tracks.slice(0,8);
      const signature=JSON.stringify([adapter.sessionActive(),visibleTracks.map(track=>[track.id,track.title,track.artist,track.cover,C.durationLabel(track.heardMs)])]);
      if(signature===lastRank)return;
      lastRank=signature;
      const rank=$('.ranking');rank.replaceChildren();
      if(!visibleTracks.length){const p=document.createElement('p');p.className='subtitle';p.textContent=adapter.sessionActive()?orbitText('Seu ranking aparece conforme você ouve.'):orbitText('Comece uma nova sessão para acompanhar suas músicas.');rank.append(p);}
      visibleTracks.forEach((track,i)=>{const row=document.createElement('div');row.className='rank-row';row.setAttribute('role','listitem');const num=document.createElement('span');num.className='rank-num';num.textContent=String(i+1).padStart(2,'0');const img=document.createElement('img');img.className='rank-cover';img.alt='';img.src=C.coverURL(track.cover);img.onerror=()=>{img.onerror=null;img.src=C.FALLBACK;};const meta=document.createElement('span');meta.className='rank-meta';const name=document.createElement('b'),artist=document.createElement('small');name.textContent=track.title;artist.textContent=track.artist;meta.append(name,artist);const heard=document.createElement('span');heard.className='rank-time';heard.textContent=C.durationLabel(track.heardMs);row.append(num,img,meta,heard);rank.append(row);});
    }
    function tab(name){
      const next=views.get(name);
      if(!next)return;
      const changed=name!==page;
      page=name;
      if(app.dataset.page!==name)app.dataset.page=name;
      for(const section of views.values())section.hidden=section!==next;
      for(const button of $$('.rail [data-tab],.mobile-nav [data-tab]')){
        button.setAttribute('aria-pressed',String(button.dataset.tab===name));
      }
      if($('.mobile-more'))$('.mobile-more').open=false;
      updateVisibility();
      library.show(name);neuro.show(name);if(name==='home')dashboard.refresh();visual.show(visible&&name==='listen');
      lyrics.show(visible&&name==='lyrics');settingsPanel.show(visible&&name==='settings');
      if(name==='companion'){prepareAvatar();autoPair();}
      if(name==='connect'){setup.open();autoPair();}
      if(changed){
        pages.scrollTop=0;
        comfort.enter(next,visible);
      }
      renderSession();
      if(name==='search')$('.music-search').focus({preventScroll:true});
    }
    function finishText(){
      if(!replyInProgress)return;
      text('.reply',replyInProgress);
      text('.reply-announcement',replyInProgress);
      replyInProgress='';
    }

    function stopSpeech(phase='idle'){
      ++speechRun;
      clearTimeout(typingTimer);
      clearTimeout(voiceWatchdog);
      voiceRequest?.abort();
      voiceRequest=null;
      voiceSound.stop();
      if(voiceAudio){
        voiceAudio.onplaying=voiceAudio.onwaiting=voiceAudio.onended=voiceAudio.onerror=null;
        voiceAudio.pause();
        voiceAudio.removeAttribute('src');
        voiceAudio.load();
        voiceAudio=null;
      }
      if(voiceAudioURL){
        URL.revokeObjectURL(voiceAudioURL);
        voiceAudioURL='';
      }
      finishText();
      setAvatar(phase);
    }
    function beep(){if(!settings.voiceVolume)return;if(customBeep&&voiceSound.context){const c=voiceSound.context,source=c.createBufferSource(),gain=c.createGain();source.buffer=customBeep;source.playbackRate.value=Math.max(.5,settings.beepPitch/520);gain.gain.value=settings.voiceVolume;source.connect(gain);gain.connect(c.destination);voiceSound.nodes.add(source);source.start();source.stop(c.currentTime+Math.min(.09,customBeep.duration));source.onended=()=>{voiceSound.nodes.delete(source);gain.disconnect();};}else voiceSound.tone(settings.beepPitch*(.9+Math.random()*.2),settings.voiceVolume*.12,.045);}

    async function present(message,previewVoice=''){
      stopSpeech();
      const run=speechRun;
      const mode=previewVoice?'piper':settings.voiceMode;
      if(previewVoice&&!settings.voiceVolume)throw new Error(orbitText('Aumente o volume da voz na aba Companhia.'));
      const current=()=>!disposed&&run===speechRun;
      const complete=()=>{if(current())stopSpeech('done');};
      const unavailable=error=>{
        if(!current())return;
        stopSpeech('done');
        if(previewVoice)notify(error.message);
        else text('.voice-feedback',orbitText('Voz indisponível. ')+error.message);
      };
      message=C.str(message,1800);
      if(!previewVoice){
        replyInProgress=message;
        text('.voice-feedback','');
        text('.reply-announcement','');
      }
      if(mode==='silent'||!settings.voiceVolume){complete();return;}

      if(mode==='beeps'){
        if(document.hidden){complete();return;}
        setAvatar('typing');
        await voiceSound.unlock().catch(()=>{});
        if(!current())return;
        if(!settings.motion){beep();complete();return;}
        let cursor=0,ticks=0;
        const step=Math.max(3,Math.ceil(message.length/74));
        const type=()=>{
          if(!current())return;
          if(document.hidden){complete();return;}
          cursor=Math.min(message.length,cursor+step);
          text('.reply',message.slice(0,cursor));
          if(++ticks%2===0)beep();
          if(cursor<message.length)typingTimer=setTimeout(type,32);
          else complete();
        };
        type();
        return;
      }

      finishText();
      setAvatar('preparing');
      if(mode==='speech'){
        try{
          if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)throw new Error(orbitText('O navegador não ofereceu uma voz.'));
          const utterance=new SpeechSynthesisUtterance(message);
          utterance.lang=OrbitLocale.locale;
          const voices=window.speechSynthesis.getVoices();
          utterance.voice=voices.find(v=>v.voiceURI===settings.voiceURI)||voices.find(v=>/^pt/i.test(v.lang))||null;
          utterance.rate=settings.voiceRate;
          utterance.pitch=settings.voicePitch;
          utterance.volume=settings.voiceVolume;
          utterance.onstart=()=>{
            if(!current())return;
            clearTimeout(voiceWatchdog);
            setAvatar('speaking');
            voiceWatchdog=setTimeout(complete,Math.max(30000,Math.min(240000,message.length*155/settings.voiceRate)));
          };
          utterance.onend=complete;
          utterance.onerror=()=>unavailable(new Error(orbitText('Confira a voz escolhida na Companhia.')));
          voiceSound.speech=utterance;
          voiceWatchdog=setTimeout(()=>unavailable(new Error(orbitText('O navegador demorou para iniciar a reprodução.'))),6500);
          window.speechSynthesis.speak(utterance);
        }catch(error){unavailable(error);}
        return;
      }

      voiceRequest=new AbortController();
      const signal=AbortSignal.any([controller.signal,voiceRequest.signal]);
      try{
        const blob=await client.request('/speech',{
          text:message,voice:previewVoice||settings.localVoice||piperVoice||undefined,
          managed:Boolean(previewVoice||settings.localVoice),speed:previewVoice?1:settings.voiceRate
        },signal);
        if(!current())return false;
        voiceAudioURL=URL.createObjectURL(blob);
        voiceAudio=new Audio(voiceAudioURL);
        voiceAudio.volume=settings.voiceVolume;
        voiceAudio.onplaying=()=>{if(current()){clearTimeout(voiceWatchdog);setAvatar('speaking');}};
        voiceAudio.onwaiting=()=>{
          if(!current())return;
          clearTimeout(voiceWatchdog);
          setAvatar('preparing');
          voiceWatchdog=setTimeout(()=>unavailable(new Error(orbitText('A reprodução da voz foi interrompida.'))),6500);
        };
        voiceAudio.onended=complete;
        voiceAudio.onerror=()=>unavailable(new Error(orbitText('O áudio gerado não pôde ser reproduzido.')));
        voiceWatchdog=setTimeout(()=>unavailable(new Error(orbitText('O áudio demorou para começar.'))),6500);
        await voiceAudio.play();
        return true;
      }catch(error){
        if(previewVoice){
          if(!current())return false;
          stopSpeech('idle');
          throw error;
        }
        unavailable(error);
      }
    }
    function refreshVoices(){const select=$('.voice-list');select.replaceChildren();const voices=window.speechSynthesis?.getVoices?.()||[];const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent=orbitText('Padrão do navegador');select.append(placeholder);for(const v of voices){const option=document.createElement('option');option.value=v.voiceURI;option.textContent=v.name+' · '+v.lang;select.append(option);}select.value=settings.voiceURI;}
    const chatHistory=[];
    function setChatBusy(busy){
      $('.chat-form button').disabled=busy;
      $('[data-cmd=study-track]').disabled=busy||options.demo;
      $('[data-cmd=discover]').disabled=busy||options.demo;
      $('[data-cmd=voice-test]').disabled=busy;
      $('[data-cmd=cancel-chat]').hidden=!busy||!chatInteractive;
    }

    async function musicReply(command,track,signal){
      const {kind,hint}=command;
      if(kind==='study')return neuro.study(track,signal);
      if(kind==='queue-saved'){
        const uris=await neuro.enqueue();
        return uris.length===1?orbitText('Adicionei uma descoberta à fila.'):orbitText('Adicionei ')+uris.length+orbitText(' descobertas à fila.');
      }
      const result=await neuro.recommend({hint,current:track,requestSignal:signal});
      signal.throwIfAborted();
      if(!result?.fresh.length)throw new Error(orbitText('Nenhuma faixa nova foi confirmada no Spotify. Tente outro pedido.'));
      const {fresh,fromCatalog}=result;
      if(kind==='play-discovery'){
        await neuro.play(fresh[0]);
        return orbitText('Tocando ')+fresh[0].title+' de '+fresh[0].artist+orbitText('. A faixa entrou no mapa.');
      }
      if(kind==='queue'){
        const added=new Set(await neuro.enqueue(fresh));
        return orbitText('Na fila do Spotify: ')+fresh.filter(row=>added.has(row.uri)).map(row=>row.title).join(', ')+'.';
      }
      return (fromCatalog?orbitText('Encontrei no Spotify: '):orbitText('Adicionei ao mapa: '))+
        fresh.map(row=>row.title+' · '+row.artist).join('; ')+'.';
    }

    async function ask(message,kind='chat',summary=null,musicAction=null){
      if(disposed||chatRequest)return null;
      const request=new AbortController();
      chatRequest=request;
      const signal=AbortSignal.any([controller.signal,request.signal]);
      const interactive=kind==='chat';
      const currentTrack=state;
      chatInteractive=interactive;
      setChatBusy(true);
      if(interactive){
        stopSpeech(client.connected?'thinking':'connecting');
        text('.chat-feedback','');
        text('.voice-feedback','');
      }
      try{
        if(musicAction){
          setAvatar('thinking');
          const answer=await musicReply(musicAction,currentTrack,signal);
          if(signal.aborted)return null;
          void present(answer);
          return answer;
        }
        // Keep the selected provider in sync before sending the message or its context.
        await ensureConnection();
        if(signal.aborted)return null;
        if(settings.aiMode==='demo'&&interactive&&!client.connected){
          const local=orbitText('Este é um roteiro local para experimentar minha aparência e voz. A música em foco é ')+(state.title||orbitText('a que você escolher'))+orbitText('. Conecte um provedor para uma conversa gerada por IA.');
          await present(local);
          return local;
        }
        if(client.connected&&!client.ready&&!client.provider)throw new Error(orbitText('Escolha uma IA em Conexões primeiro.'));
        if(interactive)setAvatar('thinking');
        const payload={
          kind,expectedProvider:client.provider||undefined,expectedModel:client.provider?client.model:undefined,
          message:C.str(message,1200),name:settings.aiName,personality:settings.personality,
          track:{title:state.title,artist:state.artist,album:state.album},history:chatHistory.slice(-6),
          summary:summary?{totalMs:summary.totalMs,count:summary.count,type:summary.type,winner:{
            title:summary.winner.title,artist:summary.winner.artist,album:summary.winner.album,heardMs:summary.winner.heardMs
          }}:null
        };
        const result=await client.request('/chat',payload,signal);
        if(signal.aborted)return null;
        if(!result?.text?.trim())throw new Error(orbitText('A IA encerrou sem enviar texto. Tente reformular o pedido.'));
        if(!interactive)return result.text;
        chatHistory.push({role:'user',text:message},{role:'assistant',text:result.text});
        if(chatHistory.length>6)chatHistory.splice(0,chatHistory.length-6);
        // The audio request has its own controls and can outlast the text request.
        void present(result.text);
        return result.text;
      }catch(error){
        if(disposed||signal.aborted)return null;
        if(error.code==='PROVIDER_CHANGED'&&client.token)await pair(client.token).catch(()=>{});
        if(disposed||signal.aborted)return null;
        if(interactive){
          setAvatar('error');
          text('.chat-feedback',error.message||orbitText('A IA não concluiu esta resposta.'));
        }
        notify(error.message||orbitText('A IA não concluiu esta resposta.'));
        return null;
      }finally{
        if(chatRequest===request){
          chatRequest=null;
          if(!disposed)setChatBusy(false);
        }
      }
    }
    function skipIntro(){opening.skip();}
    function intro(){opening.show();}
    async function startSnippet(){const showing=currentReveal;if(!showing?.winner||showing.demo||showing.winner.id.startsWith('demo:'))return;const track=showing.winner,range=C.excerpt(track);if(!range.length){notify(orbitText('A duração desta faixa ainda não está disponível.'));return;}if($('.snippet-button').dataset.active==='true'){snippet.stop(true);return;}text('.snippet-note',range.reason+' · '+C.time(range.start)+' → '+C.time(range.start+range.length));try{$('.snippet-button').disabled=true;const started=await snippet.start(track,range);if(started&&!disposed&&currentReveal===showing){text('.snippet-button',orbitText('Parar trecho'));$('.snippet-button').dataset.active='true';}}catch(e){notify(e.message||orbitText('Não foi possível reproduzir este trecho.'));}finally{if(!disposed)$('.snippet-button').disabled=Boolean(currentReveal?.demo||currentReveal?.winner.id.startsWith('demo:'));}}
    function revealNow(){clearTimeout(revealTimer);if(!currentReveal||disposed||$('.reveal-layer').dataset.phase==='revealed')return;drums.stop();$('.reveal-layer').dataset.phase='revealed';text('.reveal-comment',currentReveal.comment||(currentReveal.demo?orbitText('Exemplo fictício de uma sessão.'):orbitText('Sua favorita, pelo tempo de reprodução acompanhado.')));if(settings.revealAuto&&!currentReveal.demo)startSnippet();}
    function closeReveal(){++revealRun;clearTimeout(revealTimer);drums.stop();snippet.stop(true);currentReveal=null;$('.reveal-layer').hidden=true;$('.reveal-layer').classList.remove('warming');$('.shell').inert=false;}
    async function showReveal(summary){if(!summary?.winner){notify(orbitText('Ouça uma música por alguns segundos antes de encerrar a sessão.'));return;}closeReveal();skipIntro();stopSpeech();currentReveal={...summary};const showing=currentReveal,run=++revealRun,album=summary.type==='album',winner=summary.winner,layer=$('.reveal-layer');layer.hidden=false;layer.dataset.phase='prepare';$('.shell').inert=true;layer.style.setProperty('--palette-1',settings.accent);layer.style.setProperty('--palette-2',settings.aiPrimary);layer.style.setProperty('--palette-3',settings.aiSecondary);$('.reveal-cover').src=C.coverURL(winner.cover);text('.reveal-title',album?summary.album.title:winner.title);text('.reveal-artist',winner.artist);text('.reveal-stat',C.durationLabel(album?summary.album.heardMs:winner.heardMs)+orbitText(' nesta sessão · ')+summary.count+orbitText(' faixas'));text('.reveal-kicker',album?orbitText('SEU ÁLBUM MAIS OUVIDO'):orbitText('SUA MÚSICA MAIS OUVIDA'));text('.reveal-label',summary.demo?orbitText('EXEMPLO FICTÍCIO · SEM REPRODUÇÃO'):orbitText('SESSÃO ENCERRADA / ')+C.time(summary.totalMs));text('.snippet-note',summary.demo?orbitText('Abra suas músicas locais para testar uma sessão com áudio.'):C.excerpt(winner).reason);$('.snippet-button').disabled=Boolean(summary.demo);$('.snippet-button').dataset.active='false';text('.snippet-button',orbitText('Ouvir trecho de até 30 s'));$('[data-cmd=skip-reveal]').focus();void layer.offsetWidth;layer.classList.add('warming');
      if(winner.id.startsWith('demo:')){$('.snippet-button').disabled=true;text('.snippet-note',orbitText('Faixa demonstrativa sem áudio. Abra suas músicas em Personalizar para ouvir.'));if(!summary.demo)text('.reveal-label',orbitText('PRÉVIA VISUAL · TEMPO SIMULADO'));}
      if(settings.revealSound&&settings.motion)drums.drums(settings.revealDuration/1000,settings.revealVolume).catch(()=>{});revealTimer=setTimeout(()=>{if(run===revealRun&&!disposed)revealNow();},settings.motion?settings.revealDuration:0);
      OrbitAssets.palette(C.coverURL(winner.cover),settings.accent).then(colors=>{if(run===revealRun&&!disposed)colors.forEach((c,i)=>layer.style.setProperty('--palette-'+(i+1),c));});
      if(settings.aiMode==='opencode'&&client.connected&&!summary.demo){const answer=await ask(orbitText('Comente esta sessão em uma frase curta.'),'session',summary);if(answer&&run===revealRun&&!disposed){showing.comment=answer;if(layer.dataset.phase==='revealed')text('.reveal-comment',answer);}}
    }
    async function finish(){if(!adapter.sessionActive()){if(lastSummary?.winner){showReveal(lastSummary);return;}notify(orbitText('Comece uma nova sessão na aba Sessão.'));return;}const snapshot=adapter.getSummary(settings.revealType);if(!snapshot.winner||snapshot.totalMs<1000){notify(orbitText('Ouça uma música por alguns segundos para criar seu ranking.'));return;}lastSummary=await adapter.endSession(settings.revealType);if(disposed)return;renderSession();showReveal(lastSummary);}
    async function voices(){try{const info=await client.request('/voices');if(disposed)return;for(const [selector,items] of [['.piper-list',info.installed],['.catalog-list',info.catalog]]){const select=$(selector);select.replaceChildren();for(const item of items||[]){const option=document.createElement('option');option.value=item.id;option.textContent=item.name||item.id;select.append(option);}}piperVoice=$('.piper-list').value;notify(orbitText('Vozes carregadas. O download só começa quando você pedir.'));}catch(e){notify(e.message);}}
    async function command(name){switch(name){case 'pip':await togglePiP();break;case 'island-native':await island.toggleNative();break;case 'window-minimize':app.dataset.window='minimized';$('.shell').inert=true;visual.show(false);island.open();options.onWindowMode?.(true);break;
      case 'window-restore':app.dataset.window='';$('.shell').inert=false;visual.show(page==='listen');options.onWindowMode?.(false);island.collapse();$('[data-cmd=window-size]').setAttribute('aria-pressed','false');app.focus();break;
      case 'window-size':{const reduced=app.dataset.window!=='restored';app.dataset.window=reduced?'restored':'';$('[data-cmd=window-size]').setAttribute('aria-pressed',String(reduced));break;}
      case 'appearance-settings':tab('settings');settingsPanel.select('appearance');break;case 'visual-settings':tab('settings');settingsPanel.select('visual');break;case 'floating-settings':tab('settings');settingsPanel.select('floating');break;case 'close':options.onClose?.();break;case 'copy-connection':{
      if(!client.token)return;
      try{await navigator.clipboard.writeText(client.token);notify(orbitText('Código copiado. Cole em Conexões no Spotify.'));}
      catch{const input=$('#orbit-token');input.value=client.token;input.focus();input.select();notify(orbitText('Copie o código selecionado com Ctrl+C.'));}
      break;}case 'end':await finish();break;case 'start-session':if(adapter.sessionActive()){notify(orbitText('A sessão atual já está sendo acompanhada.'));break;}adapter.startSession();lastSummary=null;renderSession();notify(orbitText('Nova sessão iniciada.'));break;case 'example':showReveal(C.DEMO());break;case 'review':showReveal(lastSummary);break;case 'intro':intro();break;case 'skip-intro':skipIntro();break;case 'skip-reveal':revealNow();break;case 'close-reveal':closeReveal();app.focus();break;case 'snippet':await startSnippet();break;
      case 'mark':if(!adapter.sessionActive()||!state.id){notify(orbitText('Inicie uma sessão e escolha uma música para marcar o trecho.'));break;}adapter.markSnippet(state.id,state.progress);$('.mark').classList.add('marked');notify(orbitText('Trecho marcado a partir de ')+C.time(C.excerpt({...state,mark:state.progress}).start)+'.');break;
      case 'voice-test':await present(orbitText('Oi, eu sou ')+settings.aiName+orbitText('. Esta é a minha voz no seu espaço de escuta.'));break;case 'study-track':await ask('', 'chat', null,{kind:'study'});break;case 'discover':await ask('', 'chat', null,{kind:'discover'});break;case 'stop-speech':stopSpeech('done');break;
      case 'cancel-chat':
        chatRequest?.abort();
        chatRequest=null;
        setChatBusy(false);
        setAvatar('idle');
        text('.chat-feedback',orbitText('Pedido cancelado.'));
        break;
      case 'symbol-file':$('.symbol-file').click();break;case 'cover-file':$('.cover-file').click();break;case 'audio-file':if($('.mobile-more'))$('.mobile-more').open=false;$('.audio-file').click();break;case 'beep-file':$('.beep-file').click();break;
      case 'reset':settings=C.normalizeSettings(null,reduced);persist();apply();notify(orbitText('Visual padrão restaurado. Sua sessão foi mantida.'));break;
      case 'voices':await voices();break;case 'download-voice':{const voice=$('.catalog-list').value;if(!voice){notify(orbitText('Carregue o catálogo primeiro.'));break;}const b=$('[data-cmd=download-voice]');b.disabled=true;try{notify(orbitText('Baixando a voz no seu PC…'));await client.request('/voices/download',{voice});await voices();}catch(e){notify(e.message);}finally{if(!disposed)b.disabled=false;}break;}
      case 'suggest-style':{const answer=await ask(orbitText('Sugira cores e acabamento para o símbolo de abertura.'),'style');if(!answer)return;try{const json=JSON.parse(answer.replace(/^```(?:json)?\s*/i,'').replace(/```\s*$/,''));styleCandidate={accent:C.hex(json.accent,settings.accent),aiPrimary:C.hex(json.primary,settings.aiPrimary),aiSecondary:C.hex(json.secondary,settings.aiSecondary),introGlow:C.clamp(json.glow,.1,1,.7),introTrail:C.clamp(json.trail,.1,1,.6)};text('.suggestion-text',orbitText('Sugestão: ')+styleCandidate.accent+orbitText(' · brilho ')+Math.round(styleCandidate.introGlow*100)+orbitText('%. Aplicação só depois da sua escolha.'));$('.style-candidate').hidden=false;}catch(_){notify(orbitText('O OpenCode não devolveu um acabamento válido. Seu visual foi mantido.'));}break;}
      case 'apply-style':if(styleCandidate){settings={...settings,...styleCandidate};persist();apply();$('.style-candidate').hidden=true;notify(orbitText('Acabamento aplicado.'));}break;
    }}
    $$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
    function prepareAvatar(){
      const mode=settings.avatar;
      if(mode!=='particles'&&mode!=='numbers')return;
      const target=$('.avatar-'+mode);
      if(target.childElementCount)return;
      const dots=document.createDocumentFragment();
      for(let i=0;i<64;i++){
        const angle=i*2.39996,radius=Math.sqrt((i+.5)/64)*47;
        const dot=document.createElement('i');
        dot.style.left=47+Math.cos(angle)*radius+'%';dot.style.top=48+Math.sin(angle)*radius+'%';
        dot.style.setProperty('--opacity',.2+(i%7)/10);
        if(mode==='numbers')dot.textContent=String(i*7%10);
        dots.append(dot);
      }
      target.append(dots);
    }
    const nextButton=$('.player-bar [data-action=next]');
    async function transport(action) {
      const before=state,next=action==='next';
      if(next){
        if(nextButton.getAttribute('aria-busy')==='true')return;
        nextButton.setAttribute('aria-busy','true');
      }
      try{
        if(action==='next'||action==='back')snippet.stop(false);
        const changed=await adapter[action]?.();
        if(next&&changed!==false&&!disposed)neuro.noteSkip(before);
      }catch(error){notify(error?.message||orbitText('Não foi possível controlar a reprodução.'));}
      finally{if(next)nextButton.removeAttribute('aria-busy');}
    }
    listen(app,'click',event=>{const button=event.target.closest('button');if(!button||button.disabled)return;if(button.dataset.tab)tab(button.dataset.tab);if(button.dataset.mode){settings.mode=button.dataset.mode;persist();apply();}if(button.dataset.surface){settings.surface=button.dataset.surface;persist();apply();}if(button.dataset.color){settings.accent=button.dataset.color;settings.visualAuto=false;persist();apply();}if(button.dataset.cmd)Promise.resolve(command(button.dataset.cmd)).catch(e=>notify(e.message));if(button.dataset.action||button.dataset.islandAction)transport(button.dataset.action||button.dataset.islandAction);if(button.dataset.persona){const presets={calm:{aiPrimary:'#a4b7ef',aiSecondary:'#f0d1ae',personality:orbitText('Calma e curiosa. Responda em português brasileiro, com frases curtas e gentis sobre música.')},bright:{aiPrimary:'#ff8e63',aiSecondary:'#ffe294',personality:orbitText('Animada e direta, com humor leve. Responda em português brasileiro, sem exagerar nos elogios.')},cosmic:{aiPrimary:'#a692ef',aiSecondary:'#8fe5d8',personality:orbitText('Contemplativa e imaginativa. Faça associações com a música, em português brasileiro e poucas frases.')}};settings={...settings,...presets[button.dataset.persona]};persist();apply();}});
    $$('[data-setting]').forEach(el=>listen(el,el.tagName==='TEXTAREA'||(el.type==='text')?'change':'input',()=>{const key=el.dataset.setting;settings[key]=el.type==='checkbox'?el.checked:(el.type==='range'||key==='density')?Number(el.value):el.value;if(key==='accent')settings.visualAuto=false;if(key==='motion'&&!settings.motion)comfort.stop();persist();apply();}));
    listen(order,'click',async()=>{
      try{await adapter.setShuffle(!state.shuffle);}catch(error){notify(error.message);}
    });
    listen(volumeButton,'click',async()=>{
      try{await adapter.setVolume(state.volume>0?0:previousVolume);}catch(error){notify(error.message);}
    });
    listen(volume,'input',async()=>{
      fill(volume);
      volume.setAttribute('aria-valuetext',volume.value+'%');
      try{await adapter.setVolume(Number(volume.value)/100);}catch(error){
        paintedVolume=undefined;paintTransport();notify(error.message);
      }
    });
    listen($('.progress'),'input',()=>{scrubbing=true;fill($('.progress'));});listen($('.progress'),'change',()=>{scrubbing=false;Promise.resolve(adapter.seek(Number($('.progress').value)/1000*state.duration)).catch(e=>notify(e.message));});listen($('.progress'),'blur',()=>{scrubbing=false;});
    listen($('.cover'),'error',()=>{if($('.cover').getAttribute('src')!==C.FALLBACK)$('.cover').src=C.FALLBACK;});listen($('.reveal-cover'),'error',()=>{if($('.reveal-cover').getAttribute('src')!==C.FALLBACK)$('.reveal-cover').src=C.FALLBACK;});listen(document,'visibilitychange',()=>{updateVisibility();if(!document.hidden&&!client.connected){autoPairAttempts=0;autoPair(true);}});
    listen($('.chat-form'),'submit',async e=>{
      e.preventDefault();
      const input=$('#orbit-message'),message=input.value.trim();
      if(!message||chatRequest)return;
      const answer=await ask(message,'chat',null,musicCommand(message));
      if(!disposed&&answer&&input.value.trim()===message)input.value='';
    });
    listen($('.connect-form'),'submit',async e=>{
      e.preventDefault();
      const button=$('.connect-form button');
      button.disabled=true;
      manualPairing=true;
      try{
        await pair($('#orbit-token').value);
        if(disposed)return;
        $('#orbit-token').value='';
        notify(client.ready?orbitText('Pareado com ')+client.providerName+orbitText('. Teste em Companhia.'):orbitText('Serviço pareado. Confira a IA em Conexões.'));
      }catch(error){notify(error.message);}
      finally{manualPairing=false;if(!disposed)button.disabled=false;}
    });
    listen($('.voice-list'),'change',()=>{settings.voiceURI=$('.voice-list').value;persist();});listen($('.piper-list'),'change',()=>{piperVoice=$('.piper-list').value;settings.localVoice='';persist();apply();});
    listen($('.symbol-file'),'change',async e=>{const file=e.target.files?.[0];if(!file)return;try{const data=await OrbitAssets.prepareSymbol(file);if(disposed)return;settings.symbolData=data;settings.symbol='custom';persist();apply();text('.symbol-info',orbitText('Símbolo preparado: transparência recortada, centralização e conversão para PNG.'));notify(orbitText('Símbolo preparado. Use Rever abertura para conferir.'));}catch(error){notify(error.message);}finally{e.target.value='';}});
    listen($('.cover-file'),'change',async e=>{
      const input=e.currentTarget,file=input.files?.[0];
      if(!file)return;
      try{await adapter.importFile({kind:'cover',file});}
      catch(error){notify(error.message);}
      finally{input.value='';}
    });
    listen($('.audio-file'),'change',async e=>{const input=e.currentTarget;const files=[...input.files||[]];if(!files.length)return;try{await adapter.importFile({kind:'audio',files});if(!disposed)tab('library');}catch(error){notify(error.message);}finally{input.value='';}});
    listen($('.beep-file'),'change',async e=>{const file=e.target.files?.[0];if(!file)return;try{if(file.size>1000000||!file.type.startsWith('audio/'))throw new Error(orbitText('Use um efeito de áudio de até 1 MB.'));const context=await voiceSound.unlock();if(!context)throw new Error(orbitText('Áudio personalizado indisponível neste navegador.'));const decoded=await context.decodeAudioData(await file.arrayBuffer());if(disposed)return;customBeep=decoded;text('.beep-name',file.name+orbitText(' · usado nesta abertura'));notify(orbitText('Beep importado. Os primeiros 90 ms serão usados no texto.'));}catch(error){notify(error.message);}finally{e.target.value='';}});
    listen(app,'keydown',e=>{if(e.key==='Escape'){e.preventDefault();if(lyrics.exitFull())return;if(app.dataset.window==='minimized'){command('window-restore');return;}if(island.collapse())return;if(!$('.intro-layer').hidden)skipIntro();else if(!$('.reveal-layer').hidden){closeReveal();app.focus();}else options.onClose?.();}if(e.key==='Tab'){const scope=!$('.intro-layer').hidden?$('.intro-layer'):!$('.reveal-layer').hidden?$('.reveal-layer'):app;const focusables=[...scope.querySelectorAll('button,input,textarea,select')].filter(el=>!el.disabled&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');const first=focusables[0],last=focusables.at(-1);if(e.shiftKey&&(shadow.activeElement===first||shadow.activeElement===app)){e.preventDefault();last?.focus();}else if(!e.shiftKey&&(shadow.activeElement===last||shadow.activeElement===app)){e.preventDefault();first?.focus();}}});
    if(window.speechSynthesis?.addEventListener)listen(window.speechSynthesis,'voiceschanged',refreshVoices);refreshVoices();
    if(options.setupCode)$('.setup-copy').hidden=false;
    if(options.mobile){
      settings.aiMode='demo';
      text('.neuro-demo-note',orbitText('Neste modo, você pode organizar gostos. Descobertas do Spotify estão disponíveis na extensão para computador.'));
      text('.chat-note',orbitText('Companhia em modo local. Experimente o avatar, a voz do navegador e os beeps.'));
      text('.reply',orbitText('Experimente minha aparência e voz enquanto ouve seus arquivos.'));
    }
    $('.demo-tools').hidden=!options.demo;text('.environment',options.mobile?'Mobile Web · 0.25.0':options.demo?orbitText('Prévia local · 0.25.0'):'0.25.0');apply();paint(state);tab(options.setupCode?'connect':settings.startupPage);renderSession();const unsubscribe=adapter.subscribe(paint);app.focus();
    if(options.setupCode){
      fetch('/setup/pair',{method:'POST',headers:{Authorization:'Bearer '+options.setupCode},signal:controller.signal,credentials:'omit'})
        .then(async response=>{
          if(!response.ok)throw new Error(orbitText('Cole o código do terminal para abrir o menu.'));
          const access=await response.json();
          if(disposed)return;
          $('#orbit-token').value=access.code;
          $('.connect-form').requestSubmit();
        }).catch(error=>{if(!disposed)notify(error.message);});
    }
    else {
      autoPair(true);
      if(settings.introEnabled)intro();
    }
    function setVisible(value){
      visible=value;island.visible(value);
      if(visible){
        lastPlaying=undefined;
        paint(adapter.getState());tab(page);app.focus({preventScroll:true});
        if(settings.introEnabled&&!options.setupCode)intro();
      }else{
        comfort.stop();appearance.stopBounce();visual.show(false);lyrics.show(false);settingsPanel.show(false);neuro.show('home');
        opening.skip(false);
        if(!$('.reveal-layer').hidden)closeReveal();
        stopSpeech();
        updateVisibility();
      }
    }
    return {getSettings:()=>({...settings}),floating:floatingActive,setVisible,destroy(){if(disposed)return;disposed=true;clearTimeout(autoPairTimer);library.destroy();windowsPiP?.destroy();browserPiP.destroy();controller.abort();++revealRun;clearTimeout(revealTimer);clearTimeout(toastTimer);stopSpeech();client.dispose();snippet.stop(true);voiceSound.dispose();drums.dispose();unsubscribe();host.remove();}};
  }
  return {mount,normalizeSettings:C.normalizeSettings,coverURL:C.coverURL,FALLBACK:C.FALLBACK};
})();

const ORBIT_INSTALL_KEY = "__ORBIT_INSTALL_KEY__";
const ORBIT_AUDIO_KEY = "__ORBIT_AUDIO_KEY__";
(() => {
  'use strict';
  window.__orbitExtension?.destroy();
  const C=OrbitCore,tracker=new C.SessionTracker(C.safeRead(C.SESSION_KEY,null)),subscribers=new Set(),lifetime=new AbortController(),listening=new OrbitTaste.Listening();
  OrbitActivity.enabled=true;
  let attempts=0,readyTimer,view=null,host=null,surface=null,visible=false,button=null,previousFocus=null,attached=false,lastSave=0,lastSummary=null,closed=false;
  let eqInterceptor=null,eqConfig=OrbitEQ.preset('flat'),eqOriginal=false,eqMatch=true,eqMeterTimer;
  const read=(name,fallback)=>{try{return Spicetify.Player[name]();}catch(_){return fallback;}};
  function snapshot(){const p=Spicetify.Player,item=p.origin?._state?.item||p.data?.item,m=item?.metadata||{},uri=item?.uri||m.uri||'';return {id:/^spotify:(track|local):/.test(uri)?uri:'',uri,title:m.title||item?.name||'',artist:m.artist_name||m.album_artist_name||'',album:m.album_title||'',albumId:m.album_uri||'',cover:m.image_xlarge_url||m.image_large_url||m.image_url||m.album_cover_url||item?.images?.[0]?.url,playing:Boolean(read('isPlaying',false)),progress:read('getProgress',0),duration:read('getDuration',0),shuffle:read('getShuffle',null),progress:read('getProgress',0),repeat:read('getRepeat',null),volume:read('getVolume',null)};}
  function persist(force=false){const now=performance.now();if(force||now-lastSave>5000){C.safeWrite(C.SESSION_KEY,tracker.serialize());listening.save();OrbitActivity.flush();lastSave=now;}}
  const events=['songchange','onplaypause','onprogress'];
  function update(){if(closed)return;const state=snapshot();tracker.sample(state);listening.sample(state);persist();tryInterceptOnPlay();for(const fn of subscribers)fn(state);}
  function syncEvents(){const needed=tracker.active||subscribers.size>0;if(needed===attached)return;if(!needed)listening.resetSample();events.forEach(e=>Spicetify.Player[needed?'addEventListener':'removeEventListener'](e,update));attached=needed;}
  async function playerSetting(method,value){
    const player=Spicetify.Player;
    if(typeof player[method]!=='function')throw new Error(orbitText('Este controle não está disponível no dispositivo ativo.'));
    await player[method](value);
    update();
  }
  const settingsPaths={
    normalize:['quality','normalizeVolume'],mono:['playback','monoAudio'],crossfade:['playback','audioCrossfade'],
    gapless:['playback','gapless'],streaming:['quality','streamingQuality'],download:['quality','downloadAudioQuality'],autoQuality:['quality','autoAdjustQuality'],
    automix:['playback','autoMix']
  };
  function spotifySetting(key){
    const [group,name]=settingsPaths[key]||[];
    return Spicetify.Platform?.SettingsAPI?.[group]?.[name];
  }
  function validSpotifySetting(key,value){
    return (key==='streaming'||key==='download')?Number.isInteger(value)&&value>=0&&value<=5:typeof value==='boolean';
  }
  async function readSpotifySettings(){
    const values=await Promise.all(Object.keys(settingsPaths).map(async key=>{
      try{
        const setting=spotifySetting(key);
        if(typeof setting?.getValue!=='function'||typeof setting.setValue!=='function')return null;
        const value=await setting.getValue();
        return validSpotifySetting(key,value)?[key,value]:null;
      }catch{return null;}
    }));
    return Object.fromEntries(values.filter(Boolean));
  }
  async function writeSpotifySetting(key,value){
    if(!Object.hasOwn(settingsPaths,key)||!validSpotifySetting(key,value)||value===5)throw new Error(orbitText('Use as preferências do Spotify para esta opção.'));
    const setting=spotifySetting(key);
    if(typeof setting?.setValue!=='function')throw new Error(orbitText('Esta preferência está indisponível nesta versão do Spotify.'));
    await setting.setValue(value);
    if(await setting.getValue()!==value)throw new Error(orbitText('O Spotify manteve o valor anterior. Confira a opção nas preferências do Spotify.'));
  }
  const lyricsApi = 'https://spclient.wg.spotify.com/color-lyrics/v2/track/';
  const spotifyStatus = reply => Number(reply?.response?.status || reply?.status || reply?.error?.status || reply?.body?.error?.status || reply?.code) || 0;
  function lyricsImage(track){
    const item = Spicetify.Player.data?.item;
    const images = item?.uri === track.uri && Array.isArray(item.images) ? item.images : [];
    const large = images.find(image => image?.label === 'large');
    const ranked = [large?.url, track.cover, ...images.map(image => image?.url)];
    for (const value of ranked) {
      if (typeof value !== 'string') continue;
      if (/^spotify:image:[a-f0-9]{32,64}$/i.test(value)) return value;
      try {
        const url = new URL(value);
        const spotifyHost = url.hostname === 'i.scdn.co' || /^image-cdn-[a-z0-9-]+\.spotifycdn\.com$/i.test(url.hostname);
        if (url.protocol === 'https:' && spotifyHost && /^\/image\/[a-f0-9]{32,64}$/i.test(url.pathname)) {
          return url.origin + url.pathname;
        }
      } catch {}
    }
    return '';
  }
  async function getSpotifyLyrics(track){
    const id = /^spotify:track:([a-z0-9]{1,100})$/i.exec(track.uri)?.[1];
    if (!id) return null;
    if (!Spicetify.CosmosAsync?.get) throw new Error(orbitText('O cliente do Spotify não liberou a consulta de letras. Tente abrir no player original.'));
    const image = lyricsImage(track);
    const base = lyricsApi + id;
    const legacy = base + '?format=json&vocalRemoval=false&market=from_token';
    const paths = image ? [base + '/image/' + encodeURIComponent(image) + '?format=json&vocalRemoval=false', legacy] : [legacy];
    let timer;
    try {
      const deadline = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('Timeout')), 12000);
      });
      for (const [index, path] of paths.entries()) {
        let response, status;
        try {
          response = await Promise.race([Spicetify.CosmosAsync.get(path), deadline]);
          status = spotifyStatus(response);
        } catch (error) {
          status = spotifyStatus(error);
          if (!status) throw error;
        }
        if (status === 404 || status === 204 || (status === 400 && index + 1 < paths.length)) continue;
        if (status >= 400) throw Object.assign(new Error(orbitText('Spotify HTTP ') + status), {status});
        const result = OrbitLyrics.fromSpotify(response);
        if (result) return result;
      }
      return null;
    } catch (error) {
      const code = spotifyStatus(error);
      if (code === 401 || code === 403) throw new Error(orbitText('O Spotify recusou a consulta de letras. Abra no player original para conferir a disponibilidade nesta conta.'));
      if (code === 429) throw new Error(orbitText('O Spotify limitou as consultas. Aguarde um pouco para tentar novamente.'));
      throw new Error(orbitText('Não consegui consultar a letra no Spotify. Tente novamente ou abra no player original.'));
    } finally { clearTimeout(timer); }
  }
  function nextCursor(){
    const player=Spicetify.Player;
    const data=player.origin?._state||player.data;
    const state=Spicetify.Queue;
    const track=data?.item||player.data?.item;
    const queueTrack=state?.track?.contextTrack||state?.track;
    const queued=queueTrack?.uri&&queueTrack.uri!==track?.uri?null:state?.nextTracks;
    const candidate=(Array.isArray(queued)&&queued[0])||data?.nextItems?.[0]||data?.next_tracks?.[0];
    const item=candidate?.contextTrack||candidate?.context_track||candidate;
    const nextUri=item?.uri;
    const next=/^spotify:(?:track|episode):[a-z0-9]+$/i.test(nextUri||'')?
      {uri:nextUri,uid:item.uid||candidate?.uid||'',provider:candidate?.provider||item.provider||''}:null;
    return {
      uri:track?.uri||'',uid:track?.uid||(queueTrack?.uri===track?.uri?queueTrack?.uid:'')||'',context:data?.context?.uri||data?.context_uri||'',
      restricted:Boolean(data?.restrictions?.disallowSkippingNextReasons?.length||
        data?.restrictions?.disallow_skipping_next_reasons?.length),
      repeat:read('getRepeat',null),shuffle:read('getShuffle',null),next
    };
  }

  function waitForAdvance(before,duration=1100){
    const player=Spicetify.Player,signal=lifetime.signal;
    function moved(){
      const after=nextCursor();
      const duplicate=before.next?.uri===before.uri&&((before.next.uid&&before.next.uid!==before.uid&&after.uid===before.next.uid)||(!before.next.uid&&before.progress-after.progress>1500));
      return Boolean(after.uri&&(after.uri!==before.uri||duplicate));
    }
    if(signal.aborted||moved())return Promise.resolve(!signal.aborted);
    return new Promise(resolve=>{
      function finish(result){
        clearTimeout(timer);
        player.removeEventListener('songchange',check);
        player.removeEventListener('onprogress',check);
        signal.removeEventListener('abort',abort);
        resolve(result);
      }
      function check(){if(moved())finish(true);}
      const abort=()=>finish(false);
      const timer=setTimeout(()=>finish(moved()),duration);
      player.addEventListener('songchange',check);
      player.addEventListener('onprogress',check);
      signal.addEventListener('abort',abort,{once:true});
      check();
    });
  }

  async function sendNext(player,nativeButton){
    const origin=player.origin||Spicetify.Platform?.PlayerAPI;
    const direct=typeof origin?.skipToNext==='function';
    const method=direct?origin.skipToNext:player.next;
    if(typeof method==='function'){
      let timer;
      try{
        const response=await Promise.race([
          method.call(direct?origin:player),
          new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error(orbitText('O Spotify demorou para confirmar o avanço.'))),2500);})
        ]);
        const status=spotifyStatus(response);
        if(status>=400)throw Object.assign(new Error(orbitText('O Spotify recusou o avanço.')),{status});
        if(response!==false)return;
      }catch(error){
        if(![404,405,501].includes(spotifyStatus(error)))throw error;
      }finally{clearTimeout(timer);}
    }
    if(nativeButton){nativeButton.click();return;}
    if(typeof Spicetify.CosmosAsync?.post==='function'){
      const response=await Spicetify.CosmosAsync.post('sp://player/v2/main/skip_next');
      if(spotifyStatus(response)>=400)throw new Error(orbitText('O Spotify recusou o avanço.'));
      return;
    }
    throw new Error(orbitText('O controle de próxima faixa está indisponível.'));
  }

  let advancing=false;
  async function nextTrack(){
    if(advancing)return false;
    const player=Spicetify.Player,before=nextCursor();
    const nativeButton=document.querySelector('button[data-testid="control-button-skip-forward"]');
    if(before.restricted||nativeButton?.disabled||nativeButton?.getAttribute('aria-disabled')==='true'){
      throw new Error(orbitText('O Spotify não permite avançar nesta reprodução.'));
    }
    advancing=true;
    try{
      await sendNext(player,nativeButton);
      if(await waitForAdvance(before)){update();return true;}
      if(lifetime.signal.aborted)return false;
      const after=nextCursor(),target=before.next;
      const sameNext=target&&target.uri!==before.uri&&after.next?.uri===target.uri&&
        (!target.uid||!after.next.uid||target.uid===after.next.uid);
      if(after.restricted||nativeButton?.disabled||nativeButton?.getAttribute('aria-disabled')==='true'){
        throw new Error(orbitText('O Spotify não permite avançar nesta reprodução.'));
      }
      if(after.uri===before.uri&&after.context===before.context){
        if(sameNext&&target.provider!=='queue'&&typeof player.playUri==='function'){
          // Pick the exact queue entry after a no-op instead of sending a second relative skip.
          if(/^spotify:(playlist|album):[a-z0-9]+$/i.test(after.context)&&target.uri.startsWith('spotify:track:')){
            await adapter.music.play(target,{uri:after.context});
          }else await player.playUri(target.uri);
          if(await waitForAdvance(before)){update();return true;}
        }else if(!after.next&&after.shuffle===false){
          const following=adapter.music.followingInCollection(after.uri,after.context);
          if(following){
            await adapter.music.play(following.item,{uri:following.source});
            if(await waitForAdvance(before)){update();return true;}
          }
        }
        if(lifetime.signal.aborted)return false;
      }
      throw new Error(after.repeat===2&&!target?
        orbitText('O Spotify está repetindo esta faixa e não indicou uma próxima. Escolha outra música ou mude a repetição nas configurações.'):
        orbitText('O Spotify manteve a faixa atual. Abra uma playlist ou confira se há uma próxima música na fila.'));
    }finally{advancing=false;}
  }
  /* ── Intercept the Spotify <audio> element to wire in the ORBIT EQ ─────────
     The EQ operates on the actual audio output via Web Audio API.
     We find the audio element Spotify uses and pass it through OrbitEQ.intercept.
     This makes the EQ produce a real audible difference, not just visuals. */
  function findSpotifyAudioElement(){
    // Spicetify's audio element is the main one playing media.
    const audios=[...document.querySelectorAll('audio[src],video[src]')].filter(el=>el.duration>0||el.readyState>=2);
    if(audios.length)return audios[0];
    // Fallback: any <audio> tag.
    const all=document.querySelectorAll('audio');
    return all.length===1?all[0]:null;
  }
  function ensureEQInterceptor(){
    if(eqInterceptor)return eqInterceptor;
    const el=findSpotifyAudioElement();
    if(!el)return null;
    eqInterceptor=OrbitEQ.intercept(el);
    if(eqInterceptor){
      eqInterceptor.update(eqConfig,eqOriginal,eqMatch);
      // Start a metering loop for volume matching.
      clearInterval(eqMeterTimer);
      eqMeterTimer=setInterval(()=>eqInterceptor?.meter(),180);
    }
    return eqInterceptor;
  }
  // Try to intercept once audio is playing.
  function tryInterceptOnPlay(){
    if(eqInterceptor)return;
    const el=findSpotifyAudioElement();
    if(!el)return;
    // Listen for the first play event to build the graph.
    const once=()=>{ensureEQInterceptor();el.removeEventListener('play',once);};
    if(!el.paused)ensureEQInterceptor();
    else el.addEventListener('play',once,{once:true});
  }

  const adapter={getState:snapshot,getSummary:type=>tracker.summary(type),getLastSummary:()=>lastSummary,sessionActive:()=>tracker.active,
    equalizer:{
      quality(value){eqInterceptor?.quality(value);},
      update(config,bypass,matchVolume){eqConfig=config;eqOriginal=bypass;eqMatch=matchVolume;if(!eqInterceptor)tryInterceptOnPlay();eqInterceptor?.update(config,bypass,matchVolume);},
      spectrum(){eqInterceptor?.resume();return eqInterceptor?.spectrum()||null;},
      headroom:()=>eqInterceptor?eqInterceptor.headroom():null
    },
    startSession(){tracker.start();tracker.sample(snapshot());persist(true);syncEvents();update();},
    async endSession(type){tracker.sample(snapshot());lastSummary=tracker.finish(type);persist(true);await Spicetify.Player.pause();syncEvents();update();return lastSummary;},
    markSnippet(id,position){tracker.mark(id,position);persist(true);},getMark:id=>tracker.tracks.get(id)?.mark??null,
    listening,
    audioAnalysis:uri=>Spicetify.getAudioData?.(uri),
    coverPalette(track){
      const uri=/^spotify:album:[a-z0-9]+$/i.test(track.albumId||'')?track.albumId:track.uri;
      return /^spotify:(album|track):[a-z0-9]+$/i.test(uri||'')?Spicetify.colorExtractor?.(uri):null;
    },
    subscribe(fn){subscribers.add(fn);syncEvents();return()=>{subscribers.delete(fn);syncEvents();};},
    toggle:()=>Spicetify.Player.togglePlay(),play:()=>Spicetify.Player.play(),pause:()=>Spicetify.Player.pause(),next:nextTrack,back:()=>Spicetify.Player.back(),
    setShuffle:value=>playerSetting('setShuffle',value),setRepeat:value=>playerSetting('setRepeat',value),setVolume:value=>playerSetting('setVolume',C.clamp(value,0,1,1)),
    openNative(item,query=''){const path=query?'/search/'+encodeURIComponent(query):OrbitMusic.spotifyPath(item?.uri)||'/';if(!Spicetify.Platform?.History?.push)throw new Error(orbitText('Feche o ORBIT para acessar o Spotify.'));Spicetify.Platform.History.push(path);close();},
    readSpotifySettings,writeSpotifySetting,
    openNativeSettings(){
      const history=Spicetify.Platform?.History;
      if(!history?.push)throw new Error(orbitText('Abra as configurações pelo menu de perfil do Spotify.'));
      history.push('/preferences');close();
    },
    getLyrics:getSpotifyLyrics,
    openNativeLyrics(){
      const control = document.querySelector('button[data-testid="lyrics-button"]');
      if (control && !control.disabled && control.getAttribute('aria-disabled') !== 'true') {
        const pressed = control.getAttribute('aria-pressed') === 'true';
        close();
        if (!pressed) control.click();
        return;
      }
      const history = Spicetify.Platform?.History;
      if (history?.push) { close(); history.push('/lyrics'); return; }
      throw new Error(orbitText('O botão de letras do Spotify está indisponível para esta faixa.'));
    },
    seek(ms){tracker.sample(snapshot());tracker.prev=null;listening.resetSample();return Spicetify.Player.seek(Math.max(0,ms));},
    async playItem(track,signal){if(!/^spotify:(track|local):/.test(track.uri||''))throw new Error(orbitText('Esta faixa não pode ser aberta pelo player.'));if(signal.aborted)return;if(snapshot().id===track.id)return;
      await Spicetify.Player.playUri(track.uri);if(signal.aborted)return;
      if(snapshot().id===track.id)return;
      await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>done(new Error(orbitText('O Spotify demorou para abrir a faixa.'))),10000);const check=()=>{if(snapshot().id===track.id)done();};const aborted=()=>done(new DOMException(orbitText('Cancelado'),'AbortError'));function done(error){clearTimeout(timeout);Spicetify.Player.removeEventListener('songchange',check);signal.removeEventListener('abort',aborted);error?reject(error):resolve();}Spicetify.Player.addEventListener('songchange',check);signal.addEventListener('abort',aborted,{once:true});check();});
    }
  };
  function removeSurface(){if(surface){if(surface.open&&typeof surface.close==='function')surface.close();surface.remove();surface=null;}}
  function disposeView(){
    const current=view;
    view=null;host=null;current?.destroy();
  }
  function close(force=false){
    visible=false;
    if(!force&&view?.floating()){
      view.setVisible(false);host.remove();
    }else disposeView();
    removeSurface();
    if(button)button.active=false;
    persist(true);
    if(previousFocus?.isConnected)previousFocus.focus();
  }
  function attachSurface(){
    // Browser top layer covers Spotify web menus too. The native caption area stays usable.
    const dialog=document.createElement('dialog');
    if(typeof dialog.showModal!=='function'){document.body.append(host);return;}
    surface=dialog;dialog.id='orbit-extension-layer';
    dialog.style.cssText='position:fixed;inset:0;margin:0;padding:0;border:0;width:100vw;height:100vh;max-width:none;max-height:none;background:#090909;color:#f5f5f5;overflow:hidden;';
    dialog.append(host);document.body.append(dialog);
    dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
    try{dialog.showModal();}
    catch{dialog.remove();surface=null;document.body.append(host);}
  }
  function open(){
    if(visible){close();return;}
    previousFocus=document.activeElement;
    if(!tracker.active&&!lastSummary)adapter.startSession();
    if(!host){host=document.createElement('div');host.id='orbit-extension-root';}
    attachSurface();visible=true;
    try{
      if(view)view.setVisible(true);
      else view=OrbitUI.mount(host,ORBIT_CSS,adapter,{
        onClose:()=>close(),
        onWindowMode(minimized){
          if(!surface||typeof surface.show!=='function')return;
          if(surface.open)surface.close();
          surface.style.pointerEvents=minimized?'none':'';
          surface.style.background=minimized?'transparent':'#090909';
          if(minimized)surface.show();else surface.showModal();
        },
        installKey:ORBIT_INSTALL_KEY,audioKey:ORBIT_AUDIO_KEY,
        nativeFrame:/Win/i.test(navigator.platform||navigator.userAgent),
        onFloatChange(active){if(!active&&!visible&&view)disposeView();}
      });
      if(button)button.active=true;
    }catch(error){
      host?.remove();close(true);
      Spicetify.showNotification?.(orbitText('ORBIT não conseguiu abrir nesta versão do Spotify.'),true);
      console.error('[ORBIT] initialization failed',error);
    }
  }
  function init(){const s=window.Spicetify;if(!document.body||!s?.Player?.addEventListener||!s?.Playbar?.Button){if(++attempts<120)readyTimer=setTimeout(init,250);else console.warn(orbitText('[ORBIT] Spicetify não ficou pronto em 30 segundos.'));return;}adapter.music=OrbitMusic.createSpotify(s);button=new s.Playbar.Button(orbitText('Abrir ORBIT'),'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',open);syncEvents();if(tracker.active)tracker.sample(snapshot());document.addEventListener('keydown',event=>{if(event.altKey&&event.shiftKey&&event.code==='KeyO'&&!event.repeat){event.preventDefault();open();}},{signal:lifetime.signal});window.addEventListener('pagehide',()=>persist(true),{signal:lifetime.signal});if(C.normalizeSettings(C.safeRead(C.KEY,null)).openOnStartup)open();}
  window.__orbitExtension={open,close,destroy(){close(true);listening.save();OrbitActivity.flush();OrbitActivity.enabled=false;closed=true;adapter.music?.dispose();clearTimeout(readyTimer);button?.deregister();if(attached)events.forEach(e=>Spicetify.Player.removeEventListener(e,update));subscribers.clear();lifetime.abort();delete window.__orbitExtension;}};init();
})();

})();
