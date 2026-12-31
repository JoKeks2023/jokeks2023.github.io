// Baut index.html (Englisch) und de/index.html aus den Daten hier unten, dazu
// den Rückblick 2026/index.html und de/2026/index.html aus recap-2026.mjs.
// Aufruf: node build.mjs – keine Abhängigkeiten, das Ergebnis wird mit eingecheckt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { recapMain, recapMeta, recapTeaser } from './recap-2026.mjs';

const SITE = 'https://jokeks2023.github.io';
const HOME = 'https://jorisconrad.com';
const GH = 'https://github.com/JoKeks2023';
const MAIL = 'git@jorisconrad.com';

const LANG_COLORS = { Rust: '#dea584', Swift: '#f05138', TypeScript: '#3178c6', Python: '#6aa6ff' };
const STATUS = {
  released: { en: 'Released', de: 'Veröffentlicht', color: '#5fd38d' },
  live: { en: 'Live', de: 'Läuft', color: '#5fd38d' },
  pre: { en: 'Pre-release', de: 'Vorabversion', color: '#8f8f99' },
  dev: { en: 'In development', de: 'In Entwicklung', color: '#8f8f99' },
};
const FILTERS = [
  ['all', { en: 'All', de: 'Alle' }],
  ['app', { en: 'Apps', de: 'Apps' }],
  ['agents', { en: 'AI agents', de: 'KI-Agenten' }],
  ['ha', { en: 'Home Assistant', de: 'Home Assistant' }],
  ['web', { en: 'In the browser', de: 'Im Browser' }],
];

