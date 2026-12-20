# 05 · 倒带 REWIND

十秒里，一台随身听能变成什么？卷轴先成了鱼的眼睛。接着看那一小截磁带，它兜了一圈，从伞沿垂下来，成了水母的触须。

**首选成片**　[V1 · 倒带](rewind/REWIND.mp4)　／　[V7 · 潮汐倒带](rewind-v7/REWIND-v7.mp4)

![上排是首版的随身听、机械鱼、伞、水母。下排是 V7 的夜枭、手风琴鱼、花伞、磁带水母。](preview/picks.jpg)

上排是 V1，下排是 V7。这里按相同造型对齐。要看同一个时间点，下载仓库后打开 [index.html](index.html)。左右各选一版，按空格同步播放，拖动时间线或切到半速。声音取自左边。放映页使用本地视频，不需要另装播放器。

| 版本 | 值得回看的地方 | 分镜与工程 |
| --- | --- | --- |
| [V1 · 倒带](rewind/REWIND.mp4) | 3.32 秒，随身听的卷轴落在机械鱼的眼睛上。6.44 秒后，八根伞骨顺着原有曲面变成水母。 | [八张定帧](rewind/frames.png) · [C++ 光栅器与合成配乐](rewind/) |
| [V7 · 潮汐倒带](rewind-v7/REWIND-v7.mp4) | 3.61 秒鱼形已合，3.93 秒才显完琴键与纸褶。末尾两条磁带绕成一颗心。 | [十张定帧](rewind-v7/frames.png) · [异形切口与纸纹着色器](rewind-v7/) |

## 研究路径

V1 到 V8 按《倒带》系列的完整版本编号。独立先导、造型稿和试剪另列。

| 成片 | 这一轮试了什么 | 过程 |
| --- | --- | --- |
| [先导 · 存档里的夜蛾](moth-save/MOTH.SAV.mp4) | 记忆卡、光盘和机械眼怎样共用一个发亮的圆心 | [概念图与八格分镜](moth-save/) |
| [V2 · 七种材料](rewind-v2/REWIND-v2.mp4) | 沿用第一版运动，让玻璃、胡桃木、珍珠等分别反光 | [同帧比较](rewind-v2/compare.png) |
| [V3 · 深海记忆体](rewind-v3/REWIND-v3.mp4) | 低分辨率、分面照明和材质细节能否共存 | [V2 与 V3](rewind-v3/REWIND-v2-v3.mp4) |
| [V4 · 纸上夜航](rewind-v4/REWIND-v4.mp4) | 沿用原动作，改变色块、边缘和纸纹 | [V3 与 V4](rewind-v4/REWIND-v3-v4.mp4) |
| [V5 · 海螺黑胶](rewind-v5/REWIND-v5.mp4) | 双面纸片能否把风筝的扣眼接到唱片的轴孔 | [半速看转场](rewind-v5/REWIND-v5-slow.mp4) |
| [V6 · 异形拼合](rewind-v6/REWIND-v6.mp4) | 拿掉一组造型，让每片纸的去向能被追踪 | [纯色轨迹与成片对照](rewind-v6/MOTION-v6.mp4) |
| [V7 · 局部试剪](cut-study/one-cut.mp4) | 保持音轨，单独把鱼到唱片的变化剪短 | [改动和补丁](cut-study/) · [V6 与 V7 正片节奏](rewind-v7/TEMPO-v6-v7.mp4) |
| [V8 · 月汐](lunar-tide/Lunar-Tide.mp4) | 瓷、折纸、绒面、果肉和玻璃各自保留光泽，开头的丝花在结尾重新开放 | [十张定帧](lunar-tide/Frames.png) · [材质与网格](lunar-tide/) |

## 继续实验

- [逐帧笔记](RESEARCH.md)记录八处切点、造型之间的联系和两次节奏测试。
- [纸纹实验](look-tests/)可以切换平涂与印刷效果。下载后打开 [paper-sky.html](look-tests/paper-sky.html)，调整颗粒、纸边和套色偏移。
- 比较三次造型设计的第六格。[收伞](rewind-forms/ten.png) → [海螺留声机](rewind-forms-02/05-07.png) → [海螺黑胶](rewind-forms-03/05-07.png)。[两秒试片](rewind-forms-03/passage.mp4)里可以看到扣眼、轴孔和伞顶的关系。

每个工程目录都附有制作说明。成片可以直接下载，重渲染时建议在副本中操作，脚本会覆盖同名输出。19 个视频的文件校验值见 [SHA256SUMS](SHA256SUMS)，可在本目录运行 `sha256sum -c SHA256SUMS`。本存档保留了原创素材、生成的概念图和材质样张以及自制配乐，第三方参考片仅作文字分析。
