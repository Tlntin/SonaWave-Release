# SonaWave community translations

[Open the Translation Center](https://music.http5.cn/translate/) · [Suggest a correction](https://github.com/Tlntin/SonaWave-Release/issues/new?template=3-translation.yml) · [Maintainer guide](MAINTAINERS.md)

English is the source language. Help with one button, one screen or a whole language. The [initial Spanish draft](REVIEW-es.md) has received a native-speaker review. Further suggestions from using the app are welcome.

## App languages

SonaWave and the Windows installer support **English, Simplified Chinese, Traditional Chinese (Hong Kong) and Spanish**. English is the source. Choose **In the app** to review Spanish or either Chinese translation.

Under **New languages**, French, German, Italian, Japanese, Korean, Portuguese (Brazil) and Russian have [AI drafts awaiting review](REVIEW-2026-12.md). Choose **AI draft** to check a suggestion against English or **Untranslated** to translate a missing string. Arabic, Indonesian and Turkish are also open for contributions.

## Contributors

- [Ezequiel (@ezearis)](https://github.com/ezearis) reviewed neutral Spanish across Flutter and HarmonyOS and contributed [1,038 corrections](https://github.com/Tlntin/SonaWave-Release/issues/15#issuecomment-7974297931).

## Interface language

Use the language menu beside the globe to choose English, Español, 简体中文 or 繁體中文. **Automatic** follows your SonaWave website preference, then your browser language. Changing this menu keeps the target language, draft, current page and filters intact.

## Reference language

Choose English, Simplified Chinese, Traditional Chinese (Hong Kong) or Spanish on the **left**, then select the language you are translating into on the **right**. The editor remembers your reference language. If it matches your target, the editor temporarily shows English.

Search matches the reference and the English original as well as the translation and key. **Copy reference** puts the displayed text in an empty translation field. Expand **English original** to check placeholders and plural forms. If a reference is missing or out of date, the editor shows English for that string. Validation and exported files always use the English source.

## Review a translation

1. Choose a target language. For Android or Windows, choose **Flutter**. Both platform filters include shared entries by default.
2. Search for a phrase or key, or pick a section. Use the section label beside the platform and the context notes when available. Select **To review** to hide approved strings. **AI draft** marks machine translations, **In app** marks existing client text, and **Source changed** means the English was updated.
3. Edit the translation and select **Approve** when it reads naturally. If the original draft is already good, just approve it. **Reset** undoes a local change. Preserve parameters, plural branches, product names and line breaks.
4. Select **Export JSON**. Choose **My changes only** to share your work. Keep **Include review status** checked to save approvals, including strings you approved without editing. Uncheck it to share text alone.
5. Attach the file to a [translation issue](https://github.com/Tlntin/SonaWave-Release/issues/new?template=3-translation.yml) or include it in a pull request under `translations/contributions/`. You can also post just a key and a suggestion. Include a preferred credit only if you want to be named.

## Pause and resume

This browser remembers your last target language, local drafts, approvals and the **To review** filter for each language. If local storage is unavailable, export before leaving. Clearing site data removes local progress. The editor never submits changes automatically.

To back up all your work, choose all platforms, **All changes including imports** and **Include review status**. On another device, select the same target language, choose **Import**, then **To review**. If the file contains only text, changed translations return as edits waiting for review. Importing unchanged text preserves existing approvals. A changes-only export without status skips approvals that did not change the text.

## Translate the Windows installer

Choose **Flutter** and **Windows installer**. Keep each message on one line. Use `%n` for a line break and preserve numbered parameters such as `%1` and `%2`. The **Desktop music card** section contains the controls inside the app. You can submit either section on its own with **My changes only**.

For a language missing from the target menu, open a [translation issue](https://github.com/Tlntin/SonaWave-Release/issues/new?template=3-translation.yml) with its name and language tag. You can contribute installer strings before either app supports the language. Maintainers also need a matching Inno Setup language file for the standard wizard screens.

## Files

| Example | What it contains |
| --- | --- |
| `locales/es.json` | Complete neutral Spanish pack |
| `locales/zh-cn.json` | Simplified Chinese |
| `locales/zh-hk.json` | Traditional Chinese for Hong Kong |
| `es.common.json` | Shared entries only |
| `es.flutter.json` | Flutter and shared entries |
| `es.harmonyos-only.json` | HarmonyOS entries without shared entries |
| `zh-hk.flutter.changes.json` | Changes to Flutter and shared entries |
| `pt-br.changes.json` | Changes across both platforms |

Filenames use lowercase language tags with hyphens. A platform scope and a **changes** suffix are optional. The export dialog previews the filename and entry count. Search and section filters affect the editor only.

For offline editing, change only the `text` fields. Preserve IDs, source text, revisions and the rest of the JSON structure. The editor checks for conflicting edits before importing a file. A full pack and a partial export use the same schema. Only full all-platform packs with status belong in `locales/`.

## Scope

This directory contains language resources and maintenance tools. The application code, branding, packages and screenshots retain their existing terms. A standalone resource license is pending maintainer selection.
