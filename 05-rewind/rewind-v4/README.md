# REWIND 04 · 纸上夜航

[播放成片](REWIND-v4.mp4)　[灯塔鱼原画](fish.png)　[新旧同步对照](REWIND-v3-v4.mp4)

鱼背上有座小岛，肚子里藏着一片海。岛上的灯塔扫过夜空，鱼眼里藏着一弯月亮。鱼尾折起来时，月亮和星光一起飞上风筝。

![八张定帧](frames.png)

## 动作与声音

沿用第三版的 10 秒时间线。主片为 720 × 960、30 fps、300 帧的 H.264 视频，声音直接封装自第三版的 48 kHz 立体声 AAC 音轨。对照版左侧为第三版，右侧为第四版，整段共用一条音轨。

| 时间（秒） | 动作 |
| --- | --- |
| 0–2.13 | 七块分离的纸片在空中浮动。日落、海浪、星星和带着红磁带的卷轴提前出现。 |
| 2.13–2.82 | 七块合拢，拼出双卷轴随身听。 |
| 2.82–3.32 | 五块拼成左键，两块拼成右键。两颗星跟着倒带声依次亮起。 |
| 3.32–4.43 | 背鳍托起小岛，月牙藏进卷轴变成的眼睛。两块尾鳍摆动时，鱼吐出三颗星光气泡。 |
| 4.43–5.24 | 七块重排成菱形风筝，红尾带拉直，末端卷成伞柄。 |
| 5.24–5.62 | 收拢的风筝沿中轴接到折伞，夜空开始下雨。 |
| 5.62–6.44 | 朱红伞面撑开，在 5.97 秒回弹。 |
| 6.44–10 | 海绿色沿伞面波动，伞柄收起，伞缘变成水母的伞盖，三条红磁带向下舒展。水母在 7.32、8.53 和 9.63 秒收缩，末两帧切黑。 |

## 画面与工程

- `poses.cpp` 从第三版沿用了七块的运动、投影和相机参数。`poses.js` 是 0 至 157 帧的姿态表。`puzzle.js` 将各块的图案投射到运动中的纸片表面。`fish.js` 负责灯塔、海岛、鱼、尾鳍和气泡。
- 从第 158 帧起，`sea.js` 按原节拍绘制伞和水母。伞面和水母共用一组曲线控制点。两层油墨以波形遮罩交替显露。
- `art.js` 绘制天空、纸边与星点。`graphics.js` 和 `ink.frag` 沿用《纸上夜航》的 WebGL 2 着色器与参数。纸张纤维固定在画面上，墨色斑驳跟着主体平移。纸纹强度 1.08，边缘扰动 0.72，色料强度 0.95，套色偏移系数 1.02。
- `film.js` 安排每帧内容。`build.py` 把代码打包成离线渲染页 `film.html`。页面默认展示灯塔鱼，播放影片请使用 MP4。

## 重新渲染

使用 Linux、Python 3、Node.js、Playwright、Chromium、带 libx264 的 FFmpeg。此版在 Node.js 24 和 Playwright 1.62.1 下导出。默认使用 /usr/bin/chromium，也可通过 CHROMIUM_PATH 指定本地 Chromium。定帧表与对照版另需 Bash、awk、DejaVu Sans Mono 和 FFmpeg 的 drawtext 滤镜。

```bash
npm install --no-save playwright@1.62.1
python3 build.py
node render.cjs
bash stills.sh
```

单独输出指定帧可运行 `node render.cjs 126 186 254`。PNG 保存在 `.render/`。脚本会把八张单帧写入 `stills/`。

姿态表已附带。仅在改动运动曲线后才需要用支持 C++17 的编译器重建姿态表，再重新渲染。

```bash
mkdir -p .render
g++ -O2 -std=c++17 poses.cpp -o .render/poses
.render/poses > poses.js
python3 build.py
node render.cjs
```

对照版已附带。重做对照时可用 `bash compare.sh 第三版视频的绝对路径` 指定左侧成片。
