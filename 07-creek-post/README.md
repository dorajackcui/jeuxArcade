# 溪畔邮局

## [放学以后 · 从邮局到废校](trail.html)

和猫邮差一起沿路向右，过桥去教室找一只红纸鹤。木桥可以直接步行通过，桥北还有三块能落脚的溪石。掉进水里会回到出发的那侧河岸。

- 用方向键或 WASD 移动，按空格跳跃。手机左手推摇杆，右手点「跳」。按 M 切换音效，R 重新出发。
- 对准木箱，按住向上并起跳。落在箱顶后再跳一次，就能从窗户进入教室。也可走到右边的灯下，往上走进侧门。
- 靠近纸鹤会自动拾取。走到红色门垫离开教室，沿原路往左回邮局。本段只在本次游玩中记录进度。

[场景](trail-world.js)复用邮局模型、蓝鸟、树木和开源教具。[移动与碰撞](trail-physics.js)把每一帧拆成不超过 1/120 秒的短步，计算高度、滑墙和落脚。离开边缘后有 0.105 秒可补跳，落地前 0.15 秒内的跳跃输入会保留到脚着地。无空中二连跳。[室外渲染](trail-scroll.js)保留正交相机的颜色和深度，移动时复用静景，溪水、小猫、蓝鸟和落地尘土实时绘制。进教室时切换到室内机位，沿用[废校上色实验](REUSE.md)的窗光、墨线和材质。

用安装了 Playwright 和 Chromium 的环境运行 `python3 check_trail.py` 可测试两条路线、拿纸鹤、返回、触屏和落水。运行 `python3 check_trail.py post-to-school.html` 可以测试打包后的文件。

## 邮局漫游

[草丛近景](index.html?view=cover) · [晴昼](index.html) · [黄昏特写](index.html?time=dusk&view=portrait) · [雨夜](index.html?time=night)

[![草丛近景，猫邮差和落在红信箱上的蓝鸟](cover.webp)](index.html?view=cover)

这是一个可漫游的 Three.js 美术原型，范围到邮局门前的小路和溪岸。沿路走到红邮筒前，蓝鸟会绕着你飞一圈。邮局内部没有开放，也没有任务或计分。

直接打开本目录的 `index.html` 即可。使用支持 WebGL 2 的浏览器，字体、脚本和场景都在本地。没有 WebGL 2 时会显示晴昼静帧。

## 异地投递

| [黄墙后室 · Backrooms](studies.html?scene=backrooms) | [工业废墟 · 七号铸造车间](studies.html?scene=foundry) |
| --- | --- |
| [![黄墙之间，猫邮差身旁掉着一封信，墙上垂着红色听筒](backrooms.webp)](studies.html?scene=backrooms) | [![猫邮差走到斜射的日光下，身后是废弃的车间和生锈的手轮](foundry.webp)](studies.html?scene=foundry) |
| [![俯视后室的多条岔路和红电话](backrooms-overhead.webp)](studies.html?scene=backrooms&view=overhead) | [![俯视铸造车间的断栏杆、阀门和积水](foundry-overhead.webp)](studies.html?scene=foundry&view=overhead) |

点图打开固定机位的实时画面，无需操作。上排是 51° 视野的低机位透视，下排是 37° 斜俯视正交镜头。两处沿用同一个[猫邮差模型](courier.js)、320 × 240 底图和[纸纹滤镜](paint.js)。[场景入口](studies.js)默认进入后室。没有 WebGL 2 时会显示对应的静帧。

俯视版通过拉远镜头缩小猫的画面占比。对照[后室俯视](studies.html?scene=backrooms&view=overhead)、[车间俯视](studies.html?scene=foundry&view=overhead)和[不同机位的测试记录](FRAMING.md)，可以看到哪些前景会遮住信封或积水。

- [后室](backrooms.js)里，黄墙、旧地毯和雨衣颜色接近。墙纸的叶纹往远处淡出，墙脚积灰，顶灯偶尔轻闪。暗廊衬出耳朵，听筒和信封上的红蜡印呼应围巾。
- [车间](foundry.js)里，冷青色钢架衬出锈红的手轮。沿视线采样太阳深度图，在屋顶缺口下画出光束。梯子、断墙和外露钢筋投下静态阴影，浮尘与积水的高光随时间变化。

