# POP! 资产清单

[第三期手记](MAKING.md) · [音效与许可](AUDIO.md) · [重建命令](README.md#重新生成画面) · [版本核对](RELEASE.md)

**先分清三类文件。** `art/` 和入口旁的样本库供游戏读取。`source/` 留给下一轮制作，包含建模、烘焙、采样和测试。`process/`、`studio.html` 和 `preview.png` 属于本期展示。游戏没有加载制作台或历史截图。

## 工位与角色

| 文件 | 实际像素 | 生成与使用 |
| --- | --- | --- |
| [日景](art/office.webp) · [夜景](art/night.webp) | 2240×1232 · 2016×1109 | [office.py](source/office.py) 的 `desk()`。固定道具与窗光随场景渲染。[style.css](style.css) 处理裁切和昼夜过渡。 |
| [手机日景](art/mobile.webp) · [手机夜景](art/mobile-night.webp) | 996×996 · 968×968 | 同脚本的 `phone` 构图。方形视野在竖屏中水平裁切，保留桌心。 |
| [日间角色](art/cast.webp) · [夜间角色](art/cast-night.webp) | 1280×1280 · 1120×1120 | `actor_sheet()` 输出透明 4×4 图集。[desk.js](desk.js) 切动作，[样式表](style.css) 放置铅笔、罐口汽泡与键盘光。 |

纸箱图集从左到右、从上到下按 0 起算。0–1 待机和眨眼，2 打盹，3–4 小跳，5–12 舞步，13–14 欢呼，15 是铅笔。改动作时固定脚底。场景与角色的可编辑源是 Blender Python 程序，运行时由空场景生成，无需另找 `.blend`。

## 膜面与按键

| 文件 | 格数与单格像素 | 对应源 |
| --- | --- | --- |
| [普通泡](art/domes.webp) | 8 列 × 14 行，每格 160×160 | [曲面](surface.js) → [烘焙](source/bake.cjs)。上七行白天，下七行夜间。前五列是背光与受光角度，之后是按压、泄气、破膜。泡泡盒也取这里的样品。 |
| [起伏泡](art/peek.webp) | 20 列 × 12 行，每格 152×152 | [形变](surface.js) → [烘焙](source/bake-peek.cjs)。行按昼夜、受光量和三种折痕排列。0–15 列是瘪到鼓，16–19 列是按中时的压痕。 |
| [圆按键](art/keys.webp) | 3 列 × 1 行，每格 176×176 | [按键烘焙](source/buttons.cjs) → [按选反馈](keys.js)。从左到右是鼓起、按下、保持选中。 |
| 底膜与窗影 | 随窗口重算 | [film.js](film.js) 画压边、散射和封线。[light.js](light.js) 计算斜向窗影与各泡曝光。[effects.js](effects.js) 负责气珠、涟漪与连戳反馈。 |

材料行的顺序由 `surface.js` 中的 `materials` 决定。`aqua / jelly / giant / mini / amber / overtime / coral` 分别供普通、果冻、巨型、迷你、黄金、无限加班、下班快乐使用。星星与闪电复用琥珀色。打地鼠也沿用普通泡的青绿。

## 字标与小图形

| 文件 | 放置位置 |
| --- | --- |
| [POP! 路径字标](art/pop.svg) · [纸箱图标](art/box.svg) | 游戏标题、页面图标。字标是 SVG 路径，界面文字用系统字体。 |
| [手形指针](art/hand.svg) · [空闲指针](art/air.svg) · [冒头提示](art/rays.svg) | [style.css](style.css) 内的热点和起伏状态。 |
| [内嵌 SVG](index.html) · [膜种标识](album.js) | 星星、闪电、底部功能键和膜面浮雕。 |

## 录音与声音

[12 份剪辑输入](source/audio/) → [剪辑脚本](source/cut-audio.py) → [26 段 PCM16](recordings.js) → [Web Audio 播放器](sound.js)。每份输入的作者、作品链接、许可记录和 SHA-256 见 [sources.json](source/audio/sources.json)。声音混音和成品采样分开维护。只想调轻重或连戳密度，先改播放层。

## 制作留档

- **早期实验**　[平面](process/flat.webp)、[立体](process/volume.webp)、[火焰](process/fire.webp)、[材质收藏](process/skins.webp)、[窗影](process/window.webp) 和 [24 泡](process/six.webp)。这些是制作过程的实机截帧，单独保留，不参与重新烘焙。
- **V7 试玩画面**　[日间](process/day.webp)、[夜间](process/night.webp)、[连戳](process/wave.webp)、[泡泡盒](process/tray.webp) 和 [4×4](process/four.webp) 来自 [离线截帧脚本](source/capture.cjs)。[起伏短片](process/inflate.mp4) 为 1120×700 的无声操作录屏。旧版截帧和短片都只供对照。
- **版本边界**　[校验清单](source/v7.sha256) 记录站点静态目录的 28 个文件。包括早期的 [streak.js](streak.js)，V7 入口已停止加载它。后续可清理，保留本期清单供对比。
- **第三方边界**　参考作品只在手记里标注出处。这里的游戏画面、几何、字标和界面由本项目制作。CC0 是下列[音频记录](AUDIO.md)中的许可，范围限于对应素材。仓库没有替整项作品授予该许可。
