/* About 2027 · 인생기록책 — 파스텔 풍경 표지 6종 (고객 페이지·관리자 조판 공용)
   표지 그림은 assets/covers/ 의 JPEG(1200×1703 비율의 A5 세로)이고,
   제목·지은이·출판사 글자는 이 SVG가 이미지 위에 얹는다. */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var COVERS = [
    { id: 1, name: '봄 벚꽃 들판', desc: '벚꽃과 햇살 가득한 파스텔 봄 들판', img: 'assets/covers/cover-1-spring-blossom.jpg', accent: '#B06377', pos: 'top', y: 17, op: 0.82 },
    { id: 2, name: '여름 바다', desc: '에메랄드빛 바다와 반짝이는 윤슬', img: 'assets/covers/cover-2-summer-sea.jpg', accent: '#3A8A84', pos: 'top', y: 17, op: 0.82 },
    { id: 3, name: '가을 호수', desc: '노을 물든 호수와 단풍', img: 'assets/covers/cover-3-autumn-lake.jpg', accent: '#B25E3E', pos: 'top', y: 17, op: 0.82 },
    { id: 4, name: '겨울 마을', desc: '눈 내리는 포근한 설원 마을', img: 'assets/covers/cover-4-winter-village.jpg', accent: '#54789F', pos: 'top', y: 17, op: 0.82 },
    { id: 5, name: '복숭아 하늘', desc: '라벤더와 복숭아빛 구름', img: 'assets/covers/cover-5-peach-sky.jpg', accent: '#8767A1', pos: 'mid', op: 0.78 },
    { id: 6, name: '달빛 숲', desc: '별빛과 달빛이 내린 고요한 밤 숲', img: 'assets/covers/cover-6-star-night.jpg', accent: '#64589E', pos: 'bottom', op: 0.84 }
  ];

  /* 글자 폭을 대략 재서 제목을 2~3줄로 고르게 나눈다 (한글 1, 영문·숫자 0.58, 띄어쓰기 0.3) */
  function cw(ch) {
    if (ch === ' ') return 0.3;
    if (/[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/.test(ch)) return 1;
    return 0.56;
  }
  function ems(s) {
    var t = 0;
    for (var i = 0; i < s.length; i++) t += cw(s[i]);
    return t;
  }
  function wrapEm(text, maxEm) {
    var t = String(text || '').trim();
    if (!t) return [''];
    var words = t.split(/\s+/), chunks = [];
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (ems(w) <= maxEm) { chunks.push(w); continue; }
      var cur = '';
      for (var j = 0; j < w.length; j++) {
        if (cur && ems(cur + w[j]) > maxEm) { chunks.push(cur); cur = w[j]; }
        else cur += w[j];
      }
      if (cur) chunks.push(cur);
    }
    var lines = [], line = '';
    for (var k = 0; k < chunks.length; k++) {
      var c = chunks[k];
      if (!line) { line = c; continue; }
      if (ems(line + ' ' + c) <= maxEm) line += ' ' + c;
      else { lines.push(line); line = c; }
    }
    if (line) lines.push(line);
    if (lines.length > 3) {
      lines = lines.slice(0, 3);
      var last = lines[2];
      while (last.length > 1 && ems(last + '…') > maxEm) last = last.slice(0, -1);
      lines[2] = last + '…';
    }
    return lines;
  }
  /* 예전 호출부 호환: 글자 수 기준 줄바꿈 */
  function wrap(text, maxChars) {
    var t = String(text || '').trim();
    if (!t) return [''];
    var words = t.split(/\s+/), lines = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (!cur) { cur = w; continue; }
      if ((cur + ' ' + w).length <= maxChars) cur += ' ' + w;
      else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function svg(n, o) {
    o = o || {};
    var year = o.year || 2027;
    var idx = Math.round(Number(n));
    if (!(idx >= 1)) idx = 1;
    idx = ((idx - 1) % COVERS.length) + 1;   /* 예전 표지 번호(7~10)도 6종 안으로 자연스럽게 돌아온다 */
    var c = COVERS[idx - 1];
    var title = String(o.title || ('About ' + year)).trim() || ('About ' + year);
    var author = String(o.author || '').trim();

    var W = 148, H = 210;
    var cardX = 15, cardW = 118, innerW = 104;
    var maxEm = 6.2;
    var lines = wrapEm(title, maxEm);
    var maxLine = 0;
    for (var i = 0; i < lines.length; i++) maxLine = Math.max(maxLine, ems(lines[i]));
    var size = Math.min(17.5, innerW / Math.max(maxLine, 1));
    if (size < 11) size = 11;
    size = Math.round(size * 10) / 10;
    var lh = size * 1.3;

    var padTop = 11, padBot = 9;
    var kickerH = 6.2, gap1 = 4.2;
    var titleH = lines.length * lh;
    var hasAuthor = !!author;
    var gap2 = 5.4, ruleH = 0.8, gap3 = 4.4, authorH = 7.4;
    var gap4 = 6.6, brandH = 5.2;
    var cardH = padTop + kickerH + gap1 + titleH +
      (hasAuthor ? gap2 + ruleH + gap3 + authorH : 0) + gap4 + brandH + padBot;

    var y0;
    if (c.pos === 'mid') y0 = (H - cardH) / 2;
    else if (c.pos === 'bottom') y0 = 197 - cardH;
    else y0 = c.y;
    y0 = Math.round(y0 * 10) / 10;

    var t = '#3A342C', tA = '#5A5145', tB = '#8A7F6E';

    var head = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' + W + ' ' + H +
      '" width="' + (o.w || '100%') + '" height="' + (o.h || '100%') +
      '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(title) + ' 표지">';
    var body = '';
    body += '<image href="' + c.img + '" xlink:href="' + c.img + '" x="0" y="0" width="' + W + '" height="' + H + '" preserveAspectRatio="xMidYMid slice"/>';

    /* 종이 라벨 같은 반투명 카드 */
    body += '<rect x="' + cardX + '" y="' + y0 + '" width="' + cardW + '" height="' + cardH.toFixed(1) + '" rx="2.6" fill="#FFFCF6" opacity="' + c.op + '"/>';
    body += '<rect x="' + (cardX + 0.3) + '" y="' + (y0 + 0.3) + '" width="' + (cardW - 0.6) + '" height="' + (cardH - 0.6).toFixed(1) + '" rx="2.4" fill="none" stroke="#FFFFFF" stroke-width=".45" opacity=".9"/>';

    var cy = y0 + padTop;
    body += '<text x="74" y="' + (cy + 5.2).toFixed(1) + '" text-anchor="middle" font-family="Cormorant, serif" font-size="6.4" font-weight="600" letter-spacing="2.4" fill="' + c.accent + '">ABOUT ' + year + '</text>';
    cy += kickerH + gap1;

    for (var i2 = 0; i2 < lines.length; i2++) {
      body += '<text x="74" y="' + (cy + size * 0.84).toFixed(1) + '" text-anchor="middle" font-family="SerifKR, Noto Serif KR, serif" font-size="' + size + '" font-weight="700" letter-spacing="-.02em" fill="' + t + '">' + esc(lines[i2]) + '</text>';
      cy += lh;
    }

    if (hasAuthor) {
      cy += gap2;
      body += '<line x1="65" y1="' + (cy + ruleH / 2).toFixed(1) + '" x2="83" y2="' + (cy + ruleH / 2).toFixed(1) + '" stroke="' + c.accent + '" stroke-width=".55" opacity=".7"/>';
      cy += ruleH + gap3;
      body += '<text x="74" y="' + (cy + authorH * 0.84).toFixed(1) + '" text-anchor="middle" font-family="SerifKR, Noto Serif KR, serif" font-size="7.4" font-weight="400" fill="' + tA + '">지은이 ' + esc(author) + '</text>';
      cy += authorH;
    }

    cy += gap4;
    body += '<text x="74" y="' + (cy + brandH * 0.86).toFixed(1) + '" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="5.2" font-weight="600" letter-spacing="1.3" fill="' + tB + '">도서출판 마음토닥</text>';

    return head + body + '</svg>';
  }

  global.AboutCovers = { list: COVERS, svg: svg, wrap: wrap };
})(window);
