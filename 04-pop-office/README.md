# 第三期探索 · POP! 解压气泡膜

[在线玩](https://pop-office.dorajackcui.chatgpt.site) · [打开本地游戏](index.html) · [看起伏动画](process/inflate.mp4) · [交互制作台](studio.html)

[视觉参考与制作手记](MAKING.md) · [资产清单](ASSETS.md) · [音效来源](AUDIO.md) · [发行前检查](RELEASE.md)

![阳光横穿桌上的青色气泡膜](process/day.webp)

这是一件随时能拿起来、随时能放下的数字玩具。第三期的归档基线是试玩站第七版。本系列的第二期收录了两个游戏，所以这里是第 4 个项目目录。

纸箱同事把一张气泡膜放到了工位上。喜欢清脆的连响，可以试试第一张上面的闪电泡。想让泡泡自己冒出来，点下面第三颗按键。

- **慢慢戳**　点按、按住滑动或用多根手指戳。星星会带动四邻，闪电会扫过整行。除了无限加班膜，整张戳完会自动换新。
- **[打地鼠](https://pop-office.dorajackcui.chatgpt.site/?mode=peek)**　横竖屏都是 4×4。16 颗泡泡一直留在膜上，瘪下去时有浅浅的褶皱。刚鼓起来和正在缩回去的泡泡都能戳。没有倒计时、分数和关卡。打开泡泡盒后暂停，切回原来的膜时保留戳过的凹痕。
- 从左到右四颗按键依次控制声音、选膜、切换玩法、换新膜。冒泡模式下，右侧按键会重新排布泡泡。
- 按 Tab 进入气泡膜，用方向键选择，按空格或回车戳破。开启系统的「减少动态效果」后，高光跟随、跳动和飞溅特效会关闭。
- 浏览器保留音效偏好和普通膜的旧存档。冒泡模式不计入完成张数或连戳记录。关闭浏览器存储也可以玩。

## 选一张膜

| 气泡膜 | 颗数 | 试试看 |
| --- | ---: | --- |
| 解压 | 54 | 先戳同一行里有星星的闪电泡，听两次连锁接起来。 |
| 果冻 | 54 | 压陷时间更长，周围的泡泡会多晃一下。 |
| 巨型 | 12 | 从一角扫到另一角，听厚膜的低音。 |
| 迷你 | 96 | 沿对角线扫过一串薄荷色小泡。 |
| 黄金摸鱼 | 54 | 戳一颗，整张会从指尖向外连锁爆开。 |
| 无限加班 | 54 | 约 1.75 秒后重新鼓起。点右边的圆箭头换膜。 |
| 下班快乐 | 54 | 留到最后一颗，听下班铃，看办公室开派对。 |

从解压、果冻、巨型开始，之后每隔一张随机抽一张特殊膜。10 连时纸箱同事开始跳舞，30 连时汽水冒泡，50 连时键盘亮起，铅笔跟着轻跳。桌面上的道具有时会被小屏幕裁掉。闲置 16 秒后纸箱同事会打盹。

## 光影和操作

视觉参考取自《Going Under》办公室的光色关系。白天，杏黄窗光斜落在珊瑚色桌面，主角是青蓝色薄膜，星星和闪电共用琥珀色。夜里，蓝紫色的工位映着冷白吊灯。大部分颗粒集中在明暗分界处。纸箱、工位、标志、材质和按钮均为本作绘制或建模。

- **气泡**　[WebGL 2 着色器](surface.js) 用一个球冠网格实例化整张膜。法线决定亮面和暗面的分布。两段短色阶叠加几种尺度的噪声，形成固定在曲面上的颗粒。白天的窗格倒影随鼠标移动，夜晚换成吊灯的圆形亮斑。按下时中心先凹陷，边缘保持贴合，气体逸出后留下不规则的折痕。
- **底膜**　[薄膜绘制](film.js)在尺寸或光照改变时重新计算表面颗粒、压边、封线和轻微起伏。底膜中央漫射较强，边缘和按瘪的凹痕保留部分透光。
- **冒泡**　[冒泡逻辑](peek.js)让气泡中心先抬起，褶皱向外舒展，约 0.47 秒鼓起并轻弹一下。停留 1.31 至 2.17 秒后，用 0.62 秒轻轻回缩。按中时中心先凹，约 0.15 秒瘪下。封边一直固定。最多同时鼓起四颗。按住一颗瘪泡不会自动戳破随后鼓起的泡泡。
- **窗影**　[投影脚本](light.js) 把工位模型中的窗框位置换算到倾斜的膜上。它在窗口变化时计算一次各颗气泡的受光量和整张膜的投影，亮处映出窗格，背光处保留透光的弧边。
- **工位**　[Blender 脚本](source/office.py) 分别预渲染横竖屏的日景和夜景，每换一张交替一次。纸箱同事的 15 个姿势和铅笔单独渲染到昼夜两套图集，[动作脚本](desk.js) 随连戳切换姿势和道具特效。
- **连戳**　[珠光和气泡](effects.js) 沿每个凹痕的压边移动。10、30、50 连及此后每 25 连，从指尖向外传递一圈反光，途经的泡泡会弹起。画面只显示珠光、回弹和同事的动作。
- **泡泡盒**　[七种样品](album.js) 和主画面共用同一套曲面材质。[按钮](keys.js) 按下后高光随着凹陷翻到另一侧，松手时弹回，当前选中的样品保持下沉。按键图集由[烘焙脚本](source/buttons.cjs) 生成。
- **滑动与声音**　[输入逻辑](game.js) 逆向计算倾斜气泡膜上的位置，再沿手势补点。闪电每隔 46 毫秒传到下一颗，黄金膜用 87 毫秒。两个方向同时碰到同一颗只计一次。[音效播放器](sound.js) 轮换 13 段气泡膜破裂实录，连滑时减轻低音，按戳泡位置分配左右声道。素材作者、CC0 许可说明与剪辑步骤见[音效来源](AUDIO.md)。
- **兼容模式**　WebGL 2 不可用、检测到软件光栅化或绘图上下文丢失时，Canvas 2D 使用由同一着色器生成的图集。普通膜有八帧高光及凹陷。打地鼠单独使用[起伏图集](source/bake-peek.cjs)，在十六档高度间插值，另有四帧按压。无论哪种渲染方式都可以离线玩。

## 打包和检查

可以直接用浏览器打开本目录的 `index.html`。要把画稿、样式和脚本装进一个 HTML 文件，在仓库根目录运行以下命令。

```sh
node 04-pop-office/source/standalone.cjs > /tmp/POP-Office.html
```

自动测试使用 Node.js、Playwright 和 Chromium。可以直接测试离线版。

```sh
node 04-pop-office/source/check.cjs --offline
```

把 `--offline` 换成试玩地址还可测试刷新后的存档兼容。可以通过 `CHROMIUM_PATH` 和 `PLAYWRIGHT_DIR` 指定已有的浏览器和 Playwright。测试覆盖七种膜、窗影、冒泡开合与暂停、换膜后的计时器清理、桌面反馈、滑动、点按、键盘、转屏、连锁、按钮回弹、减少动态效果与 11 种窗口尺寸的布局和点击范围。音频测试会实际渲染双声道混音，检查轮换、声像、峰值以及静音后是否还有延迟声。

## 重新生成画面

仓库包含可直接使用的 WebP 文件。只有修改模型或材质时才需要重新渲染。以下命令在仓库根目录运行，使用 Blender 4.3、Node.js、Playwright 和支持 WebGL 2 的 Chromium。最后三条命令使用 CHROMIUM_PATH 指定的浏览器，未设置时使用 Playwright 自带的 Chromium。

```sh
cd 04-pop-office
blender -b --factory-startup --python-exit-code 2 -P source/office.py -- "$PWD/art/office.webp" 2240
blender -b --factory-startup --python-exit-code 2 -P source/office.py -- "$PWD/art/night.webp" 2016 night
blender -b --factory-startup --python-exit-code 2 -P source/office.py -- "$PWD/art/mobile.webp" 1810 phone
blender -b --factory-startup --python-exit-code 2 -P source/office.py -- "$PWD/art/mobile-night.webp" 1760 phone night
blender -b --factory-startup --python-exit-code 2 -P source/office.py -- "$PWD/art/cast.webp" 1280 actors
blender -b --factory-startup --python-exit-code 2 -P source/office.py -- "$PWD/art/cast-night.webp" 1120 actors night
node source/bake.cjs
node source/bake-peek.cjs
node source/buttons.cjs
```

## 查看制作台

打开 [studio.html](studio.html) 可以对照早期画面，拖动气泡查看褶皱，试听七种膜。制作台与游戏共用起伏图集、采样库和混音器，试玩进度彼此独立。GitHub 网页会显示 HTML 源码，下载目录后用浏览器打开即可操作。

以下命令在仓库根目录运行。导出单页使用 Node.js 自带模块。自动检查另需 Playwright 和 Chromium，重拍当前版本画面还要安装 sharp。

```sh
node 04-pop-office/source/studio.cjs > /tmp/POP-Office-Studio.html
node 04-pop-office/source/studio-check.cjs
node 04-pop-office/source/capture.cjs
```

最后一条会覆盖 `process/` 的日夜、连戳、泡泡盒和 4×4 五张截帧。历史实验图和录屏保持原样。
