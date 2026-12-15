# HART Game Studio — v0.4

Static multi-page development preview. Upload the CONTENTS of this folder to the repository root, replacing index.html and README.md as needed. Keep all folder names intact.

## Local test
Run `python -m http.server 8000` inside this directory and open http://localhost:8000/. JSON fetch requires HTTP, not a file:// URL.

## Structure
- Root HTML pages: homepage, talent, projects, faculty, games, studio, about, student access.
- css/styles.css: shared design and responsive rules.
- js/main.js: shared menu; talent.js: directory; portfolio.js: profile.
- data/creators.json: public creator metadata only; data/projects.json: empty placeholder for next gallery release.
- templates/portfolio.html: reusable creator profile.
- assets/branding: reserved for authorized school assets.

## Privacy
Do not upload any student records, original projects, credentials, private vault URLs, or unpublished data to this public repo. Only authorized, consented, licensed public media and metadata may be added. External itch.io game links will be integrated when approved. Student access is informational, not authentication. No actual student or faculty project media has been added.
