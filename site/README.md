# Butch Dela Cruz portfolio refresh

This is a buildless candidate for the existing GitHub Pages portfolio. The
previous React source is retained on this branch. Nothing here changes the
live `gh-pages` branch or the separate `portfolio-contact` repository.

Preview locally with `python3 -m http.server 8080 --directory site`.
The files use relative asset paths and work at the existing `/portfolio/`
base path. The two app screenshots are the public sample screenshots from
their official support sites. Contact uses the LinkedIn URL already present
in the live portfolio’s source; there is no contact form or API dependency.

After approval, preserve the current `gh-pages` revision and publish only
the static site files (`index.html`, `style.css`, `routes.js`, `assets/`),
then verify both support links and the old hash routes on the live URL.
