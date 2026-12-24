# Thalenor's Descent public landing page

Static site for **GitHub Pages**. Keep this in the public repo `thalenors-descent-site`. Do **not** make the Godot game repository public just for the website.

Marketing copy matches the current Defend game: four champions, a collapsing rift, keep the horde out of the vortex. Product name is **Thalenor's Descent** only.

Typography matches the live UI: **Cinzel Decorative Bold** for display titles, **Marcellus** for body text and labels.

## Live URL

https://poke-chop5678.github.io/thalenors-descent-site/

## Pages

| File | Tab |
|------|-----|
| `index.html` | Home |
| `how-to-play.html` | How to Play (hub) |
| `quickstart.html` | Quickstart |
| `rulebook.html` | Rulebook |
| `hints.html` | Hints |
| `updates.html` | Updates |
| `about.html` | About |

Plain-text downloads live in `docs/PLAYER_GUIDE.txt` and `docs/PLAYERS_RULEBOOK.txt`.

### Refresh screenshots

To regenerate the optimized `1600×900` web screenshots from the latest tour capture:

```powershell
python website/optimize_screenshots.py
```

That writes `assets/images/screenshots/shot-01.jpg` through `shot-08.jpg` and `alts.txt`.

### Refresh docs from the game

When you update the game's guide or rulebook:

```powershell
python website/build_docs.py
```

That recopies `PLAYER_GUIDE.txt` / `PLAYERS_RULEBOOK.txt` into `website/docs/` and patches shared nav / footer chrome.

## Upload checklist (`thalenors-descent-site` repo root)

```
index.html
how-to-play.html
quickstart.html
rulebook.html
hints.html
updates.html
about.html
styles.css
site.js
.nojekyll
docs/
  PLAYER_GUIDE.txt
  PLAYERS_RULEBOOK.txt
assets/
  fonts/
    cinzel_decorative_bold.ttf
    marcellus.ttf
    OFL-CinzelDecorative.txt
    OFL-Marcellus.txt
  images/
    icon.png
    header-capsule.png
    champions/*.webp
    screenshots/shot-01.jpg ... shot-08.jpg
    screenshots/alts.txt
```

Skip `Screenshots/`, `Steam images/`, PSD files, `champions/*.png`, `company/`, `game_font.ttf`, and unused capsule/logo files.

## GitHub Pages

1. Commit and push the checklist files above to `main` in `thalenors-descent-site`.
2. **Settings -> Pages** -> Deploy from branch `main`, folder `/ (root)`.
3. Hard-refresh after 1 to 2 minutes (`Ctrl+Shift+R`).
