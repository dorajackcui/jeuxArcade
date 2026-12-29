# 米伦的群山

透视镜头中的环形地形根据 [Copernicus DEM GLO-30](https://doi.org/10.5270/ESA-c5d3d65) 重建。观测点为 WGS84 东经 7.89527°、北纬 46.56124°，海拔基准取 1,651 米。东为 +X，南为 +Z，仰角相对于观测点地平线。可对照[米伦旅游局的村景和冬季山景](https://muerren.swiss/en/)观察三峰的相对位置。照片只用于观察。

| 峰顶资料 | 真北顺时针方位 | 水平距离 | 理论峰顶仰角 | 模型最近方向的地形天际线 |
| --- | ---: | ---: | ---: | ---: |
| [艾格峰](https://en.wikipedia.org/wiki/Eiger) | 77.86° | 8.63 km | 14.99° | 77.75° 处 14.90° |
| [僧侣峰](https://en.wikipedia.org/wiki/M%C3%B6nch) | 92.33° | 7.82 km | 17.42° | 92.25° 处 17.32° |
| [少女峰](https://en.wikipedia.org/wiki/Jungfrau) | 117.71° | 5.84 km | 23.22° | 117.75° 处 23.35° |

理论角度按 WGS84 测地方位、水平距离和近似地球曲率算出，未计折射。山脊互相遮挡，少女峰方向最接近的视线会先碰到约 4.61 公里外的山肩。表中天际线取自地表模型，游戏里还会受镜头位置、树冠和景深影响。

## 生成与取舍

在 `04-murren` 目录用安装了 NumPy、Rasterio 和 pyproj 的 Python 运行下列命令。首次会从 [AWS GLO-30 Public](https://registry.opendata.aws/copernicus-dem/) 下载约 84 MB 的 N46E007、N46E008 两个相邻栅格，更新 `src/relief.js`。随包数据可直接离线使用。

```sh
python tools/alps/generate.py --cache /path/to/tile-cache
```

- 使用以观测点为中心的等距方位投影。815 条剖面覆盖 360°，在三峰方向加密到每 0.25° 一条。在原始约 30 米的地表栅格上每隔 15 米双线性插值，检测视线的最高点。每条剖面保留最高点和能描述坡面形状的另外 59 点。
- 330 米至 22 公里之间的水平距离按对数压缩到约 100 至 475 个场景单位，高差同比压缩以保留观测点处的仰角。75 米至 330 米的接缝向下弯曲，低于此范围由前景模型接管。内部顶点的方向有轻微扰动以打散整齐的条纹，各剖面最高点锁定方位。
- 模型保留地形、坡向、地表凹凸和西偏南方向的遮蔽数据。西晒、岩纹、积雪覆盖和树丛是美术设计，没有采用当天的天气、积雪或植被调查数据。网格是面向固定观测区压缩的景观，不能用于测绘。

## 数据使用声明

根据 [Copernicus 数据许可](https://dataspace.copernicus.eu/sites/default/files/media/files/2025-06/copernicus_contributing_mission_data_access_v2_cop_dem_licenses.pdf) 最后一节 WorldDEM-30 第 6 条，后续传播原始及改编数据须遵守相同义务。此项目独立制作，未获数据提供方的官方背书。

produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.
