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

## Project card images
Place an image in `assets/`, then add `has-image` and a `--project-image` URL to the project's `<a>` element in `index.html`:

    class="project-card has-image ..."
    style="--delay:0ms; --project-image: url('../assets/project-name.jpg')"

The image fills the card with a dark overlay to keep its text readable. Cards without `has-image` keep their existing backgrounds.
