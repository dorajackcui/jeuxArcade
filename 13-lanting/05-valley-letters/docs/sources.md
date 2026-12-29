# 勘景与来源

## 先认得地方，再决定留下什么

决定空间关系时，我沿着白吕奇讷河看向谷底南面，又把视线放到铁路上回望。钟楼和瀑布、上山与下山的车、低处的溪和高处的桥，分别是一对能认出来的东西。故事需要这些相互关系，建筑总量和道路长度只在它们有助于方向感时才重要。

| 资料 | 读到了什么 | 画面里怎样处理 |
| --- | --- | --- |
| [劳特布龙嫩旅游局](https://lauterbrunnen.swiss/en/) · [村口视角](https://commons.wikimedia.org/wiki/File:1_lauterbrunnen_valley_2012b.jpg) · [Staubbachfall](https://www.jungfrau.ch/de-ch/lauterbrunnen/staubbachfall/) | 夹着一小段天空的两壁、白色长教堂和背后的水雾 | 降低桥头的视线。把路灯放在近处，钟尖移出雪亮的背景。放大瀑布在崖壁上的明暗差 |
| [BLM 运营方与车辆资料](https://www.jungfrau.ch/de-ch/unternehmen/jungfraubahnen/jungfraubahn-holding-ag/bergbahn-lauterbrunnen-muerren-ag/) · [劳特布龙嫩站](https://www.jungfrau.ch/de-ch/anreise-bahnhoefe-parking/bahnhof-lauterbrunnen/) | 形制、运输方式、两站隔街、单厢往返、客厢下挂货物 | 手工搭绳轮和站台，把悬挂、轮轴等接触关系留给运动测试。客流、货物外观、节奏与班次按故事改写。见[车辆工坊](../tools/vehicles/README.md) |
| [Grütschalp 餐厅](https://www.jungfrau.ch/en-gb/winteregg-muerren/bistro-gruetschalp/) · [Winteregg](https://www.jungfrau.ch/en-gb/winteregg-muerren/) · [观景秋千](https://www.jungfrau.ch/en-gb/winteregg-muerren/panorama-swing-winteregg-muerren/) | 陡坡上的露台、通道和双线，林间能认出的几处开口 | 删掉许多服务设施。把转角做成连续的亮窗，在两辆车之间留一道可辨的暗缝。让秋千带人看见花草和雪峰 |
| [米伦站](https://www.jungfrau.ch/de-ch/anreise-bahnhoefe-parking/bahnhof-muerren/) · [米伦旅游局](https://muerren.swiss/en/) · [上一作勘景](../../04-murren/README.md) | 覆盖轨道的站房、沿坡木屋、建筑与远峰的尺度关系 | 新建到达口、坡道、小广场和旅馆，重新排布站前的屋脊。村心保留可复查的教堂、黄路标、街角与猫，接回完整的周围地形 |

照片与正射影像用于辨认空间、形态和材质。游戏和短片中的景物由本地网格、材质和运动生成。美术对照册采用系列作品自身的渲染结果。角色、邮袋行程、信件、天气和光照是创作。没有使用原视频底图、地图贴片、第三方车辆模型或原视频音轨。作品仅供游览及美术实验，不提供导航、出行、工程或安全依据。

## 空间底稿

[采集脚本](../tools/survey/sources.py)列出了每一个图层的版本、分块编号和源地址。批量处理过程见[制图入口](../tools/survey/bake.py)。测量统计在 [survey.json](../assets/survey.json) 中。可见物数量还经过取舍并随观察距离变化。

| 图层 | 版本与用途 |
| --- | --- |
| [swissALTI3D](https://www.swisstopo.admin.ch/en/height-model-swissalti3d) | 2025，64 幅 2 米栅格。用作谷地轮廓，建筑、轨道和溪流周围会再次整形 |
| [swissSURFACE3D Raster](https://data.geo.admin.ch/ch.swisstopo.swisssurface3d-raster/) | 2022，30 幅 0.5 米栅格。与裸地之差帮助划分成片的林子、林间空地与林缘，过滤桥梁和屋顶后重新种植 |
| [swissBUILDINGS3D 3.0](https://www.swisstopo.admin.ch/en/landscape-model-swissbuildings3d-3-0-beta) | 2021，六份 CityGML。读取占地、最低与最高点和屋顶方向，按木屋的造型规则重组体块。现在的车站与旧数据存在时间差 |
| [swissTLM3D](https://data.geo.admin.ch/ch.swisstopo.swisstlm3d/) · [swissTLMRegio](https://data.geo.admin.ch/ch.swisstopo.swisstlmregio/) | 2026-02 和 2026，线路、道路、水系、粗尺度植被及湖泊。游戏中分岔、桥洞、河岸、路宽和水量有局部改动 |
| [SWISSIMAGE](https://www.swisstopo.admin.ch/en/orthoimage-swissimage) | 2024，勘察用。比对候车厅方向、换乘路径、平台与林线。离线制表与游戏均可脱离影像运行 |
| [Copernicus DEM GLO-30](https://registry.opendata.aws/copernicus-dem/) | N46 E007、E008 两块。远处山体按 LV95 坐标重投影、重采样。雪线、阴影色和岩石纹理另绘 |
| [米伦小路](https://www.openstreetmap.org/way/244609250) · [街道](https://www.openstreetmap.org/way/439070800) · [步道](https://www.openstreetmap.org/way/348698166) | 沿用前作简化的折线，重接门阶、路缘与山坡 |

地理底稿 ©swisstopo，见[瑞士联邦测绘局开放数据条款](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices)。米伦小径 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，[可读取的改编线数据](../src/town/gruebi/paths.json)按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。运行库的许可随单文件一起保留，另见 [Three.js](../THREE.LICENSE)、[MARTINI](../MARTINI.LICENSE) 与 [fflate](../FFLATE.LICENSE)。

## Copernicus

根据 [Copernicus 数据许可](https://dataspace.copernicus.eu/sites/default/files/media/files/2025-06/copernicus_contributing_mission_data_access_v2_cop_dem_licenses.pdf) 最后一节 WorldDEM-30 第 6 条，后续传播原始及改编数据须遵守相同义务。此项目独立制作，未获数据提供方或交通运营方的官方背书。

produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.
