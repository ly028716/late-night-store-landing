# 深夜便利店 | Late Night Convenience Store

Official interactive landing page for **深夜便利店 (Late Night Convenience Store)**, a three-night narrative RPG playable in the browser on itch.io.

> “夜深了。便利店的灯，仍为夜归人亮着。”  
> *"The night is deep. The convenience store's lights are still on for those returning late."*

## Features & Structure

- `index.html`: Semantic markup for the midnight street hero, interactive three-night playable preview stage, late-night regulars cast roster (`#cast`), core mechanics (`#story`), three endings archive (`#endings`), and itch.io CTAs.
- `styles.css`: Dark rainy-neon visual system, frosted sticky header, multi-layer scene viewport, HUD status bar, responsive breakpoints, and `prefers-reduced-motion` support.
- `app.js`: Vanilla JS interactive engine featuring:
  - **Three-Night Playable Slice**: Dynamic Empathy meter, Hot Cocoa item carry-over, Backstreet Stop clue tracking, and branching choices across Old Zhang, Xiaoya, and Officer Chen.
  - **Endings Trajectory**: Live preview highlighting the matching dawn ending (*Warm Light Unextinguished*, *Weary Nightfarer*, or *An Ordinary Dawn*).
  - **Bilingual Support**: Real-time `简体中文 / English` switching (`?lang=zh|en` and browser locale detection).
  - **Ambient Audio**: Loopable BGM (`bgm.mp3`) with smooth fade-in/out and UI click feedback (`click.mp3`).
- `assets/`: Multi-plane WebP scene layers (`s1`–`s5`), character portraits (`laozhang`, `xiaoya`, `chen`, `student`, `drunk`), and audio tracks.

## Local Preview

```bash
npx serve .