# STREET & INK

A street art portfolio: graffiti photos, stencils, mosaics and dark fantasy ink work.
The site is plain HTML, CSS and JavaScript. There is no build step and no dependencies.

## Pages

| File | Content |
|---|---|
| `index.html` | Home page with the "Decrypt Manifesto" button |
| `projects.html` | My Street Log list and the photo gallery (page 1) |
| `gallery-2.html` | The rest of the photos (page 2) |
| `voices.html` | Quotes from artists, manga, anime, games and musicians, plus a random quote from a fixed list |
| `about.html` | About text and the contact form |

## Files

- `css/style.css` — all styles, plus the dark and light colour sets.
- `js/script.js` — theme switch, mobile menu, street log, gallery, form checks and the random quote list.
- `images/` — the 18 photos the site uses. Each photo is saved with a long edge of 1100 px and JPEG quality 80, so a page stays light on a phone. Save new photos the same way.
- `images/covers/` — 14 music and game covers, shown with the button on `gallery-2.html`.
- `images/share-card.jpg` — the 1200×630 picture that WhatsApp, Discord and other apps show when a link is pasted. Keep the same file name and size, or the preview breaks.
- `images/badges/` — the square badges on `voices.html`. One naming rule: `person-<name>.jpg` for photos of speakers (from Wikimedia Commons) and `cover-<work>.jpg` for crops of game and anime covers. The cover art belongs to the publishers and is used here for study only.
- The `Gangsta.` and `PTSD Radio` lines are the official publisher text (VIZ Media and Kodansha) and a line from a 2023 Anime News Network interview with Masaaki Nakayama. The card shows the source.
- `favicon.svg` — browser tab icon.

## Features

- Dark and light theme. The choice is saved in the browser.
- Mobile menu with keyboard support (Escape closes it).
- Skip link and visible focus rings for keyboard users.
- Contact form that checks the name, the email and the message length.
- Random quote that reads the quote cards on `voices.html`, so the button and the page can never drift apart. There is no network request, so the text is always safe.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 3000
```

Then open <http://localhost:3000>.

## Live site

<https://ROBELG1999.github.io/class-website-REPO-2-/>
