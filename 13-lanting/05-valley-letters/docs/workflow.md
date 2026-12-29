# 从一张参考图到可以走回去的山谷

直接游玩只用 [index.html](../index.html)。下面的命令在 `05-valley-letters` 目录运行，示例使用 Bash。保留旧目录里的作品、配方和截图，再在工作副本里迭代。每轮试验用一个没有写入过的新输出目录，避免混入上次的结果。

## 做下一处场景时先决定什么

1. 选一个让人愿意停下来的动作。这里是邮差把信交到手里。把动作放在整段旅程中最值得拉近的位置，再反推玩家沿途需要看见的路标。画三张草图，分别从行进方向、回头、站在目的地时看。标出哪儿要空。
2. 分开保存内容依据与风格依据。照片告诉我们一条路从哪儿拐弯，前作告诉我们檐口能有多厚、暖窗能照亮多远。先比较大轮廓，接着核对人、门、猫的尺度。最后才调纸粒与色阶。需要改变主体位置时就动模型。
3. 写出下一次失败会长什么样。例如“如果灯更亮了，门阶和雪地却连成一片，就退回去”。把这句话与要保护的区域一起放进实验记录。对一处的喜好先保留在当地。
4. 保持同一人、同一时刻、同一焦距和渲染尺寸。总要多拍一个容易露馅的角度。车轮和手臂还得看动作前、中、后。最后上车走一段，检查远山、建筑、前景的相对移动。

可从[前期表](design.md)、[资料清单](sources.md)、[项目校样说明](../../../.agents/skills/lanting-art/references/run.md)和 [brief.json](../../../.agents/skills/lanting-art/assets/brief.json) 开始。开发中出现过的失败画面在 [proofs](proofs) 中。保留这些试拍用来解释取舍，新版无法重画旧模型已经删掉的细节。

## 最短的构建路径

```sh
npm ci --no-audit --no-fund
npm run build
npm test
```

Node.js 24.22.3、npm 11.19.1。包锁固定 Three.js r184、MARTINI 0.2、fflate 和 esbuild。已有打包资产 `assets/valley.zip` 与 `assets/rolling.zip`，修改一般场景、交互或灯光时无需下载地形数据或运行 Blender。依赖首次安装需要联网或预先填充的 npm 缓存。

`tools/build.mjs` 把网格、着色器、源码和许可写进一个 HTML。用浏览器直接打开。动过预置相机或它依赖的几何时先执行 `npm run proof` 重新生成 [art-scene.json](../art-scene.json)。`npm test` 会复查登记机位是否同步。

### 开发用环境

```sh
python -m venv ../valley-env
source ../valley-env/bin/activate
python -m pip install -r requirements.txt
export OPENBLAS_NUM_THREADS=1
OUT="$(mktemp -d)"
export OUT
S=../../.agents/skills/lanting-art
```

使用 Python 3.12。只做渲染、影片和测量时，安装 [requirements.txt](../requirements.txt) 前三项即可。Linux 软件渲染默认调用 PATH 中的 `chromium` 和 Mesa llvmpipe，测试使用 Chromium 156.0.8078.79。其他平台可执行 `python -m playwright install chromium` 后给支持的命令加 `--hardware`，让 Playwright 启动其默认浏览器。实际 GPU 路径由浏览器决定。需要中文字体，出片及印刷采用 Noto Sans CJK SC、Noto Serif CJK SC、Liberation Serif。视频使用带 libx264、AAC、ffprobe 的 FFmpeg 7.1.5。

## 先用小图验证

```sh
python tools/study.py -o "$OUT/rough" --size 768x480 --set sun=.51 street shop
python tools/itinerary.py -o "$OUT/places"
python tools/itinerary.py -o "$OUT/seats" --routes 0,1,2,3
python tools/season.py -o "$OUT/weather"
python tools/verify.py -o "$OUT/browser"
python tools/cost.py -o "$OUT/cost.json" --size 808x455 --repeat 9
```

- `study.py` 直接调引擎，适合构图草稿。用 `--script` 可以执行可信的本地试拍脚本。玩家看到的天色和服务进度由控制器处理，复核入口时用 `season.py`。
- `itinerary.py` 扫横竖屏、站外机位、车内座位和沿途进度。`verify.py` 用离线页面操作真实按钮，测试点按、滚轮、触屏、读信、乘车、造景存档、留影、收藏和声音。
- `cost.py` 分别记录绘图指令提交和等待读回像素的时间。首帧含着色器编译。用同一机器和相同画幅比较，避免把 llvmpipe 的读回时间当成玩家显卡的帧率。

## 风格试验与美术对照册

