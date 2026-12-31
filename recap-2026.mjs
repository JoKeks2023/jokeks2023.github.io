// Rückblick 2026 zu den Open-Source-Projekten, eingebunden von build.mjs.
// Gezählt sind die elf Projekte dieser Seite: Commits auf dem Hauptbranch, ohne
// Merge-Commits, Bots und Beiträge anderer. Stand: 31. Dezember 2026. Die Zahlen
// sind fest eingetragen, der Rückblick soll sich nicht mehr ändern.
const HOME = 'https://jorisconrad.com';
const GH = 'https://github.com/JoKeks2023';

const COMMITS_PER_MONTH = [0, 0, 0, 9, 0, 0, 0, 61, 267, 130, 237, 239];
const COMMITS_PER_REPO = [
  ['tracr', 226], ['housephone', 172], ['huly-mcp', 164], ['apple-toolbox', 161], ['iDentifier', 97], ['rb-sync', 51],
  ['sph-homeassistant', 29], ['Pioneer-AVR-Homeassistant', 15], ['adaptive-blocklist', 10], ['smartlightsMac', 9], ['PhidgetHA', 9],
];
const LANGUAGES = [['Swift', 40.6], ['TypeScript', 27.5], ['Rust', 15.5], ['Go', 9], ['Python', 3.6]];
const RELEASES = [
  ['huly-mcp', '4.1.1', 19], ['tracr', '0.13.0', 9], ['Pioneer-AVR-Homeassistant', '0.4.0-beta.1', 7],
  ['sph-homeassistant', '0.3.0', 3], ['rb-sync', '1.0.0-rc.1', 1], ['PhidgetHA', '0.1.0', 1],
];

// Beiträge pro Tag laut GitHub, eine Zeile pro Monat. Zählt alle Repos, auch private.
const DAYS = [
  0, 0, 0, 1, 3, 5, 0, 0, 1, 8, 1, 8, 1, 0, 0, 0, 6, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 8, 27, 0, 4, 3,
  0, 0, 95, 3, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 11, 2, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 8, 8, 0, 0, 0, 0, 0,
  0, 1, 0, 0, 0, 0, 0, 0, 14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 25, 9, 60, 40, 41, 18, 0, 8, 0, 32, 0, 16, 0, 0, 7, 5, 78,
  39, 99, 120, 4, 0, 0, 0, 0, 0, 0, 0, 8, 72, 0, 30, 14, 26, 32, 60, 43, 7, 0, 0, 26, 0, 3, 14, 0, 0, 0, 0,
  0, 0, 0, 4, 88, 109, 167, 21, 9, 0, 26, 24, 54, 13, 0, 0, 45, 11, 0, 0, 1, 0, 0, 16, 35, 2, 34, 13, 21, 2, 0,
  1, 7, 0, 0, 0, 0, 0, 0, 0, 9, 25, 26, 4, 1, 2, 2, 12, 1, 2, 0, 0, 26, 9, 24, 33, 12, 24, 177, 1086, 26,
  61, 63, 8, 0, 0, 0, 11, 70, 65, 0, 0, 0, 0, 3, 2, 2, 0, 0, 0, 12, 5, 36, 4, 106, 43, 27, 24, 2, 29, 0, 0,
  0, 109, 31, 171, 61, 0, 0, 0, 0, 0, 110, 41, 5, 93, 21, 212, 23, 0, 0, 0, 0, 0, 0, 133, 147, 18, 37, 110, 228, 82,
  20, 40, 90, 37, 15, 0, 0, 21, 34, 33, 2, 0, 6, 0, 2, 1, 1, 0, 0, 35, 4, 943, 810, 207, 137, 13, 239, 15, 19, 47, 10,
];

