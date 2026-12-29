# 岚汀系列 · 从一座庭院到整条山谷

**拆掉日式屋顶，换成瑞士木屋，玩家还会觉得自己在同一款游戏里吗？**

<img width="49%" src="05-valley-letters/docs/studies/ref-niwa-shop.png" alt="庭院的水边长屋"> <img width="49%" src="05-valley-letters/docs/studies/ref-suimachi-shop.png" alt="穗町的茶屋">
<img width="49%" src="05-valley-letters/docs/studies/ref-murren-shop.png" alt="米伦的木屋"> <img width="49%" src="05-valley-letters/docs/studies/now-loggia.png" alt="山谷来信的山林换乘站">

*从左上读起，水边长屋、田边茶屋、米伦木屋、山林换乘站。先看屋檐下面，再看地名。*

我会把这四处放在同一款游戏里。远看都有一块压得住画面的屋顶，近看能顺着柱脚找到门阶，最暖的光刚好落在人会停下来的地方。最让我犹豫的是[双车交会](05-valley-letters/docs/studies/now-double.png)。钢轨和架空线把草坡切得太碎，换到车窗视角，远山又显得很写实。这是回看实机画面后的美术判断，还没有做独立玩家盲测。

[**逛五个场景**](index.html) · [拖动分界线看实验](index.html#study) · [四景校样台](lab.html) · [美术 Skill](../.agents/skills/lanting-art/SKILL.md) · [一镜上山，3 分 36 秒](05-valley-letters/traverse.mp4)

GitHub 上可以直接读图和报告。要自己转动镜头，下载仓库后打开 `13-lanting/index.html`，用支持 WebGL 2 的浏览器即可。五章各有自己的场景，最后一章把谷底到米伦的八处地点接在同一片地形上。

| 章 | 这次改变什么 | 可以亲手做的对照 |
| --- | --- | --- |
| 01 [暮色庭院](01-niwa/) | 从四个短镜头建立可绕看的风格基准 | [四个机位的前后两版](01-niwa/iterations.webp) · [绕岛](01-niwa/orbit.mp4) |
| 02 [风驿](02-windpost/) | 让房子走起来，再撤掉浮岛 | [同一座岛换两套建筑](02-windpost/validation.html) · [定机与跟拍](02-windpost/passage.png) |
| 03 [穗町](03-summer-crossing/) | 把平面构图推演成完整街区 | [构图与三轮实机](03-summer-crossing/compare.html) · [田埂视角](03-summer-crossing/index.html?view=1&sky=day) |
| 04 [米伦 Mürren](04-murren/) | 换国家、建筑和树种，保留微缩感 | [航拍配准与风格对照](04-murren/compare.html) · [模型测量](04-murren/research/measurements.json) |
| 05 [山谷来信](05-valley-letters/) | 从一个村心扩展到连续的邮路 | [21 组对照](05-valley-letters/compare.html) · [等比例移动](05-valley-letters/traverse.html) · [53 幅分镜](05-valley-letters/shots.html) |

## 一套画风，哪些东西要固定

每次先写两张清单。第一张记**换掉就认不出这个地方的东西**，例如穗町的斜路、米伦的双钟架。第二张记**换了地点仍要成立的关系**，例如门、栏杆和猫能不能互相当尺子。两张清单用不同的镜头检查。

| 观察层次 | 跨场景要保留的关系 | 可以改的量 | 怎么看出改错了 |
| --- | --- | --- | --- |
| 造型 | 大轮廓先读得清，檐口有厚度，柱脚接到地面 | 屋面坡度、层数、柱距、树种与冠幅 | 拉远只剩一团碎线，或转到背面露出空壳 |
| 比例 | 用门和台阶定尺度，用猫、扶手和窗台交叉检查 | 局部夸张、挑檐深度、窗高 | 猫从街上走到檐下，突然显得像匹小马 |
| 配色 | 冷色阴影有层次，少量暖色给出落脚点 | 木色、叶色、季节、路面固有色 | 最先看见整片发白的路，之后才找到门口的灯 |
| 渲染 | 区分材料本色、照明和自发光，保留定阶、网点和焦外层次 | 天光、灯强、泛光、色阶数、景深 | 灯亮却照不到台阶，或关掉虚化就看不清主体 |
| 取景 | 内容用参考机位，风格用同类机位，一轮 A/B 内锁住相机 | 透视与正交、画幅、焦面、俯角 | 只有一个精挑的角度成立，绕到屋后便迷路 |
| 运动 | 触地可信，地标固定，近远景有相应的视差 | 步频、风速、水流、相机速度 | 机械腿在走，路标却一直跟着它 |

这些关系给出检查方法。具体的数值随用途变化。例如庭院长屋的单侧出檐与墙深之比为 0.38 / 2.30 ≈ 0.165，穗町町屋为 0.54 / 3.80 ≈ 0.142。两者都能在窗前投下一道有厚度的阴影。[模型尺寸](../.agents/skills/lanting-art/references/direction.md) · [参数范围与步长](../.agents/skills/lanting-art/assets/profile.json)

## 五次研究、制作、对比与修改

### 01　暮色庭院 · 先收住灯光

从 [Niwa 官网](https://niwajima.space/)和 [noire 的暮色短片](https://x.com/noireservoir)观察台地、水帘、屋顶投影和亮窗。视频里的四个角度只交代了岛的一部分。补上背面的岩层、屋顶、水道和桥，转一圈再回到山门。

第一版的灯把整条屋檐连成了亮带。收小灯晕、移开挡瓦的树冠后，山门画面的高亮占比从 3.22% 回到 0.97%，参考约 0.92%。灯楼仍有 0.90%，参考仅 0.28%。机位和动画相位有偏差，这组读数只用于排查泛光铺得太宽的问题。[四机位的采样条件](01-niwa/README.md#对照后的修改)

### 02　风驿 · 两个问题，分开查

**看起来像另一款游戏。** 旧楼群压到与庭院相同的平均亮度，近景局部反差仍为 0.435，庭院为 0.330。于是固定岛岸、天光和机位，按 **V** 单换建筑。把前厅屋面骨架从约 43° 降到 25°，一扇窗的宽高比从 0.58 改到 1.66，再看檐口和纸窗。新版反差 0.379，仍有差距。钟亭和帆翼继续保留，远看还能认出这座移动邮局。[造型与分步对照](02-windpost/REVIEW.md)

**看起来像在跑步机上走。** 旧岛岸静止，脚下只有一条长 31.5 米的循环草带。把地形、木标和峰顶固定到世界坐标，改让邮局真的走过它们。按 **F** 把相机留在路边，再跟上去看一次。

[![同一路段，定机与跟拍各取第 0、4、8 秒，三角标记指向木标](02-windpost/passage.png)](02-windpost/grassland.mp4)

8 秒里走过 15.84 米。定机时，木标始终在横坐标 423.89 像素处，邮局中心从 225.36 移到 500.78。跟拍时，近处木标横移 284 像素，峰顶只移了约 18 像素。这个问题靠一张漂亮的静帧看不出来。[原始投影记录](02-windpost/tools/review/prairie.json)

### 03　穗町 · 同一条街要经得起两种镜头

<img width="49%" src="03-summer-crossing/tools/layout.svg" alt="原片构图的手绘示意，左侧树荫，中央三间店，右侧斜路和黄牌"> <img width="49%" src="03-summer-crossing/summer.png" alt="用三维场景重建的同方向田埂视角">

*左为位置示意，右为实机。参考来自 hachimi / @vantaxbt 的短片。两段参考视频和原始截帧均未收进仓库。*

先用田埂上的透视镜头看内容。中间的店最窄却最高，树荫压左，斜路通向右下角。黄牌中心从参考图的约 (67%, 58%) 落在实机的 (67%, 57%)。单幅画面看不到的背街、灌渠、水车、候车亭由我们推演。绕到背面，要能看出水从哪里来。

再换正交俯视，检查它与庭院是否像邻居。第一版稻田像重复纹理，第二版分田以后，新增的木道和两盏灯又把视线引到墙上。最后删掉它们，保留横向水闸。田边中央亮度中位数逐版为 **91.65 → 86.54 → 78.94**。庭院对应处是暗水，只有 63.52。继续压低会丢掉田野的开阔感，修改停在这里。[三轮取样](03-summer-crossing/README.md#同条件取样) · [原始记录](03-summer-crossing/style.json)

### 04　米伦 · 保住尺度，放开建筑

用 swisstopo 的地形、建筑和正射影像核对道路走向、屋脊和高差。留下教堂双钟架、旅馆和转弯的小路。俯视暴露出穿墙的支路，重接六段入户路，补四组台阶。放低镜头才发现路灯照不到地面，修正了透视反投影。近处移开遮挡花箱的冷杉，远处保留草坡。[研究来源与取舍](04-murren/README.md) · [几何检查](04-murren/research/geometry.txt)

| 量同一类物件或机位 | 暮色庭院 | 米伦 | 美术判断 |
| --- | ---: | ---: | --- |
| 猫躯干主块长度 ÷ 门高 | 0.383 | 0.389 | 延续同一套微缩比例 |
| 一层主窗高 ÷ 门高 | 0.73 | 0.56 | 让百叶与花箱有自己的位置 |
| 建筑近景边缘占比 | 4.96% | 5.10% | 近看都有可数的檐线和窗格 |
| 全景边缘占比 | 6.37% | 3.07% | 草坡需要留白，避免为追平数字而补树 |

### 05　山谷来信 · 让一个村子经得起从远处走近

村心可以复用上一章，山林换乘站则要独立成立。初稿只有轨道和站台，玩家很难看出下了吊厢要往哪里走。删去附房，沿着转弯处加有灯的连廊，把目光从邮袋引到下一班车。[初稿](05-valley-letters/docs/proofs/turn.png) → [改后](05-valley-letters/docs/studies/now-loggia.png) · [玩家视角复查](05-valley-letters/docs/validation.md)

另做一条没有剪辑的[俯瞰路线](05-valley-letters/docs/traverse.md)。全程固定米伦村心的正交比例，投影画面高 161 米，俯角 31°、方位角 43°，沿约 6.57 公里的三维路径走完八处地点。这样，剪辑可以藏起来的问题就暴露了。

<img width="49%" src="studies/arrival-before.png" alt="修正前第 4819 帧，左下角入画的是白墙"> <img width="49%" src="studies/arrival-after.png" alt="修正后同一帧，左下角已经是木屋">

*第 4819 帧，约 3 分 20.8 秒。看左下角刚入画的房子。* 旧版下一帧就从白墙跳成了木屋。原先以相机离村心的距离决定何时显示精细模型，画面边缘却已经看得见它。改用[相机可见范围](05-valley-letters/src/town/gruebi/index.js)判断，再沿原路拍完 5,184 帧。这个修正保留了整个长镜头的比例尺。

## 把一句「路太亮了」变成能重做的实验

固定各自的构建、随机序列、镜头、天光、3.25 秒时刻和 768 × 480 输出。A 用原值，B 只把路面固有色倍率 `roadValue` 从 1.00 降到 0.75，最后回到 A。三地用各自能看清路面的区域。下表每行都可以单独重放。

| 地点与机位 | 选区亮度中位数 A → B | 选区高亮占比 A → B | 还要看哪里 | 复查 |
| --- | ---: | ---: | --- | --- |
| 穗町 · street | 79.91 → 62.91 | 0.36% → 0.36% | 黄牌与纸窗还醒目吗 | [配方](../.agents/skills/lanting-art/examples/road.json) · [报告](../.agents/skills/lanting-art/examples/road.report.json) |
| 米伦 · lane | 190.40 → 132.88 | 95.82% → 9.14% | 猫脚下那块灯光还在吗 | [配方](04-murren/research/road/recipe.json) · [报告](04-murren/research/road/report.json) |
| 山谷 · street | 137.62 → 113.05 | 13.72% → 2.97% | 路面、墙面和窗光还能分开吗 | [配方](05-valley-letters/docs/checks/road.json) · [报告](05-valley-letters/docs/checks/road-study.json) |

<img width="49%" src="04-murren/research/road/A.png" alt="米伦路面倍率 1.00，猫旁边有灯下亮斑"> <img width="49%" src="04-murren/research/road/B.png" alt="倍率 0.75，灯下的亮斑也被压掉">

*米伦的 A 与 B。* B 确实压暗了路，也带走了灯下那块亮斑，发布版保留 A。穗町的高亮占比几乎没动。**同一个参数可以带到下一处，结论要在当地重做。** 如果意见针对发光范围，下一轮应固定路面，单试灯强或泛光。

换个例子，觉得「树太碎」时，先固定树冠轮廓，试减散叶。`leafDetail` 从 1 降到 0.38，庭院山林选区边缘从 15.56% 降到 14.27%，亮度中位数只从 80.35 变到 80.06。此时比较[原样](studies/leaf-niwa-A.png)和[减叶](studies/leaf-niwa-B.png)，更容易单独判断疏密。[配方](../.agents/skills/lanting-art/examples/leaf.json) · [报告](../.agents/skills/lanting-art/examples/leaf.report.json)

读数使用 0–255 的显示通道，亮度取 0.2126 R + 0.7152 G + 0.0722 B，高亮取 RGB 均值大于 155，边缘取相邻横向或纵向亮度差至少 24。同一行的 A 和 B 才是严格配对。画面内容、选区和焦外都会影响数值，不能把这几列加成一个「风格相似率」。

## 第六个场景怎么开始

1. **研究。** 复制[场景记录](../.agents/skills/lanting-art/assets/brief.json)，写下三个识别点、画外未知部分、一个玩家要看懂的动作。各选一张内容参照和一张系列参照。
2. **制作。** 从体块和路网起步。先走到背面、俯看全景，再加窗格、叶片、灯光和动画。涉及比例或接地的问题先改模型。
3. **对比验证。** 在[校样台](lab.html)锁住版本、机位和时刻，只改一项。框出目标区域，再指定一处不能被破坏的细节。看 A → B → A，换第二个角度。涉及运动时补定机、跟拍和连续录像。
4. **修改并记录。** 保留原配方和失败图。写下观察、为什么取舍、下次用哪个视角推翻它。这里的四份配方都标为 `pending`，发布版的取舍和用户投票分开记录。明确选择后才用 `next` 继承，跨场景用 `transfer` 点名要带走的参数。

庭院、穗町、米伦、山谷接入同一校样台。风驿有独立的步态和跟拍系统，用[专门的运动检查](02-windpost/tools/review/prairie.py)。米伦把稻高改成了草高，映射见 [art-scene.json](04-murren/art-scene.json)。[反馈与参数表](../.agents/skills/lanting-art/references/calibration.md) · [安装、接入和命令行手册](../.agents/skills/lanting-art/references/run.md)

在仓库根目录运行。第一条只需 Python 标准库，核对四对图、构建指纹、配方和网页读数。重新渲染需要按手册安装依赖和 Chromium。

```sh
python 13-lanting/check.py
S=.agents/skills/lanting-art/scripts/art.py
python "$S" --project 13-lanting/04-murren --project 13-lanting/05-valley-letters list
python "$S" --project 13-lanting/04-murren render 13-lanting/04-murren/research/road/recipe.json -o study-murren
python "$S" --project 13-lanting/04-murren --project 13-lanting/05-valley-letters studio -o studio.html
```

要一次复拍四组并逐张比对存档指纹，运行 `python 13-lanting/check.py --render replay`，输出目录须为新目录。

Linux 系统 Chromium 与 Mesa 可给复拍命令或 `art.py` 的 `render` 加 `--software`。本次在报告所列的 Chromium 与 llvmpipe 环境重跑四组，八张 PNG 都与存档指纹一致，四次恢复 A 也通过。换显卡或浏览器后，请在同一台设备上重拍两侧，先看变化方向，再核对局部差异。