// Neues Projekt: hier einen Eintrag ergänzen, Icon nach assets/img/, dann node build.mjs.
// icon weglassen = Home-Assistant-Logo. home = Slug der Projektseite auf jorisconrad.com.
// siteEn = eigene englische Adresse, falls es eine gibt.
const PROJECTS = [
  {
    name: 'tracr', repo: 'tracr', icon: 'tracr.webp', tags: 'app agents', status: 'pre', tech: 'Rust', license: 'AGPL-3.0',
    site: 'https://tracr.jorisconrad.com/', home: 'tracr',
    en: 'A local development diary and time ledger for working with several coding agents at once. It shows what happened, how long I really worked, and what it cost.',
    de: 'Ein lokales Entwicklungstagebuch und Zeitbuch für die Arbeit mit mehreren Coding-Agenten. Es zeigt, was passiert ist, wie lange ich wirklich gearbeitet habe und was es gekostet hat.',
  },
  {
    name: 'RB Sync', repo: 'rb-sync', icon: 'rb-sync.svg', tags: 'app', status: 'pre', tech: 'Swift', license: 'MIT',
    site: `${SITE}/rb-sync/`, home: 'rb-sync',
    en: 'Moves rekordbox and Traktor libraries, music folders included, between two Macs through a NAS or SSD. Prepare on one Mac, play on the other.',
    de: 'Gleicht rekordbox- und Traktor-Bibliotheken samt Musikordnern über NAS oder SSD zwischen zwei Macs ab. Auf dem einen Mac vorbereiten, auf dem anderen auflegen.',
  },
  {
    name: 'huly-mcp', repo: 'huly-mcp', icon: 'huly.svg', tags: 'agents', status: 'released', tech: 'TypeScript', license: 'EPL-2.0',
    site: `${SITE}/huly-mcp/`, home: 'huly-mcp',
    en: 'An MCP server that lets Claude and other AI agents work in Huly: issues, documents, chat, planner. For self-hosted Huly and Huly Cloud.',
    de: 'Ein MCP-Server, mit dem Claude und andere KI-Agenten in Huly arbeiten: Issues, Dokumente, Chat, Planer. Für selbst gehostetes Huly und Huly Cloud.',
  },
  {
    name: 'iDentifier', repo: 'iDentifier', icon: 'identifier.webp', tags: 'web', status: 'live', tech: 'TypeScript', license: 'MIT',
    site: `${SITE}/iDentifier/`, siteEn: `${SITE}/iDentifier/en/`, home: 'identifier',
    en: 'Works out which device is in front of you with a few simple questions. It knows 1,621 phones, tablets, computers, watches, headphones, speakers and consoles, from Apple and Samsung to Xbox. In German and English.',
    de: 'Findet mit ein paar einfachen Fragen heraus, welches Gerät du vor dir hast. Kennt 1.621 Handys, Tablets, Computer, Uhren, Kopfhörer, Lautsprecher und Konsolen, von Apple und Samsung bis Xbox. Auf Deutsch und Englisch.',
  },
  {
    name: 'Universal Blocklist', repo: 'adaptive-blocklist', icon: 'blocklist.svg', tags: 'web', status: 'live', tech: 'TypeScript', license: 'MIT',
    site: `${SITE}/adaptive-blocklist/`, home: 'adaptive-blocklist',
    en: 'Blocklists for Pi-hole and AdGuard Home that fit the device. Pick a device type and modules, paste one link, done. Rebuilt daily.',
    de: 'Blocklisten für Pi-hole und AdGuard Home, die zum Gerät passen. Geräteart und Module auswählen, einen Link einfügen, fertig. Täglich neu gebaut.',
  },
  {
    name: 'Apple Toolbox', repo: 'apple-toolbox', icon: 'toolbox.webp', tags: 'app', status: 'dev', tech: 'Swift', license: 'MIT',
    site: `${SITE}/apple-toolbox/`, home: 'apple-toolbox',
    en: 'A lab app for developers: experiments on the public APIs of iPhone, iPad, Mac, Apple Watch and Apple TV. When something doesn’t work, the app says why.',
    de: 'Eine Lab-App für Entwickler: Experimente auf den öffentlichen APIs von iPhone, iPad, Mac, Apple Watch und Apple TV. Wenn etwas nicht funktioniert, nennt die App den Grund.',
  },
  {
    name: 'Housephone', repo: 'housephone', icon: 'housephone.webp', tags: 'app', status: 'dev', tech: 'Swift', license: 'Apache-2.0',
    home: 'housephone',
    en: 'Forwards FRITZ!Box calls to the iPhone and Apple Watch, with the normal call screen and no VPN.',
    de: 'Leitet Anrufe der FRITZ!Box aufs iPhone und die Apple Watch, mit normalem Anrufbildschirm und ohne VPN.',
  },
  {
    name: 'Govee Mac', repo: 'smartlightsMac', icon: 'govee.webp', tags: 'app', status: 'dev', tech: 'Swift', license: 'MIT',
    home: 'smartlights-mac',
    en: 'A native Mac app for controlling smart lights. It talks to Govee directly and to further vendors through Home Assistant.',
    de: 'Eine native Mac-App zur Steuerung smarter Lampen. Sie spricht direkt mit Govee und über Home Assistant mit weiteren Herstellern.',
  },
  {
    name: 'Schulportal Hessen', repo: 'sph-homeassistant', tags: 'ha', status: 'released', tech: 'Python', license: 'MIT',
    home: 'schulportal-hessen-home-assistant',
    en: 'Brings timetable, substitutions, homework and school calendar from Schulportal Hessen into Home Assistant, read-only. Unofficial.',
    de: 'Holt Stundenplan, Vertretungen, Hausaufgaben und Schulkalender aus dem Schulportal Hessen in Home Assistant, nur lesend. Inoffiziell.',
  },
  {
    name: 'Pioneer AVR', repo: 'Pioneer-AVR-Homeassistant', tags: 'ha', status: 'released', tech: 'Python', license: 'MIT',
    home: 'pioneer-avr-home-assistant',
    en: 'Controls the Pioneer VSX-827 receiver from Home Assistant, directly over the local network.',
    de: 'Steuert den Receiver Pioneer VSX-827 aus Home Assistant, direkt über das lokale Netzwerk.',
  },
  {
    name: 'PhidgetHA', repo: 'PhidgetHA', tags: 'ha', status: 'released', tech: 'Python', license: 'MIT',
    home: 'phidgetha',
    en: 'Phidgets RFID readers in Home Assistant, directly over USB, with no add-on and no MQTT broker.',
    de: 'Phidgets-RFID-Reader in Home Assistant, direkt über USB, ohne Add-on und ohne MQTT-Broker.',
  },
];

