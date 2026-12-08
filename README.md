# Portfolio

Open `index.html` in a browser. Keep the folder structure as-is:

    index.html
    css/tailwind.css   (compiled Tailwind, no CDN needed)
    css/style.css      (custom styles + animations)
    js/main.js         (interactions)

## Editing Tailwind classes
If you add new Tailwind classes to index.html, rebuild the CSS:

    npm i -D tailwindcss@3
    npx tailwindcss -c tailwind.config.js -i css/input.css -o css/tailwind.css --minify

(or add `--watch` while you work). Colors and fonts live in tailwind.config.js.
