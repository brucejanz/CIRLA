// Builds the site: content/ (one HTML fragment per page) -> docs/ (what GitHub Pages serves). No packages needed.
// Run: npm run build. All links are relative, so docs/index.html also opens straight from disk.
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(import.meta.dirname, '..'), OUT = path.join(ROOT, 'docs');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
const NAME = 'Centre for Interdisciplinary Research in the Liberal Arts', EMAIL = 'bruce.janz@ucf.edu';
const WAYBACK = 'https://web.archive.org/web/2001/';
// links.json: what the December 2026 link check found. now = new address, copy = saved Internet Archive copy, gone = neither. Links not listed are left alone.
const LINKS = JSON.parse(fs.readFileSync(path.join(ROOT, 'links.json'), 'utf8'));
const CONFS = {
  1996: { title: 'Liberal Arts and the Future of University Education', when: '10-12 May 1996, Banff Centre for Conferences', bar: '#d8301a', on: '#fff', imgs: [['poster-1996b.png', 625, 357, 'Poster: liberal arts and the future of university education, in many typefaces on red and black'], ['poster-1996a.jpg', 451, 456, 'Poster picture: rows of leaning, brightly coloured towers among trees, titled Rehearsing Possible Futures: Finding Room in the Ivory Tower']], credit: 'Poster by Janice Mackett-Stout', also: 'CIRLA’s second conference, held with the University of Alberta’s Women in Scholarship, Engineering, Science and Technology (WISEST) and its United Church Chaplaincy.' },
  1998: { title: 'Generating Surprises: The Post/Disciplinary University', when: '7-10 May 1998, Banff Centre for Conferences', bar: '#ffe81a', on: '#14183c', imgs: [['poster-1998.jpg', 777, 1190, 'Poster: a yellow ribbon reading Cirla ’98 Generating Surprises unrolls over a face built from diagrams, formulas and handwriting']], credit: 'Poster by Keith B. Harder', also: 'CIRLA’s third conference.' },
  2002: { title: 'Playing the Wild Card: Un/Disciplined Thoughts on Wild(er)ness', when: '9-12 May 2002, Banff Centre for Conferences', bar: '#0b2b4d', on: '#fff', imgs: [['poster-2002.jpg', 1440, 932, 'Poster: a white coyote howls at a queen-of-diamonds moon above mountains made of playing cards, with a compass and a contour map']], credit: 'Poster art by Keith B. Harder', also: 'CIRLA’s fourth and last conference.' },
};
const PAGES = {
  about: ['About CIRLA', 'History, mandate and support'],
  'cirla-1996': [CONFS[1996].title, '1996: overview', 1996], 'program-1996': ['1996 program', '1996: program', 1996], 'abstracts-1996': ['1996 abstracts', '1996: abstracts', 1996],
  'cirla-1998': [CONFS[1998].title, '1998: overview', 1998], 'program-1998': ['1998 program', '1998: program', 1998],
  'cirla-2002': [CONFS[2002].title, '2002: overview', 2002], 'program-2002': ['2002 program', '2002: program', 2002], 'abstracts-2002': ['2002 abstracts', '2002: abstracts', 2002],
  dianoia: ['Dianoia: A Liberal Arts Interdisciplinary Journal', 'About the journal'], 'dianoia-contents': ['Dianoia: tables of contents, 1990-1996', 'Tables of contents'],
  campus: ['Colloquia, visiting scholars and the newspaper column', 'Colloquia, visitors and the column'], 'cirla-l': ['CIRLA-L', 'CIRLA-L, the email list'], links: ['Links on interdisciplinarity', 'Links on interdisciplinarity'],
};
const GROUPS = [['Conferences', Object.keys(PAGES).filter((p) => PAGES[p][2])], ['Dianoia', ['dianoia', 'dianoia-contents']], ['The Centre', ['about', 'campus', 'cirla-l', 'links']]];
const NOTES = {
  'program-1996': 'As last revised on 29 April 1996, before the conference. Titles link to abstracts where there is one.',
  'abstracts-1996': 'As posted in April 1996. Not every speaker sent one.',
  'program-1998': 'As last revised on 8 April 1998, before the conference. Speakers marked * were still to be confirmed. Breaks, and places still marked “to be announced”, are left out. No abstracts survive for this conference.',
  'program-2002': 'From the last schedule on file, updated in late April 2002. Every title links to its abstract.',
  'abstracts-2002': 'Abstracts for the papers in the final program. Where a presenter had posted a longer text, only the abstract is given here. Affiliations are those of 2002. If one of these is yours and you would like it changed or removed, please write to the address below.',
  links: 'CIRLA’s guide to interdisciplinary work on the web, last modified in April 2001. The links were checked in December 2026. Most of these pages have gone, so their titles now open a copy saved by the Internet Archive and are marked <span class="saved"></span>. Beside the other links, the <span class="arch demo" role="img" aria-label="archive"></span> looks for an archived copy.',
  'cirla-l': 'An electronic mailing list for interdisciplinary dialogue on all matters related to the liberal arts and sciences. CIRLA’s page for it was created in January 1996. The list no longer runs.',
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const text = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/\s+/g, ' ').trim();
const index = [];
const list = (ps, cur) => ps.map((p) => `<li><a href="${p}.html"${p === cur ? ' aria-current="page"' : ''}>${esc(PAGES[p][1])}</a></li>`).join('');
const nav = (cur) => `<nav id="sections" class="sections" aria-label="All pages">${GROUPS.map(([t, ps]) => `<section><h2>${t === 'Dianoia' ? '<i>Dianoia</i>' : t}</h2><ul>${list(ps, cur)}</ul></section>`).join('')}</nav>`;
const img = ([f, w, h, alt], lazy) => `<img src="assets/${f}" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}>`;
const shell = (title, body, { year, home } = {}) => `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title ? esc(title) + ' | ' : ''}CIRLA${title ? '' : ': ' + NAME}</title>
<meta name="description" content="${title ? esc(title) + '. From the' : 'An'} archive of CIRLA, the ${NAME} at Augustana University College, Camrose, Alberta, 1991-2002.">
<link rel="stylesheet" href="assets/style.css">
</head>
<body${home ? ' class="home"' : ''}${year ? ` style="--bar:${CONFS[year].bar};--on:${CONFS[year].on}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
${home ? '' : `<header class="banner"><div class="wrap"><p class="site"><a href="index.html">CIRLA</a></p><p class="tools"><a href="index.html#search">Search</a> <a href="#sections">All pages</a></p></div></header>`}
${body}
<footer><div class="wrap">
<p>An archive of the ${NAME}, kept by its former director, <a href="https://brucejanz.github.io/">Bruce B. Janz</a>. Contact: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
<p>Abstracts and posters belong to their authors and designers. Email addresses, phone numbers and registration forms from the old pages are left out.</p>
</div></footer>
</body>
</html>
`;
for (const [p, [title, , year]] of Object.entries(PAGES)) {
  let html = fs.readFileSync(path.join(ROOT, 'content', p + '.html'), 'utf8');
  if (p === 'links') html = html.replace(/<a class="x" href="([^"]+)">([\s\S]*?)<\/a>/g, (_, u, t) => {
    const was = u.replace(/&amp;/g, '&'), l = LINKS[was] ?? {};
    if (l.gone) return `${t} <span class="gone">(no longer available)</span>`;
    if (l.copy) return `<a class="saved" href="${esc(l.copy)}" title="Copy saved by the Internet Archive in ${l.copy.slice(28, 32)}. Original address: ${esc(was)}">${t}</a>`;
    return `<a href="${l.now ? esc(l.now) : u}">${t}</a><a class="arch" href="${WAYBACK}${u}" title="Look for an archived copy" aria-label="Archived copy of ${esc(text(t))}"></a>`;
  });
  // search entries: whole abstracts, otherwise each paragraph or list item
  if (/^abstracts/.test(p)) for (const [, id, a] of html.matchAll(/<article id="([^"]+)">([\s\S]*?)<\/article>/g)) index.push([p, text(a), id]);
  else { let id = ''; for (const [, tag, at, t] of html.matchAll(/<(h2|h3|h4|section|p|li|dd)\b([^>]*)>((?:(?!<(?:h2|h3|h4|section|p|li|dd)\b)[\s\S])*)/g)) { const m = at.match(/id="([^"]+)"/); if (m) id = m[1]; else if (tag === 'h2') id = ''; const x = text(t.replace(/ <span class="gone">.*?<\/span>/g, '')); if (x.length > 3) index.push([p, x, id]); } }
  const c = year && CONFS[year], over = c && p === 'cirla-' + year;
  const heads = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)];
  const arts = [...html.matchAll(/<article id="([^"]+)"><h3>[\s\S]*?<p class="who"><b>([\s\S]*?)<\/b>/g)];
  const jump = arts.length > 8 ? `<details class="jumpbox"><summary>Go to a speaker</summary><ul>${arts.map(([, i, n]) => [i, n.replace(/^Panel organized by /, '')]).sort((a, b) => a[1].split(/ (?:&amp;|and) /)[0].split(' ').pop().localeCompare(b[1].split(/ (?:&amp;|and) /)[0].split(' ').pop())).map(([i, n]) => `<li><a href="#${i}">${n}</a></li>`).join('')}</ul></details>` : heads.length > 2 ? `<nav class="jump" aria-label="On this page">${heads.map(([, i, t]) => `<a href="#${i}">${text(t).replace(/&/g, '&amp;')}</a>`).join('')}</nav>` : '';
  const sib = c ? `<p class="sib">${Object.keys(PAGES).filter((q) => PAGES[q][2] === year && q !== p).map((q) => `<a href="${q}.html">${esc(PAGES[q][1].replace(/^\d+: (.)/, (_, x) => x.toUpperCase()))}</a>`).join('')}</p>` : '';
  const head = over ? `<h1>${esc(title)}</h1><p class="when">${c.when}</p>${sib}<div class="posters n${c.imgs.length}">${c.imgs.map((i) => img(i)).join('')}</div>${c.credit ? `<p class="credit">${c.credit}</p>` : ''}<p>${c.also}</p>`
    : c ? `<p class="part">${esc(c.title)}, ${year}</p><h1>${esc(title.replace(/^\d+ (.)/, (_, x) => x.toUpperCase()))}</h1>${sib}`
    : `<h1>${p === 'dianoia' || p === 'dianoia-contents' ? title.replace('Dianoia', '<i>Dianoia</i>') : esc(title)}</h1>`;
  if (p === 'dianoia') html = `<figure class="cover"><img src="assets/dianoia-1996.jpg" width="299" height="437" alt="Cover of Dianoia, volume 5, number 1, spring 1996: a block of names run together in red capitals"><figcaption>Volume 5, no. 1, spring 1996</figcaption></figure>\n` + html;
  fs.writeFileSync(path.join(OUT, p + '.html'), shell(title, `<div class="wrap cols${/^program/.test(p) ? ' full' : ''}"><main id="main" class="content p-${p.replace(/-\d+$/, '')}">${head}