const INSTALL = [
  {
    id: 'tracr', label: 'tracr', prompt: '$ ',
    lines: ['brew tap JoKeks2023/tracr', 'brew trust JoKeks2023/tracr', 'brew install --cask tracr'],
    en: `macOS on Apple Silicon and Intel, pre-release. Also available as a <a class="link" href="https://tracr.jorisconrad.com/download">.dmg download</a>.`,
    de: `macOS auf Apple Silicon und Intel, Vorabversion. Gibt es auch als <a class="link" href="https://tracr.jorisconrad.com/download">.dmg zum Laden</a>.`,
  },
  {
    id: 'rb-sync', label: 'RB Sync', prompt: '$ ',
    lines: ['brew tap JoKeks2023/rb-sync', 'brew trust --cask jokeks2023/rb-sync/rb-sync', 'brew install --cask rb-sync'],
    en: `macOS 12 or later, pre-release: start with copies of your library. All files are in the <a class="link" href="${GH}/rb-sync/releases">releases</a>.`,
    de: `Ab macOS 12, Vorabversion: am besten erst mit Kopien der Bibliothek testen. Alle Dateien liegen in den <a class="link" href="${GH}/rb-sync/releases">Releases</a>.`,
  },
  {
    id: 'huly-mcp', label: 'huly-mcp', prompt: '> ',
    lines: ['/plugin marketplace add JoKeks2023/huly-mcp', '/plugin install huly@huly-mcp', '/huly:setup'],
    en: `In Claude Code, with a Huly account. For Claude Desktop, Cursor and others see the <a class="link" href="${GH}/huly-mcp#quick-start">quick start</a>.`,
    de: `In Claude Code, mit einem Huly-Konto. Für Claude Desktop, Cursor und andere steht der Weg im <a class="link" href="${GH}/huly-mcp#quick-start">Quick start</a>.`,
  },
  {
    id: 'ha', label: 'Home Assistant',
    hacs: PROJECTS.filter((p) => p.tags === 'ha'),
    en: 'Opens your own Home Assistant and adds the repository in HACS.',
    de: 'Öffnet dein eigenes Home Assistant und fügt das Repository in HACS hinzu.',
  },
];

