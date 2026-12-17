# Installing TV Player for Kick on a Samsung TV

TV Player for Kick is an unofficial app, not affiliated with Kick. By installing it you agree to the [Terms of Use](TERMS.md);
see also the [Privacy Policy](PRIVACY.md). You need:
- a Samsung smart TV (Tizen),
- a Windows PC on the **same Wi-Fi/network** as the TV,
- a free **Samsung account**,
- a way to press OK on the TV: its remote, a USB mouse or keyboard plugged into the TV, or the SmartThings phone app,
- the app file **KickTV.wgt** from https://github.com/aemp1030/kick-tv (click it, then **Download raw file**).

## 1. Turn on Developer Mode on the TV
1. Find your PC's IP address: on the PC press Start, type `cmd`, open it, type `ipconfig`, press Enter.
   Write down the **IPv4 Address** (looks like `192.168.1.25`).
2. On the TV, open **Apps** (Home button → Apps).
3. With the Apps screen open, press **1 2 3 4 5** on the remote's number keys
   (no number keys? use the on-screen number pad that appears with the 123 / colour button).
4. In the Developer Mode box, switch it **On**, type your PC's IP, press **OK**.
5. Turn the TV fully off and on again (hold the power button until the Samsung logo appears, or unplug for 30 s).
6. Write down the TV's IP: **Settings → General → Network → Network Status → IP Settings**.

## 2. Install the app from the PC

### Option A (easiest): Apps2Samsung
1. Download Apps2Samsung from its **GitHub Releases page only** (it's open source; avoid copies on other sites).
2. Run it → choose **install a custom .wgt** → select `KickTV.wgt`.
3. Enter the TV's IP. Sign in with a **Samsung account** when asked (TVs need a Samsung certificate, not a plain Tizen one).
4. If the TV shows an "Allow" pop-up, press OK. The app appears in Apps as **TV Player for Kick**.

If the install fails, check that Developer Mode is on with your PC's current IP, that both devices are on the
same network, and that you signed in with a Samsung account (not only a Tizen certificate).

### Option B: Tizen Studio (more steps)
1. Install Tizen Studio, then in Package Manager install **Samsung TV Extensions**.
2. Certificate Manager → new **Samsung** certificate, device type **TV**, sign in with your Samsung account. Name the profile e.g. `kicktv`.
3. Connect to the TV (Device Manager → Remote Device Manager → add the TV's IP → connect).
4. From the `kick-tv` folder:
   ```
   python3 build.py
   tizen package -t wgt -s kicktv -- build/tv
   tizen install -n build/tv/KickTV.wgt -t <device name shown by `sdb devices`>
   ```

## 3. Using it
The menu on the left shows only icons; move **Left** into it and it slides open with names:
**Home, Following, Browse, Search, Account**. Move **Right** to go back to where you were.
- **Arrows** move, **OK** selects, **Back** goes back (on Home, Back closes the app).
- **Home:** a featured live stream at the top. Rest on any live tile for a moment and a silent live preview
  plays inside that tile only; it stops the moment you move.
  Below it, rows slide sideways: live channels you follow, featured, popular, top categories.
  Each row remembers where you were.
- **Browse:** all categories; open one to see who's live in it.
- **Search:** highlight the box, press OK, type a channel name, press OK again.
- **Following:** your saved channels (live first) and a box to add one by name or kick.com link.
- **Green** on any channel saves it to your channels. **Red** removes it.
- **While watching:** **OK opens Settings**: Quality (Auto, 1080p60, 720p60, 480p, 360p, 160p; remembered),
  Screen layout, Latency, a "Behind live" readout, and Save/Remove channel. **Left/Right** switch the layout:
  **Full screen** → **Video + chat side by side** → **Chat over the video** (remembered; chat is read-only) ·
  CH+/CH− switch to the next live channel in the row you came from · Back returns.
- **Latency:** **Standard** plays through the TV's own player with the smallest buffer it accepts.
  **Lowest (experimental)** uses a web player tuned to stay about one video chunk + 1.5 s behind live (often ~7–8 s),
  quietly moving forward if it drifts; if it can't play on your TV, the app switches back to Standard by itself.
- **Always live:** streams start about 3 seconds behind real time. If buffering makes it fall more than ~10 seconds
  behind, it jumps back to live ("Caught up to live"). Play/Pause pauses; pressing it again returns to live
  (there's no rewinding).
- **Account → Live previews** turns tile previews on or off. On Samsung TVs, video plays through the TV's own player
  (AVPlay), which runs one stream at a time with sound, so tile previews are off there.
- Some of Kick's video servers don't share their quality list with apps; those streams play on Auto
  (the info bar and Settings say so).

The app is built to be light on the TV: pictures are small, screen updates are grouped,
animations are simple, and it stops all background work when you leave it.

## 4. Signing in to Kick and importing your follows (optional)
1. Open the menu (press Left), choose **Account**, then **Sign in on kick.com**.
2. Kick's own sign-in page opens inside the app. Sign in there (a USB keyboard makes typing much easier).
   Your password goes only to Kick; the TV Player for Kick app never sees or stores it.
3. When you're signed in, press **Home** on the remote and open **TV Player for Kick** again from Apps.
4. Your followed channels are added automatically. You can also choose **Import my follows** any time.
   Each time the app opens it quietly adds channels you've newly followed.
5. Removing a channel with the **Red** button keeps it off the list, even if you still follow it.
   Typing its name in "Add a channel" brings it back.

If it says **"not signed in"** even after you signed in, this TV isn't sharing the website sign-in with the app.
You can still add channels by name, and the sign-in still works for chat on kick.com.

You stay signed in until Kick's sign-in expires (usually weeks to months) or the app is reinstalled.

## Caveats
- Turning Developer Mode off, or a firmware update, can remove the app — just reinstall.
- Kick's channel API is unofficial and may change or be blocked; the app then falls back to opening kick.com.
- If this TV can't play a stream, the app also falls back to kick.com.
- For a fully reliable option, a Fire TV Stick or Chromecast with Google TV runs the official Kick app.

## Updates

TV Player for Kick updates itself. The app on your TV is a small loader with a full copy of TV Player for Kick built in.
Each time you open it:
1. It starts right away with the newest copy it already has (it never waits on the internet).
2. About 8 seconds later it quietly checks the project's update site. If there's a newer version, it downloads
   and checks it, and you see "TV Player for Kick X downloaded…". The new version is used the **next** time you open the app.
3. If the update site is down, or a download is broken, it keeps using what it has.
   If a new version ever crashes on start, the app goes back to its built-in copy and skips that version.

**Account → Check for updates** checks right away. Account also shows the version you're running.

Your channels and settings are kept through updates.

You only reinstall from the PC when:
- a TV firmware update or turning Developer Mode off removes the app, or
- the loader itself changes (rare; the project page will say so).

To change the app or run your own copy with its own update site, see "Building your own copy" in README.md.
