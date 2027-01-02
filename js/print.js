/* =========================================================
   kids.hancum.com v3.2.52 — 인쇄 공통 동작
   · A4(210×297mm) / B4(257×364mm) 용지 선택 (localStorage 'kids.print.paper')
   · v3.2.46: [data-orient="landscape"] 도안은 같은 용지의 가로 방향(297×210mm · 364×257mm)으로 출력
     (CSS named page ps-land / ps-port + --ps-hl 높이) — 생활 위생 순서판 부착판 1~3 가로
   · v3.2.49: A4/B4 토글과 함께 PDF 다운로드 링크도 바뀐다 — [data-pdf-a4] 요소의 href·download·문구를
     data-pdf-a4 / data-pdf-b4 · data-label-a4 / data-label-b4 로 전환 (예: 설날 워크북 합본 PDF A4/B4)
   · v3.2.49: [data-print-paper="A4"] 도안은 고른 용지와 상관없이 그 용지 100% 크기로 인쇄
     (설날 포토존 타일 — 이음매 10mm 겹침이 맞도록 A4 고정, 인쇄가 끝나면 원래 용지로 되돌림)
   · 🖨️ 바로 인쇄하기: #printStage 전용 레이어에 1장씩 채우고 window.print()
     → @media print 에서 #printStage만 보이고 정확히 1장씩 출력
   · 미리보기 클릭 → 확대 모달(크게 보기 + 바로 인쇄 + PDF 저장)
   · 이벤트 위임:
       [data-print-src]  : 한 장 인쇄
       [data-print-group]: 묶음 인쇄(선택자 → [data-src] 수집)
       [data-zoom-src]   : 확대 모달
   · v3.2.52: 인쇄 클릭·PDF 다운로드 측정은 js/kids-analytics.js 가
     같은 버튼([data-print-src]·[data-print-group]·#pzPrint·a[href$=.pdf]) 클릭을 위임 받아 기록한다.
     printImages 가 window.print() 직전에 window.__kidsPrintIntent 를 1 올려 ‘버튼 인쇄’와 ‘브라우저 인쇄’를 구분한다.
   ========================================================= */
