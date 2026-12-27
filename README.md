# Happy New Year 2027, Paaro

A responsive one-page New Year website made with pure **HTML, CSS, and JavaScript**.

## Sections
1. **Wax-Sealed Envelope Hero** — Click the seal to open the envelope and reveal the New Year card with confetti/hearts.
2. **Happy New Year, Paaro** — Editorial card, live 2027 countdown (auto-switches on Jan 1, 2027), polaroid trio, and playful Yes/No twine hanging tag.
3. **Two Letters For You** — Letter I (sealed vintage parchment) & Letter II (spiral graph-paper notebook zine with highlighter strokes and doodles).
4. **Things I Want To Do With You in 2027** — Filterable bucket list with **Trips** (postcards + detail modal), **Games**, **Music** (interactive spinning vinyl sleeves), and **Movies** (perforated cinema tickets). Checked-off items persist in `localStorage`.
5. **Always Keepsake** — Hand-drawn "If the world was ending, I'd wanna be next to you" doodle card + "Thank You, Always" lace card with celebratory confetti toast.

## Easy Customization
Edit **[`js/content.js`](js/content.js)** to update:
- Your two letters (`letters.letterOne` & `letters.letterTwo`)
- Your exact trips (`trips`)
- Games (`games`), songs (`music`), and movies (`movies`)
- Photos: drop image files in `assets/` and set the `image` / `polaroidImage` path (e.g. `"assets/us.jpg"`).

