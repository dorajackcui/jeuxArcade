# 怪奇博物馆的分层制作

[第三关试玩](https://fishbone-lane.dorajackcui.chatgpt.site/market/?level=3)　[分层制作台](https://fishbone-lane.dorajackcui.chatgpt.site/market/studio.html)　[实机动图](museum.gif)

闭馆后，回声螺、茶泡鲸、钥匙鸟、鞋印菇和灯泡水母各自找了新住处。找出它们，送回鲸骨旁的五格标本柜。

## 先试试提鸟笼

打开制作台，选「03 浮空鸟笼」和「放大看」。把滑块从 0% 拉到 100%，再来回切换「展台」「活动层」「合成」。台面一直完整，钥匙鸟和鸟笼各画一次。用「热区」可以点选其他机关。合成预览固定了环境时间，可反复查看同一帧。制作台和游戏共用 [绘制程序](museum.js)，进度互不影响。

## 从白模到成品

| 工序 | 输入和输出 | 检查方式 |
| --- | --- | --- |
| 定位置 | [场景清单](gallery.js) → [完整白模](source/museum-block.png)、[空馆白模](source/museum-room.png) | 两条地面轴线为 ±30°，竖向位移只改画面纵坐标。每件展品的落点、最大宽高、台座和动作时长在这里确定。 |
| 分开画 | 空馆白模和[第一关原画](source/after-rain.png) → [空馆原画](source/museum-original.png)。独立的物件清单 → [透明原画图集](source/specimens-original.png) | 背景只留建筑、悬吊鲸骨、固定陈列和完整地面。图集每格只放一件东西，透明留边，不带展台、投影或标签。 |
| 校正背景 | [地砖测量](source/align-floor.cjs) → [黑白制版](source/print.cjs) → [空馆底图](art/museum.png) | 在空地上累加两组平行方向的明暗变化，一次校正整片地面。成图实测主方向约 −30.07° 和 +30.07°。局部手绘线条仍会有偏差。 |
| 自动分件 | [分件程序](source/print-specimens.cjs) → [展品图集](art/exhibits.png)、[轮廓数据](art/exhibit-shapes.js)、[裁切记录](source/exhibits.json) | 在 4 × 3 网格内按透明度和连通区域去除碎点，裁紧、等比缩放、底边居中。面积异常、超出格子或轮廓数据与清单不匹配会报错。 |
| 组合动作 | 空馆 → 展台和后栏杆 → 活动物件、标本、前栏杆 → 归位动画 | 每个动作沿用同一张展品图。点击时把指针位置换回物件自身坐标，核对透明轮廓。台沿和触屏另有容差。 |
| 检查 | [游戏测试](source/museum-check.cjs)和[制作台测试](source/studio-check.cjs) | 逐个触发 33 处互动，比较复位画面。检查 5 件标本归位、存档、换关、键盘、手机拖动与缩放。 |

底图使用 3172 × 1984 的 1 位 PNG。展品沿用相同的 4 × 4 网点阈值，并保留单独的透明通道。缩放和 Canvas 描线时，屏幕会显示灰色过渡。

## 哪些工作省下来了

本关的 12 件主展品都由程序裁切和落位。移动一个展位只需改清单里的 `u,v`，白模、展台、展品、局部动作原点、收集位置和点击区域就会一起移动。编号来自清单的顺序，前五项对应五件要找的标本。新画图集时保持编号和格位不变，改宽高需要重新制版。仅移动展位或修改节奏时可直接复用底图和图集。

这次改展柜就是一个例子。柜子原先压住了鲸鳍，把柜体转到另一条等距轴、移到右后方后，五扇窗、编号、归位路线和选区一起跟着转。白模为鲸骨划出几段保守的保护范围，柜顶与预留区间至少留 30 个逻辑像素。当前模型的最小距离约 34.4，实机另查展台层穿入预留区的像素数。该检查针对悬挂鲸骨，其他前后关系仍需看图确认。

没有给每件物品套圆影。程序沿透明轮廓的底部找支点，添几笔短排线，物件离台时收起。手工工作主要留在挑选构图和物件、检查图集是否串格、安排前后遮挡、设定壶嘴和唱针等局部动作。要让一件物品的内部零件独立移动，下次可以在清单中把它单列一格，同时要求主体画出该零件移开后的完整底面。

## 复现

在本目录使用 Node.js、Playwright 和 Chromium。可用 `PLAYWRIGHT_DIR`、`CHROMIUM_PATH` 指定已有安装。下面的脚本在本地运行，重复制版会复用已经保存的两张原画。

```sh
node source/museum-block.cjs
node source/print.cjs --museum
node source/print-specimens.cjs
python3 -m http.server 4397 --bind 127.0.0.1
```

在另一个终端运行以下测试。也可给脚本传入对应的完整试玩网址。

```sh
node source/museum-check.cjs
node source/studio-check.cjs
```

制作台测试在 45% 进度和复位时检查缩小后的活动层。游戏测试还会对鸟笼下方一块 144 × 48 的像素区域取样。抬起前、抬起后、放回后的活动层非透明像素数应分别为 2,929、0、2,929，展台层内容保持不变。替换原画后非零数值可以改变，断言检查清空和复位。

## 内置 ImageGen 的两组提示词

<details>
<summary>空馆原画，输入为空馆白模和第一关原画</summary>

```text
为已有的原创寻物游戏画第三关“怪奇博物馆”的背景层。第一张是严格的几何构图参考，必须一比一保留其投影、拐角位置和地板留空。第二张是我们的第一关成品，学习它的精细线条，写实的沾水笔画法，墨黑的深处和亮白纸的强烈对比，物件极为密集，网点、版画排线高度一致。只用第二张的笔触，不画第二张中的街景和任何物品。这是一张完整满版的横向16:10游戏插图，边缘自然裁切。
严格等距正交35.264度鸟瞰室内；两轴各±30度，竖线垂直，所有的地砖都是同样大小菱形，没有天空地平线，没有消失点。第一张图的正中央靠上（横向50% 纵向18%）是墙脚汇合点，两堵背墙向左右斜下方一直延伸到画面左右边缘的高度63%。严格服从第一张图。原样保留整个画面下方的开阔浅灰色白地砖空地，一直铺到画面底边，它是将来放展台的空位。地砖要有质感，古老光洁，细缝、磨损、角花小菱形铜钉，细密的钢笔阴影排线和零星的点绘反光、窗格淡淡的水墨倒影，沿墙脚有黑白镶嵌花纹的地砖边带，疏密得当。整个地面上绝对没有物体，没有展台，没有人。图中只有最下面左右两个很小的前景白模块是裁断到画外的堆放标本瓶和旧书的古老工作台。游戏的角色、设施和主要展品稍后由程序独立放上去。
画面上半部是百年前一座旧自然史博物馆的收藏大厅，巨细无遗，木质两层回廊和维多利亚时代的铸铁栏杆、古老的砖拱、灯泡、小射灯和管道，老式大圆拱窗格透进纸白的光线，左边角落一座华丽铁艺楼梯去二楼，右侧黑暗神秘的拱形门洞。到顶的黑色老橱柜、抽屉和玻璃标本柜密密麻麻无比丰富，每一格里都画上不同的超现实小古董，古老仪表、大团珍奇的植物、昆虫标本、螺旋状化石、蜥蜴、鸟类标本、装古怪小家伙的瓶子、形状奇异的贝壳、生物图谱、书和标签。不要重复圆圈白模，让人想放大看很久。
整张画的视觉焦点是顶上横跨画幅约55%宽度、由钢索吊着的巨大的史前鲸鱼骨架，完全照第一张图的位置和比例，头在左尾在右，白骨在深黑的博物馆背景前非常明亮。极细致地画出它每根脊骨、胸腔肋骨、鱼鳍骨和有大孔的头骨，标本真实，厚重、精致、栩栩如生又有趣可爱，带一点古怪的幽默。不露血肉。让人第一眼就会喜欢。视觉风格是纯黑白的日本漫画原稿，老印刷品的网点，不要彩色，不要3D渲染，不要UI，不要写字，不要拼图，没有标题，不要任何边框。
```

</details>

<details>
<summary>透明展品图集，封面仅作为图鉴式构思和笔触参考</summary>

```text
Draw ONE production game sprite atlas on a transparent background, broad rectangular landscape sheet EXACTLY 4 columns x 3 rows (twelve objects), aspect 4:3. Each object sits wholly inside an equally sized square cell and is centered with comfortable transparent air on all four sides. Each fills about 78% of its cell. Equal spacing. Enforce 4 per row. No objects touch, none cropped. NO numbers or text, NO frames, NO grid lines, no ground, no drop shadows, no scenery, no stands. Each object is opaque BLACK AND WHITE (white paper interiors, black ink strokes), background outside contours transparent. All in one single coherent sheet, high resolution.

The uploaded book cover is only a mood reference for how painstakingly a field guide might illustrate irrational hybrids of ordinary things. All 12 of our new museum specimens below are original. Do not reproduce anything on the reference. Magnificent old Japanese catalogue engraved with black technical pen in delicate cross-hatching and little stippled dots, clean confident silhouettes fine visible details balanced with bright white highlights, deep black sockets, fascinating absurd engineering. Very clear read when small. Each object stands upright and is viewed from the same three-quarter isometric overhead camera at 35 degrees above horizontal. Most face to left. Keep the silhouettes playful and naturalistic, not anthropomorphic cartoons.

First row from left to right
1. A complete little hand cranked old record player, with a striped very large open spiral nautilus seashell as the gramophone horn aimed up-left, and black vinyl.
2. A BIG FAT WHITE PORCELAIN TEAPOT IN THE SHAPE OF A HAPPY HUMPBACK WHALE. A big belly with belly grooves, whale flippers on its side, tail and loop handle on the right, a curved upturned pouring spout facing left, one little eye, kettle lid on its back, no spray. Broad side view.
3. An empty ornate brass bird cage shaped like a hot air balloon with a round finial and ring on top, a flat foot. Black ribs. No birds.
4. An enormous antique lace-up leather hiking boot turned into a greenhouse, with lush fern fronds growing out the top of the boot.
Second row
5. A vintage deep sea brass diving helmet, three round dark glass portholes with white glints, tiny barnacles and coral on top, a rounded flat collar base. No body.
6. A mechanical black folding bellows camera that walks on six little beetle legs. Big lens facing front.
7. A tall intricate gothic clock tower with twin alarm clock bells, antique clock face, gothic windows.
8. A classic white porcelain bathtub that is also a little paddle steamboat with funnels and life preserver.
Third row
9. A broken amethyst rock geode split open revealing a tiny detailed village growing inside the crystal.
10. A pair of large binoculars that is an owl. Two cylindrical lenses side by side, feathered wings tucked on the sides, little owl talons.
11. A beautiful ancient fish skeleton swimming in air, a single little penny farthing wheel underneath its backbone. Long side silhouette.
12. A detailed old fashioned writing typewriter with mushrooms sprouting between the round keys and a curled page.

Make a professional disjoint twelve-sprite sheet for a hidden object game. Let every sprite have an opaque white body with black 1-bit stippled and hatched linework. Completely transparent gaps between the 12 isolated items.
```

</details>
