/* 우리들의 어린이집 — 단일 전역 오디오 컨트롤러 (v3.0.0)
 * 동화·동요·자장가 재생을 하나의 <audio id="globalAudio">로 통합 관리한다.
 *  - 재생 모드 상태 머신: repeatMode = 'off' | 'one' | 'all'
 *  - 이전/다음 곡 이동, 진행 시각, 언어(ko/en)별 오디오 매핑(영어 음원 없으면 한국어 원곡 폴백)
 *  - 슬립 타이머(끄기/15/30/60분, 남은 시간, 종료 시 1.8초 볼륨 페이드아웃 후 일시정지)
 *  - 화면(목록·허브·놀이방)과 무관하게 재생이 이어지도록 전역 상태 유지
 */
(function () {
  'use strict';

  var audio = document.getElementById('globalAudio');
  var DATA = window.KIDS_DATA || {};

  function getQueue(corner) {
    if (corner === 'story') return DATA.stories || [];
    return (DATA.lists && DATA.lists[corner]) || [];
  }
  function kindOf(corner) { return corner === 'story' ? 'story' : 'song'; }

  /* 영어 모드: audio.en 이 audio.ko 와 다르면 영어 전용 음원, 같으면 한국어 원곡 폴백 */
  function resolveAudio(item, lang) {
    var a = (item && item.audio) || {};
    if (lang === 'en') {
      if (a.en && a.en !== a.ko) return { src: a.en, fallback: false };
      return { src: a.ko, fallback: true };
    }
    return { src: a.ko, fallback: false };
  }

  var state = {
    corner: null,      // 'story' | 'safetySong' | 'funSong' | 'lullaby'
    kind: null,        // 'story' | 'song'
    index: 0,
    total: 0,
    track: null,
    lang: 'ko',
    src: '',
    fallback: false,
    playing: false,
    ended: false,
    duration: 0,
    currentTime: 0,
    repeatMode: 'off', // off | one | all
    sleepMinutes: 0,
    sleepRemaining: 0,
    sleepEndsAt: 0,
    fading: false
  };

  try {
    var savedRepeat = localStorage.getItem('kids.v3.repeatMode');
    if (savedRepeat === 'off' || savedRepeat === 'one' || savedRepeat === 'all') state.repeatMode = savedRepeat;
  } catch (e) {}

  var listeners = {};
  function on(evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); }
  function emit(evt, detail) {
    var arr = listeners[evt];
    if (!arr) return;
    arr.slice().forEach(function (fn) { try { fn(detail, api); } catch (e) {} });
  }

  function snapshot() {
    return {
      corner: state.corner,
      kind: state.kind,
      index: state.index,
      total: state.total,
      track: state.track,
      lang: state.lang,
      src: state.src,
      fallback: state.fallback,
      playing: state.playing,
      ended: state.ended,
      duration: (audio && isFinite(audio.duration) && audio.duration > 0) ? audio.duration : state.duration,
      currentTime: audio ? (audio.currentTime || 0) : 0,
      repeatMode: state.repeatMode,
      sleepMinutes: state.sleepMinutes,
      sleepRemaining: state.sleepRemaining,
      fading: state.fading,
      hasTrack: !!state.track
    };
  }

  /* ---------------- 트랙 로드 ---------------- */
  var pendingResume = null; // { time, playing } — 언어 전환/폴백 후 이어 듣기

  function loadQueue(corner, index, opts) {
    opts = opts || {};
    var q = getQueue(corner);
    if (!q.length) return null;
    index = Math.max(0, Math.min(q.length - 1, index));
    var item = q[index];

    cancelFade();
    pendingResume = null;
    state.corner = corner;
    state.kind = kindOf(corner);
    state.index = index;
    state.total = q.length;
    state.track = item;
    var res = resolveAudio(item, state.lang);
    state.src = res.src;
    state.fallback = res.fallback;
    state.ended = false;
    state.currentTime = 0;
    state.duration = 0;

    try { audio.pause(); } catch (e) {}
    try { audio.volume = 1; } catch (e) {}
    audio.src = res.src;
    try { audio.load(); } catch (e) {}
    try { audio.currentTime = 0; } catch (e) {}

    emit('trackchange', snapshot());
    if (opts.autoplay !== false) play();
    return snapshot();
  }

  function play() {
    if (!state.track) return;
    var atEnd = isFinite(audio.duration) && audio.duration > 0 && audio.currentTime >= audio.duration - 0.25;
    if (state.ended || audio.ended || atEnd) {
      try { audio.currentTime = 0; } catch (e) {}
      state.ended = false;
    }
    var p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () { emit('blocked', snapshot()); });
    }
  }

  function pause() {
    try { audio.pause(); } catch (e) {}
  }

  function toggle() {
    if (!state.track) return;
    if (audio.paused || audio.ended) play();
    else pause();
  }

  function canNext() { return !!state.track && (state.index < state.total - 1 || state.repeatMode === 'all'); }
  function canPrev() { return !!state.track && (state.index > 0 || state.repeatMode === 'all'); }

  function next(auto) {
    if (!state.track) return false;
    if (state.index < state.total - 1) {
      loadQueue(state.corner, state.index + 1, { autoplay: true });
      return true;
    }
    if (state.repeatMode === 'all') {
      loadQueue(state.corner, 0, { autoplay: true });
      return true;
    }
    if (!auto) emit('boundary', { side: 'next' });
    return false;
  }

  function prev() {
    if (!state.track) return false;
    if (state.index > 0) {
      loadQueue(state.corner, state.index - 1, { autoplay: true });
      return true;
    }
    if (state.repeatMode === 'all') {
      loadQueue(state.corner, state.total - 1, { autoplay: true });
      return true;
    }
    emit('boundary', { side: 'prev' });
    return false;
  }

  function seek(sec) {
    if (!isFinite(sec)) return;
    try {
      if (audio.readyState >= 1) audio.currentTime = sec;
      else pendingResume = { time: sec, playing: !audio.paused };
    } catch (e) {}
  }

  function setLang(lang) {
    if (lang !== 'ko' && lang !== 'en') lang = 'ko';
    if (state.lang === lang) return;
    state.lang = lang;
    if (state.track) {
      var res = resolveAudio(state.track, lang);
      var t = audio.currentTime || 0;
      var wasEnded = audio.ended || state.ended;
      var wasPlaying = !audio.paused && !audio.ended && !state.ended;
      state.src = res.src;
      state.fallback = res.fallback;
      state.ended = wasEnded;
      pendingResume = { time: wasEnded ? 0 : t, playing: wasPlaying };
      audio.src = res.src;
      try { audio.load(); } catch (e) {}
      emit('lang', snapshot());
      var snap = snapshot();
      snap.reason = 'lang';
      emit('trackchange', snap);
    } else {
      emit('lang', snapshot());
    }
  }

  /* ---------------- 재생 모드 상태 머신 ---------------- */
  var REPEAT_ORDER = ['off', 'one', 'all'];
  function setRepeatMode(mode) {
    if (REPEAT_ORDER.indexOf(mode) === -1) mode = 'off';
    state.repeatMode = mode;
    try { localStorage.setItem('kids.v3.repeatMode', mode); } catch (e) {}
    emit('repeatmode', snapshot());
  }
  function cycleRepeatMode() {
    var i = REPEAT_ORDER.indexOf(state.repeatMode);
    var nextMode = REPEAT_ORDER[(i + 1) % REPEAT_ORDER.length];
    setRepeatMode(nextMode);
    return nextMode;
  }

  /* ---------------- 슬립 타이머 ---------------- */
  var sleepTicker = null;
  var sleepRaf = 0;

  function cancelFade() {
    if (sleepRaf) { cancelAnimationFrame(sleepRaf); sleepRaf = 0; }
    if (state.fading) {
      state.fading = false;
      try { audio.volume = 1; } catch (e) {}
    }
  }

  function setSleepTimer(minutes) {
    minutes = Number(minutes) || 0;
    if (sleepTicker) { clearInterval(sleepTicker); sleepTicker = null; }
    cancelFade();
    if (minutes <= 0) {
      state.sleepMinutes = 0;
      state.sleepRemaining = 0;
      state.sleepEndsAt = 0;
      emit('sleep', snapshot());
      return;
    }
    state.sleepMinutes = minutes;
    state.sleepEndsAt = Date.now() + minutes * 60000;
    state.sleepRemaining = minutes * 60;
    sleepTicker = setInterval(sleepTick, 250);
    emit('sleep', snapshot());
  }

  function sleepTick() {
    if (!state.sleepEndsAt) return;
    var remain = Math.max(0, (state.sleepEndsAt - Date.now()) / 1000);
    state.sleepRemaining = remain;
    emit('sleeptick', snapshot());
    if (remain <= 0) {
      if (sleepTicker) { clearInterval(sleepTicker); sleepTicker = null; }
      state.sleepEndsAt = 0;
      fadeOutAndPause();
    }
  }

  function fadeOutAndPause() {
    if (state.fading) return;
    state.fading = true;
    var startVol = audio.volume;
    var dur = 1800;
    var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    emit('fade', snapshot());
    function step(now) {
      var k = Math.min(1, (now - t0) / dur);
      try { audio.volume = Math.max(0, startVol * (1 - k)); } catch (e) {}
      if (k < 1) { sleepRaf = requestAnimationFrame(step); return; }
      sleepRaf = 0;
      try { audio.pause(); } catch (e) {}
      try { audio.volume = 1; } catch (e) {}
      state.fading = false;
      state.sleepMinutes = 0;
      state.sleepRemaining = 0;
      emit('sleep', snapshot());
      emit('sleepdone', snapshot());
    }
    sleepRaf = requestAnimationFrame(step);
  }

  /* ---------------- <audio> 이벤트 ---------------- */
  audio.addEventListener('play', function () {
    state.playing = true;
    state.ended = false;
    emit('play', snapshot());
  });
  audio.addEventListener('pause', function () {
    state.playing = false;
    emit('pause', snapshot());
  });
  audio.addEventListener('timeupdate', function () {
    state.currentTime = audio.currentTime || 0;
    emit('timeupdate', snapshot());
  });
  audio.addEventListener('durationchange', function () {
    if (isFinite(audio.duration)) state.duration = audio.duration;
  });
  audio.addEventListener('loadedmetadata', function () {
    if (isFinite(audio.duration)) state.duration = audio.duration;
    if (pendingResume) {
      var pr = pendingResume;
      pendingResume = null;
      try {
        var maxT = Math.max(0, (audio.duration || pr.time + 1) - 0.05);
        audio.currentTime = Math.min(pr.time, maxT);
      } catch (e) {}
      if (pr.playing) play();
    }
    emit('meta', snapshot());
  });
  audio.addEventListener('ended', function () {
    state.playing = false;
    state.ended = true;
    state.currentTime = audio.currentTime || state.duration || 0;
    emit('ended', snapshot());
    if (state.repeatMode === 'one') {
      state.ended = false;
      try { audio.currentTime = 0; } catch (e) {}
      play();
      emit('loop', snapshot());
      return;
    }
    if (state.repeatMode === 'all' && state.track && state.total > 0) {
      var nextIdx = (state.index + 1) % state.total;
      loadQueue(state.corner, nextIdx, { autoplay: true });
      return;
    }
    emit('stopped', snapshot());
  });
  audio.addEventListener('error', function () {
    if (state.track && state.lang === 'en' && !state.fallback) {
      // 영어 전용 음원이 없거나 로드 실패 → 한국어 원곡으로 자동 폴백
      var item = state.track;
      var t = audio.currentTime || 0;
      state.fallback = true;
      state.src = (item.audio && item.audio.ko) || state.src;
      pendingResume = { time: t, playing: true };
      audio.src = state.src;
      try { audio.load(); } catch (e) {}
      emit('audiofallback', snapshot());
    } else {
      emit('audioerror', snapshot());
    }
  });

  var api = {
    on: on,
    getState: snapshot,
    loadQueue: loadQueue,
    play: play,
    pause: pause,
    toggle: toggle,
    next: next,
    prev: prev,
    canNext: canNext,
    canPrev: canPrev,
    seek: seek,
    setLang: setLang,
    setRepeatMode: setRepeatMode,
    cycleRepeatMode: cycleRepeatMode,
    setSleepTimer: setSleepTimer,
    audioEl: audio
  };
  window.KidsPlayer = api;
})();
