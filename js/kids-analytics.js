/*! kids.hancum.com v3.2.52 — 인쇄 클릭·재방문 익명 플래그 측정 (hancum-track.js 보조)
 *  · 새 전송 경로를 만들지 않고 기존 트래커 window.hancumTrack(이벤트, 라벨) 만 호출한다 (자체 fetch/beacon 0 · 쿠키 0)
 *  · QA 모드(?qa=1 · hancum_qa=1 쿠키/localStorage · webdriver/headless UA)에서는 전송도 기록도 하지 않는다
 *    — hancum-track.js v1.1 의 QA 판정 규칙과 같은 순서로 판정한다.
 *
 *  [A] 인쇄 클릭 (이벤트 print_click · pdf_download, 라벨 '{페이지슬러그}_{용지}_{범위}')
 *      print_click  범위: all(전체 묶음) · boards/activity/answer/coloring/posters(탭 묶음) · photozone4/photozone9(포토존 타일 묶음)
 *                       · single(낱장 바로 인쇄) · modal(크게 보기 안의 바로 인쇄) · browser(브라우저 인쇄 단축키·메뉴)
 *      pdf_download 범위: bundle(합본) · coloring/posters/activity/answer(묶음 PDF) · single(낱장 PDF) · modal(크게 보기 안의 PDF) · file(기타 .pdf 링크)
 *      용지: 그 도안이 실제로 쓰는 용지 — data-print-paper(예: 설날 포토존 A4 고정) > 현재 고른 용지(A4/B4) · PDF 는 링크 파일명(_A4/_B4)
 *      예) hygiene-boards_a4_single · hygiene-boards_b4_boards · seollal-2027_a4_photozone4 · winter-vacation_a4_coloring · jan-fire-safety_a4_browser
 *
 *  [B] 재방문 익명 플래그 — localStorage 'kids:revisit:v1' = {"first":"YYYY-MM-DD","last":"YYYY-MM-DD","days":N}
 *      KST 날짜 3개(최초 방문일·마지막 방문일·방문 일수)뿐 — 개인 식별 정보·IP·영구 방문자 ID·쿠키 없음
 *      날짜가 바뀐 뒤 그날 첫 페이지에서 1회만 return_visit 이벤트: d1(다음 날) · d2_7(2~7일 뒤) · d8plus(8일 이상)
 *      같은 날 다시 열면 이벤트 없음(방문 일수 그대로) · QA 모드에서는 저장하지 않음
 */
