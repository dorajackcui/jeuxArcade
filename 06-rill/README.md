# 06 · 游线 Rill

[研究笔记与同类项目](RESEARCH.md) · [造型实验](figure.html) · [打开绘图页](index.html) · [字体样张](type.png) · [Rill Regular 字体](Rill-Regular.ttf)

## 下载后离线使用

在 GitHub 上打开下方任一 HTML 文件，点击右上角的下载按钮。保存后用浏览器打开，字体和脚本已经嵌入页面。

[角色与动作](offline/Rill-Figures.html) · [水壶与海鹦](offline/Rill-Pose.html) · [绘图与排字](offline/Rill.html)

## 圣诞节蜘蛛、跳舞的猫和打盹的台灯

[打开造型实验](figure.html) · [题材数据](scores.js) · [造型程序](figure.js) · [给 AI 的规则](prompt.js)

![从左到右依次是关节、剪影和线稿，蜘蛛、猫和灯使用同一套造型规则](figures.png)

点「播放」，再切到「剪影」。试着数一数蜘蛛的八条腿。切换到猫，它用一只脚支撑身体，另一只脚向外踢，耳朵和尾巴稍晚一点跟上。换到台灯，试着把「伸展」拉高。底盘留在原地，灯臂和灯罩一起抬起。

这三例由对话里的 AI 分解题材，经过试画后调整了尺寸、关节位置和摆幅。渲染器没有为这些题材单独定义绘制函数。部件的选择和布局来自每份结构描述。程序不理解自然语言，离线打开时不发起模型请求。

| 题材 | 部件 | 动图 | 可导入的结构 | 矢量稿 |
| --- | ---: | --- | --- | --- |
| 圣诞节蜘蛛 | 48 | [GIF](gallery/spider.gif) | [JSON](gallery/spider.json) | [SVG](gallery/spider.svg) |
| 跳舞的猫 | 23 | [GIF](gallery/dance.gif) | [JSON](gallery/dance.json) | [SVG](gallery/dance.svg) |
| 很困的台灯 | 15 | [GIF](gallery/doze.gif) | [JSON](gallery/doze.json) | [SVG](gallery/doze.svg) |

### 圣诞节蜘蛛的两种密度

![左边 24 个部件，右边 48 个部件](gallery/spider-comparison.png)


试着导入 [24 个部件的精简版](spider-24.json)，再点回完整的「圣诞节蜘蛛」。两者的前 24 件相同，包含一根蛛丝、身体、八条两节的腿、四件组成的帽子、眼睛和嘴。完整版本额外加入折痕、脸颊、礼物、挂球和雪花，正好达到渲染器的 48 件上限。提示词给模型的建议仍是 7 到 24 件。画面会根据所有部件自动取景。

### 换个题材

展开页面下方的「换个题材」，输入题目并复制提示词交给 AI。把回复贴到结构框里，点「按结构重画」。也可以导入 JSON。程序检查结构，生成同层相连的轮廓，再用游线的笔触落墨。模型可能给出错位或相撞的部件，先检查剪影的两个节拍端点，再调连接点和转角。

也可在本目录用 Node.js 20 以上版本生成提示词，或单独调用 OpenAI Responses API。第一条命令只打印提示词。第二条需环境变量 `OPENAI_API_KEY`，可通过 `OPENAI_MODEL` 指定模型，默认 `gpt-4.1`。调用时会把题材和规则发给模型并产生 API 用量，网页不读取密钥。

```sh
node direct.cjs --brief "一朵有点害羞的蘑菇"
node direct.cjs "一朵有点害羞的蘑菇" > new-score.json
```

### 结构怎样变成一幅画

