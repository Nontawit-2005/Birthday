# Happy Anniversary 💙 — Setup Guide

Everything personal lives at the top of **script.js**, inside the `CONFIG` object. Open that file first.

## 1. Set your password
```js
password: "ourlove",
```
Change `"ourlove"` to whatever secret word you want. It's not case-sensitive.

## 2. Set your start date
```js
startDate: "2023-02-14",
```
Use the format `YYYY-MM-DD`. This drives the "days together" counter.

## 3. Add your photos
Drop 10 (or however many you like) photos into `assets/images/`, then update the `gallery` array with matching filenames and captions:
```js
{ src: "assets/images/memory-01.jpg", caption: "The day it all started" },
```
Until you add real photos, each tile shows a soft pastel placeholder so nothing looks broken.

## 4. Add music
Drop an MP3 into `assets/music/` and name it `song.mp3` (or update the path in `index.html`, search for `bgMusic`). If you skip this step, the music button simply won't play anything — nothing breaks.

## 5. Add a video
Drop an MP4 into `assets/videos/` named `memory1.mp4`, or replace the `<video>` block in `index.html` with a YouTube embed (`<iframe>`), which works just as well. Duplicate the `.video-card` block for more than one video.

## 6. Edit the love letter, timeline, and copy
- `letterLines` — the typewriter message.
- `timeline` — your milestones, in order.
Both are plain arrays in `script.js`, easy to add to or shorten.

## 7. Open it
Just open `index.html` in a browser. For music autoplay to work reliably (and to avoid any local file-security quirks), it's best viewed after uploading the whole folder to a free host like Netlify, GitHub Pages, or Vercel — drag-and-drop the folder in and you're done.

That's it. Everything else — the gift-box intro, confetti, floating hearts, scroll animations, the five-click easter egg in the top-right corner — already works out of the box.
