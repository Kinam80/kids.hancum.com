/* 우리들의 어린이집 — 앱 동작 v1.0.0 */
(function () {
  'use strict';

  var D = window.KIDS_DATA;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var views = {};
  $$('.view').forEach(function (v) { views[v.dataset.view] = v; });
  var currentView = 'gate';

  /* ---------------- 공용 유틸 ---------------- */
  var toastTimer = null;
  function showToast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' + s : '' + s);
  }

  /* ---------------- Web Audio: 문 두드림 & 딩동 ---------------- */
  var audioCtx = null;
  function getAudioCtx() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') {
        try { audioCtx.resume(); } catch (e) {}
      }
      return audioCtx;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { audioCtx = new AC(); } catch (e) { audioCtx = null; }
    return audioCtx;
  }

  function playKnock() {
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime + 0.02;
      [0, 0.22].forEach(function (offset, i) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(160, now + offset);
        o.frequency.exponentialRampToValueAtTime(70, now + offset + 0.12);
        g.gain.setValueAtTime(0.0001, now + offset);
        g.gain.exponentialRampToValueAtTime(i === 0 ? 0.5 : 0.4, now + offset + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.2);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now + offset);
        o.stop(now + offset + 0.24);
      });
    } catch (e) {}
  }

  function playChime() {
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime + 0.05;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        var t0 = now + i * 0.11;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.14, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t0);
        o.stop(t0 + 0.6);
      });
    } catch (e) {}
  }

  /* ---------------- 화면 전환 ---------------- */
  function pauseAllAudio() {
    $$('audio').forEach(function (a) {
      try { a.pause(); } catch (e) {}
    });
  }

  function goTo(name, param) {
    if (!views[name]) return;
    if (name === currentView && name !== 'intro' && !(name === 'song' && param !== songKey)) return;

    pauseAllAudio();
    if (currentView === 'intro') clearIntroTimers();

    if (views[currentView]) views[currentView].classList.remove('is-active');
    views[name].classList.add('is-active');
    views[name].scrollTop = 0;
    currentView = name;
    document.body.dataset.view = name;

    if (name === 'gate') resetGate();
    else if (name === 'intro') startIntro();
    else if (name === 'hub') { /* CSS 입장 애니메이션 */ }
    else if (name === 'story') enterStory();
    else if (name === 'song') enterSong(param || 'handwash');
    else if (name === 'lullaby') enterLullaby();
  }

  /* =========================================================
     1. 대문
     ========================================================= */
  var doorStage = $('#doorStage');
  var btnOpenDoor = $('#btnOpenDoor');
  var doorBusy = false;
  var doorTimers = [];

  function clearDoorTimers() {
    doorTimers.forEach(clearTimeout);
    doorTimers = [];
  }

  function resetGate() {
    clearDoorTimers();
    doorBusy = false;
    doorStage.classList.remove('is-open', 'is-knocking');
    btnOpenDoor.disabled = false;
    btnOpenDoor.classList.remove('is-pressed');
  }

  function openDoor() {
    if (doorBusy) return;
    doorBusy = true;
    btnOpenDoor.disabled = true;
    btnOpenDoor.classList.add('is-pressed');
    playKnock();
    doorStage.classList.remove('is-open');
    doorStage.classList.add('is-knocking');
    doorTimers.push(setTimeout(function () {
      doorStage.classList.remove('is-knocking');
      doorStage.classList.add('is-open');
      playChime();
      doorTimers.push(setTimeout(function () { goTo('intro'); }, 900));
    }, 430));
  }

  btnOpenDoor.addEventListener('click', openDoor);
  doorStage.addEventListener('click', openDoor);

  /* =========================================================
     2. 선생님 인사 (플립북)
     ========================================================= */
  var audioHello = $('#audioHello');
  var teacherFrames = $$('.teacher-frame');
  var introLine1 = $('#introLine1');
  var introLine2 = $('#introLine2');
  var flipTimer = null, autoHubTimer = null, fallbackTimer = null, line2Timer = null;
  var frameSeq = [0, 1, 2, 1, 2, 3, 2, 1, 2, 4, 2, 3, 1, 2, 4, 2, 3];
  var seqIdx = 0;

  function showTeacherFrame(i) {
    teacherFrames.forEach(function (f, idx) {
      f.classList.toggle('is-on', idx === i);
    });
  }

  function clearIntroTimers() {
    clearInterval(flipTimer); flipTimer = null;
    clearTimeout(autoHubTimer); autoHubTimer = null;
    clearTimeout(fallbackTimer); fallbackTimer = null;
    clearTimeout(line2Timer); line2Timer = null;
  }

  function startIntro() {
    clearIntroTimers();
    introLine1.classList.remove('show');
    introLine2.classList.remove('show');
    seqIdx = 0;
    showTeacherFrame(0);

    flipTimer = setInterval(function () {
      seqIdx = (seqIdx + 1) % frameSeq.length;
      showTeacherFrame(frameSeq[seqIdx]);
    }, 360);

    try { audioHello.currentTime = 0; } catch (e) {}

    requestAnimationFrame(function () { introLine1.classList.add('show'); });
    line2Timer = setTimeout(function () { introLine2.classList.add('show'); }, 950);

    var p = audioHello.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () {
        if (currentView === 'intro') {
          showToast('🔊 소리가 잠시 꺼져 있어요. "다시 듣기"를 눌러 주세요.');
        }
      });
    }

    fallbackTimer = setTimeout(function () {
      if (currentView === 'intro') finishIntro();
    }, 7600);
  }

  function finishIntro() {
    if (currentView !== 'intro') return;
    clearInterval(flipTimer); flipTimer = null;
    clearTimeout(fallbackTimer); fallbackTimer = null;
    clearTimeout(line2Timer); line2Timer = null;
    introLine1.classList.add('show');
    introLine2.classList.add('show');
    showTeacherFrame(3); // 양팔 벌려 환영하는 컷
    if (autoHubTimer) clearTimeout(autoHubTimer);
    autoHubTimer = setTimeout(function () {
      if (currentView === 'intro') goTo('hub');
    }, 1050);
  }

  audioHello.addEventListener('ended', function () {
    if (currentView === 'intro') finishIntro();
  });
  audioHello.addEventListener('timeupdate', function () {
    if (currentView === 'intro' && audioHello.currentTime > 1.15) {
      introLine2.classList.add('show');
    }
  });

  $('#btnReplayHello').addEventListener('click', function () { startIntro(); });
  $('#btnGoCorners').addEventListener('click', function () {
    clearIntroTimers();
    showTeacherFrame(3);
    goTo('hub');
  });

  /* =========================================================
     3. 허브 (4대 놀이 코너)
     ========================================================= */
  $('#btnHubHome').addEventListener('click', function () { goTo('gate'); });

  $$('.corner-card').forEach(function (card) {
    card.addEventListener('click', function () {
      var corner = card.dataset.corner;
      if (corner === 'story') goTo('story');
      else if (corner === 'lullaby') goTo('lullaby');
      else goTo('song', corner);
    });
  });

  $$('.btn-home[data-go="hub"]').forEach(function (b) {
    b.addEventListener('click', function () { goTo('hub'); });
  });

  /* =========================================================
     4. 안전동화
     ========================================================= */
  var story = D.story;
  var storyCuts = story.cuts;
  var audioStory = $('#audioStory');
  var storyImg = $('#storyImg');
  var storySubtitle = $('#storySubtitle');
  var storyPageCount = $('#storyPageCount');
  var storyPlayIcon = $('#storyPlayIcon');
  var storyPlayText = $('#storyPlayText');
  var storyDots = $('#storyDots');
  var storyCut = 0;
  var dotsBuilt = false;

  function buildStoryDots() {
    if (dotsBuilt) return;
    dotsBuilt = true;
    storyDots.innerHTML = '';
    storyCuts.forEach(function (cut, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', (i + 1) + '쪽');
      b.addEventListener('click', function () { jumpStoryToCut(i); });
      storyDots.appendChild(b);
    });
  }

  function renderStoryCut(idx, animate) {
    idx = Math.max(0, Math.min(storyCuts.length - 1, idx));
    storyCut = idx;
    var cut = storyCuts[idx];
    if (storyImg.getAttribute('src') !== cut.img) storyImg.src = cut.img;
    storyImg.alt = cut.alt;
    storySubtitle.innerHTML = cut.text;
    storyPageCount.textContent = (idx + 1) + ' / ' + storyCuts.length;
    $$('.dot', storyDots).forEach(function (d, i) {
      d.classList.toggle('is-active', i === idx);
      d.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });
    if (animate) {
      storyImg.classList.remove('is-flipping');
      void storyImg.offsetWidth;
      storyImg.classList.add('is-flipping');
      storySubtitle.classList.remove('is-pop');
      void storySubtitle.offsetWidth;
      storySubtitle.classList.add('is-pop');
    }
  }

  function updateStoryPlayUI() {
    var playing = !audioStory.paused && !audioStory.ended;
    storyPlayIcon.textContent = playing ? '⏸' : (audioStory.ended ? '🔁' : '▶');
    storyPlayText.textContent = playing ? '잠깐 멈춤' : (audioStory.ended ? '다시 듣기' : '이어 듣기');
  }

  function playStory() {
    var p = audioStory.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () {
        updateStoryPlayUI();
        showToast('🔊 소리를 켜 주세요! 재생 버튼을 눌러 주세요.');
      });
    }
  }

  function jumpStoryToCut(idx) {
    idx = Math.max(0, Math.min(storyCuts.length - 1, idx));
    renderStoryCut(idx, true);
    try { audioStory.currentTime = story.starts[idx] + 0.01; } catch (e) {}
    playStory();
  }

  function enterStory() {
    buildStoryDots();
    try { audioStory.currentTime = 0; } catch (e) {}
    renderStoryCut(0, false);
    updateStoryPlayUI();
    playStory();
  }

  audioStory.addEventListener('play', updateStoryPlayUI);
  audioStory.addEventListener('pause', updateStoryPlayUI);
  audioStory.addEventListener('ended', updateStoryPlayUI);
  audioStory.addEventListener('timeupdate', function () {
    if (currentView !== 'story') return;
    var t = audioStory.currentTime;
    if (!isFinite(t) || t < 0.05) return;
    var idx = 0;
    for (var i = 0; i < story.starts.length; i++) {
      if (t >= story.starts[i] - 0.04) idx = i;
    }
    if (idx !== storyCut) renderStoryCut(idx, true);
  });

  $('#btnStoryPlay').addEventListener('click', function () {
    if (audioStory.paused) {
      if (audioStory.ended) {
        try { audioStory.currentTime = 0; } catch (e) {}
        renderStoryCut(0, true);
      }
      playStory();
    } else {
      audioStory.pause();
    }
  });
  $('#btnStoryPrev').addEventListener('click', function () { jumpStoryToCut(storyCut - 1); });
  $('#btnStoryNext').addEventListener('click', function () { jumpStoryToCut(storyCut + 1); });

  /* =========================================================
     5. 동요 (안전동요 / 신나는 동요 공용)
     ========================================================= */
  var audioSong = $('#audioSong');
  var songView = views.song;
  var songKey = 'handwash';
  var songLineEls = [];
  var lastHiEls = null;
  var lastHiIdx = -1;

  function renderLyrics(container, sections) {
    container.innerHTML = '';
    var lines = [];
    sections.forEach(function (sec) {
      var secEl = document.createElement('div');
      secEl.className = 'lyric-section' + (sec.tag === 'Chorus' ? ' chorus' : '');
      var tag = document.createElement('span');
      tag.className = 'lyric-tag';
      tag.textContent = sec.tag === 'Chorus' ? '🎵 후렴' : '🎶 노랫말';
      secEl.appendChild(tag);
      sec.lines.forEach(function (text) {
        var p = document.createElement('p');
        p.className = 'lyric-line';
        p.textContent = text;
        secEl.appendChild(p);
        lines.push(p);
      });
      container.appendChild(secEl);
    });
    return lines;
  }

  function highlightLyrics(els, container, t, dur) {
    if (!els || !els.length || !isFinite(dur) || dur <= 0) return;
    var idx = Math.floor((t / dur) * els.length);
    idx = Math.max(0, Math.min(els.length - 1, idx));
    if (els === lastHiEls && idx === lastHiIdx) return;
    lastHiEls = els;
    lastHiIdx = idx;
    els.forEach(function (el, i) { el.classList.toggle('is-current', i === idx); });
    var target = els[idx];
    if (!target || !container) return;
    var contRect = container.getBoundingClientRect();
    var tRect = target.getBoundingClientRect();
    var delta = tRect.top - contRect.top + container.scrollTop;
    var top = delta - container.clientHeight / 2 + target.clientHeight / 2;
    try { container.scrollTo({ top: Math.max(0, top), behavior: 'smooth' }); } catch (e) { container.scrollTop = Math.max(0, top); }
  }

  function updateRangeUI(audio, range, curEl, durEl) {
    var dur = isFinite(audio.duration) ? audio.duration : 0;
    var pct = dur > 0 ? Math.min(100, (audio.currentTime / dur) * 100) : 0;
    if (range) {
      if (range.dataset.dragging !== '1') range.value = pct;
      range.style.setProperty('--p', pct + '%');
    }
    if (curEl) curEl.textContent = formatTime(audio.currentTime);
    if (durEl) durEl.textContent = formatTime(dur);
  }

  function updateSongUI() {
    var playing = !audioSong.paused && !audioSong.ended;
    $('#songPlayIcon').textContent = playing ? '⏸' : '▶';
    $('#songPlayBtn').classList.toggle('is-playing', playing);
  }

  function playSong() {
    var p = audioSong.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () {
        updateSongUI();
        showToast('🔊 소리를 켜 주세요! 재생 버튼을 눌러 주세요.');
      });
    }
  }

  function enterSong(key) {
    var s = D.songs[key] || D.songs.handwash;
    if (!D.songs[key]) key = 'handwash';
    songKey = key;
    songView.classList.toggle('theme-sunny', key === 'funsong');
    songView.classList.toggle('theme-mint', key !== 'funsong');

    $('#songEmoji').textContent = s.emoji;
    $('#songTitleText').textContent = s.title;
    $('#songSubtitle').textContent = s.subtitle;
    $('#songCover').src = s.cover;
    $('#songCover').alt = s.coverAlt || s.subtitle;
    $('#songCoverNote').textContent = s.note || '🎵 같이 불러요!';
    $('#songPlayerTitle').textContent = s.subtitle;

    songLineEls = renderLyrics($('#songLyrics'), s.sections);
    lastHiEls = null;
    lastHiIdx = -1;
    $('#songLyrics').scrollTop = 0;

    audioSong.src = s.audio;
    try { audioSong.load(); } catch (e) {}
    $('#songProgress').value = 0;
    $('#songProgress').style.setProperty('--p', '0%');
    $('#songTimeCur').textContent = '0:00';
    $('#songTimeDur').textContent = '0:00';
    updateSongUI();
    playSong();
  }

  audioSong.addEventListener('play', updateSongUI);
  audioSong.addEventListener('pause', updateSongUI);
  audioSong.addEventListener('ended', function () {
    updateSongUI();
    updateRangeUI(audioSong, $('#songProgress'), $('#songTimeCur'), $('#songTimeDur'));
  });
  audioSong.addEventListener('loadedmetadata', function () {
    if (currentView === 'song') updateRangeUI(audioSong, $('#songProgress'), $('#songTimeCur'), $('#songTimeDur'));
  });
  audioSong.addEventListener('timeupdate', function () {
    if (currentView !== 'song') return;
    updateRangeUI(audioSong, $('#songProgress'), $('#songTimeCur'), $('#songTimeDur'));
    highlightLyrics(songLineEls, $('#songLyrics'), audioSong.currentTime, audioSong.duration);
  });

  $('#songPlayBtn').addEventListener('click', function () {
    if (audioSong.paused) {
      if (audioSong.ended) {
        try { audioSong.currentTime = 0; } catch (e) {}
      }
      playSong();
    } else {
      audioSong.pause();
    }
  });
  $('#songRestartBtn').addEventListener('click', function () {
    try { audioSong.currentTime = 0; } catch (e) {}
    playSong();
  });

  var songProgress = $('#songProgress');
  songProgress.addEventListener('pointerdown', function () { songProgress.dataset.dragging = '1'; });
  window.addEventListener('pointerup', function () { songProgress.dataset.dragging = '0'; });
  songProgress.addEventListener('input', function () {
    var dur = isFinite(audioSong.duration) ? audioSong.duration : 0;
    if (dur > 0) {
      var t = (parseFloat(songProgress.value) / 100) * dur;
      try { audioSong.currentTime = t; } catch (e) {}
      songProgress.style.setProperty('--p', songProgress.value + '%');
      $('#songTimeCur').textContent = formatTime(t);
    }
  });

  /* =========================================================
     6. 자장가 모음
     ========================================================= */
  var audioLullaby = $('#audioLullaby');
  var lullaby = D.songs.lullaby;
  var lullabyLineEls = [];
  var lullabyBuilt = false;
  var lullabyRepeat = $('#lullabyRepeat');
  var lullabyProgress = $('#lullabyProgress');

  try {
    if (localStorage.getItem('kids.lullaby.repeat') === '0') lullabyRepeat.checked = false;
  } catch (e) {}

  lullabyRepeat.addEventListener('change', function () {
    try { localStorage.setItem('kids.lullaby.repeat', lullabyRepeat.checked ? '1' : '0'); } catch (e) {}
    if (lullabyRepeat.checked && audioLullaby.ended) {
      try { audioLullaby.currentTime = 0; } catch (e) {}
      playLullaby();
    }
  });

  function updateLullabyUI() {
    var playing = !audioLullaby.paused && !audioLullaby.ended;
    $('#lullabyPlayIcon').textContent = playing ? '⏸' : '▶';
    $('#lullabyPlayBtn').classList.toggle('is-playing', playing);
  }

  function playLullaby() {
    var p = audioLullaby.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () {
        updateLullabyUI();
        showToast('🔊 소리를 켜 주세요! 재생 버튼을 눌러 주세요.');
      });
    }
  }

  function enterLullaby() {
    if (!lullabyBuilt) {
      lullabyBuilt = true;
      lullabyLineEls = renderLyrics($('#lullabyLyrics'), lullaby.sections);
      lastHiEls = null;
      lastHiIdx = -1;
      $('#lullabyLyrics').scrollTop = 0;
    }
    try { audioLullaby.currentTime = 0; } catch (e) {}
    lullabyProgress.value = 0;
    lullabyProgress.style.setProperty('--p', '0%');
    $('#lullabyTimeCur').textContent = '0:00';
    $('#lullabyTimeDur').textContent = '0:00';
    updateLullabyUI();
    playLullaby();
  }

  audioLullaby.addEventListener('play', updateLullabyUI);
  audioLullaby.addEventListener('pause', updateLullabyUI);
  audioLullaby.addEventListener('ended', function () {
    if (currentView !== 'lullaby') return;
    if (lullabyRepeat.checked) {
      try { audioLullaby.currentTime = 0; } catch (e) {}
      playLullaby();
    } else {
      updateLullabyUI();
    }
  });
  audioLullaby.addEventListener('loadedmetadata', function () {
    if (currentView === 'lullaby') {
      updateRangeUI(audioLullaby, lullabyProgress, $('#lullabyTimeCur'), $('#lullabyTimeDur'));
    }
  });
  audioLullaby.addEventListener('timeupdate', function () {
    if (currentView !== 'lullaby') return;
    updateRangeUI(audioLullaby, lullabyProgress, $('#lullabyTimeCur'), $('#lullabyTimeDur'));
    highlightLyrics(lullabyLineEls, $('#lullabyLyrics'), audioLullaby.currentTime, audioLullaby.duration);
  });

  $('#lullabyPlayBtn').addEventListener('click', function () {
    if (audioLullaby.paused) {
      if (audioLullaby.ended) {
        try { audioLullaby.currentTime = 0; } catch (e) {}
      }
      playLullaby();
    } else {
      audioLullaby.pause();
    }
  });
  $('#lullabyRestartBtn').addEventListener('click', function () {
    try { audioLullaby.currentTime = 0; } catch (e) {}
    playLullaby();
  });

  lullabyProgress.addEventListener('pointerdown', function () { lullabyProgress.dataset.dragging = '1'; });
  window.addEventListener('pointerup', function () { lullabyProgress.dataset.dragging = '0'; });
  lullabyProgress.addEventListener('input', function () {
    var dur = isFinite(audioLullaby.duration) ? audioLullaby.duration : 0;
    if (dur > 0) {
      var t = (parseFloat(lullabyProgress.value) / 100) * dur;
      try { audioLullaby.currentTime = t; } catch (e) {}
      lullabyProgress.style.setProperty('--p', lullabyProgress.value + '%');
      $('#lullabyTimeCur').textContent = formatTime(t);
    }
  });

  /* ---------------- 키보드: Esc로 놀이방으로 ---------------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (currentView === 'story' || currentView === 'song' || currentView === 'lullaby') goTo('hub');
  });

  /* ---------------- 이미지 미리 불러오기 ---------------- */
  (function preload() {
    var urls = D.teacher.frames.slice();
    D.story.cuts.forEach(function (c) { urls.push(c.img); });
    urls.push(D.songs.handwash.cover, D.songs.funsong.cover, D.songs.lullaby.cover, 'assets/card_safety.webp');
    urls.forEach(function (u) {
      var im = new Image();
      im.src = u;
    });
  })();
})();
