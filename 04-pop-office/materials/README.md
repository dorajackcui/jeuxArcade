# POP! 泡泡材质试稿

[打开对照页](index.html) · [单颗大图](compare.webp) · [V12 盲玩报告](../process/blind-v12.html)

点选一列，下面两张整板图会同步切换。点击整板图可放大。左右方向键切材质，放大时上下方向键切日夜，Esc 收起。

| 材质 | 观察位置 | 游戏内截帧 |
| --- | --- | --- |
| V12 原版 | 泡顶的色块和明暗交界处的颗粒 | [白天](day0.webp) · [夜晚](night0.webp) |
| A 水膜 | 明亮的薄边、透出底膜颜色的泡心和顺着弧面弯曲的窗影 | [白天](day1.webp) · [夜晚](night1.webp) |
| B 软冻 | 两片窗格下方柔和的阴影，以及光线穿过泡心后聚在下沿的亮斑 | [白天](day2.webp) · [夜晚](night2.webp) |
| C 汽水冻 | 小气珠的背光面、亮边和顶部的圆形倒影 | [白天](day3.webp) · [夜晚](night3.webp) |

同一行使用相同的网格、底膜、色板和光位。日景用解压膜的青色，夜景用无限加班膜的蜜桃色。单颗特写使用游戏的 WebGL 网格和磨砂底膜，在固定光照下单独绘制。整板图取自 1280 × 800 的离线游戏，在无硬件加速的 Chromium 中使用同一着色器预先渲染的图集。

三种试稿共用原版形变。着色器根据表面法线估算折射光到达底膜的位置，用它弯曲模拟的窗光条带。底膜本身透过泡心的透明区域可见。试稿没有逐像素采样或扭曲完整办公室画面。

## 重新生成

在本目录运行，需要 Node.js、Playwright、Chromium、Sharp 和支持中文的字体。可用环境变量 `CHROMIUM_PATH` 指定浏览器。将产物写到独立目录，保留游戏原文件和当前评审图。

```sh
out="$(mktemp -d)"
node bake.cjs "$out" --all
node build.cjs "$out"
node check.cjs "$out"
```

- 只出单颗图可运行 `node bake.cjs "$out"`。输出为 `compare.png`。
- `POP-Materials.html` 是独立的实时对照版。数字键 0、1、2、3 分别选原版和 A、B、C。切换材质保留整板状态。该页面有独立的浏览器存储。
- `check.cjs` 验证材质、膜切换和移动布局，生成昼夜整板截图。确认结果后可用输出目录中的 `compare.webp`、`day0.webp` 到 `day3.webp`、`night0.webp` 到 `night3.webp` 更新本目录的评审图。
- `node gallery.cjs > "$out/POP-Visuals.html"` 将本目录的对照页和九张图打包成一份可离线查看的文件。
