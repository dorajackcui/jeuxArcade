# 放学以后 · 开源资产与着色实验

[五版同机位对照](school-compare.html) · [成片 3D](studies.html?scene=school&art=reuse) · [模型与许可记录](vendor/kenney/SOURCE.md) · [减面实测](reuse/geometry.csv)

**建议继续用 Three.js。** 这间教室里，桌椅、杂物和草都能从 CC0 模型库拿。最值得自己维护的是一张材质对照表、环境光影和控制轮廓主次的规则。换模型后最明显的改善来自统一受光与颜色。柔光和网点的作用小得多。

| ② 保留模型材质 | ③ 官方像素通道 | ⑤ 成片 |
| --- | --- | --- |
| [![GLB 原色](school-source.webp)](studies.html?scene=school&art=source) | [![官方像素通道](school-pixel.webp)](studies.html?scene=school&art=pixel) | [![成片](school-reuse.webp)](studies.html?scene=school&art=reuse) |

## 用最初三张参考图检查结果

- **草地近景**。帽子和脸的外轮廓比内部线条重。把成片缩到 320 × 240 时，先看猫的耳朵、帽檐、围巾和尾巴能否连成清楚的剪影。让桌椅的内侧边线退后，草只留几撮有方向的大形。
- **雨夜街角**。暖光把人物和地面上的传单连在一起。教室用窗光串起黄帽子和红纸鹤，收音机、椅背和书脊都压到暗部。保留黄昏的室内色温。
- **白天小屋**。环境里有不少杂物，受光面仍然连贯。教室里左桌与地面共享一块斜光，黑板保留完整的暗青色。局部的红书包、纸鹤和领巾引导视线。

### 建议这样看五个版本

| 对照 | 观察点 | 实际变化 |
| --- | --- | --- |
| [① 手制版](school.webp) → [⑤ 成片](school-reuse.webp) | 看剪影和题材 | 透空木桌留出窗光，倒椅保留了废弃感。实木椅和带抽屉的书桌偏家用，原版细钢管课桌更像日式教室。两版的陈设也有差异。 |
| [② 模型原色](school-source.webp) → [④ 统一上色](school-palette.webp) | 看左桌、窗下草、右侧椅子 | 同一批 GLB 和相同摆位。② 保留原材质，用半球光和方向光，沿用教室的最终描边。④ 用木头、金属、纸张和草的颜色规则接管原材质，接入教室的窗光、遮挡和笔触。 |
| [③ 官方像素](school-pixel.webp) ↔ [④ 统一上色](school-palette.webp) | 看亮处的帽檐与纸鹤、窗帘褶皱 | 两者使用相同的场景上色。③ 用 Three.js 的默认法线与深度边缘替换整个后处理，亮边突出，纸鹤轮廓淡。④ 恢复项目的深度墨线、纸纹和暗角。这是整套后处理的比较。 |
| [④ 统一上色](school-palette.webp) → [⑤ 成片](school-reuse.webp) | 看木地板的半影和黑板下沿 | 只给环境着色增加柔光与少量有序抖动。暗部稍偏蓝紫，受光面接近奶黄。保留猫原来的着色。 |

五版均使用 35° 水平角、37° 俯角和 320 × 240 内部画面。定帧取动画第 0.55 秒。用 [check_views.py](check_views.py) 单独渲染角色与整幅画比对，①②④⑤ 的角色高 84 像素，占画高 35%，可见 3431 / 3431 像素。③ 走官方通道，没有输出同一套角色遮罩。对照页可按 1–5 切换，按住成片查看原色。定帧用于同一时刻的比较，实时画面会随时间运动。

## 这一轮实际跑过的代码与模型

