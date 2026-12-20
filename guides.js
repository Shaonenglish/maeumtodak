/* ═══════════════════════════════════════════════════════════════════
   도서출판 마음토닥 · 도서별 티칭 가이드 (비공개 · 구매 시 제공)
   · guides.js — 티칭 가이드 본문은 공개하지 않습니다. 구매 시 별도로 제공합니다.
   · 도서 카드·시리즈·상세 창에 「🔒 티칭 가이드 · 구매 시 제공」 버튼과 안내 창만 붙입니다.
   ═══════════════════════════════════════════════════════════════════ */
(function(){
  'use strict';
  var NOTICE = '티칭 가이드는 구매 시 별도로 제공됩니다.';
  var LABEL = '🔒 티칭 가이드 · 구매 시 제공';

  /* 도서별 안내 제목만 유지합니다. (52종) */
  var DATA = {
    "series-wp": {"t": "와우파닉스 시리즈 · 티칭 가이드"},
    "wp-l1": {"t": "와우파닉스 Level 1 · 티칭 가이드"},
    "wp-l2": {"t": "와우파닉스 Level 2 · 티칭 가이드"},
    "wp-l3": {"t": "와우파닉스 Level 3 · 티칭 가이드"},
    "wp-l4": {"t": "와우파닉스 Level 4 · 티칭 가이드"},
    "wp-sp": {"t": "와우파닉스 속성파닉스 · 티칭 가이드"},
    "wp-wn": {"t": "와우파닉스 쓰기노트 · 티칭 가이드"},
    "series-vocab": {"t": "단어 뿌시기 1~7단계 · 티칭 가이드"},
    "wd-1": {"t": "단어 뿌시기 1단계 · 티칭 가이드"},
    "wd-2": {"t": "단어 뿌시기 2단계 · 티칭 가이드"},
    "wd-3": {"t": "단어 뿌시기 3단계 · 티칭 가이드"},
    "wd-4": {"t": "단어 뿌시기 4단계 · 티칭 가이드"},
    "wd-5": {"t": "단어 뿌시기 5단계 · 티칭 가이드"},
    "wd-6": {"t": "단어 뿌시기 6단계 · 티칭 가이드"},
    "wd-7": {"t": "단어 뿌시기 7단계 · 티칭 가이드"},
    "series-pil": {"t": "마음이의 토닥토닥 필사 8권 · 티칭 가이드"},
    "pil-1": {"t": "마음이의 토닥토닥 필사 1권 · 씨앗 · 티칭 가이드"},
    "pil-2": {"t": "마음이의 토닥토닥 필사 2권 · 씨앗 · 티칭 가이드"},
    "pil-3": {"t": "마음이의 토닥토닥 필사 3권 · 새싹 · 티칭 가이드"},
    "pil-4": {"t": "마음이의 토닥토닥 필사 4권 · 새싹 · 티칭 가이드"},
    "pil-5": {"t": "마음이의 토닥토닥 필사 5권 · 나무 · 티칭 가이드"},
    "pil-6": {"t": "마음이의 토닥토닥 필사 6권 · 나무 · 티칭 가이드"},
    "pil-7": {"t": "마음이의 토닥토닥 필사 7권 · 숲 · 티칭 가이드"},
    "pil-8": {"t": "마음이의 토닥토닥 필사 8권 · 숲 · 티칭 가이드"},
    "series-kh": {"t": "안녕, 한글! 6권 · 티칭 가이드"},
    "kh-1": {"t": "안녕, 한글! 초급 1 · 티칭 가이드"},
    "kh-2": {"t": "안녕, 한글! 초급 2 · 티칭 가이드"},
    "kh-3": {"t": "안녕, 한글! 중급 1 · 티칭 가이드"},
    "kh-4": {"t": "안녕, 한글! 중급 2 · 티칭 가이드"},
    "kh-5": {"t": "안녕, 한글! 고급 1 · 티칭 가이드"},
    "kh-6": {"t": "안녕, 한글! 고급 2 · 티칭 가이드"},
    "bs": {"t": "10대를 위한 맘 상하게 하는 말, 우아하게 박살내기 · 티칭 가이드"},
    "inn": {"t": "마음토닥 인성 문제집 1 · 티칭 가이드"},
    "series-gl": {"t": "글로벌 · 아마존 KDP · 티칭 가이드"},
    "chibi": {"t": "Chibi Idol Stage Party · 티칭 가이드"},
    "shut-en": {"t": "How to Shut Down Rude Remarks Gracefully · 티칭 가이드"},
    "kh-en": {"t": "Annyeong, Hangeul! — Beginner 1–2 · 티칭 가이드"},
    "pil-en": {"t": "Maeumi’s Pat-Pat Copywork · 티칭 가이드"},
    "about2027": {"t": "About 2027 인생기록책 · 티칭 가이드"},
    "series-reading": {"t": "샤온 리딩 1~4단계 12권 · 티칭 가이드"},
    "rd-1-1": {"t": "샤온 리딩 1-1 · 티칭 가이드"},
    "rd-1-2": {"t": "샤온 리딩 1-2 · 티칭 가이드"},
    "rd-1-3": {"t": "샤온 리딩 1-3 · 티칭 가이드"},
    "rd-2-1": {"t": "샤온 리딩 2-1 · 티칭 가이드"},
    "rd-2-2": {"t": "샤온 리딩 2-2 · 티칭 가이드"},
    "rd-2-3": {"t": "샤온 리딩 2-3 · 티칭 가이드"},
    "rd-3-1": {"t": "샤온 리딩 3-1 · 티칭 가이드"},
    "rd-3-2": {"t": "샤온 리딩 3-2 · 티칭 가이드"},
    "rd-3-3": {"t": "샤온 리딩 3-3 · 티칭 가이드"},
    "rd-4-1": {"t": "샤온 리딩 4-1 · 티칭 가이드"},
    "rd-4-2": {"t": "샤온 리딩 4-2 · 티칭 가이드"},
    "rd-4-3": {"t": "샤온 리딩 4-3 · 티칭 가이드"}
  };

  var root = document.getElementById('studyGuide');
  if (!root) return;
  var elT = document.getElementById('sgTitle');
  var elSub = document.getElementById('sgSub');
  var elBody = document.getElementById('sgBody');
  var elTabs = document.getElementById('sgLangTabs');
  var elKick = document.getElementById('sgKick');
  var elPrintHead = document.getElementById('sgPrintHead');
  var elPrint = document.getElementById('sgPrint');
  var scrollEl = root.querySelector('.sg-scroll');
  var cur = null, lastFocus = null;

  function has(id){ return !!(id && DATA[id]); }

  function render(id){
    var g = DATA[id];
    if (!g) return false;
    cur = id;
    if (elTabs) { elTabs.hidden = true; elTabs.innerHTML = ''; }
    if (elPrint) elPrint.hidden = true;
    if (elKick) elKick.textContent = 'TEACHING GUIDE · 티칭 가이드 안내';
    if (elPrintHead) elPrintHead.textContent = '도서출판 마음토닥 · 티칭 가이드 안내';
    elT.textContent = g.t || '';
    elSub.textContent = '구매 시 제공';
    elBody.innerHTML = '<p class="sg-goal">' + NOTICE + '</p>'
      + '<div class="sg-links" style="margin-top:14px"><a class="sg-link" href="#contact" data-sg-close>주문 · 문의 →</a></div>';
    return true;
  }

  function isOpen(){ return root.classList.contains('open'); }

  function open(id){
    if (!render(id)) return false;
    if (!isOpen()) {
      lastFocus = document.activeElement;
      root.classList.add('open');
      root.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      var x = root.querySelector('.sg-x');
      if (x) { try { x.focus({preventScroll:true}); } catch(e) { x.focus(); } }
    }
    if (scrollEl) scrollEl.scrollTop = 0;
    return true;
  }

  function close(){
    if (!isOpen()) return;
    root.classList.remove('open');
    root.setAttribute('aria-hidden', 'true');
    cur = null;
    var drawer = document.getElementById('cartDrawer');
    var det = document.getElementById('bookDetail');
    var pol = document.getElementById('policy-root');
    var other = (drawer && drawer.classList.contains('open')) ||
                (det && det.classList.contains('open')) ||
                (pol && pol.children.length > 0);
    if (!other) document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({preventScroll:true}); } catch(e) {} }
  }

  /* 클릭: [data-guide] 버튼이면 안내 창 열기 */
  document.addEventListener('click', function(e){
    if (!e.target.closest) return;
    var tg = e.target.closest('[data-guide]');
    if (tg) { e.preventDefault(); open(tg.getAttribute('data-guide')); return; }
    if (e.target.closest('[data-sg-close]')) { close(); return; }
    if (e.target === root) { close(); return; }
  });

  /* Esc — 안내 창이 열려 있을 때만 닫고, 아래 상세 창으로 전달하지 않는다 */
  window.addEventListener('keydown', function(e){
    if (!isOpen()) return;
    if (e.key === 'Escape' || e.key === 'Esc') {
      e.preventDefault(); e.stopPropagation(); close();
    }
  }, true);

  /* ── 버튼 붙이기 ── */
  var CARDMAP = {'bs-paper':'bs', 'bs-pdf':'bs'};

  /* 1) 시리즈 제목 아래 시리즈 전체 티칭 가이드 버튼 */
  var SERIES = {
    s2: ['series-wp', '와우파닉스 시리즈 티칭 가이드'],
    s1: ['series-pil', '필사 8권 티칭 가이드'],
    s4: ['bs', '박살내기 티칭 가이드'],
    s6: ['inn', '인성 문제집 티칭 가이드'],
    s3: ['series-kh', '안녕, 한글! 6권 티칭 가이드'],
    s7: ['series-gl', '글로벌 시리즈 티칭 가이드'],
    s8: ['series-vocab', '단어 뿌시기 7단계 티칭 가이드'],
    s9: ['series-reading', '샤온 리딩 12권 티칭 가이드']
  };
  Object.keys(SERIES).forEach(function(sid){
    var info = SERIES[sid];
    if (!has(info[0])) return;
    var art = document.getElementById(sid);
    if (!art) return;
    var host = art.querySelector('.series-head .reveal') || art.querySelector('.series-head');
    if (!host || host.querySelector('.sg-series-btn')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'sg-series-btn'; b.setAttribute('data-guide', info[0]);
    b.innerHTML = '🔒 ' + info[1] + ' · 구매 시 제공 <span aria-hidden="true">→</span>';
    host.appendChild(b);
  });

  /* 2) 도서 카드마다 「🔒 티칭 가이드 · 구매 시 제공」 버튼 */
  [].forEach.call(document.querySelectorAll('.pcard[id]'), function(c){
    var id = CARDMAP[c.id] || c.id;
    if (!has(id) || c.querySelector('.pcard-guide')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pcard-guide'; b.setAttribute('data-guide', id);
    b.innerHTML = LABEL;
    var more = c.querySelector('.pcard-more');
    if (more && more.parentNode === c) c.insertBefore(b, more); else c.appendChild(b);
  });

  /* 3) 「상세 보기」 버튼 옆에도 (인성 문제집·글로벌) */
  [].forEach.call(document.querySelectorAll('button.gmore[data-detail]'), function(btn){
    var id = btn.getAttribute('data-detail');
    if (!has(id)) return;
    var p = btn.parentNode;
    if (p.querySelector('.gguide[data-guide="' + id + '"]')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'gmore gguide'; b.setAttribute('data-guide', id);
    b.innerHTML = LABEL;
    p.insertBefore(b, btn.nextSibling);
  });

  /* 4) About 2027 인생기록책 */
  var acts = document.querySelector('#about2027 .story-acts');
  if (acts && has('about2027') && !acts.querySelector('.sg-about')) {
    var ab = document.createElement('button');
    ab.type = 'button'; ab.className = 'btn btn-ghost sg-about';
    ab.setAttribute('data-guide', 'about2027');
    ab.innerHTML = LABEL;
    acts.appendChild(ab);
  }

  window.MT_GUIDE = {open: open, close: close, has: has, render: render, data: DATA};
  window.MT_GUIDE_DATA = DATA;
})();
