# 米伦 · Mürren

[进入 3D 村心](index.html) · [18 秒短片](murren.mp4) · [八组滑动对照](compare.html) · [三地美术校样台](lab.html) · [实验记录](research/brief.json)

![从小路看向米伦教堂和少女峰](preview.png)

按 **1** 站在旅馆与教堂之间看雪峰，**2** 俯视村心，**3** 到教堂门廊，**4** 看 Hotel Jungfrau，**5** 看木屋，**6** 找路标下的猫，**0** 拉远。拖拽旋转，滚轮或双指缩放，右键或双指平移。双击建筑对焦，D 切换白天和黄昏，H 隐藏工具，Esc 恢复。光影面板可调风、泉水、景深和渲染分辨率。造景支持添加、移除和撤销，浏览器允许本地存储时会记住修改。

单文件无需联网，可直接在支持 WebGL 2 的浏览器中打开。三维场景全部由程序生成。照片用于对照和选取造型，航拍影像只在对照页出现。动态短片逐帧渲染同一套三维场景，1280 × 720、20 帧每秒，无音轨。

## 为什么选这一个路口

米伦的特色一半在眼前，一半在山谷另一边。小教堂的石墙上方只有细窄的双钟架，Hotel Jungfrau 的木立面有一整排彩旗。村里的路一边上坡，一边从两栋楼之间折出去。向东看，近处是树和屋顶，远处是伯尔尼阿尔卑斯山。这样只取一小段村子也能同时检验空间、当地建筑和远山。

从玩家视角，我会把米伦和《岚汀》放在同一款游戏的不同地区。门前的灯、木格窗、猫的相对大小和草坡上变化的影子维持了联系。近看能发现瑞士木屋的双层阳台、百叶窗和花箱。拉远以后米伦比岚汀疏朗，低视角里的山崖也比原来的水乡写实。这两处是迁移后最明显的差异。

![俯视时的教堂、旅馆和木屋](village.png)

## 复原范围和证据

取瑞士 LV95 的 E 2635014、N 1156764 为水平原点，海拔 1651 米为高度基准。场景 +X 向东，+Z 向南，+Y 向上。一个世界单位对应 3.5 米，高度换算为 `2 + (海拔 − 1651) / 3.5`。街区外框约 166 × 152 米，切成可旋转的地形模型。西侧与北侧较高，东南侧落向山谷。

