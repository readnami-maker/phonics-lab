# Sound It Out! Phonics Lab

A free, teacher-made CVC phonics playground for ages 4–7: **60 short-vowel words (a e i o u)**, a tap-to-hear sound board, blending practice, and two mini games — plus a companion **CVC Phonics Printable Pack** ($4.99, 33 pages).

**Live app:** https://readnami-maker.github.io/phonics-lab/

## What's inside

| Feature | Details |
|---|---|
| Sound board | 60 CVC words across 5 short vowels and 20 word families. Tap any letter tile to hear its sound (Web Speech API). |
| Blend it | Steps through each sound with a highlight, then blends the whole word (slow → fast). |
| Listen & Pick | 10-question round: hear a word, pick the matching picture. Retry-friendly. |
| Missing Vowel | 10-question round: see the picture + `c _ t`, tap the missing vowel. |
| Stars & progress | Stars earned for first-try answers, saved in `localStorage` (no account, no tracking). |
| Printable pack | CTA to the Gumroad printable pack: https://readnami.gumroad.com/l/cvc-phonics-printable-pack |
| Book picks | 3 Amazon listings with the Associates tag `smartdaily0b5-20` (verified 2026-12-28). |

## Files

- `index.html` — page structure, SEO/meta, JSON-LD
- `styles.css` — design system (vowel color themes, responsive)
- `data.js` — shared word data (60 words, vowel meta, sound hints, affiliate config)
- `app.js` — speech, sound board, blending, mini games, confetti, picks rendering
- `assets/og-cover.png`, `assets/pack-preview.png`

No build step and no dependencies — open `index.html` in any browser or serve the folder with `python3 -m http.server`.

## Notes

- Audio uses the browser's built-in `speechSynthesis` voice (en-US preferred). Quality varies by device; if speech is unavailable the app shows a friendly note and still works as a visual sound board.
- Letter sounds are approximated with teacher-style sound spellings (e.g. `c → "kuh"`) because the Web Speech API cannot play raw phonemes. Whole words are spoken directly.
- Fonts: **Baloo 2** and **Nunito** are served from Google Fonts under the SIL Open Font License.
- Amazon links are affiliate links (`tag=smartdaily0b5-20`); the page discloses this.

## License

Personal and classroom use of the app is free. The printable PDF on Gumroad is a separate paid product.
