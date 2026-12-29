# 一镜上山

[从谷底开始](../traverse.html) · [从缆车上站开始](../traverse.html?film=3) · [去温特雷格](../traverse.html?film=5) · [去米伦村心](../traverse.html?film=8)

[直接看录像](../traverse.mp4) · [仓库版逐帧检查](checks/traverse.json) · [母版逐帧检查](checks/traverse-master.json)

仓库版压缩自同一次录制，保留 960 × 540 画幅、每秒 24 帧和八个章节。复查材质与像素读数时，用交互版原生取样，视频只用来看运动和衔接。

沿着邮路看一遍整座山谷。看火车时，也可以留意铁轨外面的路。有些路绕着树林转弯，过一会儿又回到铁轨边上。

用支持 WebGL 2 的桌面浏览器打开 `traverse.html`。按 **H** 收起界面，**N** 开关环境声，**空格** 暂停或继续。使用系统的减弱动态效果设置时，按空格出发。左下角可以选地点，进度条旁可以选半速。右键拖动平移相机，按 **F** 从接手处继续，抵达终点后再按 **F** 重看。

| 位置 | 时间 | 可以留意 |
| --- | --- | --- |
| 谷底钟楼 | 0:00 | 从教堂旁的河岸顺着街走，比较两边屋顶和街道的宽度 |
| 谷底车站 | 0:21 | 吊厢穿过林带，树冠会短暂挡住缆线 |
| 山林换乘站 | 1:05 | 在这里从吊厢跟到火车，看看两个站台隔了多远 |
| 铁桥上游 | 1:42 | 约 1:50 留意溪水、桥和弯道 |
| 温特雷格 | 2:03 | 约 2:11 两列车交会，旁边是有红白伞的露台 |
| 高山牧道 | 2:23 | 牧道、小块草场和树林交替出现 |
| 米伦车站 | 3:10 | 轨道尽头，镜头离开列车，继续往村子里走 |
| 米伦村心 | 3:22 | 钟楼和屋顶渐渐停稳，3:36 接手沙盒 |

## 怎样保持同一比例

全程沿用[米伦村心的相机](../src/view/rig.js) `twin`。固定正交投影、俯角 31°、方位角 43° 和焦面。画面在投影平面上高 161 米，16∶9 时宽约 286 米。斜坡上沿地面的距离会随坡度和朝向变化。横竖屏保持纵向范围，横屏可以多看两侧的景物。

相机沿八处地点之间的主线移动，三维路径约 6.57 公里。列车走实际轨道，镜头在弯道略微抄近路。两者各自平滑，镜头不跟着车头转。沿途采用盛夏晴天，从约 16:19 走到 18:46。为把路程收进 216 秒，交通时刻和日照加快，水、树和动物保留各自动作的节奏。地点标签只用来定位，途中的林地、河谷和牧道都保留了下来。

第一次试拍时，3:20 左右左侧入画的白墙小屋突然变成了木屋。相机离村心还有一段距离，画面边缘已经能看见房屋。长镜头版现在用相机的可见范围决定何时显示精细的[米伦村心](../src/town/gruebi/index.js)。复查时停在第 4819 帧和第 4820 帧，看看左侧的木屋与树丛能否自然移入。

## 重拍

在项目目录按照[制作手册](workflow.md#开发用环境)准备 Node、Python、Chromium、Mesa 和 FFmpeg。构建复用现有地形、房屋、植被和车辆。单独运行 `npm run traverse` 就能生成交互版。只有离线录音需要同时构建原作的 `index.html`。

```sh
npm run build
npm run traverse
OUT="$(mktemp -d)"
node tools/traverse.mjs "$OUT/path.json"
python tools/verify_traverse.py -o "$OUT/controls"
python tools/track_film.py -o "$OUT/movie"
python tools/film/field/cruise_audio.py "$OUT/path.json" -o "$OUT/dry.wav"
python tools/film/field/calibrate.py "$OUT/dry.wav" -o "$OUT/stereo.wav"
python tools/film/field/check.py "$OUT/stereo.wav"
python tools/track_finish.py "$OUT/movie" "$OUT/stereo.wav" -o "$OUT/valley.mp4"
python tools/track_review.py "$OUT/movie" --video "$OUT/valley.mp4" -o "$OUT/review.json"
```

- [镜头轨迹](../src/view/traverse.js)从场景中的线路和时刻表取得目标点，每秒取 12 个位置，沿时间轴平滑并在取样点间插值。[轨迹检查](../tools/traverse.mjs)按 24 帧逐帧检查机位、交通时刻、目标偏移和银幕位移。它还会输出每秒 8 个听音位置，供离线环境声插值使用。
- 逐帧渲染默认 960 × 540、24 帧每秒。每 4 秒校验并保存一段。先试拍可以加 `--end 2`，需要续拍时使用同一构建与输出目录，去掉这个参数。换构建、帧率或尺寸时另开目录。中间文件里的帧号始终对应完整时间线。
- 混音复用场景里的水声、机械声、动物和远近两声钟，全片使用同一增益。环境声文件为 48 kHz 双声道。想保留风声等环境音并去掉两声钟，可给录音命令加 `--no-bells`。
- 合并时保留八个章节。另存小体积版本时，给 `track_finish.py` 加 `--compact` 并换一个输出文件名。检查程序逐帧核对时间戳和透镜参数，用相机的位移对齐前后两帧，再找亮度突变和画面跳跃。检查报告的 `toInspect` 只标出需要回看的时间，细小遮挡和远处模型切换仍要目视检查。

## 仓库录像的复查

第一次压缩时，在第 3095、3167、5136 帧出现三个待查点。三帧均为编码器写入的 I 帧，前后画面中屋顶和轨道连续，母版在这些位置没有触发检查。第二次压缩还剩第 3120 帧。最后使用固定的 216 帧关键帧间隔，保留原声和章节。相同的检查遍历了母版与仓库版各 5,184 帧，两个报告的 `toInspect` 均为空。检查只针对连续性，压缩后草叶等细节仍有损失。

复用上一节生成的母版与相机记录，仓库录像的制作命令如下。

```sh
ffmpeg -i "$OUT/valley.mp4" -map 0:v:0 -map 0:a:0 -map_chapters 0 \
  -c:v libx264 -preset medium -threads 4 -pix_fmt yuv420p -crf 23 \
  -maxrate 1660k -bufsize 3750k -x264-params keyint=216:min-keyint=24:scenecut=0:ipratio=1.04 \
  -c:a copy -movflags +faststart "$OUT/traverse.mp4"
python tools/track_review.py "$OUT/movie" --video "$OUT/traverse.mp4" -o "$OUT/traverse.json"
```
