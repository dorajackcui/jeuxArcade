# POP! · V18 美术阶段存档

2026-12-17 留档。第三期仍处在可分享试玩阶段。当前版本保留俯视错排、柔光泡顶、透色底膜、回气、彩色水花与左上指向的白手套。六张膜和 4×4 冒泡都支持昼夜切换。下一轮可以在同一视角下对照画面，再单独改一个变量。

[在线试玩](https://pop-office.dorajackcui.chatgpt.site/) · [当前画面](process/v18/) · [制作手记](MAKING.md) · [资产清单](ASSETS.md) · [音效来源](AUDIO.md)

## 找回这一版

| 存档 | GitHub | Sites 源码 | 静态文件 |
| --- | --- | --- | --- |
| V18 · 当前美术基准 | [`pop-office-v18`](https://github.com/dorajackcui/jeuxArcade/tree/pop-office-v18/04-pop-office) | `566aceea9ca536027b5ec53ba4b3aa8eee93eabf` | [33 项](source/v18.sha256) · 6,518,762 字节 |
| V7 · 第三期初版 | [`49aeed5`](https://github.com/dorajackcui/jeuxArcade/tree/49aeed559811ebeb06ab3459f05369eb8b23758e/04-pop-office) | `c1448d10a73c57a860f33c6da032462cd8247691` | [28 项](source/v7.sha256) · 4,281,856 字节 |

试玩地址会跟随站点更新。GitHub 和 Sites 各自保留提交历史。要在将来导出这版，可在含标签的仓库根目录执行以下命令。解压后直接用浏览器打开 `04-pop-office/index.html`。开发资料、原始音频和试稿一起保存在压缩包内。

```sh
git archive --format=zip -o POP-Office-V18.zip pop-office-v18 04-pop-office
```

## 验证和打包

在 V18 目录中校验已发布文件，再生成单页游戏和历史制作台。下面从仓库根目录开始。macOS 可用 `shasum -a 256 -c`。导出只需 Node.js，玩家不需要安装工具。

```sh
cd 04-pop-office
sha256sum -c source/v18.sha256
mkdir -p out
node source/standalone.cjs > out/POP-Office-V18.html
node source/studio.cjs > out/POP-Studio-V7.html
```

单页游戏的 SHA-256 是 `5cec10faf66c1f108d1041b7c40db0ad944f58c3b0f24e5d46b4f579fab72846`。校验时保留仓库的 LF 换行。`source/v7.sha256` 用于 V7 目录。后续发布只打包入口实际需要的资源，保留历史清单供逐项对照。

以下检查在同一目录执行。前两项需要 Playwright 和 Chromium，可用 `CHROMIUM_PATH` 指定浏览器。采样复核的依赖见[剪辑说明](AUDIO.md)。

```sh
node source/check.cjs --offline
node source/studio-check.cjs
python3 source/cut-audio.py --check
```

## 本次核对

| 范围 | 结果 |
| --- | --- |
| 站点 | 仓库中的 33 个静态文件与 Sites V18 的 `dist/` 逐字节一致。校验范围含三个已停用文件，详见[资产清单](ASSETS.md)。 |
| 游戏 | [离线回归](source/check.cjs)通过 12 组检查，覆盖日夜、14 种窗口、4×4、悬停与回弹、点按和连滑、回气、选择器、触控、键盘、减少动态效果及音频。 |
| 声音 | 12 份录音原料可重建 26 段采样。音效开启时，首次戳泡前就已准备好播放缓冲区。模拟松手才允许出声的浏览器，首次按下不会重复播放。混音检查覆盖 13 段破裂声、声像、峰值和静音。 |
| 对照 | [V7 制作台](studio.html)通过 5 种宽度、媒体播放、起伏拖动和试听测试。[V12 盲玩报告](process/blind-v12.html)只记录当时的 AI 试玩观察。V18 另存[实机截帧](process/v18/)。 |

本次核对使用 Node.js 24.22.3、Playwright 1.62.1、Chromium 156 和 sharp 0.35.5。游戏回归在浏览器模拟环境完成，真机出声时间、触摸延迟和 GPU 表现仍待实测。

## 下一轮先验证手感

| 场景 | 具体做法 | 看什么 |
| --- | --- | --- |
| 第一次打开 | 把手机递给没看过说明的人，先不提示。 | 能否自己按、滑、换膜，找到 4×4，并分辨鼓泡与瘪泡。 |
| 连续一分钟 | 同一台设备上交替单戳、连滑、同时按两颗，分别用外放和耳机。 | 首次是否漏响，连滑尾音有没有拖在手后，停手或静音后是否仍在响。 |
| 对照光影 | 在窗影边界各戳一颗，横竖屏各转一次。比较日夜、低功耗和硬件渲染。 | 封边稳定，褶皱读得清，图标不挡住下一颗。 |
| 无压力 | 放着不动、错过三颗、打开泡泡盒再切回原来的膜。 | 不出现惩罚或倒计时，托盘打开期间暂停，普通膜保留之前的凹痕。 |

## 发行前仍需确认

- [ ] **设备**　在 iOS Safari、Android Chrome 和桌面浏览器真机测试触控、音频解锁、切后台恢复、安全区和连续运行的温升。记录设备型号、浏览器版本、首个可戳时刻、掉帧和内存峰值。
- [ ] **兼容**　用实际 HTTP 地址运行 [完整测试](source/check.cjs)，补测刷新和旧存档迁移。检查系统减少动态效果、键盘焦点、读屏名称和静音持久化。
- [ ] **权益**　复核每份采样的原始发布页并保留凭据，尤其留意通过镜像获得的预览录音。确认游戏名和商店图标可用，整理署名与项目许可范围。商店图使用自己的实机画面。
- [ ] **平台**　选定 Web 或原生容器后，再按目标平台准备签名、隐私说明、内容评级、商店素材和回退包。当前进度与音量偏好依赖浏览器本地存储。
- [ ] **打包**　确认移除三项停用文件后的加载开销和旧缓存行为。保留本期样本，在发布候选包上重跑检查。
