# 纸上夜航 07 · 潮汐倒带

[播放 V7](REWIND-v7.mp4)　[并排看两版节奏](TEMPO-v6-v7.mp4)　[十张定帧](frames.png)

V7 保留了 V6 的七块异形纸、印刷质感和 10 秒配乐，把开场悬浮的时间挪给中间的拆拼。影片为 720 × 960，60 fps，配乐使用原始 AAC 数据。对照版左右同步播放，左边为 V6，右边为 V7，使用同一条音轨。

![十张定帧](frames.png)

## 读形和运动

色条标出每个造型从完整显色到下一次拆分的时间。卷轴、琴弦、鱼鳍和唱片仍在运动。伞这一段从弯柄伸完算到挂珠开始变长，之后保留伞盖，逐步长成水母。

| 造型 | V6 完整停留 | V7 完整停留 | V7 的动作 |
| --- | ---: | ---: | --- |
| 夜枭随身听 | 8 帧 | 24 帧 | 月牙与沟槽先合眼，仪表落位后指针轻摆。 |
| 倒带双琴 | 9 帧 | 27 帧 | 一侧先合，另一侧随后奏响。 |
| 手风琴鱼 | 25 帧 | 27 帧 | 琴片分批移出。拼形用了 0.64 秒，随后琴弦变成琴键，鱼嘴吐出气泡。 |
| 海螺黑胶 | 10 帧 | 26 帧 | 螺纹聚拢后，连续三声扣响落在转动的盘面上。 |
| 垂珠花伞 | 3 帧 | 26 帧 | 弯柄伸完后留一拍雨声，再让挂珠向下长。 |

帧数以每秒 60 帧取样计算。前四个造型在七片全部落位且印花显完时开始计时，在第一片再次离开时结束。

## 工程

- geometry.js 画出切口并控制碎片的轨迹、转向和镜头。
- paint.js 控制钟表、琴弦、鱼与唱片的图案和上色时刻。
- sea.js 控制雨、伞柄、触须、挂珠及红色磁带。
- film.js、graphics.js 与 ink.frag 负责合成和纸张纹理。

在装有 Node.js、Chromium 和 FFmpeg 的环境中，可按以下顺序渲染。工程默认使用 /usr/bin/chromium，也可设置 CHROMIUM_PATH。

```bash
npm install --no-save playwright@1.62.1
node check.cjs
node render.cjs
bash boards.sh
```

只改一段动作时，可以用 `node render.cjs --range 177 217` 重新绘制该段，再用 `node render.cjs --encode` 合并已渲染的序列。区间包含起点，略过终点。

`node tempo.cjs ../rewind-v6` 输出前四个造型的完整停留帧数。`node side-by-side.cjs` 读取相邻的 rewind-v6 目录、两版的成片和时间表，导出等速对照。对照的标注使用 Noto Sans CJK 与 DejaVu Sans Mono。另可用 `node render.cjs --study` 和 `bash compare.sh` 生成半速纯色运动分析。
