# 气泡打样

五个新方向和一份对照。每列从上到下依次是日间解压膜、日间巨型膜和夜间蜜桃膜。图片来自相同窗口尺寸下的游戏截帧。

![六份气泡材质样张](Six.webp)

| 代号 | 稿件 | 主要观察点 |
| --- | --- | --- |
| A | [本轮开始时的材质](films/ink.glsl) | 窗格倒影、明暗交界的颗粒和底部透光。 |
| B | [热封气袋](films/cell.glsl) | 热封处有几段不规则的反射，中央的窗影更清楚。[投影](films/cell.css) 靠近底膜。 |
| C | [丝印色块](films/print.glsl) | 三层明暗、网点和大块亮斑，整盘的重复感最明显。 |
| D | [水凝冻](films/syrup.glsl) | 上深下亮，光聚在泡底。看右下方的小段反光在按压时往哪里走。 |
| E | [云朵软膜](films/cloud.glsl) | 乳白散射、圆润的亮面和[软投影](films/cloud.css)。按住前的凹面很明显。 |
| F | [虹彩薄膜](films/flare.glsl) | 泡边的青色、粉色和暖黄反射带跟着压力偏移。 |

## 离线对比

用浏览器打开生成的 `Pop-Six.html`。点顶部的样泡，或按 A–F、1–6 切换。方括号键切到相邻稿。切稿保留当前玩法、昼夜和凹痕。切到无限加班后，可以观察同一个位置从瘪下去到再鼓起的变化。对比版使用独立的存档前缀。

主游戏的着色器、图集、选膜和存档不受试稿影响。五份 GLSL 沿用主游戏的相机、底膜、压力、回气和折痕，用同一组基础染料。打样工具调用主游戏的烘焙脚本生成各自的图集，使用 Canvas 2D 播放，方便在同一盘里切稿。实时 WebGL 的细微光斑位移可能与图集插值略有差异。

## 重建

从 `04-pop-office` 目录运行。需要 Node.js、Playwright、Chromium 和 sharp。Chromium 未装在 Playwright 默认位置时，可以指定 `CHROMIUM_PATH`。导出动图另需 FFmpeg。

```sh
node studies/build.cjs
node studies/check.cjs
node studies/capture.cjs
node studies/proofs.cjs
node studies/motion.cjs
```

默认输出到 `studies/out/`，也可以给以上命令传同一个输出目录。V18 将 E 的软边与 D 的底部聚光结合。打样页仍从 A 开始，E 保留当时的试稿。首次构建会重绘与现行着色器不同的图集，之后按源码指纹复用。只想看单份材质时可运行 `node studies/preview.cjs cell`，它会输出着色器小样，不含独立的 CSS 投影。

- `Six.png` 是原尺寸局部对比。整板对比见 `Day.png`、`Giant.png` 和 `Peach.png`。拍摄时隐藏选稿条，显示游戏原有的标志。
- `Touch.gif` 和 `Touch.mp4` 用同一次实机操作记录的压力和充气高度驱动六组样泡。正面并排展示，统一底色和投影，省去桌景和烟火。