const T = {
  en: {
    path: '/', title: 'Joris Conrad – Open source', description: 'Joris Conrad’s open source projects: Mac apps, Home Assistant integrations and tools for AI agents.',
    skip: 'Skip to content', main: 'Main', langLabel: 'Language', toHome: 'To jorisconrad.com', top: 'open-source', recap: '2026 recap',
    navProjects: 'Projects', navInstall: 'Install', pill: 'Open source on GitHub', headline: 'here’s the source.',
    lead: 'The apps, integrations and tools I build for myself and share. The code is open, and you can try most of it right away.',
    see: 'See projects', profile: 'GitHub profile',
    tryEyebrow: 'Try it out', tryTitle: 'Start right here',
    tracrText: 'Several coding agents run at once, and in the evening I can’t say how long I worked. tracr reads what they leave on disk and counts my time once.',
    tracrCta: 'Visit tracr', tracrAlt: 'tracr day view with counted time, agent sessions and estimated cost, filled with sample data',
    idText: 'Which iPhone is this? A few questions about cameras, color and buttons are enough. Also works for Samsung, Pixel, Xiaomi, consoles and more, without a sign-up.',
    idCta: 'Open the quiz', idUrl: `${SITE}/iDentifier/en/`, idAlt1: 'iDentifier asks what the cameras on the back look like', idAlt2: 'iDentifier result: iPhone 17 Pro',
    installTitle: 'Install', installText: 'Pick a project and copy the commands.', copy: 'Copy', copied: 'Copied ✓', failed: 'Select it', copyLabel: 'Copy commands for', hacs: 'Open in HACS',
    projEyebrow: 'Projects', projTitle: 'What’s in the open', filter: 'Filter projects', code: 'Code', site: 'Website', open: 'Open', more: 'Read more', moreLabel: 'on jorisconrad.com',
    ctaTitle: 'Found a bug?', ctaText: 'Bugs and ideas go into the issues of the project. For everything else, write me.', ctaRepos: 'All repositories', ctaMail: 'Send an email',
    footText: 'Builds apps, integrations and a homelab. This is the open source part, the rest is on jorisconrad.com.',
    fProjects: 'All my work', fLab: 'Homelab & setup', fAbout: 'About me', fContact: 'Contact', imprint: 'Imprint', privacy: 'Privacy', source: 'Source of this page',
  },
  de: {
    path: '/de/', title: 'Joris Conrad – Open Source', description: 'Die Open-Source-Projekte von Joris Conrad: Mac-Apps, Home-Assistant-Integrationen und Werkzeuge für KI-Agenten.',
    skip: 'Zum Inhalt', main: 'Hauptnavigation', langLabel: 'Sprache', toHome: 'Zu jorisconrad.com', top: 'open-source', recap: 'Rückblick 2026',
    navProjects: 'Projekte', navInstall: 'Installieren', pill: 'Open Source auf GitHub', headline: 'here’s the source.',
    lead: 'Apps, Integrationen und Werkzeuge, die ich für mich baue und teile. Der Code ist offen, und das meiste kannst du gleich ausprobieren.',
    see: 'Projekte ansehen', profile: 'GitHub-Profil',
    tryEyebrow: 'Zum Ausprobieren', tryTitle: 'Direkt loslegen',
    tracrText: 'Mehrere Coding-Agenten laufen gleichzeitig, und abends weiß ich nicht, wie lange ich gearbeitet habe. tracr liest, was sie auf der Platte hinterlassen, und zählt meine Zeit nur einmal.',
    tracrCta: 'Zu tracr', tracrAlt: 'Tagesansicht von tracr mit gezählter Zeit, Agent-Sitzungen und geschätzten Kosten, gefüllt mit Beispieldaten',
    idText: 'Welches iPhone ist das? Ein paar Fragen zu Kameras, Farbe und Tasten reichen. Geht auch mit Samsung, Pixel, Xiaomi, Konsolen und mehr, ohne Anmeldung.',
    idCta: 'Quiz öffnen', idUrl: `${SITE}/iDentifier/`, idAlt1: 'iDentifier fragt, wie die Kameras auf der Rückseite aussehen', idAlt2: 'Ergebnis in iDentifier: iPhone 17 Pro',
    installTitle: 'Installieren', installText: 'Projekt auswählen, Befehle kopieren.', copy: 'Kopieren', copied: 'Kopiert ✓', failed: 'Markieren', copyLabel: 'Befehle kopieren für', hacs: 'In HACS öffnen',
    projEyebrow: 'Projekte', projTitle: 'Was offen liegt', filter: 'Projekte filtern', code: 'Code', site: 'Website', open: 'Öffnen', more: 'Mehr dazu', moreLabel: 'auf jorisconrad.com',
    ctaTitle: 'Fehler gefunden?', ctaText: 'Fehler und Ideen gehören in die Issues des jeweiligen Projekts. Für alles andere schreib mir.', ctaRepos: 'Alle Repositories', ctaMail: 'Mail schreiben',
    footText: 'Baut Apps, Integrationen und ein Homelab. Hier liegt der Open-Source-Teil, der Rest ist auf jorisconrad.com.',
    fProjects: 'Alle Projekte', fLab: 'Homelab & Setup', fAbout: 'Über mich', fContact: 'Kontakt', imprint: 'Impressum', privacy: 'Datenschutz', source: 'Quelltext dieser Seite',
  },
};

