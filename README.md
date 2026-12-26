<p align="center">
  <a href="https://rocketpuncher1000.github.io/codewip-releases/">
    <img src="assets/banner.svg" alt="codewip: your agent stopped to ask, answer from the couch. Built on herdr-core." width="100%">
  </a>
</p>

<p align="center">
  <a href="https://github.com/rocketpuncher1000/codewip-releases/releases/latest"><img src="https://img.shields.io/github/v/release/rocketpuncher1000/codewip-releases?label=release&color=ffb224" alt="Latest release"></a>
  <a href="https://github.com/rocketpuncher1000/codewip-releases/releases"><img src="https://img.shields.io/github/downloads/rocketpuncher1000/codewip-releases/total?color=ffb224" alt="Downloads"></a>
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011%20x64-0078D6" alt="Windows 10 and 11, x64">
  <img src="https://img.shields.io/badge/Android-ARM64-3DDC84?logo=android&logoColor=white" alt="Android, ARM64">
  <a href="https://github.com/herdrdev/herdr-core"><img src="https://img.shields.io/badge/built%20on-herdr--core-8A63D2" alt="Built on herdr-core"></a>
</p>

<p align="center">
  <b><a href="https://rocketpuncher1000.github.io/codewip-releases/">Website</a></b> ·
  <b><a href="https://rocketpuncher1000.github.io/codewip-releases/docs.html">Documentation</a></b> ·
  <b><a href="https://github.com/rocketpuncher1000/codewip-releases/releases/latest">Download</a></b>
</p>

---

## Built on herdr-core

**codewip would not exist without [herdr](https://herdr.dev).** Its terminals run on **[herdr-core](https://github.com/herdrdev/herdr-core)** (`hc`, Apache-2.0), the herdr team's terminal engine.

| herdr-core does the heavy lifting | codewip adds |
|---|---|
| Runs and keeps alive every terminal and coding agent | A Windows workspace and an Android app over those terminals |
| Holds scrollback and sessions when windows close | QR pairing on your own network |
| Reports whether an agent is working or needs you | A chat view with tappable approvals |
| Reaches remote machines | Files, git history and worktrees |

Terminals you start with herdr-core show up in codewip, and closing codewip leaves them running. If you find codewip useful, please visit [herdr.dev](https://herdr.dev) and star [herdr-core](https://github.com/herdrdev/herdr-core).

codewip is an independent companion app, not a replacement for herdr-core.

## What you get

- **Answer from your phone.** Scan one QR code on your Wi-Fi: no account, no cloud relay, no VPN or SSH setup.
- **Read agents like a chat.** Claude Code, Codex and `agy`, including their sub-agents.
- **Stay in control.** Only one device types into a pane at a time, and you can revoke a phone at any time.

## Install

| Platform | File |
|---|---|
| Windows 10 / 11 (x64) | `codewip_<version>_x64-setup.exe` |
| Android (ARM64) | `codewip-<version>-arm64.apk` |

Get both from [the latest release](https://github.com/rocketpuncher1000/codewip-releases/releases/latest), then follow the [setup guide](https://rocketpuncher1000.github.io/codewip-releases/docs.html#install). The Windows installer is not code-signed yet, so SmartScreen may warn you.

> A paired phone can type into your shell. Pair only your own devices.

## About this repository

It holds the public releases, the website and the documentation. The application's source code is private for now. The apps read the latest release here to tell you when there is a newer version.
