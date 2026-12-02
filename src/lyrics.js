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
