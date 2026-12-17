# POP! 气泡纸形状试稿

[日间侧视与排列](profile.webp) · [夜间侧视与排列](profile-night.webp) · [上轮材质对照](../materials/index.html)

![相同直径下，左侧圆顶，右侧平顶矮柱与压封边](profile.webp)

## 实物依据

[プチプチ® 40 系标准双层气泡膜](https://www.putiputi.co.jp/products/841)列出直径 10 mm、标称高度约 3 mm。厂商说明实际充气量会有差异。[产品剖面图](https://www.putiputi.co.jp/_assets/wp-content/uploads/2020/10/img_lineup_putiputi_07-1.jpg)显示宽平顶、微斜的侧壁和一条连续的底膜。[制作说明](https://www.putiputi.co.jp/faq)介绍了起伏膜与平膜的贴合方式。以上是同类材料参考，包装照片中的尺寸属于外盒。

上轮 B 软冻的模型高度为直径的 43%。矮圆柱的高度约为直径的 30%，顶部稍微隆起，侧壁向下外扩。靠近底膜的压封边保留细亮线，褶皱和轮廓随泡泡位置略有不同。色板沿用原版，倒影和透光跟随新的表面变化。

| 样稿 | 日景 | 蜜桃夜景 |
| --- | --- | --- |
| 1　上轮 B 软冻圆顶 | [查看](day0.webp) | [查看](night0.webp) |
| 2　矮圆柱直排 | [查看](day1.webp) | [查看](night1.webp) |
| 3　矮圆柱错排 | [查看](day2.webp) | [查看](night2.webp) |

竖屏时排列方向跟随薄膜旋转。六种膜保持原有颗数，打地鼠保持 4×4 方阵。第 2、3 份使用同一套矮圆柱材质和底膜。点击、滑动、悬停、光影和烟火共用同一组中心坐标。

## 本地生成

在本目录使用 Node.js、Playwright、Sharp 和支持 WebGL 2 的 Chromium。可通过环境变量 `CHROMIUM_PATH` 指定浏览器可执行文件。脚本读取上层游戏源码，在输出目录生成独立试稿。

```sh
out="$(mktemp -d)"
node sample.cjs "$out"
node sample.cjs "$out" --night
node bake.cjs "$out"
node build.cjs "$out"
node check.cjs "$out"
```

用浏览器打开输出的 `POP-Wrap.html`。按 1、2、3 或点顶部按钮可直接切换，已戳过的泡泡保留原状态。硬件加速路径使用实时网格，软件渲染路径使用同一着色器生成的图集。试稿单独保存偏好，正式页面不加载此目录。

`sample.cjs` 用相同网格绘制低视角近景和 4×3 小样，近景的两种泡泡按同直径对齐。`check.cjs` 离线检查三种形状的日夜画面、七种玩法、触点投影、竖屏四角、自动回气和横向滑过整行。整板截帧时隐藏试稿切换器，显示原本的标题。
