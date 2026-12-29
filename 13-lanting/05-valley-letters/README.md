# 岚汀 · 山谷来信

[![清晨的劳特布龙嫩。桥那边先看见钟楼，崖顶的水刚开始发亮。](preview.png)](index.html)

> 外婆，我把你画的那座桥找到了。站在第三根栏杆旁，能从钟楼和瀑布中间，看见那么小的一块雪。

[走进山谷](index.html)　·　[一镜上山](traverse.html)　·　[随信上山](index.html?film=1)　·　[53 幅可进入的分镜](shots.html)　·　[50 秒短片](preview.mp4)　·　[七封信和一张回信纸](letters.pdf)

这是一座可以从谷底一路看到山上的 3D 沙盒。莉娜在劳特布龙嫩寄出一封信。邮袋随吊厢上山，在树林间换乘黄色的小火车。等信送到米伦，街灯亮了，猫也出来了。

**第一次来**，用支持 WebGL 2 的桌面浏览器打开 `index.html`，点右上角的小喇叭，再点右下角「随信上山」。八幕旅程约 3 分 58 秒。拖动画面可以接手镜头，想去别处也可以直接选地点。使用系统的减弱动态效果设置时，场景起初会暂停。

**想一路俯瞰**，打开[一镜上山](traverse.html)。用米伦村心的比例，从谷底钟楼一路移动到村子，3 分 36 秒。按空格暂停，按住右键拖动能保持比例看四周。按 F 接着走，抵达后按 F 重看。[直接看录像](traverse.mp4) · [沿途看点与重拍方法](docs/traverse.md)