- 每个部件只连向一个已出现的父件。程序把子件上的 `pin` 旋转后放到父件的 `at` 上。两点均用各自宽高的比例表示。根节点固定在原点，适合做支撑脚或底座。
- `turn` 决定初始朝向，`nod` 乘以和水壶、海鹦共用的俯仰角。`swing` 和 `lag` 乘以同一周期的余弦和正弦，控制摆幅与错拍。可以用 `world` 保持独立角度。
- 同一 `layer` 的形状先描边再统一填纸色，内部重叠的线随之消失。头和身体需要保留分界时放在两层。每个图形在局部空间只采样一次，转动时线条纹理会一起移动。
- 新题材可以复用现有形状。超出词汇表的形状需要进一步拆分，或扩充基础图形。程序没有重力模拟或自动避碰。切换视图有助于发现问题。

```html
<div id="art"></div>
<script src="rill.js"></script>
<script src="figure.js"></script>
<script src="scores.js"></script>
<script>
  const drawing = RillFigure.compile(RillScores[0])
  const pose = RillFigure.cycle(RillScores[0].pose, 0.25)
  document.getElementById('art').innerHTML = drawing.draw(pose, 'ink')
</script>
```

在有 Playwright 与 Chromium 的环境运行 `node check-figure.cjs`，可离线验证三组数据、匿名化前后每帧 SVG、关节连接、页面交互及导出。加上输出目录后使用 sharp 0.35 生成独立 HTML、JSON、SVG、PNG、GIF 与造型对照图。系统浏览器路径可用 `CHROMIUM_PATH` 设置。测试不需要模型密钥。

## 水壶也会打盹吗？

[动手试姿态](pose.html) · [造型代码](pose.js)

![同一套姿态参数让水壶和海鹦打盹、抬头、前探](pose.png)

点「只看剪影」，再切换三个动作。去掉蒸汽、眼神和羽毛以后，看看身形和朝向能传达多少信息。

两排共用「伸展」和「前探」两个数。伸展时主体变高、变窄。前探时一端向前伸，另一端维持平衡。水壶的底座保持水平，壶盖顺着壶肩移动。海鹦伸头时脚往后撑，眼睛和喙绕同一个中心转动。三列都是同一段程序在不同参数下的结果。

