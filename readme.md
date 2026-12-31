# jokeks2023.github.io

Startseite für meine Open-Source-Projekte: <https://jokeks2023.github.io>. Design wie auf [jorisconrad.com](https://jorisconrad.com).

- `build.mjs`: Texte und Projektliste, baut `index.html` (Englisch) und `de/index.html`
- `recap-2026.mjs`: Rückblick unter `/2026/` und `/de/2026/`, Zahlen fest eingetragen
- `assets/`: Stylesheet, Skript, Schriften, Bilder

Projekt ergänzen: Eintrag in `PROJECTS`, Icon nach `assets/img/`, dann

```sh
node build.mjs
python3 -m http.server   # ansehen auf http://localhost:8000
```

GitHub Pages liefert den Stand von `main` direkt aus.
