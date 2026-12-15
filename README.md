# HART Game Studio — v0.6

Static multi-page development preview. Upload the CONTENTS of this folder to the repository root, replacing index.html and README.md as needed. Keep all folder names intact.

## Local test
Run `python -m http.server 8000` inside this directory and open http://localhost:8000/. JSON fetch requires HTTP, not a file:// URL.

## Structure
- Root HTML pages: homepage, talent, projects, faculty, games, studio, about, student access.
- css/styles.css: shared design and responsive rules.
- js/main.js: shared menu; talent.js: directory; portfolio.js: profile.
- data/creators.json: public creator metadata only; data/projects.json: approved public projects (initially empty).
- templates/portfolio.html: reusable creator profile.
- assets/branding: reserved for authorized school assets.

## Privacy
Do not upload any student records, original projects, credentials, private vault URLs, or unpublished data to this public repo. Only authorized, consented, licensed public media and metadata may be added. External itch.io game links will be integrated when approved. Student access is informational, not authentication. No actual student or faculty project media has been added.

## v0.6 — Projects
Project gallery, creator profiles, project detail pages and game library share `data/projects.json`. The production file is intentionally empty. A record must include `id`, `creatorId` (matching creators.json), `title`, `summary`, `disciplines` (array), `tools` (array), `skills` (array), and optionally `featureRank` (lower appears first), `thumbnail` (relative assets path), `thumbnailAlt`, `video`, `captions` (WebVTT), `itchUrl` (HTTPS *.itch.io), `contribution`, `process`, `testing`, `reflection`, `credits`, `code` (approved excerpt only), and `evidence` (array of title, description, image, alt). Only add approved public records. Every record in the file is visible to the public; never add private or unpublished records even with hidden flags. Games appear automatically when itchUrl is valid. The included synthetic media-test fixture contains no student information and is only listed when the media-test query parameter is set. Use a local HTTP server for preview.

## Root correction and media test
Upload these files and folders directly to the repository ROOT, not a parent folder. Main navigation: Home, Portfolios, Projects. Faculty and playable games use gallery filters; older pages remain available for compatibility.

Live GIF test: `/projects.html?media-test=1`. Select GIF playback test, then Play GIF. Choose a local GIF to test it without uploading it. Do not commit student files without approval.