## 放学以后 · 旧校舍

[![小猫在教室的窗光里发现一只红纸鹤，身后黑板上写着「またね」](school.webp)](studies.html?scene=school)

[打开废校教室](studies.html?scene=school)。固定机位，猫邮差会低头看纸鹤。窗帘的上边固定在窗框，只有下摆和褶皱随风摆动。[教室的着色器](school.js)沿太阳方向计算窗格和桌椅的遮挡，再让灰尘在这片光里浮动。黑板上的字用曲线手写，不需要系统字体。

雨夜街角和白天小屋两张参考图中，主角从帽顶到鞋底约占画高的三分之一。废校版保留 35° 水平转角和 37° 俯角，将猫的模型放大到原来的 1.26 倍，垂直取景范围从 9.18 缩到 7.35。以 320 × 240 底图测量，猫在 0.55 秒时高 84 像素，低头时约 80 像素。为了让眼睛、鞋子和脚边的纸鹤同时读得清，画面裁去了右墙的时钟。

### 开源模型与着色器复用

[五版同机位对照](school-compare.html) · [实时成片](studies.html?scene=school&art=reuse) · [调研、授权与实测数据](REUSE.md)

手制版保留原来的课桌椅。其余四版使用 Kenney 两套 CC0 资产，把 8 个模型摆成 17 件道具。按 2 看模型原色，按 3 和 4 比较 Three.js 官方像素通道和项目墨线，按 5 看加入柔光和少量网点后的效果。成片上按住画面可以临时查看模型原色。

[![开源木桌的桌面接住斜射的窗光，右后方有一台旧收音机](school-reuse.webp)](school-compare.html)

## 七号铸造车间 · 七版对照

[打开对照页](foundry-compare.html) · [天窗版 3D](studies.html?scene=foundry&view=overhead&art=skylight) · [简笔版 3D](studies.html?scene=foundry&view=overhead&art=simple) · [综合版 3D](studies.html?scene=foundry&view=overhead&art=combined) · [原版](studies.html?scene=foundry&view=overhead)

默认打开天窗版，按住画面看简笔版，松开恢复。按 1–7 或点击下方按钮切换定帧。简笔版按住看综合版，其余版本按住看原版。点击「播放 3D」可以看猫眨眼、摆尾和水面反光。切换版本时回到同一个动画时刻。独立的 3D 页面不显示工具栏。

| [简笔](studies.html?scene=foundry&view=overhead&art=simple) | [天窗](studies.html?scene=foundry&view=overhead&art=skylight) |
| --- | --- |
| ![简笔版的红手轮、暖光里的猫和七号断柱](foundry-overhead-simple.webp) | ![天窗版的斜光落在猫、水洼和断柱边的草上](foundry-overhead-skylight.webp) |

| [造型](studies.html?scene=foundry&view=overhead&art=form) | [配色与光影](studies.html?scene=foundry&view=overhead&art=light) |
| --- | --- |
| ![弯曲栏杆、粗手轮和压力表](foundry-overhead-form.webp) | ![暖光穿过暗紫色厂房](foundry-overhead-light.webp) |
| [材质笔触](studies.html?scene=foundry&view=overhead&art=brush) | [综合](studies.html?scene=foundry&view=overhead&art=combined) |
| ![铁管的掉漆与混凝土上的擦痕](foundry-overhead-brush.webp) | ![暖光中的猫、积水与倾斜的七号牌](foundry-overhead-combined.webp) |

七张定帧共用 35° 水平转角、37° 俯角、9.18 个场景单位的垂直取景范围和 320 × 240 底图，采样时刻为 0.55 秒。造型、配色与光影、材质笔触三项实验都从原版开始。场景内的材质与几何体在浏览器中生成，定帧只用于快速切换及 WebGL 2 不可用时的回退。

