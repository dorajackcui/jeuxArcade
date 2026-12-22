# 请勿揭下 · 回声

[打开独立试玩站](https://paper-shift-echo.dorajackcui.chatgpt.site) · [本地图像版](index.html?view=scene) · [本地文字版](index.html)

![槐树站黄昏场景](station-dusk.png)

点击「开启声音」或按 M 切换环境声。声场跟随地点、天气和供电状态，默认关闭。

今天负责清理槐树站一带的传单。点击选项或按数字，0 或 Esc 退回。只有标出分钟的操作才会走表。随时可以切换图文模式。手记和进度保存在当前浏览器，导出的 JSON 包含手记。旧站进度单独保留。

用 Node.js 20 以上运行 `node cli.cjs` 可在终端试玩。也可用 `node cli.cjs --session visitor` 分步进行，在同一条命令后面加选项编号。终端和网页共享 game.js 的菜单和状态转换。命名存档位于 .sessions/，不提交。

- `node --test game.test.cjs` 检查路线、状态、重玩和一次性操作。
- `python3 pack.py /tmp/echo.html` 打包单文件。Three.js 和像素字体来自 ../07-creek-post/vendor，许可证随包保存。
- `python3 check_views.py` 可在装有 Chromium 和 Playwright 的环境检查浏览器模式，接受本版导出的 JSON 文件名作为附加参数。
- [关卡依赖和盲测记录，含全部剧透](DESIGN.md)