```sh
python "$S/scripts/art.py" --project . list
python "$S/scripts/art.py" --project . new valley --view heifer --set meadowHeight=0.65 -o "$OUT/grass.json"
python "$S/scripts/art.py" --project . render "$OUT/grass.json" --software -o "$OUT/grass"
python "$S/scripts/art.py" --project . studio -o "$OUT/lab.html"
python tools/calibrate.py --all-views -o "$OUT/proofs"
python tools/verify_lab.py --lab "$OUT/lab.html" --recipe "$OUT/grass.json" --proofs "$OUT/proofs" -o "$OUT/lab-check"
python tools/references.py -o "$OUT/control"
python tools/folio.py "$OUT/control" "$OUT/proofs" --seasons "$OUT/weather" -o "$OUT/compare.html"
python tools/verify_folio.py "$OUT/compare.html" -o "$OUT/folio-check"
```

[控件登记](../tools/proof.mjs)沿用穗町场景模板，稻株高度改名为草甸穗高。16 个机位来自实际镜头。[场景适配](../src/app/proof.js)在每次取景时锁定服务时刻和天光方向。拍同一列车时，配方中的 `time` 可以改变风和水的位置，车轮仍在同一根枕木上。舞台镜头另由 [sequence.js](../src/view/sequence.js) 管理。

对照册的旧地标由同级的 `04-murren` 和 Skill 的两个内置项目提供。工程包内含它们的基准。仓库内的版本能从相邻项目读取。校样台打开受信任的项目并运行其代码。配方只接受匹配的构建摘要，旧版配方保留在原有作品旁。

最后一行用当前工程里的 `compare.html` 作基准，对照照片、尺寸和读数，并在六种版面下逐页切换。如果刚改了画面或改用不同的渲染器，可先在新目录用 `--linked "$OUT/studies" -o "$OUT/linked.html"` 生成同一版本的链接式对照册，再给验证脚本传 `--linked "$OUT/linked.html"`。

重做交付文件时，先确认 A、B、复原的 A 和保护区域。可用 `--linked docs/studies -o compare.html` 代替最后一行的输出选项，用本地链接减小主文件。确认后用新 lab 覆盖工作副本的 `lab.html`，保留新一轮的校样 JSON 和验证记录。更新正式对照前还要复读 [folio.py](../tools/folio.py) 里的文字，检查判断是否仍成立。

## 车辆与地形分别重建

**车辆**　见[车辆工坊](../tools/vehicles/README.md)。`npm run vehicles` 用 Blender 4.3.2 后台生成可编辑的 `.blend`、通用 `.glb` 和运行时 `rolling.zip`。它会重新生成同名文件。已经手调过的版本，应打开手调副本后直接执行导出脚本。检查轮对、门、吊杆和窗框，再执行 `npm run build` 与 `npm test`。

**地形**　只有更换地理底稿时才用。安装 GDAL 命令 `gdalbuildvrt`、`ogr2ogr`，测试用 3.10.3。输入约 4.9 GiB，另留出解压、裁剪和中间文件空间。完整原始栅格与全国矢量不随游戏分发。分块发布方若调整归档路径，请核对[数据版本与条款](sources.md)。

```sh
DATA="$OUT/survey"
python tools/survey/sources.py --cache "$DATA" terrain buildings canopy alps lines roads water places region
python tools/survey/bake.py --cache "$DATA" --out "$OUT/land"
python tools/research/mesh.py --cache "$DATA" --out "$OUT/mesh.json"
```

`--reuse` 只复用已制好的本地中间层，重新划分地形块。更换底稿请用新缓存。对比 `survey.json`、站台和水面剖面后再替换 `assets` 下的同名数据。流程依赖 LV95 原点、线路编号、手工设计的站房与地标。迁移到另一地时要重选这些锚点和取景，不能只改经纬度。

## 用帧号重建一个画面

无需视频或 6 GiB 的原始图片。下面重新渲染开头第 3 秒、进站横梁经过的三帧、入夜的村心和最后一帧。编号从 0 开始，按 24 帧每秒。镜头表只覆盖游戏中的旅程，标题、片尾和字幕来自后续合成。

```sh
python tools/replay.py docs/film --keys docs/film/light-keys.json \
  --frames 72,1445,1446,1447,5404,5711 --proofs "$OUT/stills" -o "$OUT/spot.json"
```

`--proofs` 内的 PNG 由游戏重新绘制。[帧号表](film/frames.sha256)只存校验值。[灯光时刻](film/light-keys.json)记录每帧上一次重画静态阴影的帧号。直接跳到某时刻时，先按该帧号重建静态阴影，再绘制指定时刻。对照此时才有相同的光影历史。换渲染器、PNG 编码器、驱动或字体后即使画面一致，文件摘要也可能不同。只有摘要、没有原图时，程序把这种情况标为 `unknownPixels`，不臆测差异大小。