const HA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.939 10.627 13.061.749a1.505 1.505 0 0 0-2.121 0l-9.879 9.878C.478 11.21 0 12.363 0 13.187v9c0 .826.675 1.5 1.5 1.5h9.227l-4.063-4.062a2.034 2.034 0 0 1-.664.113c-1.13 0-2.05-.92-2.05-2.05s.92-2.05 2.05-2.05 2.05.92 2.05 2.05c0 .233-.041.456-.113.665l3.163 3.163V9.928a2.05 2.05 0 0 1-1.15-1.84c0-1.13.92-2.05 2.05-2.05s2.05.92 2.05 2.05a2.05 2.05 0 0 1-1.15 1.84v8.127l3.146-3.146A2.051 2.051 0 0 1 18 12.239c1.13 0 2.05.92 2.05 2.05s-.92 2.05-2.05 2.05c-.25 0-.488-.047-.709-.13L12.9 20.602v3.088h9.6c.825 0 1.5-.675 1.5-1.5v-9c0-.825-.477-1.977-1.061-2.561z"/></svg>';
const arrow = (char = '↗') => `<span aria-hidden="true">${char}</span>`;
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const status = (key, lang) => `<span class="dot" style="--dot:${STATUS[key].color}" aria-hidden="true"></span>${STATUS[key][lang]}`;

function repoRow(p, lang) {
  const t = T[lang];
  const site = lang === 'en' && p.siteEn ? p.siteEn : p.site;
  const links = [
    site && `<a class="btn btn-sm" href="${site}" aria-label="${p.name}: ${p.tags === 'web' ? t.open : t.site}">${p.tags === 'web' ? t.open : t.site} ${arrow()}</a>`,
    `<a class="btn btn-sm" href="${GH}/${p.repo}" aria-label="${p.name}: ${t.code}">${t.code} ${arrow()}</a>`,
  ].filter(Boolean);
  const more = p.home ? ` <a class="link" href="${HOME}/${lang}/projects/${p.home}/" aria-label="${t.more}: ${p.name} ${t.moreLabel}">${t.more}</a>` : '';
  return `
        <li class="repo" data-tags="${p.tags}" data-reveal>
          <span class="icon">${p.icon ? `<img src="/assets/img/${p.icon}" alt="" width="44" height="44" loading="lazy">` : HA_ICON}</span>
          <div>
            <h3>${p.name}</h3>
            <p class="repo-name">${p.repo}</p>
          </div>
          <div class="repo-body">
            <p class="repo-text">${esc(p[lang])}${more}</p>
            <ul class="repo-meta">
              <li>${status(p.status, lang)}</li>
              <li><span class="dot" style="--dot:${LANG_COLORS[p.tech]}" aria-hidden="true"></span>${p.tech}</li>
              <li>${p.license}</li>
            </ul>
          </div>
          <div class="repo-links">${links.join('')}</div>
        </li>`;
}

function installPanel(item, lang) {
  const t = T[lang];
  const body = item.hacs
    ? `<ul class="hacs">${item.hacs.map((p) => `
              <li><span>${p.name}</span><a class="btn btn-sm" href="https://my.home-assistant.io/redirect/hacs_repository/?owner=JoKeks2023&amp;repository=${p.repo}&amp;category=integration" aria-label="${p.name}: ${t.hacs}">${t.hacs} ${arrow()}</a></li>`).join('')}
            </ul>`
    : `<div class="code">
              <pre tabindex="0" aria-label="${item.label}"><code>${item.lines.map((l) => `<span data-prompt="${esc(item.prompt)}">${esc(l)}</span>`).join('\n')}</code></pre>
              <button type="button" class="btn btn-sm copy" data-copy="${esc(item.lines.join('\n'))}" data-copied="${t.copied}" data-failed="${t.failed}" aria-label="${t.copyLabel} ${item.label}" aria-live="polite">${t.copy}</button>
            </div>`;
  return `
          <div class="tabpanel" role="tabpanel" id="panel-${item.id}" aria-labelledby="tab-${item.id}">
            ${body}
            <p class="note">${item[lang]}</p>
          </div>`;
}

