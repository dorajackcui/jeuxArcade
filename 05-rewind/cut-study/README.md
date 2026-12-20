# 只换一刀 · 手风琴鱼到海螺黑胶

[V7 原剪辑](../rewind-v7/REWIND-v7.mp4) · [试剪](one-cut.mp4) · [改动](one-cut.patch)

先看 4.37–5.17 秒，留意鱼尾。V7 让整条鱼拆开，七片纸各自沿弧线转向，油墨再追上轮廓。试剪让红色尾鳍张开，等音乐的一记重音。第 283 帧（约 4.717 秒）直接切到缺口还在的唱片。右边两片稍晚到，最后一小段拼合留在切点之后。

两条视频都是 60 fps，帧号从 0 开始。动画改动集中在第 262–310 帧。编码后的相邻帧可能也有微小差异。

## 重新渲染试剪

以下命令从本目录运行。在临时目录应用补丁，让 V7 原工程和成片保持原样。环境要求见 [V7 说明](../rewind-v7/README.md)。

```bash
work=$(mktemp -d)
cp ../rewind-v7/{*.js,ink.frag,render.cjs,audio.m4a} "$work/"
patch -s -d "$work" -p1 < one-cut.patch
(cd "$work" && npm install --no-save playwright@1.62.1 && node render.cjs)
echo "$work/REWIND-v7.mp4"
```
