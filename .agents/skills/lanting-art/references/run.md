# 岚汀美术校样台 · 使用手册

## 直接打开

基础版 lab.html 内含《岚汀》和《穗町》两个可重绘的 WebGL 2 场景。仓库中的 `13-lanting/lab.html` 还包含米伦和山谷。用支持硬件加速的现代浏览器打开，所有建模与比较在本地完成。

1. 在右侧选一句反馈，例如「树叶太碎」。每条预设都从 A 重新出发。手动改数值可以叠加多项，界面会列出实际差值。
2. 拖动中线，或按画面下方的 A、B 看整幅。点击「框选区域」显示当前测量框，拖动可重画，返回对比后读数切回全图，配方仍保留最后选区。
3. 点击不同机位复核。A 和 B 永远共享同一时刻、视角、分辨率和原始生成序列。造型参数会重建网格，软件渲染时需要等候。时刻滑块可对照风、水和动物姿态。
4. 选择「保留 A」「采用 B」或「继续调整」，在意见栏写下保留条件。导出 JSON，或选择「用选择开始下一轮」下载当前记录并把选中的版本设成 A。没有选择时可以先导出待判断配方。
5. 重新打开后用「读入配方」重放。页面不主动上传选择，也不会永久替你保存记录。换机位、调整参数或时刻会清除上一轮的选择。下载的 JSON 就是协作凭据。

## 作为 Codex Skill 复用

仓库中的位置是 `.agents/skills/lanting-art/`。独立压缩包含同名目录和两景的冻结构建、源码及许可。解压到其他项目的 `.agents/skills/` 后，可在发现该 Skill 的会话里使用 `$lanting-art`。例如「用 $lanting-art 迁移这座港口。保留灯塔和防波堤的位置，先给我单独改变树冠的 A/B」。仅复制 SKILL.md 会缺少配套资产。安装版优先读取 assets/frozen 下的快照。仓库版读取当前工程构建。

## 命令行

在 Skill 目录运行。Python 3.10 以上。校验、配方生成、导出可玩页面和打包使用标准库。测量需要 NumPy、Pillow。无界面渲染还需要 Playwright 与 Chromium。另建虚拟环境执行以下安装命令。

```sh
python -m pip install numpy Pillow playwright
python -m playwright install chromium
```

使用系统 Chromium 与 Mesa 的 Linux 机器可在 render 后加 `--software`，此时可以不下载 Playwright 浏览器。只有改造源码和创建场景工程需要 Node.js 及 npm。

```sh
python scripts/art.py list
python scripts/art.py studio -o lab.html
python scripts/art.py check examples/road.json
python scripts/art.py render examples/road.json -o study-road
python scripts/art.py play examples/road.json --side B -o street-b.html
python scripts/measure.py study-road/A.png study-road/B.png --roi 0.33 0.38 0.12 0.12
python -B -m unittest discover -s tests
```

每个 render 目标使用新目录。内含 recipe.json、A.png、B.png 和 report.json。导出的可玩页允许转动镜头、播放动画，画面随窗口改变。严格比较请用 render 或校样台。配方校验包含构建摘要、版本、参数名、边界、步长、机位、时刻和选区。渲染脚本关掉网络与造景存档，并验证 A → B → A 恢复。

```sh
python scripts/art.py new niwa --view hill --trial leaf -o forest.json
python scripts/art.py new suimachi --view street --set roadValue=0.88 --feedback '试一轮更小的改动' -o small.json
python scripts/art.py new suimachi --view crop --set wind=0.7 --time 2.75 -o breeze.json
```

下一轮或跨景前，先在校样台选择 A 或 B，导出为 chosen.json。下面假设选择来自一轮灯光测试。

```sh
python scripts/art.py next chosen.json --set bloomGain=0.8 -o round-02.json
python scripts/art.py transfer chosen.json niwa --view shop --key lampGain -o cottage.json
```

next 继承选中版本的所有参数，transfer 只把点名的值带到目标景 B，A 使用目标景默认值。两景都须支持指定参数。多项可重复 --key。新版本采用独立决策记录。对照两个结果后再决定是否推广。

## 新场景接入

```sh
python scripts/art.py seed suimachi port 青港 -o port
cd port
npm ci
npm run build
npm test
cd ..
python scripts/art.py --project port new port --view street --trial lamp -o port-01.json
python scripts/art.py --project port studio -o port-lab.html
python scripts/art.py --project port render port-01.json -o port-test
```

seed 创建一个可编辑的工程起点。模板以原有模型开场，工程使用独立存档键。先做空跑验证，再按新场景改造并重新构建。只载入可信的本地工程，校样台会执行其中的场景程序。

- 在 src/world.js、terrain.js、建筑和植被模块重建地形、内容和运动。程序生成使用确定种子。同步更新 src/editor.js 的可放置区域、src/main.js 的取景、src/page.html 的标题与说明。
- 修改 art-scene.json。视点的 x、y、z 是中心，yaw 和 alt 用度，span 是摄影视锥在枢轴处的高度，focus 为焦点偏移。穗町模板支持 lens，0 是正交，1 是透视。调整 size 和归一化 roi。id 使用新英文标识。
- 如增删材质或模型参数，同步更新项目生成器、着色器与 assets/profile.json 的参数及适用范围。检查每个新旋钮单独扰动是否有效。缺少对应几何时不要把无效参数当成已有功能。
- 新场景建好以后重新创建首轮配方。构建摘要变化时原配方仍保留在对应的历史版本。用 `--project port` 重新生成校样台也会加入该场景。pack 仅封装两套内置工程，自建项目另存。
- 接入其他引擎时仍能使用 brief.json 与 measure.py。若要进入同一校样台，应实现 assets/capture.js 需要的 cfg、cameraState、resize、draw(t)、renderer.domElement、静态网格计数和无自动播放的离屏加载方式。