const T = {
  en: {
    locale: 'en-US', path: '/2026/', title: 'Open source in 2026 – Joris Conrad', headline: 'Open source in 2026',
    description: 'What Joris Conrad started and released as open source in 2026.',
    lead: 'What I started and released in the open this year.',
    teaser: 'See the recap', full: 'See my whole year', facts: [[943, 'commits in 11 projects'], [218, 'merged pull requests'], [154, 'closed issues'], [40, 'releases in 6 projects']],
    graph: 'Day by day', graphText: '8,377 contributions on GitHub across 162 days. This covers all my repos, private ones included.', less: 'less', more: 'more',
    months: 'Commits per month', monthsText: 'Most of these projects started in August or later. The busiest day was September 29 with 218 commits.', month: 'Month', commits: 'Commits',
    projects: 'Commits per project', projectsText: 'Four projects make up about three quarters.',
    languages: 'Languages', languagesText: 'Share of the code in these eleven projects.',
    year: 'The year',
    entries: [
      ['January', [['housephone', 'Housephone starts: FRITZ!Box calls on the iPhone.']]],
      ['August', [['Pioneer-AVR-Homeassistant', 'The first Home Assistant integration of the year is out.'], ['apple-toolbox', 'A lab app for the public Apple APIs.'], ['huly-mcp', 'Claude and other agents learn to work in Huly.']]],
      ['September', [['PhidgetHA', 'RFID readers in Home Assistant, straight over USB.'], ['tracr', 'A time ledger for working with several coding agents.']]],
      ['October', [['tracr', 'Version 0.9 is the first public one, four weeks after the first commit.']]],
      ['November', [['huly-mcp', '19 releases in two weeks, from 2.1 to 4.1.1.'], ['sph-homeassistant', 'School timetable and substitutions in Home Assistant.'], ['adaptive-blocklist', 'Blocklists that fit the device, rebuilt every day.']]],
      ['December', [['rb-sync', 'A first pre-release within days. It has moved my 155 GB library from one Mac to the other.'], ['iDentifier', 'After five days the quiz knows 1,621 devices.']]],
    ],
    releases: 'Released', releasesText: 'Projects with at least one version on GitHub in 2026.', release: ['release', 'releases'],
    method: 'Commits are counted on the main branch, without merge commits, bots and contributions by others. Many were made with Claude Code, and those under Claude’s name in iDentifier count too. As of December 31, 2026.',
  },
  de: {
    locale: 'de-DE', path: '/de/2026/', title: 'Open Source 2026 – Joris Conrad', headline: 'Open Source 2026',
    description: 'Was Joris Conrad 2026 als Open Source angefangen und veröffentlicht hat.',
    lead: 'Was ich in diesem Jahr offen angefangen und veröffentlicht habe.',
    teaser: 'Rückblick ansehen', full: 'Mein ganzes Jahr ansehen', facts: [[943, 'Commits in 11 Projekten'], [218, 'gemergte Pull Requests'], [154, 'geschlossene Issues'], [40, 'Releases in 6 Projekten']],
    graph: 'Tag für Tag', graphText: '8.377 Beiträge auf GitHub an 162 Tagen. Hier zählen alle meine Repos, auch die privaten.', less: 'weniger', more: 'mehr',
    months: 'Commits pro Monat', monthsText: 'Die meisten dieser Projekte haben erst ab August angefangen. Der stärkste Tag war der 29. September mit 218 Commits.', month: 'Monat', commits: 'Commits',
    projects: 'Commits pro Projekt', projectsText: 'Vier Projekte machen zusammen rund drei Viertel aus.',
    languages: 'Sprachen', languagesText: 'Anteil am Code dieser elf Projekte.',
    year: 'Das Jahr',
    entries: [
      ['Januar', [['housephone', 'Housephone fängt an: Anrufe der FRITZ!Box auf dem iPhone.']]],
      ['August', [['Pioneer-AVR-Homeassistant', 'Die erste Home-Assistant-Integration des Jahres erscheint.'], ['apple-toolbox', 'Eine Lab-App für die öffentlichen APIs von Apple.'], ['huly-mcp', 'Claude und andere Agenten lernen, in Huly zu arbeiten.']]],
      ['September', [['PhidgetHA', 'RFID-Reader in Home Assistant, direkt über USB.'], ['tracr', 'Ein Zeitbuch für die Arbeit mit mehreren Coding-Agenten.']]],
      ['Oktober', [['tracr', 'Version 0.9 ist die erste öffentliche, vier Wochen nach dem ersten Commit.']]],
      ['November', [['huly-mcp', '19 Releases in zwei Wochen, von 2.1 bis 4.1.1.'], ['sph-homeassistant', 'Stundenplan und Vertretungen in Home Assistant.'], ['adaptive-blocklist', 'Blocklisten, die zum Gerät passen, täglich neu gebaut.']]],
      ['Dezember', [['rb-sync', 'In wenigen Tagen zur ersten Vorabversion. Meine Bibliothek mit 155 GB ist damit von einem Mac auf den anderen umgezogen.'], ['iDentifier', 'Nach fünf Tagen kennt das Quiz 1.621 Geräte.']]],
    ],
    releases: 'Erschienen', releasesText: 'Projekte mit mindestens einer Version auf GitHub in 2026.', release: ['Release', 'Releases'],
    method: 'Gezählt sind Commits auf dem Hauptbranch, ohne Merge-Commits, Bots und Beiträge anderer. Viele sind mit Claude Code entstanden, auch die unter dem Namen Claude in iDentifier zählen mit. Stand: 31. Dezember 2026.',
  },
};

