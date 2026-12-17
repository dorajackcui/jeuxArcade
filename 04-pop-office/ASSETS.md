# POP! 资产清单

[第三期手记](MAKING.md) · [音效与许可](AUDIO.md) · [重建命令](README.md#重新生成画面) · [版本核对](RELEASE.md)

| 用途 | 文件和目录 |
| --- | --- |
| V18 游戏 | [入口](index.html)、同层脚本、样式、录音库与 [art/](art/)。站点的完整文件列表见 [V18 校验清单](source/v18.sha256)。 |
| 制作源文件 | [source/](source/) 保存工位模型脚本、手套原稿、着色器烘焙、录音原料、打包和测试。 |
| 视觉试验 | [透光](materials/README.md) · [剖面与错排](shapes/README.md) · [六版材质](studies/README.md) · [戳泡工具](studies/pointers/README.md) |
| 展示与对照 | [V18 封面](preview.png) · [V18 截帧](process/v18/) · [历次实验](process/) · [V7 制作台](studio.html) |

游戏运行时无需加载原稿、试验和展示目录。构建输出放在 `out/`，六版材质的缓存放在 `studies/out/`。

## 工位与角色

| 文件 | 实际像素 | 生成与使用 |
| --- | --- | --- |
| [日景](art/office.webp) · [夜景](art/night.webp) | 2120×1166 · 1840×1012 | [office.py](source/office.py) 的 `desk()`。固定道具与窗光随场景渲染。[style.css](style.css) 处理裁切和昼夜过渡。 |
| [手机日景](art/mobile.webp) · [手机夜景](art/mobile-night.webp) | 891×891 · 891×891 | 同脚本的 `phone` 构图。方形视野在竖屏中水平裁切，保留桌心。 |
| [日间角色](art/cast.webp) · [夜间角色](art/cast-night.webp) | 1280×1280 · 1120×1120 | [原角色脚本](source/office-v8.py) 的 `actor_sheet()` 输出透明 4×4 图集。[desk.js](desk.js) 切动作，[样式表](style.css) 放置铅笔、罐口汽泡与键盘光。 |

纸箱图集从左到右、从上到下按 0 起算。0–1 待机和眨眼，2 打盹，3–4 小跳，5–12 舞步，13–14 欢呼，15 是铅笔。改动作时固定脚底。场景与角色的可编辑源是 Blender Python 程序，运行时由空场景生成，无需另找 `.blend`。

## 膜面与按键

| 文件 | 格数与单格像素 | 对应源 |
| --- | --- | --- |
| [普通泡](art/domes.webp) | 8 列 × 14 行，每格 160×160 | [俯视着色器](surface.js) → [烘焙](source/bake.cjs)。上七行白天，下七行夜间。前五列是背光与受光角度，之后是按压、泄气、破膜。泡泡盒也取这里的样品。 |
| [悬停](art/press.webp) | 4 列 × 14 行，每格 144×144 | [普通泡烘焙脚本](source/bake.cjs) 一并导出。行与普通泡一致。前两列为背光，后两列为受光，各包含一半和全部悬停压力下的凹面。供 Canvas 2D 插值使用。 |
| [起伏泡](art/peek.webp) | 20 列 × 12 行，每格 152×152 | [形变](surface.js) → [烘焙](source/bake-peek.cjs)。行按昼夜、受光量和三种折痕排列。0–15 列是瘪到鼓，16–19 列是按中时的压痕。 |
| [回气泡](art/refill.webp) | 20 列 × 12 行，每格 104×104 | [起伏泡烘焙脚本](source/bake-peek.cjs) 加 `--refill`。沿用起伏动作，白天为蓝色，夜间为蜜桃色。 |
| [圆按键](art/keys.webp) | 3 列 × 2 行，每格 192×192 | [按键烘焙](source/buttons.cjs) → [按选反馈](keys.js)。上行白天，下行夜间。从左到右是鼓起、按下、保持选中。 |
| 底膜与窗影 | 随窗口重算 | [film.js](film.js) 画压边、泡间透光和封线。[light.js](light.js) 计算斜向窗影与各泡曝光。[effects.js](effects.js) 负责气珠、彩色水花与连戳反馈。 |

材料行的顺序由 `surface.js` 中的 `materials` 决定。`aqua / jelly / giant / mini / amber / overtime / peek` 分别供普通、果冻、巨型、迷你、黄金、无限加班、打地鼠使用。星星与闪电跟随膜色。夜间的 `lampDyes` 按同一顺序使用薄荷、藤紫、麦芽、青梨、金色、蜜桃和蔷薇。三个色值分别给出亮部、透光色和暗部。

## 字标与小图形

| 文件 | 放置位置 |
| --- | --- |
| [POP! 路径字标](art/pop.svg) · [纸箱图标](art/box.svg) | 游戏标题、页面图标。字标是 SVG 路径，界面文字用系统字体。 |
| [奶油白手套](art/index-glove.webp) | [三款手型](source/glove/poses.png)左侧为 [V17 初稿](art/glove.webp)。[V18 透明原稿](source/glove/index-glove.png)延续原材质，食指朝左上、拇指侧张。两张 PNG 均为本项目用图像生成工具创作。定稿由 1254×1254 等比缩至 448×448，导出无损 WebP。[指针脚本](glove.js) 以 (46, 49) 为指腹落点，绘制接触阴影和回弹。 |
| [旧版手形](art/hand.svg) · [空闲指针](art/air.svg) · [冒头提示](art/rays.svg) | 旧版手形留作存档。空闲指针用于手套载入前的状态，起伏提示见 [style.css](style.css)。 |
| [内嵌 SVG](index.html) · [膜种标识](album.js) | 星星、闪电、底部功能键和膜面浮雕。 |

## 录音与声音

[12 份剪辑输入](source/audio/) → [剪辑脚本](source/cut-audio.py) → [26 段 PCM16](recordings.js) → [Web Audio 播放器](sound.js)。每份输入的作者、作品链接、许可记录和 SHA-256 见 [sources.json](source/audio/sources.json)。声音混音和成品采样分开维护。只想调轻重或连戳密度，先改播放层。

## 制作留档

- **V18 游戏截帧**　[日间](process/v18/day.webp) · [连戳](process/v18/wave.webp) · [选膜](process/v18/tray.webp) · [4×4](process/v18/four.webp) · [夜间](process/v18/night.webp) · [水花接力](process/v18/relay.webp) · [夜间选膜](process/v18/night-tray.webp) · [夜间 4×4](process/v18/night-peek.webp) · [手机选膜](process/v18/phone-tray.webp) · [手机果冻膜](process/v18/phone-jelly.webp)。[截帧脚本](source/capture.cjs) 使用 1280×800 和 390×844 两种窗口尺寸，同时拍摄带悬停动作的封面。
- **V12 盲玩**　[独立评审与六张截帧](process/blind-v12.html)是一个离线页面。记录的是同一模型在三种窗口条件下的模拟结果。V18 还要单独做真机试玩。
- **早期实验**　[平面](process/flat.webp)、[立体](process/volume.webp)、[火焰](process/fire.webp)、[材质收藏](process/skins.webp)、[窗影](process/window.webp) 和 [24 泡](process/six.webp)。这些是制作过程的实机截帧，单独保留，不参与重新烘焙。
- **V7 试听和动画**　[选膜图集](process/domes-v7.webp)、[起伏图集](process/peek-v7.webp)和[混音器](process/sound-v7.js)取自 V7，只供往期制作台使用。
- **俯视错排**　[日间](process/air-day.webp) 和[蜜桃夜景](process/air-night.webp) 是实际游戏视角。早期材质和形状试稿的渲染与输入脚本保存在 [materials/v12](materials/v12)，只在重建试稿时读取。
- **泡顶光影**　[三版同机位对照](process/air-compare.webp) 将 V12 的泡泡、整颗透光的试稿和后来的 A 稿放在同一张错排膜上。三行分别取自解压膜、巨型膜和夜间的无限加班膜。
- **云朵软膜**　站点第 13 版采用[六版对照](studies/README.md)中的 E 稿。[日间](process/cloud-day.webp)和[蜜桃夜景](process/cloud-night.webp)取自同一轮 E 稿的整板截图。打样切换条只出现在离线对比页。
- **小屏和透光**　[改动前后](process/phone-compare.webp)和[新版昼夜](process/phone-light.webp)使用 390×844 的游戏画面。竖屏背景把盆栽和饮料移到窗边，给第一排腾出空间。[泡底的聚光](surface.js)和[回气时的起伏](peek.js)共用同一个充气进度。
- **底膜和回气**　[底膜对照](process/film-compare.webp)和[昼夜截图](process/film-pair.webp)来自同一尺寸的游戏画面。[回气短片](process/film-return.mp4)以每秒 25 帧记录夜间连续戳三颗泡泡。上方是第 14 版，下方是调整后的指印和高光。
- **桌面透色与水花**　[底膜对照](process/desk-through.webp)左侧为第 15 版，右侧为泡间透光的版本。[昼夜截图](process/splash-pair.webp)保留两种桌面色调。[夜间连戳](process/splash.mp4)用同一段操作记录四颗泡泡，上方为烟火，下方为彩色水花。
- **V7 试玩画面**　[日间](process/day.webp)、[夜间](process/night.webp)、[连戳](process/wave.webp)、[泡泡盒](process/tray.webp) 和 [4×4](process/four.webp) 来自当时的离线试玩包。[起伏短片](process/inflate.mp4) 为 1120×700 的无声操作录屏。
- **版本边界**　[V7 清单](source/v7.sha256) 记录 28 个文件，[V18 清单](source/v18.sha256) 记录 33 个。后者保留站点中已停用的 `streak.js`、`art/hand.svg` 和 `art/glove.webp`，V18 入口没有引用这三项。
- **第三方边界**　参考游戏仅保留[链接和观察笔记](MAKING.md)。CC0 限于[音频记录](AUDIO.md)中对应的素材。仓库没有替整项作品授予该许可。