${NOTES[p] ? `<p class="note">${NOTES[p]}</p>` : ''}${jump}
${html}</main>${nav(p)}</div>`, { year }));
}
const conf = (y) => { const c = CONFS[y]; return `<li class="c${y}"><a class="pic" href="cirla-${y}.html" tabindex="-1" aria-hidden="true">${img([c.imgs[0][0], c.imgs[0][1], c.imgs[0][2], ''])}</a><div><h3><a href="cirla-${y}.html">${esc(c.title)}</a></h3><p>${c.when}</p><p class="sib">${Object.keys(PAGES).filter((q) => PAGES[q][2] === +y && !q.startsWith('cirla-')).map((q) => `<a href="${q}.html">${esc(PAGES[q][1].replace(/^\d+: (.)/, (_, x) => x.toUpperCase()))}</a>`).join('')}</p></div></li>`; };
const minor = (t, w) => `<li class="minor"><div><h3>${t}</h3><p>${w}</p></div></li>`;
fs.writeFileSync(path.join(OUT, 'index.html'), shell('', `<main id="main">
<div class="wrap mast"><h1><span class="big" aria-hidden="true">CIRLA</span><span class="full"><span class="sr">CIRLA: </span>${NAME}</span></h1>
<p class="where">Augustana University College, Camrose, Alberta. 1991-2002</p></div>
<div class="wrap lead"><p class="first">For eleven years a small college in rural Alberta ran a centre for interdisciplinary research. It published a journal, ran colloquia, brought visiting scholars to campus, started a column in the local paper, and held conferences at Banff on the liberal arts, the disciplines, and the wild.</p>
<div class="after"><p>CIRLA was set up in 1991, at first mostly as a home for <a href="dianoia.html"><i>Dianoia</i></a>, a journal edited by Kieran Bonner. When it was decided to make it more than an administrative shell for a journal, Bruce Janz became its director, and the 1996 conference was the first major event of that period. The last conference was in May 2002, and the Centre closed that year.</p>
<p>On 1 July 2004 Augustana became part of the University of Alberta, and much of the college’s own history dropped out of view. One thing CIRLA began still runs: <a href="campus.html#column">its newspaper column</a>.</p>
<p>These pages are rebuilt from the Centre’s old website. The wording is the original, in a new layout.</p></div></div>
<section class="wrap confs"><h2>Conferences</h2><ol>
${conf(2002)}
${minor('Paradigms Lost and Paradigms Gained: Negotiating Interdisciplinarity in the 21st Century', '9-12 May 2001, University of Calgary. A symposium sponsored jointly with the university. Its own pages have not survived.')}
${conf(1998)}
${conf(1996)}
${minor('Fragmentation and the Desire for Order/Unity', 'April 1993, Augustana University College. Many of the papers appeared in <a href="dianoia-contents.html#v3-1-1993"><i>Dianoia</i> 3:1</a> and <a href="dianoia-contents.html#v3-2-4-1-1994">3:2/4:1</a>.')}
</ol></section>
<div class="wrap"><form id="search" class="search" role="search" onsubmit="return false"><label for="q">Search everything, including the abstracts</label><input id="q" type="search" autocomplete="off" placeholder="A name, title or subject"><div id="results" aria-live="polite"></div></form>
${nav('')}</div></main>
<script src="assets/search-data.js"></script><script src="assets/search.js"></script>`, { home: true }));
const labels = Object.fromEntries(Object.entries(PAGES).map(([p, [t, l, y]]) => [p, y ? l : t]));
fs.writeFileSync(path.join(OUT, 'assets/search-data.js'), `window.SITE_INDEX=${JSON.stringify({ labels, entries: index })};`);
for (const f of fs.readdirSync(path.join(ROOT, 'assets'))) fs.copyFileSync(path.join(ROOT, 'assets', f), path.join(OUT, 'assets', f));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log(`${Object.keys(PAGES).length + 1} pages, ${index.length} search entries`);
