# 翻译资源维护

下列命令从本目录执行，需要 Node.js 20 或更新版本，无需安装 npm 依赖。路径参数替换为本地检出目录。官网使用仓库内同步的静态快照，不在用户浏览器中访问 GitHub。

## 1. 更新英文基准

```sh
node tools/catalog.mjs sync /path/to/sona_wave_flutter /path/to/SonaWave /path/to/sonawave-website
```

- 每次更新应用或安装器文案后，运行上面的命令。`sync` 依次运行 `extract`、`seed-clients` 和 `site`。省略官网路径时只更新本仓库。检查两边的 Git 差异后再发布。
- `extract` 读取 Flutter 英文 ARB、鸿蒙 entry 英文 string.json 和 Flutter 项目 `tools/installer/sonawave.iss` 的 `[CustomMessages]`。安装器键使用 `flutter.installer.` 前缀，归入 Flutter 的 Windows installer 分组。标准向导文案随 Inno Setup 的语言文件提供。
- `common.json` 明确列出已确认共用的键对。新增键默认各自独立。保持相同键名和含义才能共用。跨端原文不再一致时，先人工拆分映射，再执行提取。
- 英文变化时保留原译文并标为 stale。删除的键会在控制台提示，请查看 Git 差异。seed-clients 从已有客户端资源填入缺失项并更新 existing，保留社区编辑、已审核及待复核内容。seed-zh 仅同步两种中文。鸿蒙简中先读取 base，再用 zh_CN 中的同名词条覆盖。港繁及其他语言只读对应语言目录，避免将简中回退文案计为已翻译。
- 客户端试用的七种 β 语言（de、fr、it、pt-br、ru、ja、ko）带有英文回退和各平台单独筛选的 AI 译稿。seed-clients 跳过这些语言，避免将回退文案写成 existing。请在翻译中心编辑并合并贡献。语言完成审核后再从跳过列表移除，先确认两端共用词条一致。巴西葡语导出为 app_pt_BR.arb，Flutter 目前使用 app_pt.arb 和 pt 资源标识，用户选择值为 pt_BR。
- 鸿蒙 song_unit 原文为空，原样回写，网页不展示。传入数字的计数词条使用 %d，按原文校验。中文复数允许省略英语的单复数分支。

## 2. 接收贡献

```sh
node tools/catalog.mjs merge es contributions/es.flutter.changes.json
node tools/catalog.mjs merge es contributions/es.flutter.changes.json --apply
node tools/catalog.mjs check es
node --test tools/model.test.mjs
```

第一条只预检。在独立分支应用并检查差异，重点看会员、付费、隐私、删除、格式参数和品牌名。网页审核状态来自贡献者，合并前由维护者复核。旧原文、旧译文版本、冲突、未知键、重复键或无效参数会拒绝整批修改。

勾选「导出审核状态」的全平台全量导出直接使用 `locales/<语言>.json` 的格式。建议同样用 merge 处理收到的整包，避免覆盖其他人的修改。局部文件和未带审核状态的文件通过 merge 导入，不要直接替换完整包。省略 state 时只合并文本变化，新译文为 edited，同文的既有审核状态保留。只有明确选用 --apply 时才会写入。添加语言时在 tools/model.mjs 的 languages 中登记小写标签，然后通过 merge 引入首批翻译。

## 3. 同步官网和生成客户端候选资源

```sh
node tools/catalog.mjs site /path/to/sonawave-website
node tools/catalog.mjs native es /path/to/staging/es --draft
node tools/catalog.mjs native zh-cn /path/to/staging/zh-cn
```

site 同步官网 translate/catalog.json 和 translate/model.js，随后在官网仓库执行 `npm run build:cloudflare`。两个部署配置都会复制 translate 目录。不要直接修改生成的快照。

native 写入独立目录的 ARB、string.json 和 windows-installer.iss。默认采用现有客户端文案和已审核译文，其他回退到英语。--draft 额外带入 AI 和未确认的编辑，原文已过期的条目仍回退。按客户端现有格式将 zh-cn 映射到 app_zh.arb，zh-hk 映射到 app_zh_HK.arb。将生成资源接入客户端前检查语言选择、复数、超长文本和系统语言回退。

新增 Windows 语言时，先检查 `windows-installer.iss` 里的译文、编号参数和 `%n` 换行。将审核后的条目合入 `sonawave.iss` 的 `[CustomMessages]`，避免重复定义。在 `[Languages]` 登记同名语言并指定对应的 .isl。语言名默认去掉标签中的连字符，例如 pt-br 对应 ptbr，zh-cn 和 zh-hk 分别对应 zh 和 zhhant。重新编译并核对语言下拉框、安装任务和卸载提示。可先接收翻译，待标准向导语言文件就绪后再启用该语言。

## 4. 发布前

确定翻译资源和工具的授权范围，核对入口和反馈模板，完成母语校对与设备测试，再发布对应语言。请勿把待审稿标记成人工审核完成。