- [造型](foundry-form.js)重做了蒸汽管截面、歪斜的五辐手轮和压力表，把原先平贴柱面的数字放到一块斜挂的金属牌上。断栏弯向缺口，钢筋各自翘曲。沿用原来的材质和太阳，阴影会随几何体改变。
- [配色与光影](foundry-art.js)给水泥、钢铁、铁锈和叶片各选三档颜色。把屋顶缺口的暖光收在猫和水洼一带，远处用紫褐色压低明度。角色的受光在 [paint.js](paint.js) 中单独处理。
- [材质笔触](foundry-art.js)用有方向的短笔触替换部分均匀斑点。水泥斜擦、锈铁竖刮、积水横扫。笔触由表面位置生成，只有水面的笔触随时间位移。
- [综合版](foundry.js)同时采用三项处理。水面笔触保留单项版的 35%，地面按与猫的距离从 29% 过渡到约 65%，让帽檐和轮廓附近留出整块亮色。
- [简笔版](foundry-simple.js)沿用综合版的构图，把手轮画成带三个孔的歪圆，把「07」直接刷在断柱上。去掉压力表、碎石、电缆和浮尘，每件物体只分两三档明暗。地面的光合成一整片，水洼只留一道反光。
- [天窗版](foundry-simple.js)保留简笔版的轮廓与角色尺寸。屋顶缺口把暖光切成一宽一窄两道，断柱和管道局部露出锈色与水渍。只有柱肩和地缝长出绿叶。

## 第二版美术对照

![左列为第一版，右列为第二版，上排晴昼，下排雨夜](comparison.webp)

左右两列用同一个机位拍摄。左列为第一版，右列为第二版。上排看晴昼的墙和草地，下排看雨夜的脸和路面。

| 画面 | 上色与造型 | 观察细节 |
| --- | --- | --- |
| [草丛近景](cover.webp) | 青绿色天空、云团和高草衬托浅赭色邮差帽 | 帽顶的线脚沿曲面排列，眼白只留一弯，草叶朝光的一侧留浅黄 |
| [晴昼](preview.webp) | 大块朱红屋面、奶黄色墙面与黄绿草坡 | 暗窗和电线勾出建筑结构，草叶顺风成片倾斜，近处投影偏橄榄绿 |
| [雨夜](night.webp) | 背景收进蓝黑与暗酒红，窗光减弱，路面只留一块琥珀色 | 帽子和肩头有单独的高光，灯下的雨丝会变暖 |

默认横向 4∶3 画面先按 320 × 240 像素绘制。描边时比较同一方向上相邻三点的深度，扣掉连续斜面的坡度，避免屋顶被当成轮廓整片涂黑。角色轮廓还会向内吃进少许墨色。最后放大到显示尺寸，保留像素中心的平涂，只在边缘做轻微扩散和色版偏移。

[草丛近景](index.html?view=cover) 是独立的平视镜头，共用猫邮差模型和实时着色器。这里没有操作界面。场景漫游和调色在[邮局正门](index.html)。

## 操作

| 想做什么 | 鼠标或触屏 | 键盘 |
| --- | --- | --- |
| 走动 | 点地面 | WASD 或方向键 |
| 调整镜头 | 拖动旋转和俯仰，滚轮或双指缩放 | C 切换特写，R 回到初始位置 |
| 和蓝鸟打招呼 | 点猫或红邮筒 | 空格 |
| 换时段 | 右上角太阳、落日、月亮 | 1、2、3 |
| 调滤镜 | 右上角调色盘 | F 开关，Esc 收起 |
| 保存当前场景的 PNG，不含界面 | 右下角相机 | P |

## 怎样对比画面

![原彩、旧相纸、蓝晒、铅笔四个滤镜的画面对照](filters.webp)

四格依次是原彩、旧相纸、蓝晒、铅笔。旧相纸压低饱和度，给高光加暖色。蓝晒用深蓝、青绿和浅黄重新映射亮度。铅笔让暗部多一层反向排线。四种滤镜可以和三种时段任意组合。

