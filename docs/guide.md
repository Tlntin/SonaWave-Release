# SonaWave user guide

[← SonaWave](../README.md) · [简体中文](guide.zh-CN.md)

[Quick start](https://music.http5.cn/docs/quickly_start.html) · [Installation](#installation) · [Feature comparison](#feature-comparison) · [Membership](#membership) · [Translations](#translate-sonawave-or-suggest-a-correction) · [Feedback](#feedback)

## Installation

| Source | Link |
|---|---|
| GitHub | <https://github.com/Tlntin/SonaWave-Release/releases/latest> |
| GitCode (faster in mainland China) | <https://gitcode.com/Tlntin/SonaWave-Release/releases> |
| HarmonyOS (Huawei AppGallery) | <https://appgallery.huawei.com/app/detail?id=com.tlntin.sonawave> |
| Google Play (Android phones and tablets) | <https://play.google.com/store/apps/details?id=com.tlntin.sonawave> |

Both repositories host identical files.

**Try the latest HarmonyOS beta.** In SonaWave, go to **My → Settings → About → Join the beta test**. If you already joined, update SonaWave in AppTest.

The Google Play edition and the APK from GitHub or GitCode have different signatures. To switch editions, back up your settings and local files before uninstalling the current edition. For routine updates, use the same channel.

### Which file do I need?

**Android (Android 7.0 or later, including Android TV and car units)**

Older Huawei / Honor devices on HarmonyOS 2–4 can install the APK too. On HarmonyOS 5 or later, get the native HarmonyOS app from Huawei AppGallery.

| File | For |
|---|---|
| `SonaWave-<version>-android-arm64-v8a.apk` | Almost all phones, tablets, TVs / boxes and car units. **Pick this one if unsure.** |
| `SonaWave-<version>-android-armeabi-v7a.apk` | Older TV boxes and 32-bit devices (use it if the arm64 build fails with "There was a problem parsing the package") |
| `SonaWave-<version>-android-x86_64.apk` | Android emulators on a PC |

**Windows (Windows 10 / 11, 64-bit)**

| File | Notes |
|---|---|
| `…-windows-x64-full-setup.exe` | **Recommended.** Full playback engine with the best support for DSD, the equalizer and network streams |
| `…-windows-x64-lite-setup.exe` | Less than half the size; plays all common formats, but a few rare formats and network streams work better in the full build |

The installer installs for the current user and does not need administrator rights. Install a new version over the old one to upgrade; settings and libraries are kept.

**Linux (x86_64, glibc 2.35 or later: Ubuntu 22.04+, Debian 12+, Fedora 36+ and similar)**

| File | Notes |
|---|---|
| `SonaWave-<version>-x86_64.AppImage` | **Linux portable build, recommended.** The playback engine (libmpv) and a CJK font are bundled; `chmod +x` it and run, nothing else to install |
| `SonaWave-<version>-linux-amd64.deb` | Debian / Ubuntu. `sudo apt install ./SonaWave-<version>-linux-amd64.deb`; apt installs the system libmpv automatically |

AppImage releases from 0.5.1 include a `.AppImage.zsync` update index for tools such as AppImageUpdate. Download the `.AppImage` file to run the app. Releases before 0.5.1 have also been renamed to remove `-linux-`; their application contents are unchanged.

**macOS (12 or later, experimental, since 0.2.0)**

| File | Notes |
|---|---|
| `SonaWave-<version>-macos-arm64.dmg` | Apple silicon (M1 and later) |
| `SonaWave-<version>-macos-x86_64.dmg` | Intel |

Open the DMG and drag SonaWave into Applications. This is the first macOS release and it hasn't been tested on many real Macs yet: it matches the Linux build, except there are no desktop lyrics, menu bar icon, Now Playing or media keys for now. Please open an issue if something goes wrong.

**OpenHarmony PC (x86_64, experimental support)**

Experimental support for **OpenHarmony / HarmonyOS 6.1.0+ x86_64 environments**. **Validated in a HarmonyOS PC x86_64 emulator. Most features pass in a Kaihong PC x86_64 VM; a small number do not yet pass.**

| File | Notes |
|---|---|
| `SonaWave-<version>-openharmony-x86_64-signed.hap` | Pre-signed package for installation, with OS signature verification kept enabled |
| `…-openharmony-x86_64-unsigned.hap` | For developers with their own device signing setup |
| `…-openharmony-x86_64-README.md` | Installation guide, validation scope and known limitations |

Tray integration, system desktop lyrics and public downloads have compatibility limitations on Kaihong PC. Physical peripherals and long-term stability need further validation.
The preserved OpenHarmony SDK test identity is used for experimental distribution, rather than AppGallery store signing. See the bundled guide for the profile expiry date.
Required component sources and licences are distributed. Full application source snapshots stay local; the application remains proprietary.

**iOS**: not available yet.

### Verify your download

Every release includes `SHA256SUMS.txt`:

```powershell
# Windows PowerShell
Get-FileHash .\SonaWave-<version>-windows-x64-full-setup.exe -Algorithm SHA256
```

```bash
# Linux / macOS
sha256sum -c SHA256SUMS.txt --ignore-missing
```

### Installation notes

- **Windows shows "Windows protected your PC"**: the installer is not code-signed yet. Click "More info" → "Run anyway". Only download from the links above.
- **macOS says the developer can't be verified, or that the app is damaged**: the app isn't signed with an Apple Developer ID or notarized yet. Right-click SonaWave in Applications → Open, then Open again; if that doesn't work, click "Open Anyway" at the bottom of System Settings → Privacy & Security. If it says the app is damaged, run `xattr -cr /Applications/SonaWave.app` in Terminal.
- **Android blocks installs from unknown sources**: allow your browser or file manager to install apps when prompted.
- **TV boxes**: copy the APK to a USB drive and install it with the box's file manager, or push it with a sideloading tool.

### Receive update notifications

In the app, open **Me → Settings → About → Receive update notifications** and enable the channel you want:

- **HarmonyOS**: currently supports Huawei push notifications for invitation-test updates.
- **Other editions (Android outside Google Play, Windows, macOS and Linux)**: receive stable-release updates by email. Sign in to your app account and link a verified email address first.
- Notifications are off by default. You can turn them off in the app or unsubscribe using the email link. The Google Play edition currently has no subscription entry; get updates through Google Play.

## Feature comparison

- **Playback** includes lossless audio, CUE sheets, an equalizer and offline downloads. Exclusive output is available over USB on Android and WASAPI on Windows.
- **Lyrics** can follow the song line by line or word by word. You can also translate lyrics or display them on your desktop.
- **Your library** can combine multiple sources. Import M3U or TXT playlists, check listening stats and explore personalized recommendations.

✅ supported · 🚧 partial · ❌ not yet · — not applicable. The HarmonyOS app is on Huawei AppGallery; the other columns are the Android / Windows / macOS / Linux builds released here. The macOS build is experimental (since 0.2.0) and hasn't been tested on many real Macs yet.

| Sources | HarmonyOS | Android phone / tablet | Android TV / car | Windows | macOS | Linux |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Navidrome / Subsonic, Emby, Jellyfin | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| fnOS Music | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| UGREEN Music | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Audiobookshelf | ✅ audiobooks + podcasts | ✅ audiobooks + podcasts | ✅ same | ✅ same | ✅ same | ✅ same |
| WebDAV, Baidu Netdisk, local music | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| SMB (with LAN discovery) | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| Huawei Drive | ✅ | — | — | — | — | — |
| Multiple servers, address auto-switch, library sync (incl. incremental sync) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Switching servers saves progress and resumes when you switch back | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Multiple music libraries per server | ✅ | ✅ All / one library | ✅ Same | ✅ Same | ✅ Same | ✅ Same |

| Playback | HarmonyOS | Android phone / tablet | Android TV / car | Windows | macOS | Linux |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Lossless, CUE tracks, equalizer, ReplayGain, fade, sleep timer | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| DSD (dsf / dff) | ✅ experimental | 🚧 PCM / USB DoP / Native (experimental, DAC-dependent; DST uses PCM) | 🚧 same | ✅ Full build | not verified | not verified |
| Exclusive output | ✅ USB DAC | 🚧 USB DAC (Android 7.0+, experimental) | 🚧 same | ✅ WASAPI | ❌ | ❌ |
| Play while downloading, offline downloads | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Pause / resume downloads, cache to download, import downloaded files | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Server-side transcoding | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Playback speed | ✅ audiobook mode | ✅ audiobook mode | ✅ audiobook mode | ✅ audiobook mode | ✅ audiobook mode | ✅ audiobook mode |
| Internet radio | ✅ | ✅ | 🚧 file import / export needs a file manager on the device | ✅ | ✅ | ✅ |

| Lyrics | HarmonyOS | Android phone / tablet | Android TV / car | Windows | macOS | Linux |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Synced & word-by-word lyrics, translation, editing | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Embedded / same-name .lrc lyrics and covers (local, SMB, WebDAV) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Per-line timing calibration | ✅ | ✅ | 🚧 global offset only | ✅ | ✅ | ✅ |
| Desktop / floating lyrics | ✅ | ✅ floating lyrics | ❌ | ✅ | ❌ | ✅ |
| Car Bluetooth lyrics | ✅ | ✅ | ✅ | — | — | — |

| Library & playlists | HarmonyOS | Android phone / tablet | Android TV / car | Windows | macOS | Linux |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Smart home page, search suggestions, favorites, multi-select, listening stats | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Folder browsing | ✅ | 🚧 not for Audiobookshelf | 🚧 same | 🚧 same | 🚧 same | 🚧 same |
| Playlist from a folder (add a whole folder to a playlist / favorites / queue) | ✅ | 🚧 not for Audiobookshelf; playlists only on server sources | 🚧 same | 🚧 same | 🚧 same | 🚧 same |
| Folder management (create / rename / move / delete) | ✅ | ✅ local / SMB / WebDAV / Baidu Netdisk | ✅ same | ✅ same | ✅ same | ✅ same |
| Playlists: create, add songs, delete, import | ✅ | ✅ | ✅ import needs a file manager on the device | ✅ | ✅ | ✅ |
| Playlists: rename, reorder, remove songs, export / share | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Edit song info / cover / lyrics | ✅ | ✅ local MP3 / FLAC can be written into the file, or saved as sidecar files | ✅ same | ✅ same | ✅ same | ✅ same |
| Hide video-only Emby / Jellyfin playlists | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Metadata fill (batch covers / lyrics) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Similar songs | ✅ | 🚧 Navidrome / Subsonic, Emby, Jellyfin | 🚧 same | 🚧 same | 🚧 same | 🚧 same |
| Automatic backup & restore of playlists / favorites / radio | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Upload to cloud drive | ✅ Huawei Drive / Baidu Netdisk | ✅ Baidu Netdisk | ✅ Baidu Netdisk | ✅ Baidu Netdisk | ✅ Baidu Netdisk | ✅ Baidu Netdisk |
| Choose the default cover (separate for music and radio, or use your own image) | 🚧 one fixed image | ✅ | ✅ | ✅ | ✅ | ✅ |
| Queue history | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Audiobook mode (bookshelf, resume, speed), book store | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

| System & account | HarmonyOS | Android phone / tablet | Android TV / car | Windows | macOS | Linux |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| System media controls (notification / lock screen / headset keys / media overlay) | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| Cross-device continuation, casting | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Remote-control navigation; switch between tablet and TV layouts | — | ✅ switchable | ✅ | — | — | — |
| Tray, shortcuts, drag-and-drop | — | — | — | ✅ | 🚧 shortcuts, drag-and-drop; no tray (menu bar icon) | ✅ |
| Open with (open files from the file manager) | ✅ | ✅ incl. audio / m3u shared from other apps | ✅ needs a file manager on the device | ✅ | ❌ | ❌ |
| Android Auto | — | — | 🚧 browse, pick songs, voice search; not yet tested in a real car | — | — | — |
| Sign-in | ✅ Huawei ID | ✅ email / QR | ✅ email / QR | ✅ email / QR | ✅ email / QR | ✅ email / QR |
| QR sync of settings: servers and settings only (radio stations, custom sort orders etc. aren't included; move radio stations with Export / Import profile) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Membership payments | Huawei in-app purchases | Alipay (direct download) / Google Play Billing | Alipay (direct download) | Alipay | Alipay | Alipay |
| Themes, accent colors, dark mode, 3 languages | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Export / import settings | ✅ | ✅ | 🚧 needs a file manager on the device | ✅ | ✅ | ✅ |

### Playback limitations

Passthrough is off by default and depends on the device, driver and codec. Use the full Windows build for DoP; Android HDMI does not currently pass through DSD. Gapless playback and USB output retain their existing experimental and format limits; compressed DST uses PCM.

## Membership

### Free and VIP features in the upcoming HarmonyOS update

This table covers the upcoming HarmonyOS update. The notes also show when selected features became free on other platforms. Check the membership center in your installed app for other benefits.

| Feature | Free | VIP |
| --- | --- | --- |
| **Playback and sources** |  |  |
| Browse and stream your library | Included | Included |
| Synced lyrics and external lyric files | Included | Included |
| Add and play local music *1 | Does not count toward the server limit | Same as Free |
| Add and play local audiobooks and podcasts *1 | Can switch to audiobook mode | Same as Free |
| Connect to remote sources, such as music servers and cloud drives | Up to 1 source | Multiple sources, with switching |
| Connection addresses per server | 1 address | Multiple addresses, with auto-switching |
| Manage multiple libraries or folders on one server | Included | Included |
| DLNA casting (compatible receiver required) *2 | Included | Included |
| **Downloads and caching** |  |  |
| Music downloads *3 | Individual or batch | Included |
| Audiobook downloads *3 | Individual or batch | Included |
| Podcast downloads *3 | Individual or batch | Included |
| Offline playback and downloaded files first | Included | Included |
| Save cached tracks as downloads *3 | Included | Included |
| Playback from Feiniu Music, UGREEN Music, SMB, Huawei Cloud Drive, and Baidu Netdisk | Caches the current track automatically | Same as Free |
| WebDAV playback | Caches with Local Cache First. Streams directly in Online Only. | Same as Free, plus a separate cache-while-playing setting |
| Direct-streaming sources such as Navidrome, Subsonic, Emby, and Jellyfin | Direct streaming | Optional caching during playback |
| Pre-cache upcoming tracks | / | Included |
| Reuse cached audio across servers | / | Included |
| **Library, playlists, and discovery** |  |  |
| Edit track information, artwork, and lyrics *3 | Included | Included |
| Radio management *3 | Full access | Same as Free |
| Folder management *3 | Full access | Same as Free |
| M3U playlist import and export | Included | Included |
| Text playlist import | / | Included |
| Import playlists and favorites across servers | / | Included |
| Scan local and file-based libraries | Included | Included |
| Full server library metadata sync | / | Included |
| Automatically cache and reuse track metadata when browsing online | Included | Included |
| Smart recommendations | Includes Recommended for you | Also includes recommendations by era, genre, and related favorites |
| Listening statistics | / | Included |
| Find duplicate tracks | / | Included |
| **Audio, appearance, and backup** |  |  |
| Equalizer | / | Included |
| USB exclusive output *4 | / | Depends on the device |
| Gapless playback *5 | / | Included |
| Themes | / | Included |
| Custom accent colors | / | Included |
| Custom default cover | / | Included |
| Automatic backup and restore for playlists, stations, and favorites | / | Included |
| Upload files to Huawei Cloud Drive (HarmonyOS only) *6 | / | Included |
| **Configuration and cross-device playback** |  |  |
| Import and export configuration files | Included | Included |
| Restore servers and app settings by QR code *7 | Included | Included |
| Manually sync settings between devices (HarmonyOS only) *8 | HarmonyOS devices on the same HUAWEI ID | Same as Free |
| Continue playback on another device (HarmonyOS only) *9 | Enable cross-device data sync on both HarmonyOS devices | Same as Free |

Downloads, track editing, and file operations depend on the source.

**Version, device, and platform requirements**

1. Free and VIP can each add one local source and switch it between music and audiobook mode. The local source does not count toward the remote-source limit. HarmonyOS phones and tablets can select multiple audio files. HarmonyOS computers with folder selection can add multiple folders.
2. DLNA casting needs a compatible receiver, such as a TV, speaker, or player that accepts DLNA audio. Available receivers appear in the HarmonyOS casting picker.
3. Music, audiobook, and podcast downloads, saving cached tracks as downloads, metadata editing, radio management, and folder management are free starting in HarmonyOS 1.7.34 and version 0.6.17 on Android, Windows, macOS, and Linux.
4. USB exclusive output needs a HarmonyOS device with USB audio output and a compatible USB DAC. Available sample rates and formats depend on the DAC.
5. Gapless playback joins consecutive tracks without adding a pause between them. It is useful for live albums and movements meant to play continuously.
6. Huawei Cloud Drive uploads are available in the HarmonyOS edition after you authorize access with your HUAWEI ID.
7. For QR transfer, the receiver shows a configuration QR code and the sender signs in to SonaWave and scans it. Supported builds on HarmonyOS, Android, and desktop can take part.
8. Manual settings sync requires two HarmonyOS devices using the same HUAWEI ID. Enable cross-device data sync and open its settings page on both devices.
9. Playback can continue between phones, tablets, and computers that support HarmonyOS app continuation. Enable cross-device data sync on both devices and use the destinations listed by the system.

### Membership payments and device limits

Open the membership center in the app to purchase a membership. The payment method depends on where you installed SonaWave.

| Edition | Payment method |
|---|---|
| HarmonyOS from Huawei AppGallery | Huawei in-app purchases |
| Direct-download Android, Windows, macOS and Linux | Alipay |
| Google Play edition | One-time purchase through Google Play Billing |

With a direct-download purchase, sign in to SonaWave on your other devices with the same email address. For a HarmonyOS or Google Play purchase, link an email address in the membership center, then sign in with that address on your other devices.

| Membership | Sign-in method | Home platform devices | Devices on other systems |
|---|---|---|---|
| HarmonyOS membership | Sign in with the same Huawei account | Unlimited HarmonyOS devices | Link an email address in the membership center, then use it to sign in on up to 5 additional devices across other systems in total |
| Google Play edition membership | Sign in with your Google account; the device must also be signed in to the same corresponding Google Play account | Unlimited Android devices using the Google Play edition | Link an email address in the membership center, then use it to sign in on up to 5 additional devices across other systems in total |
| Email membership | Sign in with your registered email account | Up to 5 devices in total across all systems | Included in the 5-device total |

The 5 additional devices for HarmonyOS and Google Play memberships are a combined allowance across other systems. Email membership allows 5 devices in total across all systems.

### Membership for launch testers

Thank you to everyone who joined the closed test. Testers who joined and stayed enrolled through launch will receive a lifetime Google Play membership (US$10 value). Applying or completing the survey alone did not qualify. Link an email in the membership center to sign in on up to 5 additional devices across other systems.

## Translate SonaWave or suggest a correction

**One correction is enough.** [Open a translation issue](https://github.com/Tlntin/SonaWave-Release/issues/new?template=3-translation.yml) with the language, platform, English phrase or key, and your suggested wording. No code or JSON is required.

1. Open the [Translation Center](https://music.http5.cn/translate/?lang=en) and choose a reference language on the left (English, Simplified Chinese, Traditional Chinese or Spanish) and your target language on the right. For Android or Windows, select **Flutter**. Shared strings are included by default.
2. Search for a phrase or select **To review**. Expand **English original** to compare wording, keep placeholders such as `{name}` and `%d`, and select **Approve** when the wording is right. You can approve a good draft without editing it.
3. Choose **Export JSON → My changes only** and attach the file to a [translation issue](https://github.com/Tlntin/SonaWave-Release/issues/new?template=3-translation.yml). If needed, zip the file first. The editor saves your progress locally and never submits it automatically.

To continue on another device, export **All changes including imports** across all platforms with **Include review status** checked. Choose the same language on the other device and select **Import**. See the [file and contribution guide](../translations/) for offline editing and pull requests.

## Feedback

Found a bug or have an idea? Open an [issue](https://github.com/Tlntin/SonaWave-Release/issues) and include:

- Your OS and device (for example Windows 11, Pixel 8, Chromecast with Google TV)
- The app version (Me → About)
- Your source type (Navidrome, Emby, SMB…)
- Steps to reproduce, ideally with a screenshot

**Never post server addresses, passwords or tokens in an issue.**

### Sending debug logs

For playback or connection problems, a debug log helps a lot:

1. Go to Me → Settings (top right) → Advanced Settings → Debug logs, and turn on "Record debug logs".
2. **Without restarting the app**, repeat whatever went wrong.
3. Go back to Debug logs and tap Copy (top right).
4. Paste the log into an email to **tlntindeng01@gmail.com**, and mention "log sent by email" in your issue.

Passwords and tokens are masked automatically, but the log still contains your server address, so **please don't paste it into a public issue**. Only logs since the current launch are kept; you can turn recording off when you're done.

## Licences and policies

### Open-source components and licences

Android uses mpv, FFmpeg and other audio libraries. The `android-audio-components-source.tar.gz` asset supplies the corresponding library sources, modifications within those libraries, public C ABI and rebuilding instructions under the applicable licences. End users do not need to download or install it.

The application and independent USB engine remain proprietary. The archive excludes the USB transport, descriptor parsing, hardware-volume and JNI implementations. The link-only helper must never replace the real engine in an APK.

### Legal

- [Terms of Service](https://music.http5.cn/flutter-terms.html?lang=en)
- [Privacy Policy](https://music.http5.cn/flutter-privacy.html?lang=en)
- [Membership Agreement](https://music.http5.cn/flutter-member.html?lang=en)
