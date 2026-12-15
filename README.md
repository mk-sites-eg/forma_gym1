# Forma Gym Website

Static website (HTML/CSS/JS). No build step.

## Structure
- index.html: page layout
- css/style.css: design
- js/app.js: content (plans, splits, supplements list, hours, texts AR/EN) and logic
- images/: logo, coach photo, gym/ photos, supplements/ photos

## Edit
- Supplement names/categories: the P array in js/app.js (number = photo id; image file path is in the IMG object).
- Opening hours: the H object. Texts: the T object (ar / en).
- WhatsApp numbers: O (owner) and D (developer) at the top of js/app.js.

## Publish on GitHub Pages
1. Create a repository and upload all files and folders (keep the structure).
2. Settings > Pages > Source: Deploy from a branch > main > / (root) > Save.
3. The site appears at https://USERNAME.github.io/REPO/

By / Eng Mohamed Khames
