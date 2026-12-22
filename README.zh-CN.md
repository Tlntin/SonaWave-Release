<div align="center">

<img src="https://music.http5.cn/logo_full.png" alt="听澜盒 SonaWave" width="360">

# 听澜盒

最多连接 **12 种音源**（鸿蒙版）：Navidrome / Subsonic、Emby、Jellyfin、飞牛音乐、绿联音乐、Audiobookshelf、WebDAV、SMB、华为云空间、百度网盘与本地文件。

鸿蒙版支持全部 12 种；安卓 / Windows / Linux 版支持 11 种（不含华为云空间），macOS 版支持 10 种（另不含 SMB）。

Android（手机 / 平板 / 电视 / 车机）· Windows · macOS · Linux · HarmonyOS · OpenHarmony PC（实验性支持）

[English](README.md) | 简体中文

[Google Play](https://play.google.com/store/apps/details?id=com.tlntin.sonawave) · [官网](https://music.http5.cn/) · [使用文档](https://music.http5.cn/docs/quickly_start.html) · [更新日志](https://music.http5.cn/changelog.html) · [免费与会员对比](#鸿蒙版后续更新的免费版与会员权益) · [会员购买](#会员购买与设备限制)

</div>

> 本仓库用于发布安装包、收集反馈和维护[社区翻译](translations/)。应用主体保持闭源，所用开源组件分别遵循其各自许可证。

## 贡献翻译与纠错

**只改一句也欢迎。** 直接[提交翻译反馈](https://github.com/Tlntin/SonaWave-Release/issues/new?template=3-translation.yml)，写明语言、平台、英语原文或词条键名，以及建议译文即可。无需写代码或准备 JSON。

1. 打开[翻译中心](https://music.http5.cn/translate/?lang=zh-CN)，选择目标语言。Android 和 Windows 请选择 **Flutter**，默认包含两端通用词条。
2. 搜索原文，或点 **待校对**。对照英语原文修改译文，保留 `{name}`、`%d` 等占位符，然后点 **确认译文**。已有译文准确时可直接确认。
3. 选择 **导出 JSON → 仅我的修改**，将文件附在[翻译反馈](https://github.com/Tlntin/SonaWave-Release/issues/new?template=3-translation.yml)里。若无法直接上传 JSON，可先压缩为 ZIP。编辑器只在本地保存进度，不会自动提交。

换设备继续时，选择全部平台和 **全部修改（含导入）**，保留 **导出审核状态** 勾选。到新设备选择相同的目标语言，点 **导入** 即可继续。离线编辑和提交 PR 的方法见[翻译文件与贡献指南](translations/)。

## 截图

点击截图可查看大图。[官网图集](https://music.http5.cn/?lang=zh-CN#screenshots)另有鸿蒙 PC 和安卓界面。

<details open>
<summary>Windows 电脑</summary>

|  |  |
| --- | --- |
| <a href="screenshots/zh/pc-home.jpg"><img src="screenshots/zh/pc-home.jpg" alt="新入库且可能喜欢，首页随曲库与听歌习惯更新。"></a><br>新入库且可能喜欢，首页随曲库与听歌习惯更新。 | <a href="screenshots/zh/devices/windows-discovery.jpg"><img src="screenshots/zh/devices/windows-discovery.jpg" alt="沿着歌手和收藏发现更多，也能找回好久没听的歌。"></a><br>沿着歌手和收藏发现更多，也能找回好久没听的歌。 |
| <a href="screenshots/zh/pc-player.jpg"><img src="screenshots/zh/pc-player.jpg" alt="在 PC 播放页查看《Attention》的封面、同步歌词和播放控制。"></a><br>在 PC 播放页查看《Attention》的封面、同步歌词和播放控制。 | <a href="screenshots/zh/devices/windows-audiobooks.jpg"><img src="screenshots/zh/devices/windows-audiobooks.jpg" alt="连接 Audiobookshelf，在书架接着上次的进度听。"></a><br>连接 Audiobookshelf，在书架接着上次的进度听。 |
| <a href="screenshots/zh/devices/windows-chapters.jpg"><img src="screenshots/zh/devices/windows-chapters.jpg" alt="打开有声书详情，在目录里直接选择章节。"></a><br>打开有声书详情，在目录里直接选择章节。 | <a href="screenshots/zh/devices/windows-albums.jpg"><img src="screenshots/zh/devices/windows-albums.jpg" alt="按封面浏览专辑，快速找到想听的一张。"></a><br>按封面浏览专辑，快速找到想听的一张。 |
| <a href="screenshots/zh/devices/windows-songs.jpg"><img src="screenshots/zh/devices/windows-songs.jpg" alt="在桌面歌曲表里查看曲目、专辑和时长。"></a><br>在桌面歌曲表里查看曲目、专辑和时长。 | <a href="screenshots/zh/pc-radio.jpg"><img src="screenshots/zh/pc-radio.jpg" alt="收藏网络电台，再按风格分组。"></a><br>收藏网络电台，再按风格分组。 |

</details>

<details>
<summary>手机（以鸿蒙版为例）</summary>

安卓用户可参考首页、曲库和播放页的整体布局。

<table width="100%">
  <tr>
    <td width="33.33%"><a href="screenshots/phone/phone-real-home.jpg"><img src="screenshots/phone/phone-real-home.jpg" width="280" height="604" alt="首页展示新入库专辑与根据听歌喜好生成的推荐。"></a><br>首页推荐</td>
    <td width="33.33%"><a href="screenshots/zh/devices/phone-real-player.jpg"><img src="screenshots/zh/devices/phone-real-player.jpg" width="280" height="604" alt="在播放页查看《Attention》的封面和播放控制。"></a><br>播放页</td>
    <td width="33.33%"><a href="screenshots/zh/devices/phone-real-lyrics.jpg"><img src="screenshots/zh/devices/phone-real-lyrics.jpg" width="280" height="604" alt="播放《Attention》时查看同步逐字歌词。"></a><br>同步逐字歌词</td>
  </tr>
  <tr>
    <td width="33.33%"><a href="screenshots/phone/phone-real-discover.jpg"><img src="screenshots/phone/phone-real-discover.jpg" width="280" height="604" alt="接着听上次的专辑，也可以按年代发现音乐。"></a><br>按年代发现音乐</td>
    <td width="33.33%"><a href="screenshots/phone/phone-real-artists.jpg"><img src="screenshots/phone/phone-real-artists.jpg" width="280" height="604" alt="沿着常听歌手和相似风格发现更多歌曲。"></a><br>歌手推荐</td>
    <td width="33.33%"><a href="screenshots/zh/devices/phone-real-folders.jpg"><img src="screenshots/zh/devices/phone-real-folders.jpg" width="280" height="604" alt="沿文件夹层级浏览曲库。"></a><br>浏览文件夹</td>
  </tr>
  <tr>
    <td width="33.33%"><a href="screenshots/phone/phone-real-library.jpg"><img src="screenshots/phone/phone-real-library.jpg" width="280" height="604" alt="在「我的」里查看收藏、曲库和自建歌单。"></a><br>我的曲库</td>
    <td width="33.33%"><a href="screenshots/phone/phone-real-playlist.jpg"><img src="screenshots/phone/phone-real-playlist.jpg" width="280" height="604" alt="打开歌单，查看封面和曲目列表。"></a><br>歌单详情</td>
    <td width="33.33%"><a href="screenshots/phone/phone-real-stats.jpg"><img src="screenshots/phone/phone-real-stats.jpg" width="280" height="604" alt="查看累计收听时长与最常播放的歌。"></a><br>听歌统计</td>
  </tr>
  <tr>
    <td width="33.33%"><a href="screenshots/zh/devices/phone-real-radio.jpg"><img src="screenshots/zh/devices/phone-real-radio.jpg" width="280" height="604" alt="浏览网络电台和电台收藏。"></a><br>网络电台</td>
    <td width="33.33%"></td>
    <td width="33.33%"></td>
  </tr>
</table>

**手机横屏播放**

鸿蒙版播放页可切换大封面、平板样式和 PC 样式。

<table width="100%">
  <tr>
    <td width="33.33%"><a href="screenshots/zh/devices/phone-landscape-cover.jpg"><img src="screenshots/zh/devices/phone-landscape-cover.jpg" width="480" height="218" alt="大封面"></a><br>大封面</td>
    <td width="33.33%"><a href="screenshots/zh/devices/phone-landscape-tablet.jpg"><img src="screenshots/zh/devices/phone-landscape-tablet.jpg" width="480" height="218" alt="平板样式"></a><br>平板样式</td>
    <td width="33.33%"><a href="screenshots/zh/devices/phone-landscape-pc.jpg"><img src="screenshots/zh/devices/phone-landscape-pc.jpg" width="480" height="218" alt="PC 样式"></a><br>PC 样式</td>
  </tr>
</table>

</details>

<details>
<summary>鸿蒙平板</summary>

|  |  |
| --- | --- |
| <a href="screenshots/zh/devices/tablet-overview.jpg"><img src="screenshots/zh/devices/tablet-overview.jpg" alt="鸿蒙平板支持的音源"></a><br>鸿蒙平板支持的音源 | <a href="screenshots/zh/devices/tablet-player.jpg"><img src="screenshots/zh/devices/tablet-player.jpg" alt="横屏播放《Attention》"></a><br>横屏播放《Attention》 |
| <a href="screenshots/zh/devices/tablet-desktop-player.jpg"><img src="screenshots/zh/devices/tablet-desktop-player.jpg" alt="平板电脑布局的播放控制"></a><br>平板电脑布局的播放控制 | <a href="screenshots/zh/devices/tablet-home.jpg"><img src="screenshots/zh/devices/tablet-home.jpg" alt="双栏首页与推荐"></a><br>双栏首页与推荐 |
| <a href="screenshots/zh/devices/tablet-library.jpg"><img src="screenshots/zh/devices/tablet-library.jpg" alt="我的曲库与歌单"></a><br>我的曲库与歌单 | <a href="screenshots/zh/devices/tablet-connect.jpg"><img src="screenshots/zh/devices/tablet-connect.jpg" alt="添加你的音乐服务器"></a><br>添加你的音乐服务器 |
| <a href="screenshots/zh/devices/tablet-settings.jpg"><img src="screenshots/zh/devices/tablet-settings.jpg" alt="在设置里管理音源"></a><br>在设置里管理音源 | <a href="screenshots/zh/devices/tablet-dark.jpg"><img src="screenshots/zh/devices/tablet-dark.jpg" alt="深色首页"></a><br>深色首页 |
| <a href="screenshots/zh/devices/tablet-desktop.jpg"><img src="screenshots/zh/devices/tablet-desktop.jpg" alt="平板电脑布局"></a><br>平板电脑布局 |  |

</details>

<details>
<summary>电视</summary>

<table width="100%">
  <tr>
    <td width="50%"><a href="screenshots/zh/devices/tv-home.jpg"><img src="screenshots/zh/devices/tv-home.jpg" width="480" height="270" alt="电视首页适合用遥控器浏览推荐。"></a><br>电视首页适合用遥控器浏览推荐。</td>
    <td width="50%"><a href="screenshots/zh/devices/tv-player.jpg"><img src="screenshots/zh/devices/tv-player.jpg" width="480" height="270" alt="在大屏上观看《Attention》的封面与歌词。"></a><br>在大屏上观看《Attention》的封面与歌词。</td>
  </tr>
  <tr>
    <td width="50%"><a href="screenshots/zh/devices/tv-library.jpg"><img src="screenshots/zh/devices/tv-library.jpg" width="480" height="270" alt="从大屏曲库进入歌曲、专辑、歌单和电台。"></a><br>从大屏曲库进入歌曲、专辑、歌单和电台。</td>
    <td width="50%"><a href="screenshots/zh/devices/tv-favorites.jpg"><img src="screenshots/zh/devices/tv-favorites.jpg" width="480" height="270" alt="用遥控器浏览已经收藏的音乐。"></a><br>用遥控器浏览已经收藏的音乐。</td>
  </tr>
  <tr>
    <td width="50%"><a href="screenshots/zh/devices/tv-artist-picks.jpg"><img src="screenshots/zh/devices/tv-artist-picks.jpg" width="480" height="270" alt="在电视首页切到个性化推荐卡片。"></a><br>在电视首页切到个性化推荐卡片。</td>
    <td width="50%"><a href="screenshots/zh/devices/tv-equalizer.jpg"><img src="screenshots/zh/devices/tv-equalizer.jpg" width="480" height="270" alt="在电视上选择均衡器预设。"></a><br>在电视上选择均衡器预设。</td>
  </tr>
  <tr>
    <td width="50%"><a href="screenshots/zh/devices/tv-vinyl.jpg"><img src="screenshots/zh/devices/tv-vinyl.jpg" width="480" height="270" alt="切换到黑胶样式，旁边仍可看同步歌词。"></a><br>切换到黑胶样式，旁边仍可看同步歌词。</td>
    <td width="50%"><a href="screenshots/zh/devices/tv-search.jpg"><img src="screenshots/zh/devices/tv-search.jpg" width="480" height="270" alt="按曲名搜索，分别查看歌曲和专辑结果。"></a><br>按曲名搜索，分别查看歌曲和专辑结果。</td>
  </tr>
  <tr>
    <td width="50%"><a href="screenshots/zh/devices/tv-connect.jpg"><img src="screenshots/zh/devices/tv-connect.jpg" width="480" height="270" alt="用遥控器选择要添加的音乐来源。"></a><br>用遥控器选择要添加的音乐来源。</td>
    <td width="50%"><a href="screenshots/zh/devices/tv-android.jpg"><img src="screenshots/zh/devices/tv-android.jpg" width="480" height="270" alt="Android TV 首页使用大图块和清晰的遥控器焦点。"></a><br>Android TV 首页使用大图块和清晰的遥控器焦点。</td>
  </tr>
</table>

</details>

## 下载

| 渠道 | 地址 |
|---|---|
| 国内（GitCode） | <https://gitcode.com/Tlntin/SonaWave-Release/releases> |
| GitHub | <https://github.com/Tlntin/SonaWave-Release/releases/latest> |
| 鸿蒙（华为应用市场） | <https://appgallery.huawei.com/app/detail?id=com.tlntin.sonawave> |
| Google Play (Android 手机和平板) | <https://play.google.com/store/apps/details?id=com.tlntin.sonawave> |

两个仓库的安装包完全一样，选速度快的就行。

Google Play 版和 GitHub、GitCode 提供的 APK 签名不同，日常更新请沿用原渠道。如需切换，请先备份配置和本地数据，再卸载原版本并安装新版本。

### 接收更新通知

在应用内打开 **我的 → 设置 → 关于 → 接收更新通知**，按需开启：

- **鸿蒙版**：目前支持华为消息推送，用于邀请测试更新通知。
- **其它版本（站外 Android、Windows、macOS、Linux）**：通过邮件接收正式版更新通知；先登录应用账号并绑定已验证邮箱。
- 通知默认关闭，可随时在应用内关闭；邮件也提供退订入口。Google Play 版目前不提供此订阅入口，请通过 Google Play 获取更新。

### 0.6.10 更新

- 安卓手机和平板可选下载目录，也可扫描当前目录恢复下载记录。音频文件留在原处。
- 桌面端悬浮可查看完整下载路径。安卓点开目录后可查看或复制路径。
- 播放页外观支持即时预览，竖屏播放页与歌词页之间的切换更流畅。

[阅读完整更新说明及下载 0.6.10](https://github.com/Tlntin/SonaWave-Release/releases/tag/v0.6.10)


直通默认关闭，实际支持取决于设备、驱动与编码；Windows DoP 建议使用完整版，Android HDMI 暂不支持 DSD 直通。无缝播放与 USB 独占保留既有实验性及格式限制，DST 压缩 DSD 使用 PCM。

### 首发封闭测试会员赠送说明

感谢参与首发封闭测试的朋友！实际加入测试并一直保留测试资格至正式上架的用户，将获赠一份 Google Play 版永久会员（价值 10 美元）。仅报名或填写问卷不符合条件。在会员中心绑定邮箱后，可用该邮箱额外登录其他系统的设备，合计 5 台。

### 鸿蒙版后续更新的免费版与会员权益

主表按鸿蒙版后续更新的权益整理。表下也标出了部分功能在其他平台开始免费的版本。其他权益请以所安装版本的应用内会员中心为准。

| 功能 | 免费版 | VIP 会员 |
| --- | --- | --- |
| **播放与音源** |  |  |
| 在线浏览曲库、播放音乐 | 支持 | 支持 |
| 同步歌词、读取外挂歌词 | 支持 | 支持 |
| 添加与播放本地音乐 *1 | 不占服务器额度 | 同免费版 |
| 添加与播放本地有声书和播客 *1 | 可切换到听书模式 | 同免费版 |
| 连接非本地音源（音乐服务器、网盘等） | 最多 1 个 | 多个，可切换 |
| 同一服务器的连接地址 | 1 个地址 | 多个地址，可自动切换 |
| 同一服务器下的多音乐库和目录管理 | 支持 | 支持 |
| DLNA 投播（需兼容接收设备） *2 | 支持 | 支持 |
| **下载与缓存** |  |  |
| 音乐下载 *3 | 单条或批量 | 支持 |
| 有声书下载 *3 | 单条或批量 | 支持 |
| 播客下载 *3 | 单条或批量 | 支持 |
| 离线播放、优先播放已下载文件 | 支持 | 支持 |
| 把已有缓存转为下载 *3 | 支持 | 支持 |
| 飞牛音乐、绿联音乐、SMB、华为云空间、百度网盘的边下边播 | 自动缓存当前曲目 | 同免费版 |
| WebDAV 播放 | 「本地缓存优先」时边下边播，「强制在线」时直连 | 同免费版，可另开「边下边播」设置 |
| Navidrome、Subsonic、Emby、Jellyfin 等可直连音源 | 直接在线播放 | 可开启「边下边播」 |
| 提前缓存后续曲目 | / | 支持 |
| 跨服务器复用缓存音频 | / | 支持 |
| **曲库、歌单与发现** |  |  |
| 编辑歌曲信息、封面和歌词 *3 | 支持 | 支持 |
| 电台管理 *3 | 全部开放 | 同免费版 |
| 文件夹整理 *3 | 全部开放 | 同免费版 |
| M3U 歌单导入与导出 | 支持 | 支持 |
| 文本歌单导入 | / | 支持 |
| 跨服务器导入歌单与收藏 | / | 支持 |
| 扫描本机及文件型音源的曲库 | 支持 | 支持 |
| 完整同步服务器曲库元数据 | / | 支持 |
| 在线浏览时自动缓存歌曲元数据并优先读取 | 支持 | 支持 |
| 智能推荐 | 支持「按你的喜欢推荐」 | 另含年代、流派、收藏拓展等推荐 |
| 听歌统计 | / | 支持 |
| 一键查重 | / | 支持 |
| **音质、外观与备份** |  |  |
| 均衡器 | / | 支持 |
| USB 独占输出 *4 | / | 视设备而定 |
| 无缝播放 *5 | / | 支持 |
| 主题换肤 | / | 支持 |
| 自定义主题强调色 | / | 支持 |
| 自定义默认封面 | / | 支持 |
| 歌单、电台和收藏的自动备份与恢复 | / | 支持 |
| 上传文件到华为云空间（仅鸿蒙） *6 | / | 支持 |
| **配置迁移与跨设备** |  |  |
| 导入与导出配置文件 | 支持 | 支持 |
| 扫码恢复服务器与应用设置 *7 | 支持 | 支持 |
| 手动跨设备同步配置（仅鸿蒙） *8 | 同一华为账号的鸿蒙设备 | 同免费版 |
| 跨设备应用接续播放（仅鸿蒙） *9 | 两台鸿蒙设备均需开启跨设备数据同步 | 同免费版 |

下载、歌曲编辑和文件操作以音源支持情况为准。

**版本、设备与平台说明**

1. 免费版和 VIP 都可添加一个本地音源，在同一音源里切换听音乐或听书。本地音源不占非本地音源额度。鸿蒙手机和平板可多选本地音频文件，支持文件夹选择的鸿蒙电脑可添加多个目录。
2. DLNA 投播需连接兼容的设备，例如支持 DLNA 音频接收的电视、音响或播放器。可用设备以鸿蒙系统投播面板显示为准。
3. 音乐、有声书和播客下载、缓存转下载、元数据编辑、电台管理和文件夹整理自鸿蒙版 1.7.34 起免费开放。Android、Windows、macOS 和 Linux 版 0.6.17 起也免费开放这些功能。
4. USB 独占输出需要支持 USB 音频输出的鸿蒙设备和兼容的 USB DAC。可用的采样率及格式取决于解码器。
5. 无缝播放让前一首结束后直接衔接下一首，减少换曲时额外的停顿，适合连续录制的现场专辑或相连的乐章。
6. 上传到华为云空间仅限鸿蒙版，需先用华为账号授权华为云空间。
7. 扫码恢复需要接收端能生成配置二维码，发送端已登录听澜盒且能扫码。支持此入口的鸿蒙、Android 和电脑版可参与配置迁移。
8. 手动跨设备同步需要两台使用同一华为账号的鸿蒙设备。两台设备都要开启并打开「跨设备数据同步」。
9. 应用接续可在支持鸿蒙应用接续的手机、平板或电脑之间使用。两台设备都要开启「跨设备数据同步」，可接续的设备以系统显示为准。

### 会员购买与设备限制

在应用内打开会员中心，按安装渠道选择付款方式。

| 安装渠道 | 付款方式 |
|---|---|
| 华为应用市场的鸿蒙版 | 华为支付（应用内购买） |
| 站外下载的 Android 版、Windows、macOS 和 Linux | 支付宝（Alipay） |
| Google Play 版 | 通过 Google Play 一次性购买永久会员 |

在站外版购买后，用同一个听澜盒邮箱账号登录其他设备即可使用会员权益。鸿蒙版和 Google Play 版可在会员中心绑定邮箱，再到其他平台登录。

| 会员类型 | 登录方式 | 本平台设备 | 其他系统设备 |
|---|---|---|---|
| 鸿蒙会员 | 使用同一华为账号登录 | 鸿蒙设备数量不限 | 可在会员中心绑定邮箱，再用该邮箱额外登录 5 台其他系统设备（合计） |
| Google Play 版会员 | 使用 Google 账号登录，且设备必须登录对应的同一 Google Play 账号 | 使用 Google Play 版的安卓设备数量不限 | 可在会员中心绑定邮箱，再用该邮箱额外登录 5 台其他系统设备（合计） |
| 邮箱会员 | 使用注册的邮箱账号登录 | 所有系统合计最多登录 5 台设备 | 包含在合计 5 台内 |

鸿蒙会员和 Google Play 版会员的“额外 5 台”，是其他系统设备的合计额度；邮箱会员的 5 台，是所有系统设备的合计额度。

### 下哪个文件

**Android（Android 7.0 及以上，含 Android TV / 车机）**

华为 / 荣耀装 HarmonyOS 2~4 的老机型也能装 APK；HarmonyOS 5（纯血鸿蒙）及以上请到华为应用市场下载鸿蒙版。

| 文件 | 适用 |
|---|---|
| `SonaWave-<版本>-android-arm64-v8a.apk` | 绝大多数手机、平板、电视 / 盒子、车机，**不确定就选这个** |
| `SonaWave-<版本>-android-armeabi-v7a.apk` | 老款电视盒子、32 位设备（装 arm64 版提示「解析错误」时换这个） |
| `SonaWave-<版本>-android-x86_64.apk` | 电脑上的安卓模拟器 |

**Windows（Windows 10 / 11，64 位）**

| 文件 | 说明 |
|---|---|
| `…-windows-x64-full-setup.exe` | **推荐**。完整版播放内核：DSD、均衡器、网络流兼容性最好 |
| `…-windows-x64-lite-setup.exe` | 精简版，体积不到完整版的一半，常见格式都能放；少数冷门格式和网络流的兼容性不如完整版 |

安装包装到当前用户目录，不需要管理员权限；覆盖安装即可升级，设置和曲库都会保留。

**Linux（x86_64，glibc 2.35 及以上：Ubuntu 22.04+、Debian 12+、Fedora 36+ 等）**

| 文件 | 说明 |
|---|---|
| `SonaWave-<版本>-x86_64.AppImage` | **Linux 便携版，推荐**。播放内核（libmpv）和中文字体都打包在里面，下载后 `chmod +x` 直接运行，不用装别的 |
| `SonaWave-<版本>-linux-amd64.deb` | Debian / Ubuntu 系。`sudo apt install ./SonaWave-<版本>-linux-amd64.deb`，播放内核由 apt 自动装系统的 libmpv |

0.5.1 起的 AppImage 附带 `.AppImage.zsync` 更新索引，供 AppImageUpdate 等工具使用；下载运行请选择 `.AppImage` 文件。0.5.1 之前的历史版本也已统一去掉文件名中的 `-linux-`，程序内容保持原样。

**macOS（12 及以上，实验性支持，0.2.0 起）**

| 文件 | 说明 |
|---|---|
| `SonaWave-<版本>-macos-arm64.dmg` | Apple 芯片（M1 及以后） |
| `SonaWave-<版本>-macos-x86_64.dmg` | Intel 芯片 |

打开 DMG，把 SonaWave 拖进「应用程序」。macOS 是首个版本，还没在多少真机上验证过：功能和 Linux 版基本相同，但暂时没有桌面歌词、菜单栏图标、系统「正在播放」和媒体键，遇到问题欢迎提 Issue。

**OpenHarmony PC（x86_64，实验性支持）**

实验性支持 **OpenHarmony / HarmonyOS 6.1.0+ 的 x86_64 环境**。**已在鸿蒙 PC x86_64 模拟器验证；深开鸿 PC x86_64 虚拟机大部分功能通过、少部分未通过。**

| 文件 | 说明 |
|---|---|
| `SonaWave-<版本>-openharmony-x86_64-signed.hap` | 普通用户安装此预签名包，沿用系统验签 |
| `…-openharmony-x86_64-unsigned.hap` | 仅供具备设备签名条件的开发者重签 |
| `…-openharmony-x86_64-README.md` | 安装说明、验证范围与已知限制 |

深开鸿 PC 的托盘、系统桌面歌词和公共下载目录仍有兼容性限制；实体外设与长期稳定性仍需继续验证。
使用保留的 OpenHarmony SDK 测试签名进行实验性分发，不代表华为商店发行签名；Profile 有效期见随版说明。
公开附件提供必要的组件对应源码和许可证，完整应用源码快照仅本地保存，应用主体继续保持闭源。

**iOS**：暂未提供。

### 校验

每个版本附带 `SHA256SUMS.txt`。下载后可以核对：

```powershell
# Windows PowerShell
Get-FileHash .\SonaWave-<版本>-windows-x64-full-setup.exe -Algorithm SHA256
```

```bash
# Linux / macOS
sha256sum -c SHA256SUMS.txt --ignore-missing
```

### 开源组件与许可

Android 使用 mpv、FFmpeg 等音频开源组件。`android-audio-components-source.tar.gz` 附件提供这些库的对应源码、库内修改、公开 C 接口及重建说明，供开发者按相应许可使用，普通用户无需下载或安装。

应用主体及独立 USB 引擎保持闭源；该附件不包含 USB 传输、设备解析、硬件音量及 JNI 实现。仅供重建库使用的链接辅助代码不得替换进正式 APK。

### 安装时的提示

- **Windows 弹出「Windows 已保护你的电脑」**：安装包暂未做代码签名，点「更多信息」→「仍要运行」。请只从上面列出的地址下载。
- **macOS 提示「无法验证开发者」或「已损坏」**：安装包暂未用 Apple 开发者证书签名和公证。在「应用程序」里右键 SonaWave →「打开」，再点「打开」；还不行就到「系统设置 → 隐私与安全性」底部点「仍要打开」；提示「已损坏」时在终端运行 `xattr -cr /Applications/SonaWave.app`。
- **Android 提示「禁止安装未知来源应用」**：按提示允许浏览器 / 文件管理器安装应用即可。
- **电视 / 盒子**：把 APK 拷到 U 盘，用盒子自带的文件管理器安装；或用「当贝助手」之类的工具推送。

## 功能

- **最多 12 种音源**：Navidrome / Subsonic、Emby、Jellyfin、飞牛音乐、绿联音乐、Audiobookshelf（有声书）、WebDAV、SMB、百度网盘、本机文件夹与华为云空间（仅鸿蒙），可同时添加多个
- **播放**：无损、CUE 分轨，Android 与 Windows 完整版支持 DSD（dsf / dff）；均衡器；Android USB / Windows WASAPI 独占输出；边下边播与离线下载
- **歌词**：同步歌词、逐字歌词、歌词翻译；电脑桌面歌词
- **发现**：按你的喜欢推荐、搜索联想、听歌统计；网络电台
- **整理**：收藏、歌单，M3U / TXT 歌单导入
- **多设备**：手机 / 平板 / 电脑自适应布局；Android TV 与车机遥控器操作；系统媒体控制（Windows 媒体浮窗、安卓通知栏 / 锁屏 / 蓝牙）
- 简体中文、繁體中文、English 三语界面，深色模式

## 各版本功能对比

✅ 已支持 · 🚧 部分支持 · ❌ 暂不支持 · — 不适用。鸿蒙版在华为应用市场，其余是本仓库发布的安卓 / Windows / macOS / Linux 版。macOS 版是实验性支持（0.2.0 起），还没在多少真机上验证过。

| 音源 | 鸿蒙 | 安卓手机 / 平板 | 安卓电视 / 车机 | Windows | macOS | Linux |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Navidrome / Subsonic、Emby、Jellyfin | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 飞牛音乐 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 绿联音乐 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Audiobookshelf | ✅ 有声书 + 播客 | ✅ 有声书 + 播客 | ✅ 同左 | ✅ 同左 | ✅ 同左 | ✅ 同左 |
| WebDAV、百度网盘、本地音乐 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| SMB（含局域网发现） | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| 华为云空间 | ✅ | — | — | — | — | — |
| 多服务器、多地址自动切换、曲库同步到本机（含增量同步） | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 切换服务器时保存进度、切回来接着播 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 一个服务器下选多个音乐库 | ✅ | ✅ 全部 / 只看某一个库 | ✅ 同左 | ✅ 同左 | ✅ 同左 | ✅ 同左 |

| 播放 | 鸿蒙 | 安卓手机 / 平板 | 安卓电视 / 车机 | Windows | macOS | Linux |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| 无损、CUE 分轨、均衡器、回放增益、淡入淡出、定时关闭 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| DSD（dsf / dff） | ✅ 实验性 | 🚧 PCM / USB DoP / Native（实验性，取决于 DAC；DST 转 PCM） | 🚧 同左 | ✅ 完整版 | 未验证 | 未验证 |
| 独占输出 | ✅ USB 解码器 | 🚧 USB 解码器（安卓 7.0+，实验性） | 🚧 同左 | ✅ WASAPI | ❌ | ❌ |
| 边下边播、离线下载 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 下载暂停 / 继续、缓存转下载、导入已下载 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 服务器转码 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 倍速播放 | ✅ 听书模式 | ✅ 听书模式 | ✅ 听书模式 | ✅ 听书模式 | ✅ 听书模式 | ✅ 听书模式 |
| 网络电台 | ✅ | ✅ | 🚧 导入 / 导出文件要设备带文件管理器 | ✅ | ✅ | ✅ |

| 歌词 | 鸿蒙 | 安卓手机 / 平板 | 安卓电视 / 车机 | Windows | macOS | Linux |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| 同步歌词、逐字歌词、歌词翻译、编辑歌词 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 读取歌曲内嵌 / 同名 .lrc 歌词和封面（本地、SMB、WebDAV） | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 逐句校准时间轴 | ✅ | ✅ | 🚧 只能整体偏移 | ✅ | ✅ | ✅ |
| 桌面 / 悬浮歌词 | ✅ | ✅ 悬浮歌词 | ❌ | ✅ | ❌ | ✅ |
| 车载蓝牙歌词 | ✅ | ✅ | ✅ | — | — | — |

| 曲库与歌单 | 鸿蒙 | 安卓手机 / 平板 | 安卓电视 / 车机 | Windows | macOS | Linux |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| 首页智能推荐、搜索联想、收藏、多选批量操作、听歌统计 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 文件夹浏览 | ✅ | 🚧 Audiobookshelf 不支持 | 🚧 同左 | 🚧 同左 | 🚧 同左 | 🚧 同左 |
| 按文件夹生成歌单（整个文件夹加歌单 / 收藏 / 加队列） | ✅ | 🚧 Audiobookshelf 不支持；加歌单只支持服务器音源 | 🚧 同左 | 🚧 同左 | 🚧 同左 | 🚧 同左 |
| 文件夹管理（新建 / 重命名 / 移动 / 删除） | ✅ | ✅ 本地 / SMB / WebDAV / 百度网盘 | ✅ 同左 | ✅ 同左 | ✅ 同左 | ✅ 同左 |
| 歌单：新建、添加歌曲、删除、导入 | ✅ | ✅ | ✅ 导入要设备带文件管理器 | ✅ | ✅ | ✅ |
| 歌单：重命名、排序、移除歌曲、导出 / 分享 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 编辑歌曲信息 / 封面 / 歌词 | ✅ | ✅ 本地音乐可写进文件（MP3 / FLAC）或存外置文件 | ✅ 同左 | ✅ 同左 | ✅ 同左 | ✅ 同左 |
| 屏蔽 Emby / Jellyfin 的纯视频播放列表 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 元数据补齐（批量补封面 / 歌词） | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 相似歌曲 | ✅ | 🚧 Navidrome / Subsonic、Emby、Jellyfin | 🚧 同左 | 🚧 同左 | 🚧 同左 | 🚧 同左 |
| 歌单 / 收藏 / 电台自动备份与恢复 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 上传到网盘 | ✅ 华为云空间 / 百度网盘 | ✅ 百度网盘 | ✅ 百度网盘 | ✅ 百度网盘 | ✅ 百度网盘 | ✅ 百度网盘 |
| 默认封面可选（音乐 / 电台各一套，可用自己的图片） | 🚧 固定一张 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 历史播放列表 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 听书模式（书架、续播、倍速）、书城 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

| 系统与账号 | 鸿蒙 | 安卓手机 / 平板 | 安卓电视 / 车机 | Windows | macOS | Linux |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| 系统媒体控制（通知栏 / 锁屏 / 耳机按键 / 媒体浮窗） | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| 跨设备接续、投播 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 遥控器操作；平板 / 电视界面可手动切换 | — | ✅ 可切换 | ✅ | — | — | — |
| 托盘、快捷键、拖文件播放 | — | — | — | ✅ | 🚧 快捷键、拖文件播放；没有托盘（菜单栏图标） | ✅ |
| 打开方式（从文件管理器用听澜盒打开） | ✅ | ✅ 含分享过来的音频 / m3u | ✅ 要设备带文件管理器 | ✅ | ❌ | ❌ |
| 车机投屏（Android Auto） | — | — | 🚧 浏览 / 点歌 / 语音点歌，未在真车验证 | — | — | — |
| 登录 | ✅ 华为帐号 | ✅ 邮箱 / 扫码 | ✅ 邮箱 / 扫码 | ✅ 邮箱 / 扫码 | ✅ 邮箱 / 扫码 | ✅ 邮箱 / 扫码 |
| 扫码同步配置：只同步服务器和设置（电台、自定义排序等不在内，电台请用「导出 / 导入配置」迁移） | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 会员购买 | 华为支付 | 支付宝（站外版）／Google Play 应用内购买 | 支付宝（站外版） | 支付宝 | 支付宝 | 支付宝 |
| 主题、强调色、深色模式、简繁英三语 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 导出 / 导入配置 | ✅ | ✅ | 🚧 要设备带文件管理器 | ✅ | ✅ | ✅ |

## 反馈

遇到问题或有建议，请在 [Issues](../../issues) 里新建问题，最好写上：

- 系统和设备（例如 Windows 11、小米 14、当贝盒子 B1）
- 听澜盒版本（「我的」→「关于」）
- 用的是哪种音源（Navidrome、Emby、SMB…）
- 怎么复现，有截图更好

**请不要在 Issue 里贴服务器地址、账号密码或令牌。**

### 附上调试日志

播放失败、连不上服务器这类问题，有调试日志会快很多：

1. 打开「我的」→ 右上角「设置」→「高级设置」→「调试日志」，打开「记录调试日志」。
2. **不要重启 App**，回去把出问题的操作再做一遍。
3. 回到「调试日志」，点右上角「复制」。
4. 把日志粘贴到邮件里发到 **tlntindeng01@gmail.com**，并在 Issue 里说一声「日志已发邮件」。

日志里的密码和令牌已经自动抹掉，但仍然带着你的服务器地址，**请不要直接贴到 Issue 里**。调试日志只记录本次启动以后的内容，排查完可以把开关关掉。

## 协议

- [用户协议](https://music.http5.cn/flutter-terms.html)
- [隐私政策](https://music.http5.cn/flutter-privacy.html)
- [会员服务协议](https://music.http5.cn/flutter-member.html)
