# Butch Dela Cruz portfolio refresh

This is the buildless source for the GitHub Pages portfolio. The previous
React source is retained separately. This site does not depend on the
`portfolio-contact` repository.

Preview locally with `python3 -m http.server 8080 --directory site`.
The files use relative asset paths and work at the existing `/portfolio/`
base path. The two app screenshots are the public sample screenshots from
their official support sites. Contact uses the LinkedIn URL already present
in the live portfolio’s source; there is no contact form or API dependency.

Before publishing, preserve the current `gh-pages` revision and publish only
the static site files (`index.html`, `style.css`, `routes.js`, `assets/`),
then verify both support links and the old hash routes on the live URL.

Headings use the self-hosted Latin subset of Source Serif 4. Its SIL Open Font Licence is bundled in assets.
