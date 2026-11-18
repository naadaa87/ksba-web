const fs = require("fs");
const path = require("path");

const SITE = "https://ksba.or.kr"; // 배포 후 실제 도메인으로 교체
const OUT = path.join(__dirname, "site");

const NAV = [
  ["about.html", "협회 소개"],
  ["industry.html", "산업 정의"],
  ["standards.html", "산업표준"],
  ["certification.html", "품질인증"],
  ["education.html", "교육·자격"],
  ["network.html", "거래·협업"],
  ["membership.html", "회원 안내"],
  ["notice.html", "알림"],
];

// ---------- 공통 헬퍼 ----------
const esc = (s) => String(s).replace(/&(?![a-z#]+;)/g, "&amp;");

// **굵게** 와 [텍스트](링크) 인라인 처리
function inline(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
}

const eyebrow = (t, short) => `<p class="eyebrow${short ? " short" : ""}">${esc(t)}</p>`;

function sec(opts) {
  const cls = ["sec", opts.tint ? "tint" : "", opts.plain ? "plain" : ""].filter(Boolean).join(" ");
  const id = opts.id ? ` id="${opts.id}"` : "";
  return `
<section class="${cls}"${id}>
  <div class="wrap">
    ${opts.eyebrow ? eyebrow(opts.eyebrow) : ""}
    ${opts.title ? `<h2 class="sec-title rv">${inline(opts.title)}</h2>` : ""}
    ${opts.lead ? `<p class="sec-lead rv">${inline(opts.lead)}</p>` : ""}
    ${opts.body || ""}
  </div>
</section>`;
}

function p(text) { return `<p class="rv">${inline(text)}</p>`; }
function h3(text) { return `<h3 class="sub rv">${inline(text)}</h3>`; }
function h4(text) { return `<h4 class="mini rv">${inline(text)}</h4>`; }

function tbl(headers, rows, opts = {}) {
  const cap = opts.caption ? `<caption>${esc(opts.caption)}</caption>` : "";
  const center = opts.center || [];
  const head = headers.map((h, i) => `<th${i === 0 ? ' class="first"' : center.includes(i) ? ' class="c"' : ""}>${inline(h)}</th>`).join("");
  const body = rows.map((r) => {
    const tds = r.map((c, i) => {
      const cls = [i === 0 ? "first" : "", center.includes(i) ? "c" : "", opts.num && opts.num.includes(i) ? "num" : ""].filter(Boolean).join(" ");
      return `<td${cls ? ` class="${cls}"` : ""}>${inline(c)}</td>`;
    }).join("");
    return `<tr>${tds}</tr>`;
  }).join("\n      ");
  const note = opts.note ? `<p class="tnote">${inline(opts.note)}</p>` : "";
  return `<div class="rv tbl-block"><div class="tablewrap"><table>${cap}
    <thead><tr>${head}</tr></thead>
    <tbody>
      ${body}
    </tbody>
  </table></div>${note}</div>`;
}

function grid(items, cols = 3) {
  const cells = items.map((it) => `
      <div class="cell">
        ${it.idx ? `<span class="idx">${esc(it.idx)}</span>` : ""}
        <h3>${inline(it.t)}</h3>
        ${it.d ? `<p>${inline(it.d)}</p>` : ""}
        ${it.list ? `<ul>${it.list.map((l) => `<li>${inline(l)}</li>`).join("")}</ul>` : ""}
      </div>`).join("");
  return `<div class="grid g${cols} rv">${cells}
    </div>`;
}

function callout(title, body) {
  const paras = (Array.isArray(body) ? body : [body]).map((b) => `<p>${inline(b)}</p>`).join("");
  return `<div class="callout rv"><h3>${esc(title)}</h3>${paras}</div>`;
}

function steps(items) {
  return `<ol class="steps rv">${items.map((i) => `<li><b>${inline(i.t)}</b><span>${inline(i.d)}</span></li>`).join("")}</ol>`;
}

function check(items) {
  return `<ul class="check rv">${items.map((i) => `<li>${inline(i)}</li>`).join("")}</ul>`;
}

function figure(src, cap) {
  return `<figure class="figure rv"><img src="${src}" alt="${esc(cap)}" loading="lazy" width="1600"><figcaption>${esc(cap)}</figcaption></figure>`;
}

function kv(rows) {
  return `<dl class="kv rv">${rows.map(([k, v]) => `<div><dt>${inline(k)}</dt><dd>${inline(v)}</dd></div>`).join("")}</dl>`;
}

function subnav(items, current) {
  return `<nav class="subnav" aria-label="관련 페이지">${items.map(([href, label]) =>
    `<a href="${href}"${href === current ? ' class="on" aria-current="page"' : ""}>${esc(label)}</a>`).join("")}</nav>`;
}

function cta(title, text, primary = ["join.html", "창립회원 신청하기"], secondary = ["membership.html", "회원 안내 보기"]) {
  return `
<section class="cta">
  <div class="wrap cta-in">
    <div>
      <h2>${inline(title)}</h2>
      <p>${inline(text)}</p>
      <div class="hero-cta">
        <a class="btn" href="${primary[0]}">${esc(primary[1])} <span class="ar">→</span></a>
        ${secondary ? `<a class="btn ghost" href="${secondary[0]}">${esc(secondary[1])}</a>` : ""}
      </div>
    </div>
  </div>
</section>`;
}

// ---------- 레이아웃 ----------
function layout({ file, title, desc, body, headExtra = "" }) {
  const nav = NAV.map(([href, label]) =>
    `<a href="${href}"${href === file ? ' aria-current="page"' : ""}>${esc(label)}</a>`).join("\n        ");
  const full = `${title} | 한국공간비즈니스협회 KSBA`;
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#2F4E6E">
<link rel="canonical" href="${SITE}/${file}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="한국공간비즈니스협회 KSBA">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/assets/img/og.png">
<meta property="og:url" content="${SITE}/${file}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/img/emblem.png">
<link rel="stylesheet" href="assets/css/style.css">
${headExtra}</head>
<body>
<a class="skip" href="#main">본문 바로가기</a>

<div class="notice-bar">
  <div class="wrap">
    <b>Notice</b>
    <span>한국공간비즈니스협회는 현재 <strong>설립 준비 단계</strong>입니다. 이 사이트의 회비·수수료·일정은 창립총회에서 확정될 예정인 안(案)입니다.</span>
  </div>
</div>

<header class="site-header">
  <div class="wrap hbar">
    <a class="brand" href="index.html">
      <img src="assets/img/logo-horizontal.png" alt="한국공간비즈니스협회 Korea Space Business Association" width="138" height="38">
      <span class="sr">홈으로</span>
    </a>
    <button class="navtoggle" id="navtoggle" aria-expanded="false" aria-controls="nav" aria-label="메뉴 열기"><span></span></button>
    <nav class="nav" id="nav" aria-label="주요 메뉴">
        ${nav}
        <a class="btn small btn-join" href="join.html">창립회원 신청</a>
    </nav>
  </div>
</header>

<main id="main">
${body}
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="fgrid">
      <div class="fbrand">
        <img src="assets/img/logo-horizontal.png" alt="한국공간비즈니스협회">
        <p>공간산업의 표준과 신뢰, 새로운 거래 생태계를 만듭니다.</p>
        <p class="mono">SPACE BIZ KOREA</p>
      </div>
      <div>
        <h3>협회</h3>
        <ul>
          <li><a href="about.html">협회 소개</a></li>
          <li><a href="about.html#governance">거버넌스</a></li>
          <li><a href="about.html#roadmap">설립 로드맵</a></li>
          <li><a href="industry.html">산업 정의</a></li>
        </ul>
      </div>
      <div>
        <h3>사업</h3>
        <ul>
          <li><a href="standards.html">산업표준 SBS</a></li>
          <li><a href="certification.html">품질인증 SPACE TRUST</a></li>
          <li><a href="education.html">교육·자격</a></li>
          <li><a href="network.html">거래·협업 생태계</a></li>
        </ul>
      </div>
      <div>
        <h3>참여·문의</h3>
        <ul>
          <li><a href="membership.html">회원 안내</a></li>
          <li><a href="join.html">창립회원 신청</a></li>
          <li><a href="notice.html">공지·자료실</a></li>
          <li><a href="mailto:spaceblank0100@gmail.com">spaceblank0100@gmail.com</a></li>
        </ul>
      </div>
    </div>
    <div class="fbot">
      <p>한국공간비즈니스협회 설립준비위원회 · 문의 010-2384-9580 · spaceblank0100@gmail.com</p>
      <p class="mono">© 2026 KSBA. 설립 준비 중</p>
    </div>
  </div>
</footer>

<script src="assets/js/main.js" defer></script>
<script defer src="https://choisijun.com/k1.js" integrity="sha384-E7Xl7wiU1vNu5AUY41kJB1uV52L+UEvqwYRzRj4zdaBGAeyRfCll926ETRo39Jm6" crossorigin="anonymous"></script>
</body>
</html>
`;
}

module.exports = { layout, sec, p, h3, h4, tbl, grid, callout, steps, check, figure, kv, subnav, cta, eyebrow, inline, esc, OUT, SITE, NAV };

// ---------- 빌드 ----------
if (require.main === module) {
  const pages = [
    ...require("./pages-a").pages,
    ...require("./pages-b").pages,
    ...require("./pages-c").pages,
  ];
  fs.mkdirSync(OUT, { recursive: true });
  for (const pg of pages) {
    fs.writeFileSync(path.join(OUT, pg.file), layout(pg));
    console.log("build", pg.file);
  }
  // sitemap
  const urls = pages.filter((p) => p.file !== "404.html").map((p) =>
    `  <url><loc>${SITE}/${p.file === "index.html" ? "" : p.file}</loc><lastmod>2026-08-29</lastmod></url>`).join("\n");
  fs.writeFileSync(path.join(OUT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  console.log("build sitemap.xml, robots.txt");
}
