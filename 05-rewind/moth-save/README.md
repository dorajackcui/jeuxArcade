# 存档里的夜蛾 / MOTH.SAV

**一张旧记忆卡通电，睁开眼，最后长出一双光盘翅膀。**

[观看 10 秒成片](MOTH.SAV.mp4) · [概念图](concept.png) · [展翅定帧](poster.png) · [八格分镜大图](frames.png)

![从记忆卡零件到光盘夜蛾的八个状态](frames.png)

## 从参考片里拿走什么

在 TIMA 的预告里，开头的一角就藏着红玫瑰。等纸船变成带刺的枝条，玫瑰第二次出现时，观众才知道那一角为什么是红的。这版把同样的任务交给橙色指示灯。最后翅斑亮起，开头的灯也还在蛾身上。

| 参考片约略时间 | 画面和节奏 | 夜蛾版的处理 |
| --- | --- | --- |
| 0–2.2 秒 | 七块形状相近的碎片悬在黑场里。珍珠、石头、木头、花和金属各自反光，画面基本静止。 | 七块记忆卡零件分三层排开。两块镭射贴片先露出光盘的颜色，两排金属触点预告尾端材质。 |
| 2.2–3.1 秒 | 各块绕自己的轴翻转，拼成 M 形，再迅速缩回。 | 零件依次翻转、扣紧。卡片在 2.58 秒向前弹一下，再转到只剩一道窄边。 |
| 3.1–4.7 秒 | 带翼折片转成问号，宝石补进笔画，下面落下一滴蓝。 | 3.20 秒切到光盘。十二块扇片旋开，3.90 秒切成机械眼。盘心留在原位，眼睑打开，瞳孔移向一边再回中。 |
| 4.7–6.6 秒 | 环形分块、木烛、纸船接连出现。轮廓变化很快，每次只强调一个动作。 | 4.90 秒把眼睛收成一颗四角星，5.57 秒沿着星的窄边切到合翅的夜蛾。它转正，尾线垂下。 |
| 6.6–10 秒 | 船形留在原处，纸换成荆棘，花慢慢长出来。 | 6.61 秒开始大幅展翅。7.53–7.83 秒两枚翅斑亮起。留两秒多给振翅、排线摆动和盘面反光。 |

**观察切点。** 把画面缩小，先只看黑色背景上的外轮廓。记忆卡和光盘正面相差很大，转到侧面都只剩细边，适合在此处切换。光盘和机械眼则可以正面直接切，因为盘心与虹膜同心。前者靠剪影衔接，后者靠内部结构衔接。

## 怎么做出这版低多边形质感

- **造型**　保持正面、居中、近似对称。每片前翅用九块扇形碎片围成，保留光盘的同心纹路。后翅用深蓝外壳压暗，两根排线末端露出金色触点。前后翅错开打开的时间，重量感更明显。
- **配色**　建议从黑色 `#000000`、电路板靛蓝 `#080F4E`、塑料钴蓝 `#0F1E99`、冷银 `#98A4B9` 和触点金 `#D68F33` 起步。橙光集中在盘心和翅斑。青紫色跟着盘面转动，避免整块翅膀都铺满彩虹。
- **表面**　塑料用低分辨率电路纹和断续磨痕，金属只在折边留窄高光。光盘划痕跟着模型走，衍射色带随角度滑动。两种运动分开，盘片的硬度就看得出来。
- **成像**　以 480 × 640 的内部画幅渲染，做轻微的色阶量化、交错抖动和局部辉光，再放大到 720 × 960。保留阶梯形边缘。黑场不加场景、界面或文字。PS2 是年代质感参考，成片使用自写 3D 渲染器。
- **声音**　七声短促触点音在 2.06 秒左右开始，2.56 秒低频撞击落在合卡动作上。3.07 秒预先引入转速上升的马达声。7.60 秒开始的和弦分左右声道铺开，两侧翅斑亮起后保留余响。全片使用振荡器、脉冲和滤波噪声合成。

## 概念图提示词

下面的提示词用于探索最后一镜。先检查手掌大小的缩略图能否读出夜蛾，再看放大后的光盘划痕与触点。概念图由图像生成工具绘制。成片重新搭建三维零件，翅形、留白与表面颜色有变化。

> Vertical 3:4 frame from an early 2000s PS2-era low-poly game cinematic. A single mechanical luna moth hovers in a pure black void, centered, nearly orthographic dorsal view, head up. Whole silhouette visible, generous black margins. Dark cobalt memory card thorax with gold contact teeth and a tiny amber status LED. Broad chipped silver CD forewings, each built from a few angular shards. Concentric grooves centered on a deep ultramarine ring with one luminous orange eyespot. Thin streaks of cyan and lilac diffraction. Dark blue faceted hindwings, twin tapered ribbon-cable tails tipped with gold pins, fine bent wire antennae. Visible polygon folds, pixelated hand-painted texture, dark vertex shading, narrow fake environment glints, faint ordered dithering, restrained bloom. No text, logo, HUD, scenery, fur or photorealism.

**换一套元素时**，先选一件能拆出几种材质的旧物，再找一种与它共享轮廓的生物。比如磁带变水母，两个卷轴变成伞盖下的发光器官，磁带抽出成为触须。开头只让一小截带子松动，结尾再让全部触须随水流散开。

## 重渲染与修改

成片共 300 帧，30 fps，H.264，AAC 立体声。源码可在 Linux 下用 Bash、支持 C++17 的 g++、带 libx264 的 FFmpeg、Python 3、NumPy 和 SciPy 运行。分镜导出另用 FFmpeg 的 drawtext、DejaVu Sans Mono 和 awk。无需下载模型或贴图。

在本目录执行以下命令。重渲染会覆盖同名输出。

```bash
bash render.sh
bash stills.sh
```

- `render.sh` 输出 `MOTH.SAV.mp4`，无声视频和独立 WAV 位于 `.render/`。
- `stills.sh` 输出 `frames.png`、`poster.png` 和 `.render/stills/01.png` 至 `08.png`。分镜时间从第 0 帧起算。静帧直接从渲染器导出，无视频压缩。
- `moth.cpp` 的 `scene()` 控制切点，`assemble()` 负责拼合。修改 `moth()` 中的 `opening` 和 `u` 可分别调整展翅、亮灯的时间。前翅、翅斑和尾线分别在 `fore()`、`eye()` 和 `cable()`。
- `raster.h` 的 `Paint::shade()` 负责材质，`DISC` 分支处理光盘。光晕和抖动见 `render()`。
- `sound.py` 用秒数定位声音。改动镜头时同步调整对应的卡扣、扫频和和弦起点。
