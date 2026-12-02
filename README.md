# Imposter?! 🕵️

A mobile pass-the-phone party game. Everyone secretly gets the same word — except the
imposter. Talk about the word without saying it, figure out who's faking, and vote them
out before they blend in.

**No install, no accounts, no server.** It's a single static web page that runs entirely
on your phone.

## How to play

1. **Setup** — add everyone's name, pick one or more word categories, and choose a mode.
   Every hint mode uses the same word, just a different hint — here's *Pizza*:
   - 🕵️ **Classic** — easy hint that names the kind of thing: *"Italian dish"*.
   - 🧩 **Tricky** *(new)* — a riddle-style hint that fits the word **and** 2–4 other things:
     *"Ordered in way more often than it's cooked at home"* (pizza? sushi? Chinese takeout?).
     It gets you close, but you can't just repeat it as your clue — you have to work out the word.
   - 🌶️ **Hard** — one far-off association: *"Friday night"*. You'll need everyone's clues to crack it.
   - 🕳️ **No Hint** — the imposter knows they're the imposter but gets nothing else.
   - 🎭 **Undercover** — nobody is told anything. The imposter just receives a *similar*
     word (crew sees *Pizza*, imposter sees *Lasagna*) and has no idea they're the odd
     one out.
2. **Pass the phone** — each player in turn **holds down the card** to secretly peek at
   their word, releases to hide it, and passes the phone on.
3. **Discuss** — the app announces a random player to speak first. Go around describing
   the word without saying it. Imposter: bluff. Everyone else: sniff out the fake.
4. **Reveal** — when you're ready to accuse, hit *Reveal Imposter*, then log who won to
   keep a running score.

### 🎵 SONGS game

Flip the switch at the top of setup from **WORDS** to **SONGS** for a music version:

- Everyone except the imposter sees a broad **theme**, like *GTA*, *Heartbreak*, *The gym*,
  *Driving at night* or *Emo phase*.
- Go around the circle, and each player plays a song that fits the theme on Spotify (or wherever).
- **Hint Song** mode: the imposter gets one example song as a hint (theme *GTA* → hint
  *"Still D.R.E. — Dr. Dre"*) and has to guess the vibe and pick a song that blends in.
- **No Hint** mode: the imposter gets nothing.
- **Undercover** mode: the imposter gets a different theme from the same category and isn't told.
- 148 themes in 8 categories (Games/Movies/TV, Moods, Places, Situations, Eras & Genres,
  Characters, Holidays, 🌶️ 18+). Turn categories on and off. Themes don't repeat until all have been played.
- Players, imposter count, timer and score are shared with the WORDS game.

### Extras

- **1, 2, or "?" imposters** — with 5+ players you can have two imposters, or `?` mode
  where nobody knows if there are one or two.
- **Discussion timer** — optional 3/5/8-minute countdown with a panic-red finish.
- **No repeats** — played words are remembered on your phone; a word can't come back
  until you've exhausted every word in your selected categories (600+ words across 19
  categories, including Internet & Brainrot, Life Moments, Party Time and School Life).
- **Screen wake lock** — the phone won't fall asleep mid-round.
- Player names, settings, and the scoreboard persist between visits.

## Running it

Any static hosting works:

- **GitHub Pages**: repo → *Settings* → *Pages* → deploy from the `main` branch (root).
  Then open the URL on your phone and "Add to Home Screen" for a full-screen app feel.
- **Locally**: `python3 -m http.server` in the repo root, then visit
  `http://localhost:8000`.

Everything (including the word database) ships in the page, and a service worker caches
it, so after the first load it works offline.

## Project layout

```
index.html      all screens (setup / reveal / discuss / results)
css/style.css   neon party-night mobile UI
js/words.js     word database: 19 categories, 600+ entries {word, easy / tricky / hard hint, similar}
                (the header comment explains how each hint level is balanced)
js/songs.js     song-theme database: 8 categories, 148 themes {theme, example hint songs}
js/app.js       game state machine
sw.js           offline cache
manifest.json   PWA manifest
```