**想直接去某一帧**，打开[分镜册](shots.html)。点选画面可以转动相机，输入 0–5711 之间的帧号并按「定格」也能定位。进入后按屏幕比例重新构图。要复查原生画幅和光影，请用[重拍命令](docs/workflow.md#用帧号重建一个画面)。

**只想坐车**，点「搭乘」或按 T。吊厢上下行各约 4 分钟，列车往返两个方向单程各约 11 分钟。可以换座、转头、拖进度或加速。喜欢窗外哪一处，就选「留在这里」。也可以在外面等车，点车身上车。

**想改一处风景**，打开菜单中的「造景」或按 B。找一块空地试试山樱、冷杉、椴树、灌木、花丛、长椅、街灯和邮筒。选取新添的物件可以移动、转向和缩放，也能移除部分原有树木。工具栏支持撤销、重做、恢复和 JSON 存档。最多新增 96 件，移除 240 处。树木和路灯会随场景一起换季、入夜。

## 留几处给自己发现

| 按键 | 去哪里 | 可以试一试 |
| --- | --- | --- |
| 1 | [劳特布龙嫩](index.html?view=cover) | 在桥上看白瀑，夜里再回来认一认钟楼 |
| 2 | [谷底车站](index.html?view=lowerLift) | 在一号塔旁找吊厢下面的货架 |
| 3 | [山林换乘站](index.html?view=loggia) | 从露台看乘客与邮袋怎样分头换车 |
| 4 | [铁桥上游](index.html?view=base) | 认出清晨那条水，听小火车过桥 |
| 5 | [温特雷格](index.html?view=double&weather=bright&hour=17.45) | 在双线旁等两列车相遇，或点秋千坐下 |
| 6 | [高山牧道](index.html?view=heifer) | 放低镜头，看花丛里的牛犊回头 |
| 7 | [米伦车站](index.html?view=handover) | 在旅馆门口等那只黄色邮袋 |
| 8 | [米伦村心](index.html?view=alongside&hour=19.53) | 跟着花猫走到黄路标下，再抬头找雪山 |

八处共 43 个取景，初冬收起三处放牧特写。右上角的时间可以随地点走、固定或日夜流转。盛夏、金秋、初冬都能试晴、云海、山雨、雨霁和落雪。信件写的是七月的一天。

- [看吊厢穿出云海](index.html?ride=aerial&seat=platformHorizon&at=.798&hour=8.15&weather=fog)　·　[在雨里接近道岔](index.html?ride=mail&seat=drive&at=.407&hour=11.5&weather=rain)　·　[从米伦坐回杉林](index.html?ride=local&seat=wideSill&at=.18&hour=17.7&season=leaves)　·　[从上站下山](index.html?ride=down&seat=glass&at=.21&hour=18)
- [夏夜的灯](index.html?view=street&hour=19.2&season=grass&pause=1)　·　[同一条街的初雪](index.html?view=street&hour=19.2&season=winter&weather=flurry&pause=1)

![云海中的上站，站台和近处树梢仍然清晰](docs/studies/sky-at-tower-fog.png)

## 操作

| 动作 | 鼠标、触屏或键盘 |
| --- | --- |
| 环绕、缩放、平移 | 拖动、滚轮、右键拖动。触屏用单指转动、双指缩放和平移 |
| 靠近、原地环看、俯瞰 | 双击或连点两下。L 切换环看，V 切换投影，O 自动环绕 |
| 移动 | WASD 前后左右，E / Q 升降，方向键转动，＋ / − 缩放 |
| 探索 | M 打开沿途地点，方括号切同一处的取景，R 重置视角，0 回桥上 |
| 旅程 | F 随信上山，C 信笺，T 搭乘，N 环境声，空格暂停或继续 |
| 留影和造景 | P 留影，B 造景，Ctrl + Z 撤销，Ctrl + Shift + Z 重做 |
| 隐藏和帮助 | H 收起，轻点或 Esc 恢复，问号键打开说明 |

留影时可以调焦点和景深，点铅笔写一句话，保存带邮戳的明信片或无字 PNG。「收藏的机位」可记住最多 24 处风景，包括列车座位、取景、里程和光线。回到收藏画面时，原来布置的物件以当前造景为准。正文只写在导出的明信片里。

声音初始关闭，开启后有钟声、车轮、风雨和动物声。保存依赖浏览器允许的本地存储。无痕窗口、文件改名或更换浏览器都可能读不到以前的收藏。珍惜的造景请另存 JSON，照片请下载到设备。游戏无需登录或联网。

## 画面怎样定下来

[21 组美术对照](compare.html)　·　[三地美术校样台](lab.html)　·　[验证与修改](docs/validation.md)　·　[前期设计](docs/design.md)　·　[勘景与来源](docs/sources.md)

从实景里留下峡谷的开口、坡的高低、两次换乘和水的流向。沿线合并了零碎的房屋，把车窗前的杉林留出几道缺口。列车和吊厢在同一座山谷里走，远山、房屋和树都能从另一面再看。班次、人物、钟声、气象和信件服务于故事，不能据此导航或安排行程。

想判断和《岚汀》是不是同一套美术，先看[木屋](compare.html#house)和[门阶灯光](compare.html#light)，再看新建的[林间长廊](compare.html#roof)和[会车站](compare.html#cross)。可以在校样台读入[草甸穗高](docs/checks/meadowHeight.json)或[路面明度](docs/checks/roadValue.json)配方，拖动分界线判断，然后保存自己的选择。

## 带走与再制作

- 游戏 `index.html`、分镜册 `shots.html` 和校样台 `lab.html` 均可单独复制。仓库中的对照册 `compare.html` 需要同级的 `docs`。信笺 [letters.pdf](letters.pdf) 共八页 A5，沿虚线对折。电脑如果不能运行 WebGL 2，可看 [preview.mp4](preview.mp4)。
- [制作手册](docs/workflow.md)包含离线构建、测试、重拍、合成、校样和迁移步骤。包含 [Blender 工坊](assets/rolling.blend)、[glTF 模型](assets/rolling.glb)、[车辆说明](tools/vehicles/README.md)。完整影片单独提供，逐帧源文件可用工程生成。
- 测试平台为 Linux 桌面 Chromium 与 Mesa 软件渲染，触屏用浏览器模拟。优先在开启硬件加速的桌面浏览器体验。低性能设备可在菜单把画质调为「轻盈」。任意自由机位可以绕进草丛、建筑或山体，按 R 回到当前取景。

[地理数据、许可和必要声明](docs/sources.md)　·　© swisstopo　·　© OpenStreetMap contributors　·　Copernicus DEM
