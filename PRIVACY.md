# Privacy Policy

**TV Player for Kick (unofficial)** · Effective 17 December 2026

TV Player for Kick is a free, open-source app for Samsung TVs, made by an individual developer (GitHub user
[aemp1030](https://github.com/aemp1030)). It is **not** made by, affiliated with, or endorsed by Kick.

**In short:** the developer collects nothing. The app has no accounts, analytics, ads or tracking, and sends no
data to the developer. What you save stays on your TV. To show streams, the app talks to Kick, Kick's chat
provider and this project's update site, as described below.

## 1. What the app keeps on your TV

The app stores these items in the TV's local app storage only, so that the features you use work:

| What | Why |
|---|---|
| Channels you save, and channels you removed | Your "Following" list and keeping removed channels off it |
| Your settings: quality, screen layout, latency mode, live previews on/off | Remembering your choices |
| Kick's current chat connection key (a public key, not about you) | Connecting to live chat |
| A downloaded copy of the newest app version and its version number | Automatic updates |

None of this is sent to the developer. You can remove channels at any time with the Red button.
Uninstalling the app normally deletes all of it from the TV.

## 2. Who the app talks to

| Service | What it receives | When |
|---|---|---|
| **Kick** (kick.com and its subdomains, image and video servers) | Your TV's IP address and normal request details; channel names you open, save or search for; if you signed in, your Kick sign-in cookie | Whenever you browse, search, watch or import follows |
| **Pusher** (ws-us2.pusher.com and similar), Kick's chat provider | Your TV's IP address and which chat room you're watching. The app only reads chat and never posts | When chat is shown |
| **GitHub Pages** (aemp1030.github.io), this project's update site | Your TV's IP address and normal request details | About 8 seconds after the app opens, and when you choose "Check for updates" |

Each of these services handles that data under its own privacy policy:
[Kick](https://kick.com/privacy-policy) ·
[Pusher](https://pusher.com/legal/privacy-policy) (the address Pusher's own help pages give) ·
[GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
The developer has no access to their logs.

## 3. Signing in to Kick

Signing in is optional. "Sign in on kick.com" opens Kick's own sign-in page. Your username and password go only to
Kick, and the app never sees or stores them. Kick then saves its own sign-in cookie on the TV. The app uses that
sign-in only to read the list of channels you follow on Kick, and it does that only on your TV.

## 4. Cookies and similar storage

- **The app sets no cookies.** It uses the TV's app storage only for the items in section 1, all needed for
  features you chose to use.
- **Kick** sets its own cookies when you open kick.com pages or sign in inside the app. See Kick's policies.
- **The update site** is a plain file server with no cookies, analytics or tracking.

## 5. Children

The app is not directed at children. Kick sets its own age requirements for using its service.

## 6. Your rights

Because the developer holds no personal data about you, there is nothing for the developer to access, correct
or delete. To exercise your rights over data held by Kick, Pusher or GitHub (for example under the GDPR or the
California Consumer Privacy Act), contact them directly. To erase what the app keeps on your TV, uninstall it.

## 7. Changes

If what the app collects ever changes, this page will be updated before or together with that change, and the
date above will change. Past versions are in this repository's history.

## 8. Contact

Questions: open an issue at <https://github.com/aemp1030/kick-tv/issues>. Please don't post personal details there.
