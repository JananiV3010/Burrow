# OASIS — pilot build

Static HTML/CSS/JS, no build step. Open `index.html` directly in a browser, or serve the folder:

```
cd oasis
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Status

Pilot scope only, per `OASIS_build_spec_v1.md`: world-state/save system (§2.1), map unlock rule
and fixed unlock order (§2.2–2.3), and map format registry (§3.2) are scaffolded for all 12 maps.
Only **The Chronicles** (map 1) has actual card content, and currently only **one sample
Lore + Confession pair** (location 1 of 9) — pending review before the remaining 8 pairs are
generated, per the spec's checkpoint process.

Save data lives in `localStorage` under the key `oasis_save_v1`.
