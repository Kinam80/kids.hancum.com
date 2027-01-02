/*! kids.hancum.com v3.2.49 — 공유 버튼 · 푸터 링크 한/영 라벨
 *  · [data-kids-share] 버튼: Web Share API(navigator.share) → 없으면 링크 복사(클립보드 → execCommand 폴백)
 *  · 공유 링크에는 hancum-track.js 가 share 유입으로 읽는 ?c=share 를 붙인다 (링크 문자열만 만들 뿐 외부 전송 0)
 *  · [data-kids-yt] 라벨은 document.documentElement.lang 를 따라 한/영 전환
 */
(function () {
  'use strict';
  var docEl = document.documentElement;
  var L = {
    ko: {
      share: '📤 공유하기', copy: '🔗 링크 복사',
      shareAria: '이 페이지 공유하기', copyAria: '이 페이지 링크 복사하기',
      yt: '📺 유튜브', ytAria: '유튜브 우리들의어린이집 채널을 새 창에서 열기',
      copied: '링크를 복사했어요!'
    },
    en: {
      share: '📤 Share', copy: '🔗 Copy link',
      shareAria: 'Share this page', copyAria: 'Copy this page link',
      yt: '📺 YouTube', ytAria: 'Open the 우리들의어린이집 YouTube channel in a new window',
      copied: 'Link copied!'
    }
  };
  function lang() { return docEl.lang === 'en' ? 'en' : 'ko'; }
  function canShare() { try { return typeof navigator.share === 'function'; } catch (e) { return false; } }

  function shareUrl() {
    try {
      var u = new URL(location.href);
      u.searchParams.set('c', 'share');
      return u.href;
    } catch (e) { return location.href; }
  }

  function toast(msg) {
    var el = document.getElementById('kidsShareToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'kidsShareToast';
      el.className = 'kids-share-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('is-on'); }, 2200);
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.left = '0'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select(); ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function copy(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
      }
    } catch (e) {}
    return Promise.resolve(legacyCopy(text));
  }

  function onShare() {
    var url = shareUrl();
    if (canShare()) {
      try {
        var p = navigator.share({ title: document.title, url: url });
        if (p && p.catch) p.catch(function () {});
        return;
      } catch (e) {}
    }
    copy(url).then(function (ok) { if (ok) toast(L[lang()].copied); });
  }

  function applyLabels() {
    var l = L[lang()], share = canShare(), i;
    var btns = document.querySelectorAll('[data-kids-share]');
    for (i = 0; i < btns.length; i++) {
      btns[i].textContent = share ? l.share : l.copy;
      btns[i].setAttribute('aria-label', share ? l.shareAria : l.copyAria);
    }
    var yts = document.querySelectorAll('[data-kids-yt]');
    for (i = 0; i < yts.length; i++) {
      yts[i].textContent = l.yt;
      yts[i].setAttribute('aria-label', l.ytAria);
    }
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-kids-share]') : null;
    if (!t) return;
    e.preventDefault();
    onShare();
  });

  if (window.MutationObserver) {
    new MutationObserver(applyLabels).observe(docEl, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyLabels);
  else applyLabels();
  window.addEventListener('pageshow', applyLabels);
})();
