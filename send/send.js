(() => {
  'use strict';

  const maxStops = 5;
  const maxMessageBytes = 1124;

  function takeCode() {
    const fragment = location.hash;
    if (!fragment) return null;
    const canPlan = location.search === '?stops=' + maxStops;
    try {
      history.replaceState(null, '', location.pathname);
      const match = /^#1\.([\w-]{32})\.([\w-]{42}[AEIMQUYcgkosw048])$/.exec(fragment);
      if (!match) return null;
      const raw = atob(match[2].replace(/-/g, '+').replace(/_/g, '/') + '=');
      return { write: match[1], raw: Uint8Array.from(raw, c => c.charCodeAt(0)), canPlan };
    } catch {
      return null;
    }
  }

  let session = takeCode();
  const endpoint = 'https://bsgagpbhbpomrntfirvz.supabase.co/functions/v1/horizon-transfer';
  const copy = {
    title: ['Send to car', 'Kirim ke mobil'],
    missing: ['Scan the QR code in your car', 'Pindai kode QR di mobil'],
    how: [
      'In Horizon 0.26.0 or later, open Navigation on the car screen. Tap From phone, then Show code. Scan it with this phone.',
      'Di Horizon 0.26.0 atau yang lebih baru, buka Navigasi di layar mobil. Ketuk Dari ponsel lalu Tampilkan kode. Pindai dengan ponsel ini.'
    ],
    checking: ['Checking the QR code…', 'Memeriksa kode QR…'],
    left: ['Time left', 'Sisa waktu'],
    unsupported: ['Open in your browser', 'Buka di browser'],
    browser: [
      'Scan a new code and open it in a recent version of Safari or Chrome.',
      'Pindai kode baru dan buka di Safari atau Chrome versi terbaru.'
    ],
    expired: ['This code has expired', 'Kode ini sudah kedaluwarsa'],
    rescan: ['Scan a new QR code on the car screen.', 'Pindai kode QR baru di layar mobil.'],
    disconnected: ['Couldn’t connect to Horizon', 'Gagal terhubung ke Horizon'],
    network: ['Check your connection and try again.', 'Periksa koneksi Anda dan coba lagi.'],
    busy: ['Horizon is busy. Try again shortly.', 'Horizon sedang sibuk. Coba lagi sebentar.'],
    offline: ['The service is unavailable. Try again later.', 'Layanan belum tersedia. Coba lagi nanti.'],
    retry: ['Try again', 'Coba lagi'],
    label: ['Destination', 'Tujuan'],
    placeholder: ['Place or address', 'Nama tempat atau alamat'],
    clear: ['Clear destination', 'Hapus tujuan'],
    tip: ['Or paste coordinates like -6.1754, 106.8272', 'Atau tempel koordinat seperti -6.1754, 106.8272'],
    sharing: [
      'When you search, Horizon on Supabase shares only your search text with Geoapify.',
      'Saat Anda mencari, Horizon di Supabase hanya meneruskan teks pencarian ke Geoapify.'
    ],
    search: ['Search online', 'Cari online'],
    searching: ['Searching…', 'Mencari…'],
    choose: ['Choose a place', 'Pilih tempat'],
    change: ['Change destination', 'Ganti tujuan'],
    planTip: [
      'Choose a place or enter coordinates to send up to 5 stops.',
      'Pilih tempat atau masukkan koordinat untuk mengirim hingga 5 tujuan.'
    ],
    more: ['Add another stop', 'Tambah tujuan lain'],
    next: ['Stop # of 5', 'Tujuan ke-# dari 5'],
    add: ['Add stop', 'Tambahkan tujuan'],
    cancel: ['Cancel new stop', 'Batalkan tujuan baru'],
    order: ['Stop order', 'Urutan tujuan'],
    up: ['Move stop # up', 'Naikkan tujuan ke-#'],
    down: ['Move stop # down', 'Turunkan tujuan ke-#'],
    remove: ['Remove stop #', 'Hapus tujuan ke-#'],
    duplicate: [
      'Consecutive stops must have different coordinates.',
      'Koordinat dua tujuan yang berurutan harus berbeda.'
    ],
    tooLarge: [
      'This list is too long to send. Use coordinates or choose a shorter place name.',
      'Daftar tujuan terlalu panjang. Gunakan koordinat atau pilih nama tempat yang lebih singkat.'
    ],
    noStop: [
      'No places found. Try another name or paste coordinates.',
      'Tempat tidak ditemukan. Coba nama lain atau tempel koordinat.'
    ],
    stopSearchFailed: [
      'Search is unavailable. Try again or paste coordinates.',
      'Pencarian belum tersedia. Coba lagi atau tempel koordinat.'
    ],
    noPlaces: [
      'No places found. Try another name or send the text to your car.',
      'Tempat tidak ditemukan. Coba nama lain atau kirim teks ke mobil.'
    ],
    limit: ['You’ve used all 5 searches for this code.', 'Anda sudah memakai 5 kali pencarian untuk kode ini.'],
    searchFailed: [
      'Search is unavailable. Try again or send the text to your car.',
      'Pencarian belum tersedia. Coba lagi atau kirim teks ke mobil.'
    ],
    tooLong: ['Use up to 120 characters.', 'Gunakan maksimal 120 karakter.'],
    invalid: ['Use plain text without links.', 'Gunakan teks biasa tanpa tautan.'],
    invalidPair: [
      'Use latitude from -90 to 90 and longitude from -180 to 180, like -6.1754, 106.8272.',
      'Masukkan lintang antara -90 dan 90 serta bujur antara -180 dan 180, seperti -6.1754, 106.8272.'
    ],
    textHint: [
      'Or send the text and look it up on the car screen.',
      'Anda juga bisa mengirim teks lalu mencari tempatnya di layar mobil.'
    ],
    pointHint: ['Send these coordinates without an online search.', 'Kirim koordinat ini tanpa pencarian online.'],
    placeHint: ['Check the location before sending.', 'Periksa lokasi sebelum mengirim.'],
    orderHint: ['Check the order before sending.', 'Periksa urutan tujuan sebelum mengirim.'],
    sendText: ['Send text to car', 'Kirim teks ke mobil'],
    sendPoint: ['Send coordinates', 'Kirim koordinat'],
    sendStops: ['Send # stops', 'Kirim # tujuan'],
    sending: ['Sending…', 'Mengirim…'],
    sent: ['Destination sent', 'Tujuan terkirim'],
    sentStops: ['Stops sent', 'Daftar tujuan terkirim'],
    reviewStops: [
      'Check the stops on the car screen. Guidance starts only when you confirm there.',
      'Periksa daftar tujuan di layar mobil. Panduan dimulai setelah Anda mengonfirmasi di sana.'
    ],
    review: [
      'Check the destination on the car screen. Guidance starts only when you confirm there.',
      'Periksa tujuan di layar mobil. Panduan dimulai setelah Anda mengonfirmasi di sana.'
    ],
    unknown: ['Check the car screen', 'Periksa layar mobil'],
    uncertain: [
      'We couldn’t confirm delivery. If the destination didn’t arrive, scan a new code.',
      'Pengiriman belum bisa dipastikan. Jika tujuan belum diterima, pindai kode baru.'
    ],
    keepPrivate: [
      'Keep your QR code private. Anyone with a copy can send a destination.',
      'Jaga kerahasiaan kode QR. Siapa pun yang memiliki salinannya bisa mengirim tujuan.'
    ],
    encrypted: [
      'Your phone encrypts the destination for your car. Anyone with this QR code can send one.',
      'Ponsel mengenkripsi tujuan untuk mobil Anda. Siapa pun yang memiliki kode QR ini bisa mengirim satu tujuan.'
    ],
    encryptedStops: [
      'Your phone encrypts what you send to your car. Anyone with this QR code can send destinations.',
      'Ponsel mengenkripsi pesan untuk mobil Anda. Siapa pun yang memiliki kode QR ini bisa mengirim tujuan.'
    ],
    handling: ['What happens to my destination?', 'Bagaimana tujuan saya diproses?'],
    transfer: [
      'GitHub Pages hosts this page. Your phone keeps the key out of requests to Supabase. Supabase accepts one encrypted message for 2 minutes 30 seconds. The car has up to 3 minutes from code creation to retrieve it.',
      'GitHub Pages menyediakan halaman ini. Ponsel tidak mengirim kunci ke Supabase. Supabase menerima satu pesan terenkripsi selama 2 menit 30 detik. Perangkat di mobil dapat mengambilnya hingga 3 menit sejak kode dibuat.'
    ],
    retention: [
      'Supabase clears the message when the car closes the session and checks for expired records every minute. Online searches send your search text to Geoapify via Supabase. Sending text or coordinates directly skips that search.',
      'Supabase menghapus pesan saat menerima permintaan penutupan sesi dari mobil dan memeriksa data kedaluwarsa setiap menit. Pencarian online mengirim teks ke Geoapify melalui Supabase. Anda juga bisa mengirim teks atau koordinat langsung tanpa pencarian.'
    ],
    privacy: ['Privacy policy', 'Kebijakan privasi']
  };

  function textError(value) {
    if (value.trim().length > 120) return 'tooLong';
    if (/[\p{Cc}\p{Cs}\p{Bidi_Control}\p{Zl}\p{Zp}]/u.test(value)) return 'invalid';
    if (/(?:[a-z][\w+.-]*:|\/\/|www\.)\S|[\p{L}\d-]+\.(?:\p{L}{2,}|xn--[\w-]+)(?:[/:?#\s]|$)/iu.test(value)) return 'invalid';
    return '';
  }

  function validPoint(lat, lon) {
    return Number.isFinite(lat) && Math.abs(lat) <= 90 && Number.isFinite(lon) && Math.abs(lon) <= 180;
  }

  function coordinates(text) {
    const pair = /^([+-]?\d+(?:\.\d+)?)\s*,\s*([+-]?\d+(?:\.\d+)?)$/.exec(text);
    return pair && { lat: Number(pair[1]), lon: Number(pair[2]) };
  }

  function parseInput(value) {
    const error = textError(value);
    if (error) return { error };
    const q = value.trim();
    if (!q) return {};
    const pair = coordinates(q);
    if (pair) {
      return validPoint(pair.lat, pair.lon) ? { point: { name: q, ...pair } } : { error: 'invalidPair' };
    }
    const numeric = /^[\d+−.,;:/°'"′″ NSEW()\[\]-]+$/i.test(q);
    const incomplete = /^[+-]?\d+\.\d+\s*[,;]|[,;]\s*[+-]?\d+\.\d+$/.test(q);
    const nonFinite = /[,;]/.test(q) && /\b(?:NaN|Infinity)\b/i.test(q);
    if (incomplete || nonFinite || numeric && /[,;:]|\d\s+[+−-]?\d|\d\.\d/.test(q)) {
      return { error: 'invalidPair' };
    }
    return { point: { q } };
  }

  function readPlaces(features) {
    if (!Array.isArray(features)) throw new Error();
    const places = [];
    for (const feature of features.slice(0, 5)) {
      const value = feature?.properties?.name;
      const coords = feature?.geometry?.coordinates;
      if (typeof value !== 'string' || !value.trim() || textError(value) || !Array.isArray(coords)) continue;
      const [lon, lat] = coords;
      if (validPoint(lat, lon)) places.push({ name: value.trim(), lat, lon });
    }
    if (features.length && !places.length) throw new Error();
    return places;
  }

  async function encrypt({ write, key }, point) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const utf8 = new TextEncoder();
    const cipher = await crypto.subtle.encrypt({
      name: 'AES-GCM', iv, tagLength: 128,
      additionalData: utf8.encode('horizon-transfer-v1:' + write)
    }, key, utf8.encode(JSON.stringify(point)));
    return btoa(String.fromCharCode(...iv, ...new Uint8Array(cipher)))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  const notices = {
    missing: ['how', 'code'],
    checking: ['', 'loading'],
    unsupported: ['browser', 'alert'],
    expired: ['rescan', 'code'],
    disconnected: ['network', 'alert'],
    sent: ['review', 'checkmark'],
    sentStops: ['reviewStops', 'checkmark'],
    unknown: ['uncertain', 'alert']
  };
  const el = id => document.getElementById(id);
  const show = (id, visible) => el(id).toggleAttribute('hidden', !visible);
  const coords = point => point.lat.toFixed(5) + ', ' + point.lon.toFixed(5);
  let lang = /^(?:id|in)(?:-|$)/i.test(navigator.language) ? 1 : 0;
  const t = key => key ? copy[key][lang] : '';
  let phase = 'checking';
  let message = '';
  let draft = {};
  let selected = null;
  let stops = [];
  let pending = null;
  let deadline = 0;
  let clock;
  let searches = 0;
  let pause = null;

  function destination() {
    if (draft) return selected || draft.point;
    return stops.length === 1 ? stops[0] : { stops };
  }

  function localize(index) {
    lang = index;
    document.documentElement.lang = lang ? 'id' : 'en';
    document.title = t('title') + ' · Horizon';
    for (const node of document.querySelectorAll('[data-copy]')) node.textContent = t(node.dataset.copy);
    el('en').setAttribute('aria-pressed', String(!lang));
    el('id').setAttribute('aria-pressed', String(!!lang));
    el('policy').href = lang ? '../' : '../en/';
    el('destination').placeholder = t('placeholder');
    el('clear').setAttribute('aria-label', t('clear'));
    el('time').setAttribute('aria-label', t('left'));
    render();
  }

  function render() {
    const notice = notices[phase];
    show('notice', notice);
    show('editor', !notice);
    show('time', !notice);
    el('safety').textContent = t(notice ? 'keepPrivate' : session.canPlan ? 'encryptedStops' : 'encrypted');
    el('destination').disabled = !!notice || phase === 'sending';
    if (notice) {
      const [detail, icon] = notice;
      for (const id of ['code', 'loading', 'checkmark', 'alert']) show(id, id === icon);
      el('notice-title').textContent = t(phase);
      el('notice-detail').textContent = t(message || detail);
      show('retry', phase === 'disconnected');
      el('retry').disabled = !!pause;
      return;
    }

    const reviewing = !draft;
    const adding = !reviewing && stops.length > 0;
    const point = destination();
    const isPoint = !!point?.name;
    const hasResults = !!el('results').childElementCount;
    const full = searches >= 5 && phase !== 'searching';
    show('plan', reviewing);
    if (reviewing) renderStops();
    show('entry', !reviewing && !selected);
    show('preview', selected);
    show('plan-tip', session.canPlan && !adding && !isPoint);
    show('cancel', adding);
    show('add', adding);
    el('add').disabled = !adding || !isPoint || phase !== 'ready';
    show('more', session.canPlan && !adding && (reviewing || isPoint) && stops.length < maxStops);
    el('more').disabled = el('more').hidden || phase !== 'ready';
    el('label').textContent = adding ? t('next').replace('#', stops.length + 1) : t('label');
    show('clear', el('destination').value);
    el('clear').disabled = phase === 'sending';
    el('back').disabled = phase === 'sending';
    el('destination').setAttribute('aria-invalid', String(!!draft?.error));
    el('tip').classList.toggle('invalid', !!draft?.error);
    const tip = t(draft?.error || (isPoint ? '' : 'tip'));
    if (el('tip').textContent !== tip) el('tip').textContent = tip;
    show('online', !isPoint);
    show('sharing', !hasResults && !full);
    show('search', !hasResults && !full);
    show('limit', full && !hasResults);
    show('choices', hasResults);
    el('search-label').textContent = t(phase === 'searching' ? 'searching' : 'search');
    el('search').disabled = !point?.q || phase !== 'ready' || pause?.op === 'search' || full;
    const busy = pause && (pause.op === 'send' || !reviewing && !isPoint);
    const problem = t(message || (busy ? 'busy' : ''));
    if (el('problem').textContent !== problem) el('problem').textContent = problem;
    show('delivery', !adding);
    const [hint, send] = stops.length > 1 ? ['orderHint', 'sendStops']
      : selected || reviewing ? ['placeHint', 'title']
      : isPoint ? ['pointHint', 'sendPoint'] : ['textHint', 'sendText'];
    el('explanation').textContent = t(hint);
    el('send-label').textContent = t(phase === 'sending' ? 'sending' : send).replace('#', stops.length);
    el('send').classList.toggle('primary', isPoint || reviewing);
    el('send').disabled = adding || !point || phase !== 'ready' || pause?.op === 'send';
  }

  function renderStops() {
    const list = el('stops');
    list.replaceChildren();
    stops.forEach((place, index) => {
      const row = el('stop').content.firstElementChild.cloneNode(true);
      row.querySelector('.number').textContent = index + 1;
      row.querySelector('strong').textContent = place.name;
      const pair = coordinates(place.name);
      if (!pair || pair.lat !== place.lat || pair.lon !== place.lon) row.querySelector('p').textContent = coords(place);
      for (const button of row.querySelectorAll('button')) {
        const action = button.dataset.action;
        const target = index + { up: -1, down: 1, remove: 0 }[action];
        button.setAttribute('aria-label', t(action).replace('#', index + 1) + ', ' + place.name);
        button.disabled = phase !== 'ready' || target < 0 || target >= stops.length;
        button.addEventListener('click', () => {
          const next = stops.slice();
          next.splice(index, 1);
          if (action !== 'remove') next.splice(target, 0, place);
          review(next, target);
        });
      }
      list.append(row);
    });
  }

  function review(next, index) {
    const duplicate = next.some((p, i) => i > 0 && p.lat === next[i - 1].lat && p.lon === next[i - 1].lon);
    const bytes = new TextEncoder().encode(JSON.stringify({ stops: next })).length;
    if (duplicate || bytes > maxMessageBytes) {
      message = duplicate ? 'duplicate' : 'tooLarge';
      render();
      el('problem').focus();
      return;
    }
    cancelRequest();
    phase = 'ready';
    stops = next;
    el('destination').value = '';
    resetDestination();
    if (stops.length) draft = null;
    render();
    if (!stops.length) el('destination').focus();
    else if (index === undefined) el('order').focus();
    else el('stops').children[Math.min(index, stops.length - 1)].querySelector('.location').focus();
  }

  function listPlaces(places) {
    for (const place of places) {
      const button = document.createElement('button');
      button.type = 'button';
      const name = document.createElement('span');
      name.dir = 'auto';
      name.textContent = place.name;
      const detail = document.createElement('small');
      detail.textContent = coords(place);
      button.append(name, detail);
      button.addEventListener('click', () => {
        if (phase !== 'ready') return;
        selected = place;
        message = '';
        el('place').textContent = place.name;
        el('position').textContent = coords(place);
        render();
        el('place').focus();
      });
      el('results').append(button);
    }
  }

  function cancelRequest() {
    pending?.abort();
    pending = null;
  }

  function resetDestination() {
    selected = null;
    el('place').textContent = '';
    el('position').textContent = '';
    el('results').replaceChildren();
    el('stops').replaceChildren();
    draft = parseInput(el('destination').value);
    message = '';
  }

  function edit() {
    if (phase !== 'ready' && phase !== 'searching') return;
    cancelRequest();
    phase = 'ready';
    resetDestination();
    render();
  }

  function finish(state) {
    cancelRequest();
    clearInterval(clock);
    session = null;
    stops = [];
    pause = null;
    phase = state;
    el('destination').value = '';
    resetDestination();
    render();
    el('notice-title').focus();
  }

  function tick() {
    const remaining = Math.ceil((deadline - Date.now()) / 1000);
    if (remaining <= 0) {
      finish(phase === 'sending' ? 'unknown' : 'expired');
      return false;
    }
    el('remaining').textContent = Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2, '0');
    el('time').classList.toggle('urgent', remaining <= 30);
    if (pause && Date.now() >= pause.until) {
      pause = null;
      if (message === 'busy') message = '';
      render();
    }
    return true;
  }

  function fail(op, response) {
    const status = response?.status;
    if (status === 410) return finish('expired');
    if (op === 'send' && ![400, 413, 429].includes(status)) return finish('unknown');
    phase = op === 'check' ? 'disconnected' : 'ready';
    if (status === 429) {
      const seconds = Number(response.headers.get('Retry-After')) || 60;
      pause = { op, until: Date.now() + Math.max(1, seconds) * 1000 };
      message = 'busy';
    } else if (status === 400 || status === 413) {
      if (op === 'check') return finish('missing');
      message = op === 'send' && status === 413 && stops.length > 1 ? 'tooLarge' : 'invalid';
    } else if (status === 503) {
      message = 'offline';
    } else {
      message = op === 'search' ? (stops.length ? 'stopSearchFailed' : 'searchFailed') : 'network';
    }
    render();
  }

  function receive(op, data, started) {
    if (op === 'send') {
      const success = stops.length > 1 ? 'sentStops' : 'sent';
      return finish(data?.state === 'sent' ? success : 'unknown');
    }
    if (op === 'check') {
      if (data?.state !== 'waiting' || !Number.isInteger(data.ttl) || data.ttl > 180) throw new Error();
      deadline = Math.min(deadline, started + data.ttl * 1000);
      if (!tick()) return;
    } else {
      const places = readPlaces(data?.features);
      listPlaces(places);
      if (!places.length) message = stops.length ? 'noStop' : 'noPlaces';
    }
    phase = 'ready';
    render();
    if (el('results').childElementCount) el('choose').focus();
  }

  async function request(op) {
    if (pending || !session || pause?.op === op || !tick()) return;
    const point = destination();
    if (op !== 'check' && (phase !== 'ready' || !point)) return;
    if (op === 'send' && stops.length && draft) return;
    if (op === 'search' && (!point.q || searches >= 5)) return;
    phase = { check: 'checking', search: 'searching', send: 'sending' }[op];
    message = '';
    render();

    const controller = new AbortController();
    pending = controller;
    const started = Date.now();
    const timeout = setTimeout(() => controller.abort(), 12000);
    const body = { op, write: session.write };
    try {
      if (op === 'send') {
        body.box = await encrypt(session, point);
        if (pending !== controller || !tick()) return;
      }
      if (op === 'search') {
        body.q = point.q;
        searches++;
      }
      const response = await fetch(endpoint, {
        method: 'POST', credentials: 'omit', redirect: 'error', cache: 'no-store',
        referrerPolicy: 'no-referrer', signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (pending !== controller) return;
      if (response.status !== 200) return fail(op, response);
      const data = await response.json();
      if (pending === controller && tick()) receive(op, data, started);
    } catch {
      if (pending !== controller) return;
      if (op === 'send' && !body.box) return finish('unsupported');
      fail(op);
    } finally {
      clearTimeout(timeout);
      if (pending === controller) pending = null;
    }
  }

  async function start() {
    if (!session) return finish('missing');
    phase = 'checking';
    searches = 0;
    deadline = Date.now() + 180000;
    render();
    const code = session;
    try {
      code.key = await crypto.subtle.importKey('raw', code.raw, 'AES-GCM', false, ['encrypt']);
    } catch {
      if (code === session) finish('unsupported');
      return;
    } finally {
      code.raw.fill(0);
      delete code.raw;
    }
    if (code !== session) return;
    clock = setInterval(tick, 1000);
    request('check');
  }

  document.addEventListener('DOMContentLoaded', () => {
    localize(lang);
    el('en').addEventListener('click', () => localize(0));
    el('id').addEventListener('click', () => localize(1));
    el('destination').addEventListener('input', edit);
    el('clear').addEventListener('click', () => {
      el('destination').value = '';
      edit();
      el('destination').focus();
    });
    el('back').addEventListener('click', () => {
      selected = null;
      message = '';
      render();
      el('choose').focus();
    });
    el('more').addEventListener('click', () => {
      if (draft) stops = [destination()];
      el('destination').value = '';
      resetDestination();
      render();
      el('destination').focus();
    });
    el('add').addEventListener('click', () => review([...stops, destination()]));
    el('cancel').addEventListener('click', () => review(stops));
    el('retry').addEventListener('click', () => request('check'));
    el('search').addEventListener('click', () => request('search'));
    el('send').addEventListener('click', () => request('send'));
    window.addEventListener('pagehide', () => {
      if (session) finish(phase === 'sending' ? 'unknown' : 'expired');
    });
    window.addEventListener('hashchange', () => {
      const code = takeCode();
      finish('expired');
      session = code;
      start();
    });
    start();
  });
})();