export const recapMeta = (lang) => ({ paths: { en: T.en.path, de: T.de.path }, title: T[lang].title, description: T[lang].description });

const level = (n) => (n === 0 ? 0 : n <= 5 ? 1 : n <= 16 ? 2 : n <= 40 ? 3 : 4);
const monthName = (locale, i) => new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2026, i, 1));

// Wochen als Spalten, Montag oben
function heatmap(locale, from, to, className) {
  const number = new Intl.NumberFormat(locale);
  const dayFormat = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  const days = DAYS.map((count, i) => ({ count, date: new Date(2026, 0, 1 + i) })).filter(({ date }) => date.getMonth() >= from && date.getMonth() <= to);
  const offset = (days[0].date.getDay() + 6) % 7;
  let labels = '';
  let cells = '';
  let x = 0;
  days.forEach(({ count, date }, i) => {
    x = Math.floor((i + offset) / 7) * 13;
    const row = (i + offset) % 7;
    // Beginnt der Monat mitten in der Woche, steht der Name über seiner ersten vollen Spalte
    if (date.getDate() === 1) labels += `<text x="${row ? x + 13 : x}" y="9">${monthName(locale, date.getMonth()).slice(0, 3)}</text>`;
    cells += `<rect x="${x}" y="${18 + row * 13}" width="10" height="10" rx="2.5" class="l${level(count)}"><title>${dayFormat.format(date)}: ${number.format(count)}</title></rect>`;
  });
  return `<svg viewBox="0 0 ${x + 10} 106" class="heatmap ${className}" aria-hidden="true">${labels}${cells}</svg>`;
}

// Feld ganz oben auf der Startseite, komplett anklickbar
export function recapTeaser(lang) {
  const t = T[lang];
  const number = new Intl.NumberFormat(t.locale);
  return `
      <section class="wrap teaser-wrap" aria-label="${t.headline}">
        <a class="panel teaser" href="${t.path}" aria-label="${t.headline}: ${t.teaser}" data-reveal>
          <div class="teaser-head"><h2>${t.headline}</h2><span class="btn btn-primary">${t.teaser} <span aria-hidden="true">→</span></span></div>
          <dl class="facts">${t.facts.map(([value, label]) => `
            <div><dt>${label}</dt><dd>${number.format(value)}</dd></div>`).join('')}
          </dl>
          ${graph(t)}
          <p class="muted">${t.graphText}</p>
        </a>
      </section>`;
}

const graph = (t) => `<div role="img" aria-label="${t.graph}: ${t.graphText}">
          ${heatmap(t.locale, 0, 11, 'heatmap-full')}
          ${heatmap(t.locale, 0, 5, 'heatmap-half')}
          ${heatmap(t.locale, 6, 11, 'heatmap-half')}
        </div>`;

