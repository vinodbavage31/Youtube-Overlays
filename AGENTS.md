# VB Gaming stream pack (notes for coding agents)
Static HTML/CSS/JS, no build step, no network. Must work from file:// in OBS Browser Source at 1920x1080.
- overlay.html: gameplay bar. Nothing may be drawn above y=870; the game shows there.
- starting.html / break.html / ending.html: opaque full screens (they hide the desktop).
- shared/config.js: names, timers, log text. Change content here first.
- shared/base.css, shared/fx.js: common styles, scrolling logs, retype effect.
- assets/: character and logos (keep aspect ratios).
Animate with transform/opacity where possible. Do not use cheat/hack-tool wording in on-screen text.