这次由人定义部件、连接关系和哪些比例可以夸张。程序能把这些决定应用到连续变化的姿态上。增加新物件仍需设计它的部件和支撑方式。照片轮廓可以作为观察材料，直接矢量化可用 [Potrace](https://potrace.sourceforge.net/) 或 [VTracer](https://www.visioncortex.org/vtracer/)。

## 单线绘图与排字

![浪、轨道、声音和等高线，四种图文关系](preview.png)

## 这个实验在学什么

一张参考图可以提出几条值得试的设计规则。把具体的角色、构图、文案和装饰去掉，规则还能带到别的题材上吗？

- **线条有共同的尺度。** 图和字都以中心线表示，最后一起落墨。线宽按画布单位设定，字小时会限制笔画粗细，给字腔留白。
- **字有方向。** 字距沿曲线长度计算，字形整体转向局部切线。纸船借用波浪的方向，行星借用轨道的方向。字母自身的比例保持稳定。
- **让空白参与构图。** 笔进入字的范围就抬起，离开再落下。删去文字后，底下的图案恢复完整。导出透明底也能保留这个效果。
- **用同一套笔触改变不同来源的线。** 直线、弧线、手绘笔迹和程序生成的点列都按等距离采样。沿法线叠加长短两种起伏，在长笔画中间偶尔停笔。相同输入可以复现。

### 建议先试两次对照

1. 选绿色的等高线，把「字边留白」调到 0，再拉到 12。原始图形只有 13 条闭合曲线。现在改掉文字，或选「写字路径」从左向右画一条新曲线，观察哪里开始断笔。
2. 选「空白」，随手画个物件或导入 SVG。把「起伏」「断笔」都拉到 0，然后分别加回来。可以保持轮廓不动，只观察笔触。擦除按整条笔画处理，切换画稿后也能撤销。

[examples.js](examples.js) 只存试画。前三幅的形状和排字位置由人设计，第四幅的曲线由极坐标公式生成。工具按给定几何图形绘制，题材、取舍和造型仍由创作者决定。这里没有训练模型，也没有根据文字生成物体的步骤。

## 在项目里使用

浏览器依次加载 [glyphs.js](glyphs.js)、[skeleton.js](skeleton.js)、[rill.js](rill.js) 即可。离线包里的 [Rill.bundle.js](offline/Rill.bundle.js) 合并了这三个脚本，任选一种引入方式。绘图页和库都无需联网。

下面用同一组正弦波画一张独立小稿。改掉 `title`，波纹会自动为新文字让位。

```html
<div id="print"></div>
<script src="offline/Rill.bundle.js"></script>
<script>
  const lines = Array.from({length: 17}, (_, j) =>
    Array.from({length: 301}, (_, i) => [
      100 + 2*i,
      190 + j*26 + 40*Math.sin(i/38 + j/8)
    ])
  )
  const [track] = Rill.path('M105 455 Q400 235 695 430')
  const scene = {lines, title: 'Soft signal', track}
  const style = {ink:'#163932', paper:'#c4d5ad', padding:12, grain:1}
  document.getElementById('print').innerHTML = Rill.render(scene, style)
  document.querySelector('#print svg').style.cssText = 'width:100%;height:auto'
</script>
```

### 输入与输出

| 接口 | 用法 |
| --- | --- |
| `Rill.path(d)` | 把 SVG 路径数据转成点列数组。每次抬笔另起一条线。 |
| `Rill.readSVG(source, [x,y,w,h])` | 从 SVG 字符串读入几何轮廓，等比放进指定区域。默认在下方给文字留空。 |
| `Rill.render({lines, title, track}, style)` | 返回可独立保存的 SVG 字符串。画布坐标 800 × 800，默认导出 1600 × 1600。 |
| `Rill.typeset(text, track, style)` | 返回每个字变换后的笔迹、比例和占位范围，可供其他渲染器使用。 |

`lines` 是若干条折线，每条折线都是一串 `[x, y]` 坐标。`track` 是一条折线，标记字行的中部。只画图可以省去 `title` 和 `track`，只写字可以省去 `lines`。支持六位十六进制颜色，`paper: 'none'` 可导出透明底。

| 参数 | 默认值 | 用途 |
| --- | ---: | --- |
| weight | 4.3 | 画布中的线宽 |
| grain | 1 | 沿笔画法线扰动的强度 |
| gaps | 9 | 长笔画中的断笔长度 |
| padding | 6 | 文字周围的留白，0 关闭避让 |
| size | 70 | 大写字高上限，文字放不下时等比缩小 |
| tracking | 30 | 字距，以大写字高 100 为单位 |

### 字体与边界

[Rill Regular](Rill-Regular.ttf) 覆盖可打印 ASCII 的 95 个字符，含空格。它和渲染器共用手工设计的中心线。安装字体使用固定的轮廓，画稿中可以单独调笔触。中文等其他字符由浏览器用本机字体绘制，经 [Zhang–Suen 细化和路径跟踪](skeleton.js) 提取笔画。不同设备的中文可能不同，笔画密集的字可能粘连，系统缺字时也无法还原。导出的 SVG 已把文字转成路径。

导入面向线稿，支持 path、line、polyline、polygon、rect、circle、ellipse 和分组变换。要有 viewBox 或宽高。颜色、填充、蒙版、外部引用、样式和文字对象不会保留，复杂插画请先提取需要的线条。程序限制输入大小和采样点数。文字遇到急弯可能相互挤压，可重画较缓的路径或调小字号。

### 复现和检查

打开 `index.html` 可直接使用。修改字形后，在有 fontTools 和 Shapely 2 的 Python 环境执行 `python3 build-font.py` 可重建 TTF。装有 Playwright 和 Chromium 时，运行 `node check.cjs` 做离线检查，或传入输出目录生成单文件 HTML、独立渲染库和四套 SVG / PNG。使用系统浏览器时可指定 `CHROMIUM_PATH`。