| 资料 | 参与制作的部分 | 保留的取舍 |
| --- | --- | --- |
| [swissALTI3D](https://www.swisstopo.admin.ch/en/height-model-swissalti3d)，2025 | 取 100 × 100 个 2 米栅格高程，三角插值地面，树、门阶和路面共用高度函数 | 平滑小尺度噪声，宅基附近有限整平 |
| [swissBUILDINGS3D 3.0](https://www.swisstopo.admin.ch/en/landscape-model-swissbuildings3d-3-0-beta)，2021，1248-22 | 读取 CityGML，取投影中心和顶高，建教堂、旅馆和 16 栋山居及附属房屋 | 宽深和主脊方向从平面判读，组合屋面适当合并。尖塔和风标作独立装饰 |
| [SWISSIMAGE](https://www.swisstopo.admin.ch/en/orthoimage-swissimage)，2024 | 对照正射影像里的屋面方向、树丛、道路及庭院 | 不逐株拟合树位，不还原裁切后的外围房屋与运动场 |
| [OpenStreetMap](https://www.openstreetmap.org/way/244609250) | 简化主路与步道的折点，参考相邻的 [街道](https://www.openstreetmap.org/way/439070800) 与 [步道](https://www.openstreetmap.org/way/348698166) | 支路末端和门阶按新模型对齐，宽度、铺装、灯和栏杆是美术选择 |
| [Copernicus DEM GLO-30](https://doi.org/10.5270/ESA-c5d3d65) | 两块地表栅格，815 个方向，每条剖面 60 点。完整 360° 地形，透视镜头显示 | 水平距离在 330 米至 22 公里之间按对数压缩，高差同步压缩。雪线、岩色、云层和树线为程序着色 |

远景地形围绕观测位置保持方向，近景可自由绕行。观察点在东经 7.89527°、北纬 46.56124° 附近。艾格峰、僧侣峰和少女峰方向的采样天际线仰角约为 14.90°、17.32°、23.35°。少女峰方向会先看到前方山肩。详见[远景生成方法与许可](tools/alps/README.md)。正交镜头单独展示村庄切片。两种镜头中的街区共用同一份几何。自由相机没有行人碰撞，过度推近时可能穿过树冠或屋顶。

### 立面和轮廓的参考

- [米伦旅游局](https://muerren.swiss/en/)和[当地住宿实景](https://muerren.swiss/en/destination/accommodation.html)用于判断木板分层、深檐、栏板、百叶窗和红色花箱。[高空照片](https://commons.wikimedia.org/wiki/File:1_M%C3%BCrren_2022.jpg)用于理解梯田与山谷的位置。
- [教堂资料](https://kirchenvisite.ch/kirche/188-muerren-kirche-muerren)、[教堂侧面](https://commons.wikimedia.org/wiki/File:Reformed_Church_Murren.jpg)和[另一方向的实景](https://commons.wikimedia.org/wiki/File:M%C3%BCrren_Anglikanische_Kirche.jpg)用于拆分石砌墙、木山墙、尖拱窗、双钟与风标。[历史资料](https://stpeters.ch/history-of-english-churches-in-switzerland-murren/)解释了建筑里的英国教会传统。
- [Hotel Jungfrau 官方网站](https://hoteljungfrau.ch/)、[旅馆夏季立面](https://hoteljungfrau.ch/wp-content/uploads/2021/04/hoteljungfrau_sommer.jpg)与[徒步路标](https://hoteljungfrau.ch/wp-content/uploads/2021/02/wegweiser-500x333.jpg)用于核对屋顶小尖塔、木板、拱廊与斜旗杆。立面和旗面图案经过简化。旅馆主体采用测绘顶高，小尖塔高度由照片估算。
- 不同年份的数据会有差异。立面、路标、树木、泉槽、猫和街灯的样式或位置包含推断。全景边界是模型切口。此作只用于美术研究和互动浏览。

### 如何配准

对照页的航拍与三维俯视取相同的北向和边界。由两块 SWISSIMAGE DOP10 影像切出 E 2634914 至 2635114、N 1156664 至 1156854 的区域，输出 800 × 760。正交相机取 `[0,2,5/3.5,0,89.999,190/3.5,0,0]`，关掉景深，天光设为 0.93。按“滑动”拖过旅馆屋脊、教堂、木屋和岔路可检查配准。可通过 GDAL 复查底稿，两个文件名分别使用 2634 和 2635。

```sh
gdalbuildvrt ortho.vrt swissimage-dop10_2024_263{4,5}-1156_0.1_2056.tif
gdal_translate -projwin 2634914 1156854 2635114 1156664 -outsize 800 760 -r bilinear ortho.vrt Gruebi.png
```

[西瓦片](https://data.geo.admin.ch/ch.swisstopo.swissimage-dop10/swissimage-dop10_2024_2634-1156/swissimage-dop10_2024_2634-1156_0.1_2056.tif) · [东瓦片](https://data.geo.admin.ch/ch.swisstopo.swissimage-dop10/swissimage-dop10_2024_2635-1156/swissimage-dop10_2024_2635-1156_0.1_2056.tif)

## 研究、制作、对比、修改

1. 初版的屋顶大体在正确位置。俯视发现几段支路插进住宅，部分门口有高坎。重接六段入户支路，补四组台阶，移动挡路的树和灯。按实际输出几何重新计算屋顶后，从山居的山墙高度中扣去约 0.35 米的脊瓦厚度。
2. 透视与正交互查发现，路灯在俯视时正常，低机位却没有形成照明。修正反投影的齐次坐标除法，山体纹理改为相对地形本身取样，降低远景光晕，找回雪坡明暗与岩层。把泉槽从道路和构图前景移到路边，分开照明、路标与旗面。
3. 近看时冷杉挡住了木屋的花箱，旅馆下层偏空。移开冷杉，让灯引向门阶，补拱廊内的座位、桌子和花器。草花集中在栏边和小路旁。短片再改开场轨迹，避开泉柱。手机竖屏把镜头中心移到钟架和旗帜之间。
4. [几何复核](research/geometry.txt)按 0.2 米网格估计主体投影质心，和用于建模的同一版 CityGML 比较。教堂中心偏移约 0.13 米、旅馆 0.83 米，其余 16 栋不超过 0.09 米。排除风标、小尖塔、烟囱等细部后，教堂屋顶差约 0.00 米，旅馆约 +0.16 米。这里测的是从输入数据到生成模型的偏移，无法证明实地测量精度。另有 2,798 个路面采样点、177 个可编辑点位和动态网格检查。

## 把风格变成可复核的选择

| 比较项 | 岚汀 | 米伦 | 如何解读 |
| --- | ---: | ---: | --- |
| 猫躯干主块长度 ÷ 正门高度 | 0.383 | 0.389 | 水边长屋与 2 号山居使用同一只猫作标尺。为保持微缩感，猫做了夸张 |
| 一层主窗高 ÷ 正门高 | 0.73 | 0.56 | 保留当地较小的窗，给百叶与花箱留位置 |
| 建筑近景边缘占比 | 4.96% | 5.10% | 檐口、窗格、栏杆构成相近的细节密度 |
| 全景边缘占比 | 6.37% | 3.07% | 米伦草坡有更大片的留白 |
| 全景亮度中位数 | 90.6 | 92.1 | 暮色下整体明度接近，材质和灯光仍需看局部 |

模型比例来自两地的 `life.js` 和对应建筑生成器。岚汀取 0.445 / 1.163，米伦取 0.445 × 0.6 / (0.804 × (6.33 / 3.5 − 0.099) / 2)。场景对照使用 768 × 480 原始帧、3.25 秒、天光 0.51、风力 0.98 和景深 0.72，比较相同类别的取景。亮度按 0.2126 R + 0.7152 G + 0.0722 B 计算。边缘占比统计相邻水平与竖直像素亮度差至少 24 的比例，受虚化、构图、纹理和材质影响。[测量记录](research/measurements.json)

### Skill 的复现边界

从 `suimachi` 模板起步，重建地形、建筑和道具。复用材质流程、时间与相机接口、随机序列约定和 A/B 工具。米伦用 `art-scene.json` 将稻株高度改为 `meadowHeight`，水流控制改为泉水语义，保留原有参数范围。原来的两地仍可读取旧配方。

- **路面实验**　[配方](research/road/recipe.json) · [报告](research/road/report.json)。只把路面固有色倍率从 1 降到 0.75，路标左下方取样的亮度中位数从 190.4 降到 132.9。换到雪峰机位，路面选区从 155.7 降到 120.0。B 把灯下的亮斑压掉太多，发布版保留 A。
- **草甸实验**　[配方](research/grass/recipe.json) · [报告](research/grass/report.json)。只把高度从 1 降至 0.66。栅栏边 7,888 个像素里有 3,347 个改变。两组实验共用的窗格保护区有 21,988 个像素，均未改变。保留 A 让花穗从栏杆下露出来。两项建议都未写成用户偏好。
- **复测**　同一软件渲染环境里，每组都做 A → B → A，再从解压的独立 Skill、工程源文件和缓存的瑞士测绘数据重新构建。生成的地形模块、HTML、两组 A/B 的 PNG 和配方报告逐字节一致。可逐项查看[两次运行的文件摘要](research/replay.json)。跨设备、驱动或浏览器版本建议比较图像差异。[16 项参数回归](research/controls.json)单独检查控件是否影响画面、复位是否恢复原始像素。
- 这些结果验证了建模步骤、参数与校样方式可复用。选择哪段村子、哪些屋面需要单独制作、哪里必须给视线让路，仍要根据当地资料与画面判断。

## 运行和复测

运行时只需 `index.html`。校样台和对照页也分别是可独立打开的单文件。开发时使用 Node.js 22.12 以上，测试环境为 24.22.3。安装依赖后，构建与几何检查均不下载地图。

```sh
npm ci
npm run build
npm test
```

以下命令在解压后的 `04-murren` 目录运行。仓库中将 `../lanting-art` 换成 `../../.agents/skills/lanting-art`。图像验证使用 Python、NumPy、Pillow、Playwright 和 Chromium。录制另需 FFmpeg 与 drawtext。Linux 可安装系统 Chromium 和 Mesa 后加 `--software` 使用与报告一致的方式。

```sh
python -m pip install numpy Pillow playwright
python -m playwright install chromium
S=../lanting-art/scripts/art.py
python "$S" --project . studio -o lab-local.html
python "$S" --project . render research/road/recipe.json -o run-road
python "$S" --project . render research/grass/recipe.json -o run-grass
python tools/verify.py -o controls-local.json
python tools/film.py --stills
python tools/film.py --fps 20
```

需要重新从公开数据提取地形时，可安装 `rasterio shapely pyproj numpy` 后运行 `python tools/survey.py --cache .cache` 和 `python tools/alps/generate.py --cache .cache`。提取脚本里有直接下载地址。不同版本的地理计算库可能有微小偏差。更新源数据后先重新构建，再为新版本创建配方。

## 署名与许可

瑞士高程、建筑与对照页正射影像 ©swisstopo，见[开放数据使用条款](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices)。路网参考 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，改编线数据 [tools/paths.json](tools/paths.json) 按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。文件中每行数组首项为宽度，其余为局部坐标的米制 X、Z 点。Three.js 的许可见 [THREE.LICENSE](THREE.LICENSE)。

produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.

[远景数据来源及后续传播义务](tools/alps/README.md)
