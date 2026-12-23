# Spanish draft review

The initial Spanish pack contains 5,920 editable strings. The review changed 1,465 distinct translations. The initial pack marked every entry as an AI draft. [Ezequiel later contributed 1,038 edits](https://github.com/Tlntin/SonaWave-Release/issues/15#issuecomment-7974297931). His export marked those entries as edited. The source for each entry is English. Chinese client strings and the application context helped distinguish ambiguous actions.

In a [second review](https://github.com/Tlntin/SonaWave-Release/issues/15#issuecomment-7990023523), Ezequiel compared the apps side by side and changed 856 entries. These include 164 Flutter entries and 692 HarmonyOS entries. Sixteen of the Flutter entries also supply HarmonyOS resources. The two reviews overlap on 218 entries.

## Method

Each pass examined a particular translation risk. Checks included automated scans, local language tools, comparison of related keys and contextual review of flagged phrases. A pass did not mean a line-by-line native-speaker reading of the whole catalog. Editor, build and resource generation tests were separate.

| Passes | Focus | Examples of corrections |
| --- | --- | --- |
| 1–9 | Source fidelity, names, numbers, payment terms, deletion, audio, server setup | Restore the 24-hour charge notice, SMB examples and exact Baidu folder names. Distinguish Google Play purchases from playback. |
| 10–19 | Child lock, audiobook progress, playlists, lyrics, cache, sync, display, action labels and counts | Keep the profile PIN distinct from an account password. Distinguish resuming sync from summarizing it. |
| 20–29 | Cross-platform terminology, radio, cloud drives, grammar, listening history and metadata | Distinguish a radio station from a location and an auxiliary file from a change to the audio file. |
| 30–39 | Spelling, sentence agreement, technical vocabulary and untranslated fragments | Correct swapped chapter and episode abbreviations. Check what the USB DAC does to audio samples. |
| 40–49 | USB diagnostics, casting, sorting, duplicate handling, favorites, dynamic messages, capitalization and podcast terminology | Correct buffer underruns and check how HarmonyOS inserts the action into batch results. |
| 50–60 | Targeted comparisons against English and follow-up on mismatches | Correct sign-in, direct vs. relayed connections, Bluetooth lyrics, SMB share names and mainland China. |
| 61–70 | Repeat comparisons, check alerts against source, review remaining language-tool suggestions | Distinguish signed-in users from registered users. Clarify where artwork and lyrics are saved. |

## Final consecutive checks

These ten passes on the same draft yielded no new confirmed errors. Counts are the numbers of strings in each scope. Scopes overlap. Automated alerts were checked against the source, including plural variants such as *tasas de bits* and phrases like *cover/lyrics* that refer to two kinds of content rather than a URL path.

| Pass | Scope | Strings |
| --- | --- | ---: |
| 71 | Billing, renewals, refunds and payment timing | 67 |
| 72 | Sign-in, permissions, recovery and child lock | 236 |
| 73 | Deletion, preservation and auxiliary files | 253 |
| 74 | Playback, filters, volume and audio terminology | 117 |
| 75 | Chapters, episodes, radio and listening progress | 280 |
| 76 | Network addresses, authorization and server access | 209 |
| 77 | Negation, opposite actions and state labels | 520 |
| 78 | Numbers, durations and units | 5,920 |
| 79 | Product names, protocols and literal paths | 5,920 |
| 80 | Glossary, punctuation and residual text checks | 5,920 |

Reviewed file SHA-256 for the initial `locales/es.json` with LF line endings

`58e7748425d9425ab4327a93f534dc025cbe0b0c3263951e7b8d77ee6d922a20`

Further corrections are welcome. For a single phrase, [open a translation issue](https://github.com/Tlntin/SonaWave-Release/issues/new?template=3-translation.yml). See the [contribution guide](README.md) to resume a review or submit a file.
