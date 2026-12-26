# codewip — Releases & Documentation

**A Windows desktop and Android companion client built on top of [herdr-core](https://github.com/herdrdev/herdr-core) — pair your phone to your PC over the same network with a single QR code scan, no Tailscale or SSH setup required.**

This repository hosts:
- Public release binaries (Windows `x64` installer + signed Android `aarch64` APK) under **GitHub Releases**
- The **codewip** marketing site (`index.html`) and full setup & usage documentation (`docs.html`), ready for **GitHub Pages**

> **Note on source availability:** The application source code is private for now while public installers, APKs, changelogs, and docs are distributed here.

## Credits

`codewip` stands on the shoulders of **[herdr](https://herdr.dev)** and **[herdr-core](https://github.com/herdrdev/herdr-core)** (`hc`, Apache-2.0), which owns and keeps your coding-agent terminals alive. `codewip` is a companion client focused on effortless same-network QR pairing and daily agent workflows on Windows and Android.

## Publishing on GitHub Pages

1. Push this repository to GitHub (e.g., `rocketpuncher1000/codewip-releases`).
2. Go to **Settings → Pages** and select **Deploy from a branch** → `main` → `/ (root)`.
3. For each release, tag it `vX.Y.Z` (matching the app version) and attach files ending in `.exe` and `.apk`. The apps’ update check reads the latest release, so a draft or pre-release is not offered.
4. Upload release installers (`codewip_<version>_x64-setup.exe`) and signed APKs under **Releases**; the site automatically reads the latest release from GitHub's public Releases API (with built-in fallback to the current version).