改造型时先用旧构建取 A，再从新构建计算一次阴影时刻表。沿用相同时长、机位、构图和运动的前提下，可对同一帧再取 B。旧帧的摘要应继续作为参照，不用 B 替换掉它。若分镜长度或顺序也改变，应重新导出分镜资料。

```sh
python tools/shadow_keys.py docs/film -o "$OUT/new-light-keys.json"
python tools/replay.py docs/film --keys "$OUT/new-light-keys.json" \
  --frames 72,5404 --proofs "$OUT/next" -o "$OUT/new-spot.json"
python "$S/scripts/measure.py" "$OUT/stills/005404.png" "$OUT/next/005404.png"
```

这组工具使用同一份场景代码。统计阴影时会计算沿途相机、姿态和可见性，只在独立测试页里略过实际光栅化。没有动态场景时直接用校样台会更快。

## 可进入的分镜册

```sh
python tools/film.py --board --size 480x270 --at .5 -o "$OUT/thumbs"
python tools/shots.py "$OUT/thumbs" -o "$OUT/shots.html"
python tools/verify_shots.py --book "$OUT/shots.html" -o "$OUT/check-shots"
```

[分镜册](../shots.html)把每个镜头中间的画面和当次游戏一起封装。小图来自第一条命令，打开后由游戏重绘。变更镜头顺序时，同步复查 [shots.py](../tools/shots.py) 中每幕的中文题名，以及验证脚本里会车、收伞和猫对应的序号。只换画册的排版时可以复用同一次的缩图。

## 短片、印刷和验片

```sh
python tools/film.py --board --size 640x360 --at .05,.5,.95 -o "$OUT/board"
python tools/letterpress.py --work "$OUT/print" -o "$OUT/letters.pdf"
python tools/film.py --size 960x540 --fps 24 -o "$OUT/frames"
python tools/rushes.py "$OUT/frames" -o "$OUT/rushes.json"
python tools/shadow_keys.py "$OUT/frames" -o "$OUT/keys.json"
python tools/replay.py "$OUT/frames" --keys "$OUT/keys.json" --proofs "$OUT/inspect" -o "$OUT/replay.json"
python tools/dub.py -o "$OUT/sound.wav"
python tools/finish.py "$OUT/frames" "$OUT/sound.wav" --work "$OUT/parts" -o "$OUT/full.mp4"
python tools/share.py "$OUT/full.mp4" -o "$OUT/valley.mp4"
python tools/share.py "$OUT/full.mp4" --teaser "$OUT/frames/reel.json" -o "$OUT/preview.mp4"
```

- 影片原始帧约 6.3 GiB，加上中间编码、最终文件和校样，建议预留 10 GiB 以上。每帧按绝对秒数重算相机和交通。图形设备较慢时等待该帧完成，导出的时间仍是每秒 24 帧。
- 只重拍一段可用 `--only station,together,evening,windows` 写入独立目录。合并前先核对分镜时长、帧率、画幅和帧编号。`film.py --resume` 跳过已有帧，`finish.py --resume` 复用已编码章节，两项都只适合复用内容未变的输出。
- `rushes.py` 在镜头内部比较相邻画面。突变可能是一根近处的柱子，回看连续帧再作判断。`replay.py` 隔帧跳转，报告与连续播放的差别。快速跳转时，阴影缓存和细节选择的历史会变化。按原次序复拍可进一步分辨。
- `dub.py` 用 OfflineAudioContext 渲染原有声音。相同的声源在游戏中可随距离变化。`finish.py` 在开头叠入标题，结束后加 8 秒片尾，写入 9 个章节和默认关闭的中英文字幕。大版按 2 倍最近邻保留像素边缘。小版回到原生 960 × 540。
- `letterpress.py` 直接读取游戏里的七封信、图标、镜头和时间，在 1116 × 720 重新渲染八幅图。只改排版时可复用同一次的 `--work` 目录并加 `--reuse`。默认输出 A5。人物、钟声与邮戳属于故事设定。

## 封装

```sh
python tools/release.py -o "$OUT/valley.zip"
```

命令会检查校样构建号，用白名单装入场景、美术校样台、对照册、分镜册、资料、打印稿、短片、等比例俯瞰录像和复拍基准。每个文件的摘要写在包内的 `SHA256SUMS`。在解压根目录运行 `sha256sum -c SHA256SUMS` 检查。游戏和对照册可直接打开。依赖目录、原始测绘下载、完整八幕叙事影片与数千张原始帧不装入工程包。