### 在新工程中改名

如果模板控件的用途与数值范围仍合适，可在工程的 `art-scene.json` 顶层添加 `controls`，同时更新工程里的 `cfg` 和读取该值的模型代码。下面的穗町衍生工程将稻株高度改为草甸穗高。

```json
{
  "controls": {
    "riceHeight": {
      "key": "meadowHeight",
      "label": "草甸穗高",
      "hint": "调整草甸茎叶和穗尖的高度倍率。"
    }
  }
}
```

`controls` 以模板已有的参数名为索引。可单独覆盖 `key`、`label` 或 `hint`。新键使用小写英文字母开头的唯一标识符。分组、默认值、范围和步长仍取自模板，例中为造型组，默认 1，范围 0.60–1.30，步长 0.01。只改名时保留原有 `profile.json` 和版本。新工程配方和滑块只使用新名。跨景迁移只复制同名参数。

`--project` 生成的校样台直接打开该场景，优先选 `street` 机位和 `road` 实验，缺少时分别取首个机位与首个可用实验。命令行 `new` 默认锁定相同机位，只有明确指定 `--trial` 或 `--set` 才会修改 B 版。以下命令在仓库内的技能目录运行。

```sh
python scripts/art.py --project ../../../13-lanting/04-murren new murren --trial road -o murren-road.json
python scripts/art.py --project ../../../13-lanting/04-murren new murren --set meadowHeight=1.13 -o murren-grass.json
python scripts/art.py --project ../../../13-lanting/04-murren studio -o murren-lab.html
```

## 同时校对四个场景

从仓库内的 Skill 目录运行。每个 `--project` 接入一个已有的场景，场景 id 必须唯一。最后接入的场景默认先打开。下列命令把新校样台写到当前目录，方便同系列里保存的版本比较。

```sh
python scripts/art.py --project ../../../13-lanting/04-murren --project ../../../13-lanting/05-valley-letters studio -o series.html
```

用同样的两个 `--project` 参数也可以在米伦和山谷之间做 `transfer`。先确认原配方有选择记录，只点名两地都存在且含义一致的参数。新一轮的取景、原值和构建取自目标景，选择回到待判断。《风驿》使用自己的动画和机位，可在浮岛模式按 V 看楼群变化，在草原模式按 F 检查定机和跟拍。

## 山谷与移动镜头

《山谷来信》是一个接入示例，需另外提供已构建的 `13-lanting/05-valley-letters` 工程。从本 Skill 目录运行以下命令。若单独解包 Skill，请把相对路径改为项目所在位置。

```sh
python scripts/art.py --project ../../../13-lanting/05-valley-letters list
python scripts/art.py --project ../../../13-lanting/05-valley-letters new valley --view street --trial road -o road.json
python scripts/art.py --project ../../../13-lanting/05-valley-letters new valley --view heifer --set meadowHeight=0.65 -o meadow.json
python scripts/art.py --project ../../../13-lanting/05-valley-letters render meadow.json --software -o meadow-test
python scripts/art.py --project ../../../13-lanting/05-valley-letters studio -o valley-lab.html
```

- 先在 `street`、`eye` 或 `shop` 复查米伦的同类画面，再去看新造的 `loggia` 候车长廊、`double` 会车和 `heifer` 牧场。接回旧村心只能证明这一处延续了旧作。还要看一个材质、建筑用途或观看距离都不同的地方。
- 取景点从实际镜头导出。换模型或换线形后，重新运行项目的 `npm run proof` 和 `npm run build`。配方的 `time` 控制旗、烟、水和散叶等运动。服务时间由工程里的地点与镜头锁定，同一机位应能认出相同的车厢、轮轴和枕木。天光参数控制光照，朝向由早晚决定。改动风速应复查几个相位，不能只看静帧。
- 可选的同步接口 `g.stageProof(shot)` 在写入相机与参数以后、调整尺寸和绘制以前调用。允许工程恢复轨道、演员和环境状态。若提供该接口，`g.stats.triangles` 须报告当前帧实际提交的三角面数，报告写作 `frameTriangles`。旧工程沿用静态网格计数 `staticTriangles`。两者含义不同。
- 车内试验用独立的线路、座位、里程、小时和天气。见项目的 `tools/season.py` 和 `tools/itinerary.py`。沿路抽查出站、弯道、接近遮挡和到站，再从站外反看同一辆车。不要用自动行驶中截取的两幅图作单参数差值。
- `tools/calibrate.py --all-views -o 目录` 复查 16 个视点和 16 组参数扰动，保存 A、B、配方与恢复记录。配方只在相同构建上可重现。带场景的校样台是离线单文件。独立的 `pack` 仍只打包内置两景。

## 已验证的边界

同一 Mesa 软件渲染环境中，五组默认机位与参数化前的画面逐像素一致，两景共 29 次单参数扰动都产生了像素变化，回退后差异为零。跨设备不承诺完全一致。记录形式和效果好坏是两回事，用户的选择需要保留适用语境。