export function recapMain(lang, projects) {
  const t = T[lang];
  const number = new Intl.NumberFormat(t.locale);
  const percent = new Intl.NumberFormat(t.locale, { style: 'percent', maximumFractionDigits: 0 });
  const max = Math.max(...COMMITS_PER_MONTH);
  const link = (repo) => `<a class="link" href="${GH}/${repo}">${projects.find((p) => p.repo === repo).name}</a>`;
  const head = (id, title, text) => `<h2 id="${id}">${title}</h2>${text ? `\n        <p class="muted">${text}</p>` : ''}`;
  const bar = (label, width, value) => `
          <li>${label}<span class="bar-fill" style="width:${width.toFixed(1)}%" aria-hidden="true"></span><span class="bar-value">${value}</span></li>`;
  return `
    <article class="wrap recap">
      <h1 class="section-title">${t.headline}</h1>
      <p class="lead">${t.lead} <a class="link" href="${HOME}/${lang}/2026/">${t.full}</a></p>

      <dl class="facts">${t.facts.map(([value, label]) => `
        <div><dt>${label}</dt><dd>${number.format(value)}</dd></div>`).join('')}
      </dl>

      <section aria-labelledby="graph" data-reveal>
        ${head('graph', t.graph, t.graphText)}
        ${graph(t)}
        <p class="heatmap-key" aria-hidden="true">${t.less}${[0, 1, 2, 3, 4].map((l) => `<i class="l${l}"></i>`).join('')}${t.more}</p>
      </section>

      <section aria-labelledby="months" data-reveal>
        ${head('months', t.months, t.monthsText)}
        <div class="months" aria-hidden="true">${COMMITS_PER_MONTH.map((n, i) => `
          <div><span class="month-bar">${n ? `<b>${n}</b><i style="height:${((n / max) * 88).toFixed(1)}%"></i>` : ''}</span>${monthName(t.locale, i).slice(0, 3)}</div>`).join('')}
        </div>
        <table class="sr-only">
          <caption>${t.months}</caption>
          <thead><tr><th scope="col">${t.month}</th><th scope="col">${t.commits}</th></tr></thead>
          <tbody>${COMMITS_PER_MONTH.map((n, i) => `<tr><th scope="row">${monthName(t.locale, i)}</th><td>${n}</td></tr>`).join('')}</tbody>
        </table>
      </section>

      <section aria-labelledby="per-project" data-reveal>
        ${head('per-project', t.projects, t.projectsText)}
        <ul class="bars">${COMMITS_PER_REPO.map(([repo, n]) => bar(link(repo), (n / COMMITS_PER_REPO[0][1]) * 100, number.format(n))).join('')}
        </ul>
      </section>

      <section aria-labelledby="languages" data-reveal>
        ${head('languages', t.languages, t.languagesText)}
        <ul class="bars">${LANGUAGES.map(([name, share]) => bar(`<span>${name}</span>`, share, percent.format(share / 100))).join('')}
        </ul>
      </section>

      <section aria-labelledby="year">
        ${head('year', t.year)}
        <ol class="year">${t.entries.map(([when, items]) => `
          <li data-reveal><h3>${when}</h3><ul>${items.map(([repo, text]) => `<li>${link(repo)}<p class="muted">${text}</p></li>`).join('')}</ul></li>`).join('')}
        </ol>
      </section>

      <section aria-labelledby="releases" data-reveal>
        ${head('releases', t.releases, t.releasesText)}
        <ul class="panel releases">${RELEASES.map(([repo, version, n]) => `
          <li><a class="link" href="${GH}/${repo}/releases">${projects.find((p) => p.repo === repo).name}</a><code>${version}</code><span class="muted">${n} ${t.release[n === 1 ? 0 : 1]}</span></li>`).join('')}
        </ul>
      </section>

      <p class="note">${t.method}</p>
    </article>`;
}