| 来源 | 许可 | 接入结果 |
| --- | --- | --- |
| Kenney [Furniture Kit](https://kenney.nl/assets/furniture-kit) 和 [Nature Kit](https://kenney.nl/assets/nature-kit) | [CC0 1.0](vendor/kenney/SOURCE.md) | 5 种家具与道具、3 种植物，共摆放 17 件。3 张透空桌、2 张书桌、4 把椅子、1 组书、1 台收音机、6 丛植物。 |
| Three.js r180 [GLTFLoader](https://github.com/mrdoob/three.js/blob/r180/examples/jsm/loaders/GLTFLoader.js) | [MIT](vendor/three.LICENSE) | 用 parseAsync 读入内嵌 GLB，底面居中，按目标尺寸缩放。复制实例并沿用现有静景合批。 |
| Three.js r180 [RenderPixelatedPass](https://github.com/mrdoob/three.js/blob/r180/examples/jsm/postprocessing/RenderPixelatedPass.js) | [MIT](vendor/three.LICENSE) | 用作第 ③ 版。内部尺寸为 320 × 240，pixelSize 取 1，法线边缘强度 0.3，深度边缘强度 0.4。 |
| Jamie Owen [glsl-blend 1.0.3](https://github.com/jamieowen/glsl-blend/blob/master/soft-light.glsl) | [MIT](vendor/glsl-blend.LICENSE) | 取用 soft-light 函数，在教室环境材质上按亮度混合冷暖色，强度 0.48。 |
| Hugh Kennedy [glsl-dither 1.0.1](https://www.npmjs.com/package/glsl-dither/v/1.0.1) · [4×4 源码](https://github.com/hughsk/glsl-dither/blob/master/4x4.glsl) | [MIT](vendor/glsl-dither.LICENSE) | 取用标量 Bayer 阈值函数。仅在中间亮度混入少量网点，避开最暗和最亮的色块。两个函数都在 [school-dither.js](school-dither.js)。 |
| [glTF Transform](https://github.com/donmccurdy/glTF-Transform) 4.5.1 与 [meshoptimizer](https://github.com/zeux/meshoptimizer) 1.3.0 | MIT | 用于离线测量，未加入运行时。 |

本轮访问 Kenney 官网遇到 403。实际 GLB 从 [tge-assets 固定版本](https://github.com/Hidencod/tge-assets/tree/910146fb1a9e598f9eafd3bf0fa6ef8294d5f693/packs) 取用，核对了转换文件的许可和另一份分发库里的两套 Kenney 许可文本。原始网格和材质保存在 [school-models.js](school-models.js)，可离线还原成独立 GLB。猫、纸鹤、红书包、教室建筑、黑板字、窗帘和主要灯光沿用本项目。

### 面数与文件大小

下表合计 8 个独立 GLB，每个只统计一次。字节数按二进制文件计算，不含 Base64 和网页代码。

| 处理 | 三角形合计 | 文件合计 |
| --- | ---: | ---: |
| 原始 GLB | 1,274 | 92,476 字节 |
| 焊接重复顶点、去重并清理 | 1,274 | 68,156 字节 |
| 再做简化，目标比例 0.55，误差上限 0.02 | 1,179 | 65,308 字节 |

清理可省约 26% 的文件大小。减面额外只省 2,848 字节。收音机从 432 减到 339 个三角形，书桌从 198 减到 196，其余六个不变。此处保留原始文件便于复用和核验。笔触稀疏程度主要由着色和描边控制。未测量帧率收益。

## 备选与许可边界

下列项目只核对了相关源码、目录或许可，本轮没有导入到画面中。

| 资源 | 处理建议 |
| --- | --- |
| [KayKit Furniture](https://github.com/series-ai/jam-ready-assets/blob/88e1f81fe021d31420d606c5a38f99aeaa79a151/kaykit-furniture/3D/interior-furniture/License.txt) | CC0。目录里有 chair_A、desk 等，当前拉到的是 Git LFS 指针。适合作为下一轮跨作者的桌椅测试。 |
| [CodePawl Pixel Art Atlas](https://github.com/series-ai/jam-ready-assets/blob/88e1f81fe021d31420d606c5a38f99aeaa79a151/codepawl-pixel-art-atlas-models/3D/misc/License.txt) | 声明为 CC0，有 school_desk、school_backpack、open_book。源自合成像素图，需检查斜视厚度与第三方权利，加载时还需 MeshoptDecoder。 |
| [RUN Anime School Day](https://github.com/series-ai/jam-ready-assets/blob/88e1f81fe021d31420d606c5a38f99aeaa79a151/run-chisel-school/3D/school/License.txt) | 题材最合适。按该版本许可，2028 年 1 月 1 日前限 RUN 平台，之后指定部分转为 MIT，第三方内容另计。当前排除。 |
| Three.js [SobelOperatorShader](https://github.com/mrdoob/three.js/blob/r180/examples/jsm/shaders/SobelOperatorShader.js) | MIT。亮度边缘会把木纹、粉笔和纸纹也纳入检测。当前优先按几何深度和轮廓权重取线。 |
| pmndrs [PixelationEffect](https://github.com/pmndrs/postprocessing/blob/main/src/effects/PixelationEffect.js) | 参见[项目许可](https://github.com/pmndrs/postprocessing/blob/main/LICENSE.md)。已有低分辨率渲染目标，再做一次像素采样收益有限。 |
| [LYGIA](https://github.com/patriciogonzalezvivo/lygia/blob/main/LICENSE.md) | 所查版本为 Prosperity 3.0.0，商业试用期 30 天。未将其作为可长期免费商用的依赖。 |

## 如何接下一批资产

1. 按实际机位看网格。先验收剪影、桌腿跨度、坐面高度和桌下透光面积。日式校具优先找钢管腿和薄木板，若造型太厚就换模型。
2. 在 [school-kit.js](school-kit.js) 给源材质名指定底色、描边强度和表面类型。书脊上也有叫 plant 的材质，已对书单独改色。未知材质会报错，避免默默套错颜色。
3. 为每类道具指定实际尺寸和朝向。落地、阴影、摆放后的合批和渲染复用现成流程。此导入器针对静态低模，缩放可改变各轴比例，未验证蒙皮、透明贴图或整栋建筑。
4. 用 ② 和 ④ 检查接光，再用 ④ 和 ⑤ 判断滤镜是否过强。下一轮可固定镜头、调色和 Shader，仅换另一个作者的桌椅，记录需要逐件修正的材质和尺寸。这一轮两套模型同属 Kenney，跨作者稳定性仍待验证。

### 复现

在 `07-creek-post` 目录执行。浏览器运行只需 WebGL 2，下载后可以离线播放。打包器和导出器使用新文件名，以免覆盖旧版。

```sh
python3 pack.py school-lab.html school-compare
python3 pack.py school-live.html school-reuse
python3 make_school_kit.py --extract kenney-school-kit.zip
unzip kenney-school-kit.zip -d /tmp/school-props
(cd /tmp/school-props && sha256sum -c SHA256SUMS)
```

如需重做减面测量，可在临时目录安装依赖。本轮使用 Node.js 24。CSV 中顶点数按 primitive 的 POSITION 计数，共享缓冲可被多次统计。

```sh
work=$(mktemp -d)
cp reuse/measure.mjs "$work/"
cd "$work"
npm install --ignore-scripts --no-audit --no-fund @gltf-transform/core@4.5.1 @gltf-transform/extensions@4.5.1 @gltf-transform/functions@4.5.1 meshoptimizer@1.3.0
node measure.mjs /tmp/school-props > geometry.csv
```

更换模型后，可在项目子目录用 `python3 make_school_kit.py --build /tmp/school-props` 重新生成内嵌文件与校验表。模型清单在 [make_school_kit.py](make_school_kit.py)，新增来源时同步更新许可。若用不同贴图，需先检查原材质名和贴图分区是否仍适合这套颜色规则。
