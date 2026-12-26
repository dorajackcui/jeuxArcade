# 11 · 点钞机 K-100

每张一百元，数完一百张，托盘腾空。一捆穿球鞋的钱跳到台边，追光亮起，开始做卷腹。

[![点钞、加速、全体卷腹和倒放归零](preview/demo.gif)](https://coin-valley-payday.dorajackcui.chatgpt.site/)

[在线试玩](https://coin-valley-payday.dorajackcui.chatgpt.site/) · [有声演示 23.4 秒](preview/demo.mp4) · [Blender 源文件](model/K100-Studio.blend) · [返回作品集](../)

## 开机

下载整个目录，保留 `assets/`，双击 `index.html`。离线版和预览片使用同一份虚构账本。点完会看到 26 捆钱和托盘里的 33 张，另有 80 元零头。

| 位置 | 操作 |
| --- | --- |
| 右上橙色键 | 开始、暂停或继续。也可以按空格 |
| 左上倍速键 | 在 1×、2×、4× 之间切换 |
| 左下跳过键 | 直接点完，看看全体卷腹 |
| 右下倒带键 | 倒放归零，再按一次立即清空 |
| 机身 | 左右拖动调整角度，双击复位 |

顶部可以选「从头开始」或「从上月开始」。两种方式都从空托盘和零元开场。「账本」可以切换截止月份。金额按分结算，只有整张百元钞进入托盘。

## 场景和动画

- [Blender 4.3 模型](model/K100-Studio.blend)包含灯光、机身、滚轴、出钞动画和金额屏。光照、接触阴影和钞票纹理已打包。第 1、7、301、595 帧分别对应空托盘、1 张、50 张、99 张。600 帧为一个循环。
- [视角](src/orbit.js)从 33 个角度中选择机身图。拖动时先用小图，松手后再载入清晰图。金额屏、按键和[出钞轨迹](src/paper.js)使用相同的正交投影。
- [钱捆](src/bundles.js)在网页画布上排队、落地、做卷腹。[倒放](src/rewind.js)根据剩余张数安排每一捆飞回托盘的时间。[点钞声](src/motor.js)由 Web Audio 合成。

## 构建与测试

在本目录使用 Node.js 22 或更新版本。

```sh
npm ci
npm test
npm run build
npm run validate
npm run dev
```

开发服务器默认监听 `127.0.0.1:3000`。构建会重新生成离线入口 `index.html` 和服务端入口 `dist/server/index.js`。请编辑 `src/` 下的源文件。

## 数据边界

离线入口只使用演示数据。服务端版本保留[月度汇总解析](src/ledger.js)和[访问检查](worker.js)。项目中没有真实账本、私有表格地址或部署凭据。

如需自行部署带身份验证的版本，网关必须清除访客传入的身份头并注入已验证的用户信息。仅在满足该条件时配置服务端的 `VAULT_OWNER`、`START_LEDGER` 和可选的 `SHEET_URL`。带汇总的链接会在浏览器中保存金额，请勿公开转发。开发服务器仅用于本机测试。

Inter 字体的许可见 [Inter-LICENSE.txt](assets/Inter-LICENSE.txt)。Blender 文件内的字体许可保存在文本块 `FONT LICENSE` 中。
