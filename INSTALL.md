# Installing Kick TV on a Samsung TV (TU700D)

Unofficial, personal-use app. You need: the TV, a Windows PC on the **same Wi-Fi/network**, and a way to press OK on the TV
(the replacement remote BN59-01315J, a USB mouse/keyboard plugged into the TV, or the SmartThings phone app).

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
4. If the TV shows an "Allow" pop-up, press OK. The app appears in Apps as **Kick TV**.

### Option B: Tizen Studio (more steps)
1. Install Tizen Studio, then in Package Manager install **Samsung TV Extensions**.
2. Certificate Manager → new **Samsung** certificate, device type **TV**, sign in with your Samsung account. Name the profile e.g. `kicktv`.
3. Connect to the TV (Device Manager → Remote Device Manager → add the TV's IP → connect).
4. From the `kick-tv` folder:
   ```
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
- **While watching:** **OK opens Settings**: Quality (Auto, 1080p60, 720p60, 480p, 360p, 160p; your choice is
  remembered for every stream), Screen layout, and Save/Remove channel. Left/Right also switch the screen layout:
  **Full screen** → **Video + chat side by side** → **Full screen with chat over the video** (your choice is remembered) ·
  Up/Down or CH+/CH− switch to the next live channel in the row you came from · Green saves the channel · Back returns.
- **Always live:** streams start about 3 seconds behind real time. If buffering makes it fall more than ~10 seconds
  behind, it jumps back to live ("Caught up to live"). Play/Pause pauses; pressing it again returns to live
  (there's no rewinding).
- **Account → Live previews** turns tile previews on or off. Turn them off if your TV feels slow.
- Some of Kick's video servers don't share their quality list with apps; those streams play on Auto
  (the info bar and Settings say so).

The app is built to be light on the TV: pictures are small, screen updates are grouped,
animations are simple, and it stops all background work when you leave it.

## 4. Signing in to Kick and importing your follows (optional)
1. Open the menu (press Left), choose **Account**, then **Sign in on kick.com**.
2. Kick's own sign-in page opens inside the app. Sign in there (a USB keyboard makes typing much easier).
   Your password goes only to Kick; the Kick TV app never sees or stores it.
3. When you're signed in, press **Home** on the remote and open **Kick TV** again from Apps.
4. Your followed channels are added automatically. You can also choose **Import my follows** any time.
   Each time the app opens it quietly adds channels you've newly followed.
5. Removing a channel with the **Red** button keeps it off the list, even if you still follow it.
   Typing its name in "Add a channel" brings it back.

If it says **"not signed in"** even after you signed in, this TV isn't sharing the website sign-in with the app.
You can still add channels by name, and the sign-in still works for chat on kick.com.

You stay signed in until Kick's sign-in expires (usually weeks to months) or the app is reinstalled.

## Caveats
- Turning Developer Mode off, or a firmware update, can remove the app — just reinstall.
- Chat is read-only (you can watch it, not post). The app asks Kick for the current chat connection each time, like kick.com does, so it keeps working if Kick changes it.
- Kick's channel API is unofficial and may change or be blocked; the app then falls back to opening kick.com.
- If this TV can't play a stream, the app also falls back to kick.com.
- For a fully reliable option, a Fire TV Stick or Chromecast with Google TV runs the official Kick app.

## Updates

Kick TV updates itself. The app on your TV is a small loader with a full copy of Kick TV built in.
Each time you open it:
1. It starts right away with the newest copy it already has (it never waits on the internet).
2. About 8 seconds later it quietly checks your update site. If there's a newer version, it downloads
   and checks it, and you see "Kick TV X downloaded…". The new version is used the **next** time you open the app.
3. If the update site is down, or a download is broken, it keeps using what it has.
   If a new version ever crashes on start, the app goes back to its built-in copy and skips that version.

**Account → Check for updates** checks right away. Account also shows the version you're running.

Your channels and settings are kept through updates.

You only reinstall from the PC when:
- a TV firmware update or turning Developer Mode off removes the app, or
- the loader itself changes (rare; I'll say so).

### Setting up the update site (one time)
The update files live on a free GitHub Pages website that you own:
1. Create a free account at github.com (if you don't have one).
2. Connect GitHub to Claude: open claude.ai/connect-github and follow the steps.
3. On GitHub, create a new **public** repository named `kick-tv` (github.com/new). Leave it empty.
4. Tell Claude: "my GitHub repo is NAME/kick-tv". Claude uploads the update files, turns on GitHub Pages,
   and builds your final `KickTV.wgt` pointing at `https://NAME.github.io/kick-tv/`.
5. Install that `KickTV.wgt` on the TV (section 2). From then on, updates arrive by themselves.

Note: a public repository means anyone can see the app's code. It contains no passwords or personal
information, only the app and your four starter channel names.

### For whoever makes changes
The project lives in the GitHub repository aemp1030/kick-tv. Edit files in `src/`, raise the number in `VERSION`
(for example 3.0.0 → 3.0.1), run `python3 build.py`, then commit and push. GitHub Pages publishes `docs/`,
and TVs pick up the new version the next time the app is opened.
