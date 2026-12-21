/* 우리들의 어린이집 — 앱 동작 v2.0.2 (4대 코너 × 10개 · 가사 싱크 · 콘텐츠 보호) */
(function () {
  'use strict';

  var D = window.KIDS_DATA;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var views = {};
  $$('.view').forEach(function (v) { views[v.dataset.view] = v; });
  var currentView = 'gate';

  var cornerMap = {};
  D.corners.forEach(function (c) { cornerMap[c.key] = c; });

  var state = {
    corner: 'story',      // 현재 목록 코너 (story | safetySong | funSong | lullaby)
    storyIdx: 0,          // 현재 안전동화 번호
    songCorner: 'safetySong',
    songIdx: 0
  };

  function itemsFor(cornerKey) {
    return cornerKey === 'story' ? D.stories : D.lists[cornerKey];
  }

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

  function showView(name) {
    pauseAllAudio();
    if (currentView === 'intro') clearIntroTimers();

    if (views[currentView] && currentView !== name) views[currentView].classList.remove('is-active');
    views[name].classList.add('is-active');
    try { views[name].scrollTop = 0; } catch (e) {}
    currentView = name;
    document.body.dataset.view = name;
  }

  function goTo(name) {
    if (!views[name]) return;
    showView(name);
    if (name === 'gate') resetGate();
    else if (name === 'intro') startIntro();
    else if (name === 'list') enterList();
    else if (name === 'story') enterStory();
    else if (name === 'song') enterSong();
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
     3. 허브 (4대 놀이 코너) → 상황별 목록
     ========================================================= */
  $('#btnHubHome').addEventListener('click', function () { goTo('gate'); });

  $$('.corner-card').forEach(function (card) {
    card.addEventListener('click', function () {
      state.corner = card.dataset.corner;
      goTo('list');
    });
  });

  $$('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () { goTo(b.dataset.go); });
  });

  /* =========================================================
     4. 상황별 목록 (10개 카드)
     ========================================================= */
  var listView = views.list;
  var listGrid = $('#listGrid');

  function enterList() {
    var corner = cornerMap[state.corner] || cornerMap.story;
    var items = itemsFor(corner.key);

    listView.classList.remove('theme-story', 'theme-mint', 'theme-sunny', 'theme-night');
    listView.classList.add(corner.theme);
    listView.setAttribute('aria-label', corner.title + ' 목록');

    $('#listEmoji').textContent = corner.emoji;
    $('#listTitle').textContent = corner.title;
    $('#listHint').textContent = corner.listHint;
    $('#listCount').textContent = items.length + '개';
    $('#listFoot').textContent = corner.kind === 'story'
      ? '이야기를 콕 누르면 선생님이 읽어 줘요!'
      : '노래를 콕 누르면 바로 재생돼요!';
    var listTeacher = $('#listTeacher');
    if (listTeacher) {
      listTeacher.textContent = corner.teacherLine || '';
      listTeacher.style.display = corner.teacherLine ? '' : 'none';
    }

    listGrid.innerHTML = '';
    items.forEach(function (it, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pick-card';
      btn.setAttribute('role', 'listitem');
      btn.setAttribute('aria-label', (i + 1) + '번 ' + it.situation + ', ' + it.title);
      btn.style.animationDelay = (i * 38) + 'ms';

      var thumbWrap = document.createElement('span');
      thumbWrap.className = 'pick-thumb';
      var img = document.createElement('img');
      img.src = corner.kind === 'story' ? it.thumb : it.cover;
      img.alt = '';
      img.draggable = false;
      img.setAttribute('draggable', 'false');
      img.loading = 'lazy';
      var num = document.createElement('span');
      num.className = 'pick-num';
      num.textContent = String(i + 1);
      var wm = document.createElement('span');
      wm.className = 'wm wm-thumb';
      wm.setAttribute('aria-hidden', 'true');
      wm.textContent = '우리들의 어린이집 · kids.hancum.com';
      thumbWrap.appendChild(img);
      thumbWrap.appendChild(num);
      thumbWrap.appendChild(wm);

      var body = document.createElement('span');
      body.className = 'pick-body';
      var tag = document.createElement('span');
      tag.className = 'pick-tag';
      tag.textContent = it.situation;
      var name = document.createElement('span');
      name.className = 'pick-name';
      name.textContent = it.title;
      body.appendChild(tag);
      body.appendChild(name);

      btn.appendChild(thumbWrap);
      btn.appendChild(body);
      btn.addEventListener('click', function () {
        if (corner.kind === 'story') {
          state.storyIdx = i;
          goTo('story');
        } else {
          state.songCorner = corner.kind;
          state.songIdx = i;
          goTo('song');
        }
      });
      listGrid.appendChild(btn);
    });
  }

  /* =========================================================
     5. 안전동화 (플립북 동화책)
     ========================================================= */
  var storyView = views.story;
  var audioStory = $('#audioStory');
  var storyImg = $('#storyImg');
  var storySubtitle = $('#storySubtitle');
  var storyPageCount = $('#storyPageCount');
  var storyPlayIcon = $('#storyPlayIcon');
  var storyPlayText = $('#storyPlayText');
  var storyDots = $('#storyDots');
  var storyCut = 0;
  var story = D.stories[0];
  var storyCuts = story.cuts;
  var pendingStorySeek = null;

  function buildStoryDots() {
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

  function preloadStoryNeighbors(idx) {
    [idx + 1, idx - 1].forEach(function (i) {
      if (i >= 0 && i < storyCuts.length) {
        var im = new Image();
        im.src = storyCuts[i].img;
      }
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
    preloadStoryNeighbors(idx);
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

  function seekStory(sec) {
    try {
      if (audioStory.readyState >= 1) {
        audioStory.currentTime = sec;
        pendingStorySeek = null;
      } else {
        pendingStorySeek = sec;
      }
    } catch (e) { pendingStorySeek = sec; }
  }

  function jumpStoryToCut(idx) {
    idx = Math.max(0, Math.min(storyCuts.length - 1, idx));
    renderStoryCut(idx, true);
    seekStory(story.starts[idx] + 0.01);
    playStory();
  }

  function enterStory() {
    story = D.stories[state.storyIdx] || D.stories[0];
    storyCuts = story.cuts;
    storyCut = 0;
    pendingStorySeek = null;

    $('#storyTitleSmall').textContent = story.title;
    $('#storyLesson').innerHTML = '🛡️ <b>안전 약속</b> · ' + story.lesson;
    storyView.setAttribute('aria-label', '안전동화 ' + story.title);
    $('#storyItemPos').textContent = (state.storyIdx + 1) + ' / ' + D.stories.length;
    $('#storyPrevItem').disabled = state.storyIdx <= 0;
    $('#storyNextItem').disabled = state.storyIdx >= D.stories.length - 1;

    buildStoryDots();
    try { audioStory.pause(); } catch (e) {}
    audioStory.src = story.audio;
    try { audioStory.load(); } catch (e) {}
    try { audioStory.currentTime = 0; } catch (e) {}

    renderStoryCut(0, false);
    updateStoryPlayUI();
    playStory();
    try { storyView.scrollTop = 0; } catch (e) {}
  }

  audioStory.addEventListener('play', updateStoryPlayUI);
  audioStory.addEventListener('pause', updateStoryPlayUI);
  audioStory.addEventListener('ended', updateStoryPlayUI);
  audioStory.addEventListener('loadedmetadata', function () {
    if (pendingStorySeek != null) {
      try { audioStory.currentTime = pendingStorySeek; } catch (e) {}
      pendingStorySeek = null;
    }
  });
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
        seekStory(0);
        renderStoryCut(0, true);
      }
      playStory();
    } else {
      audioStory.pause();
    }
  });
  $('#btnStoryPrev').addEventListener('click', function () { jumpStoryToCut(storyCut - 1); });
  $('#btnStoryNext').addEventListener('click', function () { jumpStoryToCut(storyCut + 1); });

  $('#storyPrevItem').addEventListener('click', function () {
    if (state.storyIdx > 0) {
      state.storyIdx -= 1;
      enterStory();
    }
  });
  $('#storyNextItem').addEventListener('click', function () {
    if (state.storyIdx < D.stories.length - 1) {
      state.storyIdx += 1;
      enterStory();
    }
  });

  /* =========================================================
     6. 동요·자장가 (공용 플레이어)
     ========================================================= */
  var audioSong = $('#audioSong');
  var songView = views.song;
  var songLineEls = [];
  var lastHiEls = null;
  var lastHiIdx = -1;
  var songRepeat = $('#songRepeat');
  var songProgress = $('#songProgress');
  var songLineTimes = null;   // 곡별 가사 줄 시작 초 배열 (data.js의 times, 안 불린 줄은 null)
  var lyricRaf = 0;
  var LYRIC_LEAD = 0.05;      // 보컬 시작 직전에 살짝 먼저 켜지도록 하는 선행 보정(초)

  try {
    if (localStorage.getItem('kids.lullaby.repeat') === '0') songRepeat.checked = false;
  } catch (e) {}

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

  function lyricIndexAt(t, times) {
    var idx = -1;
    for (var i = 0; i < times.length; i++) {
      var ti = times[i];
      if (ti == null || !isFinite(ti)) continue;   // 오디오에 없는 줄은 건너뜀
      if (t >= ti - LYRIC_LEAD) idx = i;
      else break;
    }
    return idx;   // 전주(첫 줄 시작 전)에는 -1 → 아무 줄도 켜지 않음
  }

  function highlightLyrics(els, container, t, dur, times) {
    if (!els || !els.length) return;
    var useTimes = times && times.length === els.length;
    if (!useTimes && (!isFinite(dur) || dur <= 0)) return;
    var idx;
    if (useTimes) {
      idx = lyricIndexAt(t, times);
    } else {
      idx = Math.floor((t / dur) * els.length);
      idx = Math.max(0, Math.min(els.length - 1, idx));
    }
    if (els === lastHiEls && idx === lastHiIdx) return;
    lastHiEls = els;
    lastHiIdx = idx;
    els.forEach(function (el, i) { el.classList.toggle('is-current', i === idx); });
    if (idx < 0) return;
    var target = els[idx];
    if (!target || !container) return;
    var contRect = container.getBoundingClientRect();
    var tRect = target.getBoundingClientRect();
    var delta = tRect.top - contRect.top + container.scrollTop;
    var top = delta - container.clientHeight / 2 + target.clientHeight / 2;
    try { container.scrollTo({ top: Math.max(0, top), behavior: 'smooth' }); } catch (e) { container.scrollTop = Math.max(0, top); }
  }

  // 재생 중에는 화면 주사율(rAF)에 맞춰 가사 하이라이트를 정밀하게 옮김 (timeupdate는 0.25초 간격이라 뭉침)
  function lyricTick() {
    lyricRaf = 0;
    if (currentView !== 'song' || audioSong.paused || audioSong.ended) return;
    highlightLyrics(songLineEls, $('#songLyrics'), audioSong.currentTime, audioSong.duration, songLineTimes);
    lyricRaf = requestAnimationFrame(lyricTick);
  }
  function startLyricLoop() {
    if (!lyricRaf) lyricRaf = requestAnimationFrame(lyricTick);
  }
  function stopLyricLoop() {
    if (lyricRaf) { cancelAnimationFrame(lyricRaf); lyricRaf = 0; }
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

  function isNightTheme() {
    return songView.classList.contains('theme-night');
  }

  function enterSong() {
    var corner = cornerMap[state.songCorner] || cornerMap.safetySong;
    var list = D.lists[state.songCorner] || D.lists.safetySong;
    var s = list[state.songIdx] || list[0];

    songView.classList.remove('theme-mint', 'theme-sunny', 'theme-night');
    songView.classList.add(corner.theme);
    songView.setAttribute('aria-label', corner.title + ' ' + s.title);

    $('#songEmoji').textContent = corner.emoji;
    $('#songTitleText').textContent = corner.title;
    $('#songSubtitle').textContent = s.title;
    $('#songCover').src = s.cover;
    $('#songCover').alt = s.coverAlt || s.title;
    $('#songCoverNote').textContent = s.note || '🎵 같이 불러요!';
    $('#songPlayerTitle').textContent = s.title;

    songLineEls = renderLyrics($('#songLyrics'), s.sections);
    songLineTimes = (s.times && s.times.length === songLineEls.length) ? s.times : null;
    lastHiEls = null;
    lastHiIdx = -1;
    stopLyricLoop();
    $('#songLyrics').scrollTop = 0;

    $('#songItemPos').textContent = (state.songIdx + 1) + ' / ' + list.length;
    $('#songPrevItem').disabled = state.songIdx <= 0;
    $('#songNextItem').disabled = state.songIdx >= list.length - 1;

    try { audioSong.pause(); } catch (e) {}
    audioSong.src = s.audio;
    try { audioSong.load(); } catch (e) {}
    songProgress.value = 0;
    songProgress.style.setProperty('--p', '0%');
    $('#songTimeCur').textContent = '0:00';
    $('#songTimeDur').textContent = '0:00';
    try { audioSong.currentTime = 0; } catch (e) {}
    updateSongUI();
    playSong();
    try { songView.scrollTop = 0; } catch (e) {}
  }

  audioSong.addEventListener('play', function () { updateSongUI(); startLyricLoop(); });
  audioSong.addEventListener('pause', function () { updateSongUI(); stopLyricLoop(); });
  audioSong.addEventListener('ended', function () {
    stopLyricLoop();
    if (currentView === 'song' && isNightTheme() && songRepeat.checked) {
      try { audioSong.currentTime = 0; } catch (e) {}
      playSong();
      return;
    }
    updateSongUI();
    updateRangeUI(audioSong, songProgress, $('#songTimeCur'), $('#songTimeDur'));
    highlightLyrics(songLineEls, $('#songLyrics'), audioSong.currentTime, audioSong.duration, songLineTimes);
  });
  audioSong.addEventListener('loadedmetadata', function () {
    if (currentView === 'song') updateRangeUI(audioSong, songProgress, $('#songTimeCur'), $('#songTimeDur'));
  });
  audioSong.addEventListener('timeupdate', function () {
    if (currentView !== 'song') return;
    updateRangeUI(audioSong, songProgress, $('#songTimeCur'), $('#songTimeDur'));
    highlightLyrics(songLineEls, $('#songLyrics'), audioSong.currentTime, audioSong.duration, songLineTimes);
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

  songRepeat.addEventListener('change', function () {
    try { localStorage.setItem('kids.lullaby.repeat', songRepeat.checked ? '1' : '0'); } catch (e) {}
    if (songRepeat.checked && audioSong.ended && currentView === 'song' && isNightTheme()) {
      try { audioSong.currentTime = 0; } catch (e) {}
      playSong();
    }
  });

  $('#songPrevItem').addEventListener('click', function () {
    if (state.songIdx > 0) {
      state.songIdx -= 1;
      enterSong();
    }
  });
  $('#songNextItem').addEventListener('click', function () {
    var list = D.lists[state.songCorner] || D.lists.safetySong;
    if (state.songIdx < list.length - 1) {
      state.songIdx += 1;
      enterSong();
    }
  });

  songProgress.addEventListener('pointerdown', function () { songProgress.dataset.dragging = '1'; });
  window.addEventListener('pointerup', function () { songProgress.dataset.dragging = '0'; });
  songProgress.addEventListener('input', function () {
    var dur = isFinite(audioSong.duration) ? audioSong.duration : 0;
    if (dur > 0) {
      var t = (parseFloat(songProgress.value) / 100) * dur;
      try { audioSong.currentTime = t; } catch (e) {}
      songProgress.style.setProperty('--p', songProgress.value + '%');
      $('#songTimeCur').textContent = formatTime(t);
      highlightLyrics(songLineEls, $('#songLyrics'), t, dur, songLineTimes);
    }
  });

  /* ---------------- 키보드: Esc로 목록·놀이방으로 ---------------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (currentView === 'story' || currentView === 'song') goTo('list');
    else if (currentView === 'list') goTo('hub');
  });

  /* =========================================================
     콘텐츠 보호 — 복사·선택·드래그·우클릭/길게 눌러 저장 방지
     (SEO를 위해 HTML 본문 구조와 텍스트는 그대로 유지)
     ========================================================= */
  var PROTECT_MSG = '🔒 우리들의 어린이집 콘텐츠는 무단 복제·저장을 금지합니다.';

  function isEditableTarget(target) {
    if (!target || !target.tagName) return false;
    var tag = target.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable === true;
  }

  function blockProtectEvent(e) {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
    return false;
  }

  ['copy', 'cut'].forEach(function (evt) {
    document.addEventListener(evt, function (e) {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      try {
        if (e.clipboardData) {
          e.clipboardData.setData('text/plain', '© 우리들의 어린이집 (kids.hancum.com) — 무단 복제를 금지합니다.');
        }
      } catch (err) {}
      showToast(PROTECT_MSG);
    }, true);
  });

  document.addEventListener('selectstart', blockProtectEvent, true);
  document.addEventListener('dragstart', blockProtectEvent, true);

  document.addEventListener('contextmenu', function (e) {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
    var t = e.target;
    var onMedia = t && (t.tagName === 'IMG' || t.tagName === 'AUDIO' ||
      (t.closest && t.closest('.story-art-wrap, .song-cover, .pick-thumb, .teacher-book, .corner-card, .hub-teacher')));
    if (onMedia) showToast(PROTECT_MSG);
    return false;
  }, true);

  // 모든 이미지: 드래그 저장 금지 속성 보장
  $$('img').forEach(function (img) {
    img.setAttribute('draggable', 'false');
    img.draggable = false;
  });

  // 모든 <audio>: 다운로드·재생속도 메뉴 숨김 + 우클릭 차단
  $$('audio').forEach(function (a) {
    a.setAttribute('controlsList', 'nodownload noplaybackrate');
    a.setAttribute('disablePictureInPicture', '');
    a.setAttribute('oncontextmenu', 'return false');
    a.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  });

  // 키보드 복사·저장 보조 차단 (Ctrl/Cmd + C, S, U)
  document.addEventListener('keydown', function (e) {
    if (isEditableTarget(e.target)) return;
    var k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && (k === 'c' || k === 's' || k === 'u')) {
      e.preventDefault();
      showToast(PROTECT_MSG);
    }
  }, true);

  /* ---------------- 이미지 미리 불러오기 (선생님 컷) ---------------- */
  D.teacher.frames.forEach(function (u) {
    var im = new Image();
    im.src = u;
  });
})();
