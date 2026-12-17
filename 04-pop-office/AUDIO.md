# POP! 音效来源

戳泡的第一声来自真实的气泡膜录音。我们从两份录音剪出 13 个单独的爆破声，并保留 3 段松开薄膜时的轻响。大泡叠加软木塞弹出的声音，果冻泡配水滴声。快速滑动时，次要声音会自动减弱。左右声像按屏幕上的实际落点分配。

开启声音时，页面在首次操作前将内嵌的 26 段录音读入播放缓冲区。第一次按下就提交音效。如果浏览器要求松手后才允许出声，松手时会再次尝试启用音频，同一声只播放一次。静音启动时跳过预加载。

以下素材在所用的镜像清单或原始音效包的许可文件里标记为 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，可免费剪辑、用于游戏并随游戏分发。下列授权信息只对应列出的文件。本次核对依据为固定版本的镜像声明、音效包自带的许可和文件散列。原始发布页仍需在正式发行前逐项复核。

## 录音和现成音效

| 片段 | 原作者及作品 | 用途 |
| --- | --- | --- |
| snap0–11、film0–2 | thedapperdan · [Bubble Wrap Pop](https://freesound.org/people/thedapperdan/sounds/199924/) | 气泡破裂和指尖松开薄膜 |
| snap12 | Anthousai · [plastic - bubble wrap - single pop](https://freesound.org/people/Anthousai/sounds/399334/) | 短促的单颗爆破 |
| cork | dr19 · [Cork pop](https://freesound.org/people/dr19/sounds/575527/) | 普通泡、巨型泡等的饱满尾音 |
| cup | michorvath · [Suction Cup](https://freesound.org/people/michorvath/sounds/386885/) | 无限加班膜、闪电 |
| plip | bolkmar · [Water drop (splash)](https://freesound.org/people/bolkmar/sounds/451126/) | 果冻泡 |
| can | tripjazz · [Opening Can](https://freesound.org/people/tripjazz/sounds/509247/) | 30 连时开启汽水罐 |
| flick | laleksic · [turn_page.wav](https://opengameart.org/node/143670) | 手动换膜 |
| thud、glass、bell | Kenney · [Impact Sounds](https://kenney.nl/assets/impact-sounds)，impactSoft_medium_000、impactGlass_light_001、impactBell_heavy_000 | 低音、星星、连戳、下班铃 |
| drop、clear | Kenney · [Interface Sounds](https://kenney.nl/assets/interface-sounds)，drop_003、confirmation_004 | 弹性尾音和整张完成提示 |

## 核对与复现

[剪辑输入目录](source/audio/) 已收录 1 份 MP3、6 份 WAV 与 5 份 OGG。[输入清单](source/audio/sources.json) 记录文件名、来源、作者、许可和 SHA-256。归档保留实际使用的预览和分发文件，部分录音的原始母带由作者持有。游戏只读取 [recordings.js](recordings.js)。

以下记录用于追溯素材，直接复现可跳到下方命令。

- thedapperdan 的[录音镜像](https://github.com/Maxma1104/BubblePop/blob/ce0da6f9f132f3fbca11cd929240c41a94ba7417/BubblePop/Resources/Audio/bubble-wrap-pop.mp3)采用 Freesound 高质量预览，保存为 `dan.mp3`。[镜像说明](https://github.com/Maxma1104/BubblePop/blob/ce0da6f9f132f3fbca11cd929240c41a94ba7417/README.md)列出了原链接和 CC0 声明。
- 从 [Hingy 录音目录](https://github.com/seichris/duo-sound/tree/1ee0d439697a821c1eb8f7e3d3698e25c398adc8/Sources/DuoSoundCore/Resources/RecordedSounds)取得 `bubblePop.wav`、`corkPop.wav`、`suctionPlop.wav`、`waterPlip.wav`、`canTab.wav` 和 `pageFlick.wav`。这六份录音的 SHA-256 与[许可清单](https://github.com/seichris/duo-sound/blob/1ee0d439697a821c1eb8f7e3d3698e25c398adc8/Sources/DuoSoundCore/Resources/RecordedSounds/manifest.json)一致。此处的 Freesound 录音由高质量 MP3 预览转成单声道 WAV。
- 从 [Kenney 音效包镜像](https://github.com/mge372585-png/kenney-audio-packs/tree/72299517d40a4b0f04e2bb9cfc425ad4f9203813)取得 `kenney_interface-sounds.zip` 和 `kenney_impact-sounds.zip`，去掉文件名开头的 `kenney_`。两个压缩包的 `License.txt` 均注明 CC0。归档只提取本作使用的五个 OGG 和两份许可文本，见 [Interface Sounds](source/audio/interface-license.txt) 与 [Impact Sounds](source/audio/impact-license.txt)。

准备好 Python 3、NumPy、SciPy 和 FFmpeg，在仓库根目录执行以下命令。

```sh
# 校验 12 份输入并在内存中重建，比较成品字节
python3 04-pop-office/source/cut-audio.py --check

# 调整剪辑参数后，重新写入游戏样本库
python3 04-pop-office/source/cut-audio.py

# 如需核对原始镜像下载目录，可传入 7 份录音和两个 ZIP 所在的路径
python3 04-pop-office/source/cut-audio.py /path/to/recordings --check
```

[剪辑脚本](source/cut-audio.py)检查输入文件的 SHA-256，按时间剪辑、滤除低频杂音、调整峰值并淡出尾部。输出的 [recordings.js](recordings.js) 保存 26 段单声道 44.1 kHz PCM16 采样。[播放器](sound.js) 用 Web Audio 播放和混音，浏览器不需要访问任何音效网站。
