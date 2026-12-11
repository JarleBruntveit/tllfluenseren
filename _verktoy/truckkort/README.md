# Truckkort – kilder

Hvert truckkort skrives som et fragment her (`3-1.frag.html` osv.) og bygges til
`truck/kort/<slug>/index.html` med felles topp og bunn:

    python3 _verktoy/truckkort/bygg.py

Fragmentet starter med tre kommentarer (`slug`, `title`, `desc`). Alt før `<!--SCRIPTS-->`
er innholdet i kortet, alt etter er skript (TK_QUIZ, felles `kort.js` og kortets egen tegning).
Nytt kort må også legges i `truck/kort/felles/kort-liste.js` og `sitemap.xml`.
Felles utseende: `truck/kort/felles/kort.css`. Felles oppførsel: `truck/kort/felles/kort.js`.
