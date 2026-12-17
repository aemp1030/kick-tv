# TV Player for Kick (unofficial, for Samsung TVs)

A free, unofficial Kick app for Samsung smart TVs (Tizen). At the time of writing (December 2026), Kick has
official apps for devices such as Fire TV, Google TV and Apple TV, and lists Samsung as "coming soon". This fills
the gap until then. Once an official Samsung app is out, use that instead.

> **Not affiliated with, endorsed by, or supported by Kick.** "Kick" is a trademark of its owner and is used here only
> to say what the app works with. This app uses its own original name, logo, icons and colours.
> (It was called "Kick TV" before version 3.3.0.)
> This app reads Kick's public website data (not an official API), so it can stop working if Kick changes things.
> For personal use, at your own risk. Your use of Kick through this app is still subject to
> [Kick's Terms of Service](https://kick.com/terms-of-service).
>
> [Privacy Policy](PRIVACY.md) (the developer collects nothing) · [Terms of Use](TERMS.md)

![Home screen](media/home.jpg)

*Screenshots use made-up demo channels and placeholder pictures, not real streams.*

## Features

- **TV-style home screen:** a featured live stream, then rows that slide sideways: live channels you follow,
  featured, popular, and top categories.
- **Live previews** (computers only for now): rest on a live tile and a silent preview plays in that tile.
- **Browse and search:** all categories by viewers, who's live in each, and channel search.
- **Your channels:** save any channel (Green button) and see who's live first. Optional import of your Kick follows.
- **Player:** video through the TV's own player (Samsung AVPlay), live chat (read-only) beside or over the video,
  a quality menu (Auto, 1080p60 … 160p) and an experimental Lowest-latency mode (about one video chunk + 1.5 s behind live).
- **Always live:** starts close to real time and catches back up after buffering. No rewinding.
- **Light on the TV:** small pictures that load as you go, simple animations, and nothing running in the background.
- **Updates itself:** new versions download in the background and apply the next time you open the app.

| Rows | Browse |
|---|---|
| ![Rows](media/rows.jpg) | ![Browse](media/browse.jpg) |
| **Menu** | **Category** |
| ![Menu](media/menu.jpg) | ![Category](media/category.jpg) |

## Install

You need a Samsung smart TV, a Windows PC on the same Wi-Fi, a free Samsung account, and a way to press OK on the
TV (its remote, a USB keyboard or mouse plugged into the TV, or the SmartThings phone app).

1. Download **[KickTV.wgt](https://github.com/aemp1030/kick-tv/raw/main/KickTV.wgt)**.
2. Turn on Developer Mode on the TV and install the file with
   **Apps2Samsung** (free and open source; download it only from its own GitHub Releases page) or Tizen Studio.

Step-by-step instructions, written for people new to this: **[INSTALL.md](INSTALL.md)**.

## Remote controls

| Where | Button | What it does |
|---|---|---|
| Menus | Arrows / OK / Back | Move, select, go back (Back on Home closes the app) |
| Menus | Left | Opens the side menu: Home, Following, Browse, Search, Account |
| Any channel | Green / Red | Save / remove it from your channels |
| Watching | OK | Settings: quality, layout, latency, save channel |
| Watching | Left / Right | Switch layout: full screen, chat beside video, chat over video |
| Watching | CH+ / CH− | Next / previous live channel in that row |
| Watching | Play/Pause | Pause; press again to jump back to live |

## Good to know

- **Developer Mode apps can disappear.** A TV firmware update or turning Developer Mode off can remove the app.
  Just install it again; your channels come back with it if the TV kept the app's data.
- **Video** is played by the TV's own player (AVPlay). Kick streams H.264 up to 1080p60.
  If a stream won't play, the app opens kick.com instead.
- **Quality list:** some of Kick's video servers don't share their quality list with apps. Those streams play on
  Auto, and the app says so.
- **Signing in** happens on Kick's own sign-in page inside the app. The app never sees your password.
  Importing follows uses an unofficial method and may not work on every TV.
- **Your channel list starts empty.** Add channels by name in Following, or sign in and import your Kick follows.
- **Live previews** can be turned off in Account if your TV feels slow.

## How updates work

The installed app is a small loader with a full copy of TV Player for Kick built in. Each time you open it, it starts right
away with the newest copy it has, then checks this project's update site
(`https://aemp1030.github.io/kick-tv/`) in the background. A newer version is downloaded, checked, and used the
next time you open the app. If the site is down or a download looks wrong, it keeps what it has; if a new version
crashes on start, it goes back to its built-in copy and skips that version.

## Building your own copy

```
src/        the app: app.html (screens), style.css, app.js, config.xml, icon.png
shell/      the loader installed on the TV (boot.js, index.html)
docs/       the update site, published by GitHub Pages
build.py    builds KickTV.wgt and docs/
VERSION     the version number; raise it for every update
site.txt    the update site address baked into the loader
```

To make a change: edit `src/`, raise `VERSION` (for example 3.0.4 → 3.0.5), run `python3 build.py`, commit and push.
GitHub Pages publishes `docs/`, and installed TVs pick it up the next time the app is opened.

**Forking?** Point the loader at your own update site so your installs follow your changes, not this repository:
enable GitHub Pages on your fork (branch `main`, folder `/docs`), then run
`python3 build.py --url https://YOURNAME.github.io/kick-tv/` and install the new `KickTV.wgt`.

To try it on a computer, open `build/tv/index.html` in Chrome after building: arrow keys, Enter and Escape act as
the remote.

## Third-party code

`vendor/hls.light.min.js` is [hls.js](https://github.com/video-dev/hls.js) 1.6.19 (Apache License 2.0, see
`vendor/HLSJS-LICENSE`), used only by the Lowest-latency setting.

## Privacy and terms

- [Privacy Policy](PRIVACY.md): no accounts, analytics, ads or tracking; nothing is sent to the developer.
  It also covers cookies: the app sets none.
- [Terms of Use](TERMS.md): free, no warranty, not affiliated with Kick.

## License

The code, logo and icons are under the [MIT License](LICENSE). The name "Kick" belongs to its owner and is not covered by it.