(function(){
  'use strict';
  var PAPER_KEY = 'kids.print.paper';
  var PAPER = {
    A4: { label: 'A4', mm: '210×297', page: '210mm 297mm', pageL: '297mm 210mm', cut: '296.5mm', cutL: '209.5mm' },
    B4: { label: 'B4', mm: '257×364', page: '257mm 364mm', pageL: '364mm 257mm', cut: '363.5mm', cutL: '256.5mm' }
  };
  var state = { paper: 'A4' };

  var STR = {
    ko: { print: '🖨️ 바로 인쇄하기', close: '크게 보기 닫기', pdf: '📄 PDF 저장', paperAria: '인쇄 용지 크기 선택', zoomAria: '미리보기 크게 보기' },
    en: { print: '🖨️ Print now', close: 'Close preview', pdf: '📄 Save PDF', paperAria: 'Choose print paper size', zoomAria: 'View preview larger' }
  };
  function isEn(){
    return (document.documentElement.lang || 'ko').toLowerCase().indexOf('en') === 0;
  }
  function s(k){ return (isEn() ? STR.en : STR.ko)[k]; }
  function $(sel, root){ return (root || document).querySelector(sel); }
  function $$(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------------- 1. 용지 선택 ---------------- */
  var pageStyle = null;
  function ensurePageRule(){
    if (!pageStyle){
      pageStyle = document.createElement('style');
      pageStyle.id = 'printPageRule';
      document.head.appendChild(pageStyle);
    }
  }
  function applyPaper(p, persist){
    state.paper = PAPER[p] ? p : 'A4';
    ensurePageRule();
    var pp = PAPER[state.paper];
    pageStyle.textContent =
      '@page { size: ' + pp.page + '; margin: 0; }\n' +
      '@page ps-port { size: ' + pp.page + '; margin: 0; }\n' +
      '@page ps-land { size: ' + pp.pageL + '; margin: 0; }\n' +
      '#printStage .ps-page { page: ps-port; }\n' +
      '#printStage .ps-page.is-landscape { page: ps-land; }';
    document.body.classList.toggle('paper-a4', state.paper === 'A4');
    document.body.classList.toggle('paper-b4', state.paper === 'B4');
    document.documentElement.style.setProperty('--ps-h', pp.cut);
    document.documentElement.style.setProperty('--ps-hl', pp.cutL);
    $$('[data-paper-switch] .paper-btn').forEach(function(b){
      var on = b.getAttribute('data-paper') === state.paper;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyPdfLinks(state.paper);
    if (persist !== false){
      try { localStorage.setItem(PAPER_KEY, state.paper); } catch(e){}
    }
  }
  /* v3.2.49: A4/B4 토글에 맞춰 PDF 다운로드 링크(href · download · 문구)도 함께 바꾼다 */
  function applyPdfLinks(p){
    var key = (PAPER[p] ? p : 'A4').toLowerCase();
    $$('[data-pdf-a4]').forEach(function(a){
      var href = a.getAttribute('data-pdf-' + key) || a.getAttribute('data-pdf-a4') || '';
      var label = a.getAttribute('data-label-' + key);
      if (href){
        a.setAttribute('href', href);
        a.setAttribute('download', href.split('/').pop());
      }
      if (label) a.textContent = label;
    });
  }
  function fillSwitch(box){
    if (box.querySelector('.paper-btn')) return;
    box.classList.add('paper-switch');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', s('paperAria'));
    ['A4', 'B4'].forEach(function(p){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'paper-btn';
      b.setAttribute('data-paper', p);
      b.innerHTML = p + ' <small>' + PAPER[p].mm + 'mm</small>';
      b.addEventListener('click', function(){ applyPaper(p); });
      box.appendChild(b);
    });
  }
  function buildSwitches(){
    $$('[data-paper-switch]').forEach(fillSwitch);
    applyPaper(state.paper, false);
  }

  /* ---------------- 2. 인쇄 스테이지 ---------------- */
  function stage(){
    var el = document.getElementById('printStage');
    if (!el){
      el = document.createElement('div');
      el.id = 'printStage';
      el.setAttribute('aria-hidden', 'true');
      document.body.appendChild(el);
    }
    return el;
  }
  function waitImg(img){
    if (img.complete && img.naturalWidth) return Promise.resolve();
    return new Promise(function(res){
      var done = false;
      function fin(){ if (done) return; done = true; res(); }
      img.addEventListener('load', fin, { once: true });
      img.addEventListener('error', fin, { once: true });
      setTimeout(fin, 5000);
    });
  }
  function fillStage(items){
    items = (items || []).filter(function(it){ return it && it.src; });
    if (!items.length) return Promise.resolve(false);
    var el = stage();
    el.innerHTML = '';
    var waits = items.map(function(it, i){
      var page = document.createElement('div');
      page.className = 'ps-page' + (it.orient === 'landscape' ? ' is-landscape' : '');
      page.setAttribute('data-index', String(i + 1));
      var img = document.createElement('img');
      img.alt = it.title || '';
      img.decoding = 'sync';
      img.src = it.src;
      page.appendChild(img);
      el.appendChild(page);
      return waitImg(img);
    });
    return Promise.all(waits).then(function(){ return true; });
  }
  function printImages(items){
    items = (items || []).filter(function(it){ return it && it.src; });
    var want = '', prev = state.paper, restore = false;
    for (var i = 0; i < items.length; i++){
      if (items[i].paper && PAPER[items[i].paper]){ want = items[i].paper; break; }
    }
    if (want && want !== prev){
      applyPaper(want, false);
      restore = true;
      window.addEventListener('afterprint', function(){
        if (restore){ restore = false; applyPaper(prev, false); }
      }, { once: true });
    }
    fillStage(items).then(function(ok){
      if (!ok){
        if (restore){ restore = false; applyPaper(prev, false); }
        return;
      }
      requestAnimationFrame(function(){
        setTimeout(function(){
          /* v3.2.52: 인쇄 버튼이 부른 window.print() 임을 js/kids-analytics.js 에 알린다(단축키·메뉴 인쇄와 구분) */
          try { window.__kidsPrintIntent = (window.__kidsPrintIntent || 0) + 1; } catch(e){}
          window.print();
        }, 80);
      });
    });
  }
  function defaultItems(){
    var panels = $$('.wtab-panel:not([hidden]) .sheet-item');
    var els = panels.length ? panels : $$('.sheet-item');
    return els.map(itemFromEl).filter(function(it){ return it.src; });
  }
  function itemFromEl(el){
    return {
      src: el.getAttribute('data-src') || '',
      title: el.getAttribute('data-title') || '',
      pdf: el.getAttribute('data-pdf') || '',
      orient: el.getAttribute('data-orient') || '',
      paper: el.getAttribute('data-print-paper') || ''
    };
  }

  /* ---------------- 3. 확대 모달 ---------------- */
  var modal = null, mImg = null, mTitle = null, mPdf = null, mPrint = null, mClose = null, current = null;

  function buildModal(){
    if (modal) return;
    modal = document.createElement('div');
    modal.className = 'pz-modal';
    modal.id = 'pzModal';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML =
      '<div class="pz-backdrop" data-pz-close></div>' +
      '<div class="pz-card" role="document">' +
        '<div class="pz-top"><span class="pz-title" id="pzTitle"></span>' +
          '<button type="button" class="pz-close" id="pzClose" data-pz-close>✕</button></div>' +
        '<div class="pz-imgwrap"><img id="pzImg" alt=""></div>' +
        '<div class="pz-actions">' +
          '<div class="pz-row"><div id="pzSwitch" data-paper-switch></div>' +
            '<a class="pz-pdf" id="pzPdf" href="#" hidden></a></div>' +
          '<button type="button" class="btn-print" id="pzPrint"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    mImg = $('#pzImg', modal);
    mTitle = $('#pzTitle', modal);
    mPdf = $('#pzPdf', modal);
    mPrint = $('#pzPrint', modal);
    mClose = $('#pzClose', modal);
    fillSwitch($('#pzSwitch', modal));
    modal.addEventListener('click', function(e){
      if (e.target.closest('[data-pz-close]')) closeModal();
    });
    mPrint.addEventListener('click', function(){
      if (current) printImages([current]);
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
    });
    applyPaper(state.paper, false);
  }
  function openModal(item){
    buildModal();
    current = item;
    mImg.src = item.src;
    mImg.alt = item.title || '';
    mTitle.textContent = item.title || '';
    if (item.pdf){
      mPdf.href = item.pdf;
      mPdf.hidden = false;
      mPdf.textContent = s('pdf');
    } else {
      mPdf.hidden = true;
    }
    mPrint.textContent = s('print');
    mClose.setAttribute('aria-label', s('close'));
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    applyPaper(state.paper, false);
    try { mClose.focus(); } catch(e){}
  }
  function closeModal(){
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    current = null;
  }

  /* ---------------- 4. 클릭 위임 ---------------- */
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;

    var one = t.closest('[data-print-src]');
    if (one){
      e.preventDefault();
      printImages([{ src: one.getAttribute('data-print-src'), title: one.getAttribute('data-print-title') || '', orient: one.getAttribute('data-orient') || '', paper: one.getAttribute('data-print-paper') || '' }]);
      return;
    }

    var grp = t.closest('[data-print-group]');
    if (grp){
      e.preventDefault();
      var sel = grp.getAttribute('data-print-group');
      var items = $$(sel).map(itemFromEl).filter(function(it){ return it.src; });
      if (items.length) printImages(items);
      return;
    }

    var zm = t.closest('[data-zoom-src]');
    if (zm){
      e.preventDefault();
      openModal({
        src: zm.getAttribute('data-zoom-src'),
        title: zm.getAttribute('data-zoom-title') || '',
        pdf: zm.getAttribute('data-zoom-pdf') || '',
        orient: zm.getAttribute('data-zoom-orient') || zm.getAttribute('data-orient') || '',
        paper: zm.getAttribute('data-print-paper') || ''
      });
    }
  });

  /* 브라우저 메뉴/단축키(Ctrl+P)로 바로 인쇄해도 빈 종이가 나오지 않게 — 화면에 보이는 도안을 자동으로 채움 */
  window.addEventListener('beforeprint', function(){
    var el = stage();
    if (el.querySelector('.ps-page')) return;
    fillStage(defaultItems());
  });

  /* ---------------- 5. 초기화 ---------------- */
  function init(){
    var p = 'A4';
    try { p = localStorage.getItem(PAPER_KEY) || 'A4'; } catch(e){}
    state.paper = PAPER[p] ? p : 'A4';
    buildSwitches();
  }
  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* 페이지 스크립트(언어 전환 등)에서 쓸 수 있는 공개 API */
  window.KidsPrint = {
    getPaper: function(){ return state.paper; },
    setPaper: function(p){ applyPaper(p); },
    print: printImages,
    openZoom: openModal,
    closeZoom: closeModal,
    refreshAria: function(){
      $$('[data-paper-switch]').forEach(function(b){ b.setAttribute('aria-label', s('paperAria')); });
    },
    refreshPaperLinks: function(){ applyPdfLinks(state.paper); }
  };
})();
