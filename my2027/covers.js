/* About 2027 · 인생기록책 — 표지 10종 (고객 페이지·관리자 조판 공용)
   해마다 색과 배치가 조금씩 달라지도록 연도에서 색을 계산한다. */
(function (global) {
  'use strict';

  function h(deg) { return ((deg % 360) + 360) % 360; }
  function hsl(hh, s, l, a) {
    return 'hsla(' + Math.round(h(hh)) + ',' + s + '%,' + l + '%,' + (a === undefined ? 1 : a) + ')';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  /* 제목 줄바꿈: 글자 폭을 대략 계산해 2~3줄로 나눈다 */
  function wrap(text, maxChars) {
    var t = String(text || '').trim();
    if (!t) return [''];
    var words = t.split(/\s+/);
    var lines = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (!cur) { cur = w; continue; }
      if ((cur + ' ' + w).length <= maxChars) cur += ' ' + w;
      else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    if (lines.length > 3) {
      lines = lines.slice(0, 3);
      lines[2] = lines[2].substring(0, Math.max(4, maxChars - 1)) + '…';
    }
    return lines;
  }

  var COVERS = [
    { id: 1, name: '밤의 기록', desc: '남색 바탕에 금빛 한 줄' },
    { id: 2, name: '여백', desc: '아이보리 바탕, 큰 원 하나' },
    { id: 3, name: '봄빛 아치', desc: '살구빛 바탕, 둥근 아치' },
    { id: 4, name: '초록 숲', desc: '짙은 초록, 잎사귀 선' },
    { id: 5, name: '모눈 노트', desc: '모눈 위에 손글씨처럼' },
    { id: 6, name: '사진 한 장', desc: '위쪽에 사진이 들어가는 표지' },
    { id: 7, name: '금빛 테두리', desc: '이중 금테, 가운데 제목' },
    { id: 8, name: '물결', desc: '아래로 잔잔한 물결' },
    { id: 9, name: '숫자 2027', desc: '연도를 크게 세운 표지' },
    { id: 10, name: '작은 정원', desc: '모서리에 식물 선그림' }
  ];

  /* 연도에 따른 색 이동값 */
  function shift(year) { return (Number(year || 2027) - 2027) * 26; }

  function titleBlock(o, opt) {
    var lines = wrap(o.title || ('About ' + o.year), opt.maxChars || 9);
    var size = opt.size;
    var lh = size * 1.32;
    var startY = opt.y - (lines.length - 1) * lh / 2;
    var out = '';
    for (var i = 0; i < lines.length; i++) {
      out += '<text x="' + opt.x + '" y="' + (startY + i * lh).toFixed(1) + '" text-anchor="' + (opt.anchor || 'middle') +
        '" font-family="' + (opt.font || 'Noto Serif KR, serif') + '" font-size="' + size + '" font-weight="' + (opt.weight || 600) +
        '" fill="' + opt.color + '" letter-spacing="' + (opt.spacing || -0.5) + '">' + esc(lines[i]) + '</text>';
    }
    return out;
  }

  function svg(n, o) {
    o = o || {};
    var year = o.year || 2027;
    var sh = shift(year);
    var W = 148, H = 210;
    var title = o.title || ('About ' + year);
    var author = o.author || '';
    var head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 148 210" width="' + (o.w || '100%') + '" height="' + (o.h || '100%') +
      '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(title) + ' 표지">';
    var defs = '';
    var body = '';
    var foot = '';
    var brand = '도서출판 마음토닥';

    switch (Number(n)) {
      case 1: { /* 밤의 기록 */
        var bg1 = hsl(222 + sh, 30, 15), bg2 = hsl(232 + sh, 34, 24), gold = hsl(40 + sh, 52, 66);
        defs = '<linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + bg1 + '"/><stop offset="1" stop-color="' + bg2 + '"/></linearGradient>';
        body += '<rect width="148" height="210" fill="url(#g1)"/>';
        var stars = [[22, 34], [118, 28], [40, 62], [96, 74], [128, 108], [64, 22], [18, 120], [110, 150], [86, 40], [30, 168]];
        for (var i = 0; i < stars.length; i++) {
          body += '<circle cx="' + stars[i][0] + '" cy="' + stars[i][1] + '" r="' + (i % 3 === 0 ? 1.1 : 0.7) + '" fill="' + hsl(45 + sh, 60, 82, .8) + '"/>';
        }
        body += '<circle cx="112" cy="52" r="15" fill="' + hsl(45 + sh, 55, 78, .12) + '"/><circle cx="112" cy="52" r="7.5" fill="' + hsl(45 + sh, 58, 80, .9) + '"/>';
        body += '<line x1="20" y1="96" x2="44" y2="96" stroke="' + gold + '" stroke-width=".6"/>';
        body += '<text x="20" y="88" font-family="Cormorant, serif" font-size="7.5" letter-spacing="2.4" fill="' + hsl(45 + sh, 40, 78, .85) + '">ABOUT ' + year + '</text>';
        body += titleBlock(o, { title: title, year: year, x: 74, y: 128, size: title.length > 22 ? 12.5 : (title.length > 12 ? 15 : 18), color: hsl(45 + sh, 24, 96), maxChars: 8, spacing: 0.4 });
        body += '<line x1="20" y1="152" x2="74" y2="152" stroke="' + gold + '" stroke-width=".5" opacity=".7"/>';
        if (author) body += '<text x="74" y="166" text-anchor="middle" font-family="Noto Serif KR, serif" font-size="8" fill="' + hsl(45 + sh, 30, 88, .92) + '">지은이 ' + esc(author) + '</text>';
        foot = '<text x="74" y="194" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="5.6" letter-spacing="1.4" fill="' + hsl(45 + sh, 30, 80, .8) + '">' + brand + '</text>';
        break;
      }
      case 2: { /* 여백 */
        var paper = hsl(40, 40, 97), ink = hsl(220 + sh, 14, 18), accent = hsl(20 + sh, 42, 52);
        body += '<rect width="148" height="210" fill="' + paper + '"/>';
        body += '<circle cx="' + (year % 2 ? 112 : 36) + '" cy="150" r="46" fill="' + hsl(35 + sh, 40, 90) + '"/>';
        body += '<rect x="14" y="14" width="120" height="182" fill="none" stroke="' + hsl(35 + sh, 25, 80) + '" stroke-width=".4"/>';
        body += '<text x="24" y="46" font-family="Cormorant, serif" font-size="8" letter-spacing="2.6" fill="' + accent + '">ABOUT ' + year + '</text>';
        body += titleBlock(o, { title: title, year: year, x: 24, y: 82, anchor: 'start', size: title.length > 22 ? 12 : (title.length > 12 ? 14.5 : 17), color: ink, maxChars: 7, spacing: 0 });
        body += '<line x1="24" y1="104" x2="58" y2="104" stroke="' + accent + '" stroke-width=".7"/>';
        if (author) body += '<text x="24" y="120" font-family="Noto Serif KR, serif" font-size="7.6" fill="' + hsl(220 + sh, 12, 32) + '">지은이 ' + esc(author) + '</text>';
        foot = '<text x="24" y="186" font-family="Pretendard, sans-serif" font-size="5.6" letter-spacing="1.2" fill="' + hsl(220 + sh, 10, 45) + '">' + brand + '</text>';
        break;
      }
      case 3: { /* 봄빛 아치 */
        var c1 = hsl(14 + sh, 62, 92), c2 = hsl(24 + sh, 55, 84), terra = hsl(12 + sh, 46, 40);
        defs = '<linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>';
        body += '<rect width="148" height="210" fill="url(#g3)"/>';
        body += '<path d="M40 210V96a34 34 0 0 1 68 0v114z" fill="' + hsl(30 + sh, 60, 97, .72) + '"/>';
        body += '<path d="M40 210V96a34 34 0 0 1 68 0v114" fill="none" stroke="' + hsl(12 + sh, 45, 62, .35) + '" stroke-width=".5"/>';
        body += '<text x="74" y="60" text-anchor="middle" font-family="Cormorant, serif" font-size="9" letter-spacing="3" fill="' + terra + '">ABOUT ' + year + '</text>';
        body += titleBlock(o, { title: title, year: year, x: 74, y: 118, size: title.length > 22 ? 11 : (title.length > 12 ? 13.5 : 16), color: terra, maxChars: 7, spacing: -0.3 });
        if (author) body += '<text x="74" y="152" text-anchor="middle" font-family="Noto Serif KR, serif" font-size="7.4" fill="' + hsl(12 + sh, 40, 36) + '">지은이 ' + esc(author) + '</text>';
        foot = '<text x="74" y="188" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="5.4" letter-spacing="1.2" fill="' + hsl(12 + sh, 35, 40, .8) + '">' + brand + '</text>';
        break;
      }
      case 4: { /* 초록 숲 */
        var deep = hsl(150 + sh, 26, 20), leaf = hsl(140 + sh, 30, 78);
        body += '<rect width="148" height="210" fill="' + deep + '"/>';
        body += '<rect x="0" y="0" width="148" height="210" fill="none" stroke="' + hsl(45 + sh, 25, 60, .28) + '" stroke-width=".5"/>';
        for (var k = 0; k < 5; k++) {
          var yy = 34 + k * 12;
          body += '<path d="M18 ' + yy + 'c8-6 16-6 24 0" fill="none" stroke="' + leaf + '" stroke-width=".45" opacity="' + (0.35 - k * 0.04) + '"/>';
          body += '<path d="M106 ' + (yy + 8) + 'c8-6 16-6 24 0" fill="none" stroke="' + leaf + '" stroke-width=".45" opacity="' + (0.35 - k * 0.04) + '"/>';
        }
        body += '<text x="74" y="72" text-anchor="middle" font-family="Cormorant, serif" font-size="8" letter-spacing="3.2" fill="' + hsl(45 + sh, 30, 70) + '">ABOUT ' + year + '</text>';
        body += titleBlock(o, { title: title, year: year, x: 74, y: 118, size: title.length > 22 ? 12.5 : (title.length > 12 ? 15 : 17.5), color: hsl(45, 30, 96), maxChars: 8, spacing: 0.2 });
        body += '<line x1="56" y1="144" x2="92" y2="144" stroke="' + hsl(45 + sh, 32, 66, .6) + '" stroke-width=".5"/>';
        if (author) body += '<text x="74" y="158" text-anchor="middle" font-family="Noto Serif KR, serif" font-size="7.4" fill="' + hsl(45, 26, 90) + '">지은이 ' + esc(author) + '</text>';
        foot = '<text x="74" y="190" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="5.4" letter-spacing="1.3" fill="' + hsl(45, 22, 76, .82) + '">' + brand + '</text>';
        break;
      }
      case 5: { /* 모눈 노트 */
        var npaper = hsl(45, 45, 97), line = hsl(200 + sh, 22, 84), inkc = hsl(215 + sh, 22, 24), hl = hsl(48 + sh, 78, 72, .55);
        body += '<rect width="148" height="210" fill="' + npaper + '"/>';
        for (var gx = 0; gx <= 148; gx += 8) body += '<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="210" stroke="' + line + '" stroke-width=".25"/>';
        for (var gy = 0; gy <= 210; gy += 8) body += '<line x1="0" y1="' + gy + '" x2="148" y2="' + gy + '" stroke="' + line + '" stroke-width=".25"/>';
        body += '<rect x="16" y="96" width="116" height="16" fill="' + hl + '"/>';
        body += '<text x="20" y="52" font-family="Cormorant, serif" font-style="italic" font-size="9" fill="' + inkc + '">About ' + year + '</text>';
        body += titleBlock(o, { title: title, year: year, x: 20, y: 108, anchor: 'start', size: title.length > 20 ? 12 : (title.length > 10 ? 14.5 : 17), color: inkc, maxChars: 8, spacing: -0.6, font: 'Noto Serif KR, serif' });
        body += '<line x1="20" y1="128" x2="86" y2="128" stroke="' + inkc + '" stroke-width=".4" opacity=".5"/>';
        if (author) body += '<text x="20" y="146" font-family="Noto Serif KR, serif" font-size="7.6" fill="' + hsl(215 + sh, 18, 34) + '">지은이 ' + esc(author) + '</text>';
        foot = '<text x="20" y="190" font-family="Pretendard, sans-serif" font-size="5.4" letter-spacing="1.2" fill="' + hsl(215 + sh, 14, 46) + '">' + brand + '</text>';
        break;
      }
      case 6: { /* 사진 한 장 */
        var wpaper = '#FFFFFF', frame = hsl(35 + sh, 28, 88), capt = hsl(215 + sh, 16, 26);
        body += '<rect width="148" height="210" fill="' + wpaper + '"/>';
        body += '<rect x="0" y="0" width="148" height="112" fill="' + hsl(200 + sh, 25, 94) + '"/>';
        body += '<rect x="12" y="12" width="124" height="88" fill="none" stroke="' + frame + '" stroke-width=".6"/>';
        body += '<path d="M60 62l8-10 8 10 6-7 10 12H50z" fill="' + hsl(200 + sh, 22, 82) + '"/>';
        body += '<circle cx="58" cy="40" r="5" fill="' + hsl(200 + sh, 22, 82) + '"/>';
        body += '<text x="74" y="140" text-anchor="middle" font-family="Cormorant, serif" font-size="8" letter-spacing="2.8" fill="' + hsl(20 + sh, 40, 50) + '">ABOUT ' + year + '</text>';
        body += titleBlock(o, { title: title, year: year, x: 74, y: 160, size: title.length > 22 ? 11 : (title.length > 12 ? 13.5 : 16), color: capt, maxChars: 8 });
        if (author) body += '<text x="74" y="182" text-anchor="middle" font-family="Noto Serif KR, serif" font-size="7" fill="' + hsl(215 + sh, 14, 40) + '">지은이 ' + esc(author) + '</text>';
        foot = '<text x="74" y="198" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="5.2" letter-spacing="1.1" fill="' + hsl(215 + sh, 10, 56) + '">' + brand + '</text>';
        break;
      }
      case 7: { /* 금빛 테두리 */
        var ivory = hsl(42 + sh, 40, 95), gold2 = hsl(42 + sh, 42, 58), ink7 = hsl(30 + sh, 22, 22);
        body += '<rect width="148" height="210" fill="' + ivory + '"/>';
        body += '<rect x="8" y="8" width="132" height="194" fill="none" stroke="' + gold2 + '" stroke-width=".8"/>';
        body += '<rect x="11.2" y="11.2" width="125.6" height="187.6" fill="none" stroke="' + gold2 + '" stroke-width=".3" opacity=".7"/>';
        [[8, 8], [140, 8], [8, 202], [140, 202]].forEach(function (p) {
          body += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.2" fill="' + gold2 + '"/>';
        });
        body += '<text x="74" y="60" text-anchor="middle" font-family="Cormorant, serif" font-size="9" letter-spacing="3.4" fill="' + gold2 + '">ABOUT ' + year + '</text>';
        body += '<line x1="46" y1="70" x2="102" y2="70" stroke="' + gold2 + '" stroke-width=".3"/>';
        body += titleBlock(o, { title: title, year: year, x: 74, y: 112, size: title.length > 22 ? 12 : (title.length > 12 ? 15 : 18), color: ink7, maxChars: 7.5, spacing: -0.2 });
        body += '<line x1="60" y1="138" x2="88" y2="138" stroke="' + gold2 + '" stroke-width=".4"/>';
        if (author) body += '<text x="74" y="154" text-anchor="middle" font-family="Noto Serif KR, serif" font-size="7.4" fill="' + hsl(30 + sh, 18, 34) + '">지은이 ' + esc(author) + '</text>';
        foot = '<text x="74" y="186" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="5.4" letter-spacing="1.3" fill="' + hsl(30 + sh, 16, 48) + '">' + brand + '</text>';
        break;
      }
      case 8: { /* 물결 */
        var sky = hsl(200 + sh, 40, 96), sea1 = hsl(200 + sh, 42, 74), sea2 = hsl(205 + sh, 40, 62), ink8 = hsl(210 + sh, 30, 22);
        defs = '<linearGradient id="g8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky + '"/><stop offset="1" stop-color="' + hsl(200 + sh, 45, 92) + '"/></linearGradient>';
        body += '<rect width="148" height="210" fill="url(#g8)"/>';
        body += '<path d="M0 168c18-10 30 10 46 2s26-14 44-6 34 12 58 2v44H0z" fill="' + sea1 + '" opacity=".85"/>';
        body += '<path d="M0 182c20-8 32 8 50 2s28-10 44-4 30 10 54 4v26H0z" fill="' + sea2 + '" opacity=".9"/>';
        body += '<text x="74" y="58" text-anchor="middle" font-family="Cormorant, serif" font-size="8.5" letter-spacing="3" fill="' + hsl(205 + sh, 35, 42) + '">ABOUT ' + year + '</text>';
        body += titleBlock(o, { title: title, year: year, x: 74, y: 100, size: title.length > 22 ? 12 : (title.length > 12 ? 15 : 17.5), color: ink8, maxChars: 8 });
        if (author) body += '<text x="74" y="128" text-anchor="middle" font-family="Noto Serif KR, serif" font-size="7.4" fill="' + hsl(210 + sh, 20, 36) + '">지은이 ' + esc(author) + '</text>';
        foot = '<text x="74" y="202" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="5.4" letter-spacing="1.2" fill="#FFFFFF" opacity=".85">' + brand + '</text>';
        break;
      }
      case 9: { /* 숫자 2027 */
        var dk = hsl(20 + sh, 24, 20), cr = hsl(40, 45, 96);
        body += '<rect width="148" height="210" fill="' + dk + '"/>';
        body += '<text x="74" y="112" text-anchor="middle" font-family="Cormorant, serif" font-size="62" font-weight="300" letter-spacing="-2" fill="' + hsl(40 + sh, 30, 88, .18) + '">' + year + '</text>';
        body += '<text x="74" y="72" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="6.4" letter-spacing="3" fill="' + hsl(40 + sh, 40, 70) + '">MY OWN RECORD BOOK</text>';
        body += titleBlock(o, { title: title, year: year, x: 74, y: 150, size: title.length > 22 ? 11.5 : (title.length > 12 ? 14 : 16.5), color: cr, maxChars: 8.5 });
        if (author) body += '<text x="74" y="172" text-anchor="middle" font-family="Noto Serif KR, serif" font-size="7.2" fill="' + hsl(40, 30, 86, .9) + '">지은이 ' + esc(author) + '</text>';
        foot = '<text x="74" y="196" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="5.4" letter-spacing="1.3" fill="' + hsl(40, 25, 70, .8) + '">' + brand + '</text>';
        break;
      }
      default: { /* 10 작은 정원 */
        var cp = hsl(48, 45, 96), grn = hsl(140 + sh, 30, 34), ink10 = hsl(150 + sh, 18, 22);
        body += '<rect width="148" height="210" fill="' + cp + '"/>';
        body += '<path d="M12 12c10 2 16 8 18 18" fill="none" stroke="' + grn + '" stroke-width=".5" opacity=".55"/>';
        body += '<path d="M136 198c-10-2-16-8-18-18" fill="none" stroke="' + grn + '" stroke-width=".5" opacity=".55"/>';
        [[18, 20], [130, 190], [18, 190], [130, 20]].forEach(function (p, idx) {
          body += '<path d="M' + p[0] + ' ' + p[1] + 'c4-7 11-7 14 0-7 4-11 4-14 0z" fill="' + grn + '" opacity=".18"/>';
        });
        body += '<text x="74" y="62" text-anchor="middle" font-family="Cormorant, serif" font-size="8" letter-spacing="2.6" fill="' + grn + '">ABOUT ' + year + '</text>';
        body += titleBlock(o, { title: title, year: year, x: 74, y: 110, size: title.length > 22 ? 12 : (title.length > 12 ? 14.5 : 17), color: ink10, maxChars: 8 });
        body += '<line x1="62" y1="136" x2="86" y2="136" stroke="' + grn + '" stroke-width=".4" opacity=".6"/>';
        if (author) body += '<text x="74" y="152" text-anchor="middle" font-family="Noto Serif KR, serif" font-size="7.4" fill="' + hsl(150 + sh, 14, 32) + '">지은이 ' + esc(author) + '</text>';
        foot = '<text x="74" y="186" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="5.4" letter-spacing="1.2" fill="' + hsl(150 + sh, 12, 44) + '">' + brand + '</text>';
        break;
      }
    }

    return head + (defs ? '<defs>' + defs + '</defs>' : '') + body + foot + '</svg>';
  }

  global.AboutCovers = { list: COVERS, svg: svg, wrap: wrap };
})(window);
