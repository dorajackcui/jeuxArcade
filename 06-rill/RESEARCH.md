# 06 · 游线 Rill 研究笔记

[作品与使用方法](README.md) · [结构数据](scores.js) · [造型规则](figure.js) · [笔触与排字](rill.js)

**换一个题材，能不能沿用同一套画法？** 从一句话出发，AI 选择部件、连接方式和动作，程序负责组合轮廓、落墨和播放。这是一次程序化插画实验。三个角色复用了同一个渲染器，尺寸、角度和摆幅经过多轮试画调整。我们还没有测过不同模型一次生成新题材的成功率。

| 圣诞节蜘蛛 | 跳舞的猫 | 很困的台灯 |
| --- | --- | --- |
| ![蜘蛛悬挂在蛛丝上，脚尖吊着礼盒和挂球](gallery/spider.gif) | ![猫单脚踢腿，尾巴跟着摆动](gallery/dance.gif) | ![台灯折起灯臂，灯罩打盹](gallery/doze.gif) |

## 从轮廓到结构

1. **让图和字共用一支笔。** [字形](glyphs.js)和插画都用中心线表示。沿线等距采样，顺着法线轻微扰动，按文字占位留白。字形也能编译为 [Rill Regular](Rill-Regular.ttf)。[四张试画](preview.png)展示了字随曲线转向和图案为文字让位的效果。
2. **尝试从轮廓提取造型。** [轮廓试画](gallery/contours.png)能保留外形，但从轮廓本身很难判断一个部件该绕哪里转动。比如壶盖要跟着壶肩走，壶底要保持水平。后续实验改用明确的连接关系。
3. **先复用动作。** [水壶与海鹦](pose.png)共用伸展和前探参数。两者的形状分别写在 [pose.js](pose.js) 里。增加题材依然需要编写新的绘图函数。
4. **再复用造型规则。** [给模型的提示词](prompt.js)列出可用的形状、纹样、连接点和角度。AI 输出一棵部件树。子件的 pin 与父件的 at 对齐，摆动从连接点向外传递。同层合并轮廓，跨层保留遮挡。调换 JSON 即可让同一套代码画出不同角色。

## 三个对照

**去掉表情和装饰。** 在造型页点「剪影」。猫的支撑脚和踢腿、台灯的俯仰仍可辨认。蜘蛛的八条腿也能读清，但细线类的蛛丝和挂绳会一起消失。剪影适合看主体，在这个模式下无法判断所有细节。

**减少一半部件。** 蜘蛛的[精简版](spider-24.json)和[完整版](gallery/spider.json)共用前 24 个部件。前者只留下蜘蛛、蛛丝和帽子。后者增加挂饰、雪花和细节，达到程序的 48 件上限。提示词建议用 7 到 24 件。题材表达和简化程度之间仍需取舍。

![两种密度，画布根据各自的内容重新取景](gallery/spider-comparison.png)

**替换全部名称。** [自动检查](check-figure.cjs)改写标题、说明和每个部件名，逐一比较每个角色 36 帧的 SVG。三组共 108 帧，改名前后的输出逐帧一致。把蜘蛛 JSON 导入先前只有猫和台灯的离线页，默认姿态的 SVG 也相同。这说明绘图程序不靠题材名称选择画法。不同的 JSON 是否有一致的审美，还需要独立评价。

## GitHub 上的相关工作

下面记录的是仓库文档和实现中的做法。项目未逐一部署，表中建议也没有全部实装。

| 项目与依据 | 可以借鉴的做法 |
| --- | --- |
| [inku 的绘画语言](https://github.com/oikawas/inku-lang#architecture) | 模型写可读的绘画指令，再转换成 JSON 和 SVG。把「很困」这样的判断落实到看得见的角度和轮廓上。 |
| [Jev Creature Forge 的解剖规则](https://github.com/Amine-LG/jev-creature-forge/blob/main/static/anatomy-contract.json)与[几何检查](https://github.com/Amine-LG/jev-creature-forge/blob/main/static/renderer.js#L1491-L1506) | 代码检查肢体数量和连接间隙。游线可以先检查题目要求的数量、遮挡和脱节，再做主观评审。 |
| [Context Free 的八爪鱼](https://github.com/MtnViewJohn/context-free/blob/main/input/octopi.cfdg) | 同一条触手规则配合旋转和镜像反复使用。蜘蛛的八条两节腿也可以尝试以一个可重复的部件组表达。 |
| [Penrose 的布局约束](https://github.com/penrose/penrose/blob/main/packages/examples/src/set-theory-domain/euler.style) | 用包含、相交、保持距离等关系描述布局。可以把相邻腿之间留缝和文字避让变成可检查的条件。 |
| [fishdraw](https://github.com/LingDong-/fishdraw) | 在单一题材里系统地改变鱼身、鳍和纹样。适合研究同一画风里能容纳多大的形态差异。 |
| [Chat2SVG 的模板生成与修订](https://github.com/kingnobro/Chat2SVG/blob/main/1_template_generation/main.py#L93-L113) | 让模型看渲染结果，再修订描述。可以比较第一稿和修订稿的碰撞次数。 |
| [json-render](https://github.com/vercel-labs/json-render) | 由组件目录限制模型可生成的界面结构。类似的方法可以约束插画中的形状、参数和组合方式。 |
| [ShapeMOD](https://github.com/rkjones4/ShapeMOD) | 从三维造型程序中发现重复操作。将来可研究从一批二维部件树中提取常用组合，尚未验证迁移效果。 |

## 怎样继续验证

冻结提示词、形状表和渲染器，选择没有参与调参的新题材，保留每次未经修改的首稿和修改记录。分别统计 JSON 合法率、关节连接、动作中的碰撞和人工修改次数。再打乱题目和模型来源，请观察者单独判断题材是否可辨、情绪是否传达、作品是否像同一系列。这样可以区分程序可复现性与风格一致性。

## 复现

在本目录运行以下命令。交互页可直接离线打开。测试用 Node.js、Playwright 和 Chromium，导出动画另需 sharp 0.35。使用系统浏览器时，可把 CHROMIUM_PATH 设为可执行文件路径。

```sh
node check.cjs /tmp/rill-studio
node check-figure.cjs /tmp/rill-figures
```

两条命令均不调用模型。[命令行模型接口](direct.cjs)单独使用，本次只在模拟响应下检查了请求、解析和错误处理。