(function(){
  'use strict';
  var w = window, d = document, l = location, n = navigator;
  var QA_KEY = 'hancum_qa', STORE = 'kids:revisit:v1', PAPER_KEY = 'kids.print.paper';
  var EV_PRINT = 'print_click', EV_PDF = 'pdf_download', EV_RETURN = 'return_visit';

  function S(f, b){ try { return f(); } catch(e){ return b; } }

  /* ---------------- 날짜 (KST = UTC+9 · hancum-track.js 의 day 와 같은 식) ---------------- */
  function kstDay(){ return new Date(Date.now() + 324e5).toISOString().slice(0, 10); }
  function dayNum(s){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return NaN;
    return Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5);
  }

  /* ---------------- QA 판정 (hancum-track.js v1.1 과 같은 규칙) ---------------- */
  function qaParam(){
    var v = S(function(){ return new URLSearchParams(l.search).get('qa'); }, null);
    if (v === null){
      var h = String(l.hash || '').split('?')[1];
      v = h ? S(function(){ return new URLSearchParams(h).get('qa'); }, null) : null;
    }
    return v;
  }
  function isQA(){
    var q = qaParam();
    if (q === '1') return true;
    if (q === '0') return false;
    if (n.webdriver === true) return true;
    if (S(function(){ return /(?:^|;\s*)hancum_qa=1(?:;|$)/.test(d.cookie); }, false)) return true;
    if (S(function(){ return localStorage.getItem(QA_KEY) === '1'; }, false)) return true;
    if (/headless|playwright|puppeteer|selenium/i.test(String(n.userAgent || ''))) return true;
    return false;
  }

  /* 기존 트래커로만 전송한다 — QA 모드에서는 아예 호출하지 않는다 */
  function emit(ev, label){
    if (isQA()) return false;
    if (typeof w.hancumTrack !== 'function') return false;
    S(function(){ w.hancumTrack(ev, label); });
    return true;
  }

  /* ---------------- 페이지 슬러그·용지·범위 ---------------- */
  function slug(){
    var p = String(l.pathname || '/').replace(/\/+$/, '');
    var seg = p.split('/').pop() || 'home';
    return seg.toLowerCase().replace(/[^a-z0-9-]/g, '') || 'home';
  }
  var SLUG = slug();

  function normPaper(v){ return String(v || '').toLowerCase() === 'b4' ? 'b4' : 'a4'; }
  function paper(){
    var p = '';
    if (w.KidsPrint && typeof w.KidsPrint.getPaper === 'function') p = S(function(){ return w.KidsPrint.getPaper(); }, '') || '';
    if (!p) p = S(function(){ return localStorage.getItem(PAPER_KEY) || ''; }, '') || '';
    return normPaper(p);
  }
  function paperOfUrl(href){
    var h = String(href || '');
    if (/[_-]B4(?:\.pdf)?(?:[?#]|$)/i.test(h) || /B4\.pdf/i.test(h)) return 'b4';
    if (/[_-]A4(?:\.pdf)?(?:[?#]|$)/i.test(h) || /A4\.pdf/i.test(h)) return 'a4';
    return paper();
  }
  /* data-print-group 선택자 → 범위 이름 */
  function groupScope(sel){
    sel = String(sel || '');
    if (/#pzGrid4(?!\d)/.test(sel)) return 'photozone4';
    if (/#pzGrid9(?!\d)/.test(sel)) return 'photozone9';
    var m = /#panel-([a-z0-9]+)/i.exec(sel);
    if (m) return m[1].toLowerCase();
    if (/\.pw-tile/.test(sel)) return 'photozone';
    if (/\.sheet-item/.test(sel)) return 'all';
    return 'group';
  }
  /* 묶음 인쇄의 실제 용지 — print.js printImages 와 같게 '먼저 data-print-paper 가 붙은 항목'이 기준 */
  function groupPaper(sel){
    var els = S(function(){ return d.querySelectorAll(sel); }, null);
    if (els){
      var lim = Math.min(els.length, 600);
      for (var i = 0; i < lim; i++){
        var f = els[i].getAttribute('data-print-paper');
        if (f) return normPaper(f);
      }
    }
    return paper();
  }
  function forcedPaper(el){
    var f = el && el.getAttribute ? el.getAttribute('data-print-paper') : '';
    return f ? normPaper(f) : '';
  }
  /* 크게 보기 모달의 지금 도안 — #pzImg 의 src 와 같은 [data-zoom-src] 요소에서 고정 용지를 읽는다 */
  function modalPaper(){
    var img = d.getElementById('pzImg');
    var src = img ? img.getAttribute('src') || '' : '';
    if (src){
      var z = S(function(){ return d.querySelector('[data-zoom-src="' + src.replace(/"/g, '\\"') + '"]'); }, null);
      var f = forcedPaper(z);
      if (f) return f;
    }
    return paper();
  }
  /* PDF 링크 → 범위 이름 */
  function pdfScope(a){
    if (a.id === 'pzPdf') return 'modal';
    var cls = a.classList;
    if (cls && cls.contains('sheet-pdf')) return 'single';
    var ui = a.getAttribute('data-ui') || '';
    if (/^bundle/i.test(ui) || a.id === 'bundlePdf') return 'bundle';
    var m = /^p([A-Z][a-z]+)Pdf$/.exec(ui);
    if (m) return m[1].toLowerCase();
    if (cls && cls.contains('pp-pdflink')) return 'part';
    return 'file';
  }

  /* ---------------- [A] 인쇄 클릭·PDF 다운로드 ---------------- */
  /* print.js printImages 는 window.print() 직전에 window.__kidsPrintIntent 를 1 올린다.
     beforeprint 때 이 값이 올라가 있으면 '인쇄 버튼이 부른 인쇄'(이미 print_click 으로 기록됨) → 중복 기록 안 함,
     그대로면 브라우저 단축키·메뉴 인쇄 → 범위 browser 로 1회 기록. */
  var printIntent = S(function(){ return w.__kidsPrintIntent || 0; }, 0);

  function onClick(e){
    var t = e.target;
    if (!t || !t.closest) return;

    /* 1) 인쇄 버튼 — print.js 가 다루는 3종(낱장·묶음·크게 보기 안 바로 인쇄) */
    var pr = t.closest('#pzPrint, [data-print-src], [data-print-group]');
    if (pr){
      var sc, pp;
      if (pr.id === 'pzPrint'){ sc = 'modal'; pp = modalPaper(); }
      else if (pr.hasAttribute('data-print-src')){ sc = 'single'; pp = forcedPaper(pr) || paper(); }
      else {
        var sel = pr.getAttribute('data-print-group') || '';
        sc = groupScope(sel); pp = groupPaper(sel);
      }
      emit(EV_PRINT, SLUG + '_' + pp + '_' + sc);
      return;
    }

    /* 2) PDF 다운로드 링크 — 합본·묶음·낱장·크게 보기 안 PDF */
    var a = t.closest('a[href]');
    if (a){
      var href = a.getAttribute('href') || '';
      if (/\.pdf(?:[?#]|$)/i.test(href)){
        emit(EV_PDF, SLUG + '_' + paperOfUrl(href) + '_' + pdfScope(a));
      }
    }
  }
  d.addEventListener('click', onClick, true);

  /* 브라우저 인쇄 단축키(Ctrl+P)·메뉴 → 인쇄 버튼 클릭이 부른 것이 아닐 때만 1회 기록 */
  w.addEventListener('beforeprint', function(){
    var cur = S(function(){ return w.__kidsPrintIntent || 0; }, 0);
    if (cur !== printIntent){ printIntent = cur; return; }
    emit(EV_PRINT, SLUG + '_' + paper() + '_browser');
  });

  /* ---------------- [B] 재방문 익명 플래그 ---------------- */
  function readStore(){
    var raw = S(function(){ return localStorage.getItem(STORE); }, null);
    if (!raw) return null;
    var o = S(function(){ return JSON.parse(raw); }, null);
    if (!o || typeof o !== 'object') return null;
    if (isNaN(dayNum(o.first)) || isNaN(dayNum(o.last))) return null;
    var days = Math.floor(Number(o.days));
    if (!isFinite(days) || days < 1) days = 1;
    return { first: String(o.first), last: String(o.last), days: Math.min(days, 9999) };
  }
  function writeStore(o){
    S(function(){ localStorage.setItem(STORE, JSON.stringify({ first: o.first, last: o.last, days: o.days })); });
  }
  function trackRevisit(){
    if (isQA()) return;                       /* QA 모드: 저장도 전송도 하지 않는다 */
    var today = kstDay();
    var r = readStore();
    if (!r){                                  /* 이 브라우저의 첫 방문 — 플래그만 만들고 이벤트 없음 */
      writeStore({ first: today, last: today, days: 1 });
      return;
    }
    if (r.last === today) return;             /* 같은 날 다시 열었음 — 방문 일수 그대로, 이벤트 없음 */
    var gap = dayNum(today) - dayNum(r.last);
    if (gap <= 0){                            /* 기기 시계가 뒤로 간 경우 — 날짜만 맞추고 이벤트 없음 */
      writeStore({ first: r.first, last: today, days: r.days });
      return;
    }
    var first = dayNum(r.first) <= dayNum(today) ? r.first : today;
    writeStore({ first: first, last: today, days: Math.min(r.days + 1, 9999) });
    emit(EV_RETURN, gap === 1 ? 'd1' : gap <= 7 ? 'd2_7' : 'd8plus');
  }

  trackRevisit();

  /* 검증·디버깅용 공개 API (읽기·수동 호출만) */
  w.KidsAnalytics = {
    version: '3.2.52',
    slug: SLUG,
    storeKey: STORE,
    qa: isQA,
    event: emit,
    revisit: readStore,
    checkRevisit: trackRevisit
  };
})();