- **看轮廓**　按 C 看帽檐、耳朵和尾巴。把墨线浓度拉到零，再慢慢提高。留意衣摆和挎包相交的位置。
- **看材质**　晴昼时把纸张颗粒和明暗分层分别拉到零，对比墙面、树冠和黄雨衣。改变像素大小会重新分配渲染缓冲区，数值越大，画面越粗。
- **看夜景**　按 3，走出路灯光圈再折返。窗户自发光，角色会接到一层暖色补光。雨丝属于屏幕效果，转动镜头时依然斜向下落。

## 实现

- [shapes.js](shapes.js) 和 [post.js](post.js) 把拱门、窗框、屋檐、招牌、邮筒等做成几何体。静止零件合并绘制。顶点保存基础色、各自的描边强度和材质编号。
- [cover.js](cover.js) 单独布置近景的平视相机、信箱和高草。每根草叶分成三个色面，弯曲时能看到亮边和暗面交错。
- [courier.js](courier.js) 以旋转曲面做雨衣，曲线做背带和尾巴。头、眼、手、脚各有独立转轴。头稍微抬起，俯拍时仍然看得见眼睛。[motion.js](motion.js) 负责蓝鸟起飞、拍翼和花粉漂动。
- [meadow.js](meadow.js) 用固定随机种子布置野花与草叶。地表贴图的红通道记录小路，绿通道记录接触阴影。顶点着色器按草叶高度分配风力。
- [paint.js](paint.js) 先从太阳方向绘制静态深度贴图，再用正交相机生成分层色彩和场景深度。镜头停下时复用静景的颜色与深度，动态物件仍参与深度测试。角色脚下另算随位置更新的软影。最后比较相邻像素深度，在轮廓外沿加墨线，叠加纸纹、抖动、灯晕和滤镜。
- [main.js](main.js) 处理走动、镜头、调色与照片。受场景范围限制，镜头有水平和俯仰边界。靠近人物视线的遮挡物会用点阵淡出。

## 依赖与打包

试玩不需要安装工具。想把字体、脚本、许可证和备用画面放进单个 HTML，可以在本目录运行以下命令。输出使用新文件名。

```sh
python3 pack.py post-to-school.html trail
python3 pack.py creek-post.html
python3 pack.py creek-backrooms.html backrooms
python3 pack.py school.html school
python3 pack.py school-live.html school-reuse
python3 pack.py school-lab.html school-compare
python3 pack.py creek-foundry.html foundry
python3 pack.py creek-backrooms-overhead.html backrooms-overhead
python3 pack.py creek-foundry-overhead.html foundry-overhead
python3 pack.py foundry-offline.html foundry-compare
python3 pack.py foundry-combined.html foundry-overhead-combined
python3 pack.py foundry-simple.html foundry-overhead-simple
python3 pack.py foundry-skylight.html foundry-overhead-skylight
```

[Three.js r180](https://threejs.org/) 包含 RoundedBoxGeometry、BufferGeometryUtils、GLTFLoader 和 RenderPixelatedPass，按 [MIT 许可证](vendor/three.LICENSE) 分发。需要重建经典脚本版时可在本目录运行以下命令。

```sh
npm install --no-save --package-lock=false three@0.180.0 esbuild@0.25.12
node_modules/.bin/esbuild vendor/three-entry.mjs --bundle --minify --format=iife --global-name=THREE --outfile=vendor/three.min.js
```

[缝合像素字体](https://github.com/TakWolf/fusion-pixel-font) 取自 `@fontsource/fusion-pixel-12px-proportional-sc` 5.3.1 的 WOFF2 文件，按 [SIL OFL 1.1](vendor/fusion-pixel.LICENSE) 分发。图标在 HTML 内用 SVG 绘制。预览图和滤镜对照取自浏览器实拍。

### 在 Game Art Studio 中查看资产

游戏目录保留了源码、运行素材和美术对照图。录屏、工作截图和导出的资源包单独存放。如果已安装 [Game Art Studio](https://github.com/dorajackcui/game-art-studio) 的开发依赖，可以在 Studio 仓库根目录运行以下命令，生成可导入的资源包。第一个路径请按本机的仓库位置填写。

```sh
node --import tsx apps/cli/scripts/creek.mjs ../jeuxArcade/07-creek-post creek-post.studio.zip
```