// Kopf, Navigation und Fuß für alle Seiten. meta: paths je Sprache, title, description.
function shell(lang, meta, main) {
  const t = T[lang];
  const path = meta.paths[lang];
  const anchor = path === t.path ? '' : t.path;
  const other = lang === 'de' ? 'en' : 'de';
  const langItem = (l) =>
    l === lang ? `<span aria-current="true">${l}</span>` : `<a href="${meta.paths[other]}" hreflang="${other}" lang="${other}" data-lang="${other}">${l}</a>`;
  // Nur auf englischen Seiten: Deutsche Browser landen einmal auf der deutschen Fassung, bis jemand selbst umschaltet.
  const redirect = lang === 'en'
    ? `\n  <script>try{if((localStorage.getItem('jc-oss-lang')||navigator.language||'').slice(0,2)==='de')location.replace('${meta.paths.de}'+location.hash)}catch(e){}</script>`
    : '';
  return `<!DOCTYPE html>
<!-- Gebaut von build.mjs, nicht von Hand ändern. -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">${redirect}
  <title>${meta.title}</title>
  <meta name="description" content="${meta.description}">
  <meta name="theme-color" content="#000000">
  <link rel="canonical" href="${SITE}${path}">
  <link rel="alternate" hreflang="en" href="${SITE}${meta.paths.en}">
  <link rel="alternate" hreflang="de" href="${SITE}${meta.paths.de}">
  <link rel="alternate" hreflang="x-default" href="${SITE}${meta.paths.en}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${meta.title}">
  <meta property="og:description" content="${meta.description}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:image" content="${SITE}/assets/img/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/style.css">
  <script>document.documentElement.classList.add('js')</script>
  <script type="module" src="/assets/main.js"></script>
</head>
<body>
  <a class="skip btn btn-primary" href="#main">${t.skip}</a>

  <header class="site-header">
    <div class="bar glass">
      <span class="path"><a href="${HOME}/${lang}/" aria-label="${t.toHome}" title="${t.toHome}">~/</a><a href="${t.path}">${t.top}</a></span>
      <nav class="nav" aria-label="${t.main}">
        <a class="wide" href="${anchor}#projects">${t.navProjects}</a>
        <a class="wide" href="${anchor}#install">${t.navInstall}</a>
        <a class="wide" href="${t.path}2026/" aria-label="${t.recap}">2026</a>
        <a class="wide" href="${HOME}/${lang}/">jorisconrad.com ${arrow()}</a>
        <a href="${GH}">GitHub ${arrow()}</a>
        <div class="lang" role="group" aria-label="${t.langLabel}">${langItem('de')}${langItem('en')}</div>
      </nav>
    </div>
  </header>

  <main id="main">
${main}
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <p class="footer-name">Joris Conrad</p>
          <p class="muted">${t.footText}</p>
        </div>
        <nav class="footer-links" aria-label="jorisconrad.com">
          <a href="${HOME}/${lang}/">jorisconrad.com</a>
          <a href="${HOME}/${lang}/projects/">${t.fProjects}</a>
          <a href="${HOME}/${lang}/setup/">${esc(t.fLab)}</a>
          <a href="${HOME}/${lang}/about/">${t.fAbout}</a>
          <a href="${HOME}/${lang}/contact/">${t.fContact}</a>
          <a href="${t.path}2026/">${t.recap}</a>
          <a href="${GH}">GitHub</a>
        </nav>
      </div>
      <div class="legal">
        <span>© ${new Date().getFullYear()} Joris Conrad</span>
        <span><a href="${HOME}/${lang}/privacy/">${t.privacy}</a><a href="${HOME}/${lang}/impressum/">${t.imprint}</a></span>
        <a href="${GH}/jokeks2023.github.io">${t.source}</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

function home(lang) {
  const t = T[lang];
  const words = t.headline.split(' ');
  return `    <div class="stage" id="stage">
      <canvas class="field" id="field" aria-hidden="true"></canvas>${recapTeaser(lang)}
      <section class="wrap hero">
        <p class="pill glass"><span class="dot" aria-hidden="true"></span>${t.pill}</p>
        <h1 class="hero-title" lang="en" aria-label="${t.headline}">${words.map((w, i) => `<span class="word" style="--i:${i}" aria-hidden="true">${w}</span>`).join(' ')}</h1>
        <p class="lead">${t.lead}</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="#projects">${t.see} ${arrow('↓')}</a>
          <a class="btn" href="${GH}">${t.profile} ${arrow()}</a>
        </div>
      </section>
    </div>

    <section class="wrap section" aria-labelledby="try-title">
      <div class="section-head" data-reveal>
        <p class="eyebrow">${t.tryEyebrow}</p>
        <h2 class="section-title" id="try-title">${t.tryTitle}</h2>
      </div>
      <div class="bento">
        <article class="panel feature span-7" data-reveal>
          <p class="status">${status('pre', lang)} · macOS</p>
          <h3>tracr</h3>
          <p class="feature-text">${t.tracrText}</p>
          <div class="btn-row"><a class="btn" href="https://tracr.jorisconrad.com/">${t.tracrCta} ${arrow()}</a></div>
          <div class="shot shot-wide"><img src="/assets/img/tracr-day.webp" alt="${t.tracrAlt}" width="1440" height="923" loading="lazy"></div>
        </article>
        <article class="panel feature span-5" data-reveal>
          <p class="status">${status('live', lang)} · Web</p>
          <h3>iDentifier</h3>
          <p class="feature-text">${t.idText}</p>
          <div class="btn-row"><a class="btn" href="${t.idUrl}">${t.idCta} ${arrow()}</a></div>
          <div class="shot shot-phones">
            <img src="/assets/img/identifier-frage-${lang}.webp" alt="${t.idAlt1}" width="560" height="1120" loading="lazy">
            <img src="/assets/img/identifier-ergebnis-${lang}.webp" alt="${t.idAlt2}" width="560" height="1120" loading="lazy">
          </div>
        </article>
        <section class="panel install span-12" id="install" aria-labelledby="install-title" data-reveal>
          <div>
            <h3 id="install-title">${t.installTitle}</h3>
            <p class="muted">${t.installText}</p>
            <div class="chips" role="tablist" aria-labelledby="install-title">
              ${INSTALL.map((i, n) => `<button type="button" class="btn btn-sm" role="tab" id="tab-${i.id}" aria-controls="panel-${i.id}" aria-selected="${n === 0}">${i.label}</button>`).join('\n              ')}
            </div>
          </div>
          <div>${INSTALL.map((i) => installPanel(i, lang)).join('')}
          </div>
        </section>
      </div>
    </section>

    <section class="wrap section" id="projects" aria-labelledby="projects-title">
      <div class="section-head" data-reveal>
        <p class="eyebrow">${t.projEyebrow}</p>
        <h2 class="section-title" id="projects-title">${t.projTitle}</h2>
      </div>
      <div class="chips" role="group" aria-label="${t.filter}">
        ${FILTERS.map(([id, label]) => `<button type="button" class="btn btn-sm" data-filter="${id}" aria-pressed="${id === 'all'}">${label[lang]}</button>`).join('\n        ')}
      </div>
      <ul class="repos">${PROJECTS.map((p) => repoRow(p, lang)).join('')}
      </ul>
    </section>

    <section class="wrap" aria-labelledby="cta-title">
      <div class="panel cta" data-reveal>
        <h2 class="section-title" id="cta-title">${t.ctaTitle}</h2>
        <p>${t.ctaText}</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="${GH}?tab=repositories">${t.ctaRepos} ${arrow()}</a>
          <a class="btn" href="mailto:${MAIL}">${t.ctaMail}</a>
        </div>
      </div>
    </section>`;
}

mkdirSync('de/2026', { recursive: true });
mkdirSync('2026', { recursive: true });
for (const lang of ['en', 'de']) {
  const dir = lang === 'de' ? 'de/' : '';
  writeFileSync(`${dir}index.html`, shell(lang, { paths: { en: T.en.path, de: T.de.path }, title: T[lang].title, description: T[lang].description }, home(lang)));
  writeFileSync(`${dir}2026/index.html`, shell(lang, recapMeta(lang), recapMain(lang, PROJECTS)));
}
console.log(`Startseite und Rückblick in zwei Sprachen: ${PROJECTS.length} Projekte`);
