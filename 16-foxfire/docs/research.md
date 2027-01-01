# 《恶魔轮盘》单人玩法核对

本次以 Mike Klubnika 的《Buckshot Roulette》PC 单人普通模式为基准。先读作者说明、更新日志和 Steam 公告，再用实玩评测与中英文玩家指南核对操作。下文把公开规则、玩家观察和策略推论分开。没有运行原版客户端，也没有使用原作文件。

## 一次决策到底改变了什么

普通模式要和庄家交手三轮。每次装填先展示实弹数与空包弹数，再打乱顺序。每次取走最前面的一发，剩余序列不会因扣动一次扳机就重抽。只有本批耗尽且本轮尚未决出胜者才重新装填。单人实战指南指出，重新装填后由玩家先动。[作者说明][1] · [Steam 中文商店][2] · [Rock Paper Shotgun 实玩][3] · [单人策略指南][4]

下面这张表假定没有道具改写结算、没人出局，而且本批仍有下一发。[实玩][3] · [Windows Central 介绍][5] · [中文规则整理][6]

| 选择 | 实弹 | 空包弹 |
| --- | --- | --- |
| 指向对手 | 对手失去 1 点，换手 | 无损，换手 |
| 指向自己 | 自己失去 1 点，换手 | 无损，继续行动 |

**可验证的推论。** 假如只剩 1 实 2 空，未知的当前一发为实的概率是 1/3。排掉一发确认的空包弹后变成 1/2。若这时又确知后面那发为空，当前就必为实。再多知道一个位置，收益可能从略微改善概率跳到锁定结果。反过来，交出行动权可能让对方捡到一个已经确定的机会。玩家攻略对“空包更多时是否总该冒险”意见不一，不能把策略偏好写成规则。[指南甲][4] · [指南乙][7]

## 轮次、装填和道具

- 第一轮先教基本选择。第二轮起，每批补装会发一次性道具。补装和进入下一轮是两件事，普通模式中未用的道具可以留到同轮下一批，新一轮则清掉。中英文资料通常记第二轮每人发两件，第三轮每人发四件，上限八件。[实玩][3] · [单人指南][4] · [中英文规则整理][6] [英文版][8]
- 前两轮失利有重试机会，第三轮有断线后的突然死亡，无法再靠普通恢复挽回。不同来源有把复苏次数与可承受伤害混写的现象，未以此推定精确复苏脚本。[实玩][3] · [中文成就指南][9] · [规则整理][8]
- 普通模式五件主要桌上用品分别用于看当前一发、弹出当前一发、让对方跳过下一次行动、强化下一枪、恢复一点。一次出手前可连用多件。啤酒通常只排出当前一发，不能笼统说用完就换手。手铐阻止一次换手，与空包保留行动权可以组合。[实玩][3] · [道具实测指南][10]
- 作者明确说对手使用桌面可知信息。Steam 发行时另有对加倍模式 AI 的改进说明。公开资料不足以推出庄家的精确决策算法。[作者说明][1] · [Steam 发行公告][11]

## 版本容易混淆的地方

1. **加倍或放弃**是单独的模式。作者在 v1.1 写明装填、物品和初始生命随机化，每三轮可以兑现或冒险继续，真正出局则重新开始。后来需要解锁。[v1.1][12] · [v1.2.2][13]
2. **四种增补道具**属于加倍模式的扩展。一次性手机给出后续某个位置的信息，逆转器翻转当前类型，肾上腺素拿走对方一件可偷取的物品并立即用掉，过期药可能回复两点或损失一点。[发行公告][11] · [道具指南][10] · [中文玩家指南][14]
3. **过期药概率**在早期文章中仍是 40% 回复。Steam v1.2.1 明确把 60/40 调整为 50/50，后续指南也记录了各半。对这点采信补丁。[早期攻略][15] · [官方补丁][16] · [道具指南][10]
4. **多人规则**另有一套，最多四人，增加干扰器、遥控器等。不能用多人的顺序变化推断单人庄家规则。[官方多人公告][17] · [商店][2] · [道具指南][10]

## 值得保留的体验

1. 每次揭晓都应让余下的选择发生变化，玩家能解释自己为什么改主意。
2. 让拿到下一手本身有价值。有时打中重要，有时把确定的机会留给自己更重要。
3. 一次性资源应能相互配合，使用时机比数量重要。对手可见的资源也要影响判断。
4. 作者在[访谈][18]里谈到最初的桌面原型、旁观的吸引力和简单的点击操作。玩家应能看懂桌面，预期后果，再等一次揭晓。紧张感来自这段等待和后果。

[1]: https://mikeklubnika.itch.io/buckshot-roulette
[2]: https://store.steampowered.com/app/2835570/Buckshot_Roulette/?l=schinese
[3]: https://www.rockpapershotgun.com/inscryption-meets-russian-roulette-in-this-weird-short-horror-game
[4]: https://steamcommunity.com/sharedfiles/filedetails/?id=3357835021
[5]: https://www.windowscentral.com/gaming/is-buckshot-roulette-on-xbox
[6]: https://zh.wikipedia.org/wiki/恶魔轮盘
[7]: https://steamcommunity.com/sharedfiles/filedetails/?id=3402034231
[8]: https://en.wikipedia.org/wiki/Buckshot_Roulette
[9]: https://steamcommunity.com/sharedfiles/filedetails/?id=3212361280
[10]: https://steamcommunity.com/sharedfiles/filedetails/?id=3412589192
[11]: https://steamcommunity.com/games/2835570/announcements/detail/4168718495664315447
[12]: https://mikeklubnika.itch.io/buckshot-roulette/devlog/664608/v11
[13]: https://mikeklubnika.itch.io/buckshot-roulette/devlog/716735/v122-update
[14]: https://steamcommunity.com/sharedfiles/filedetails/?id=3507369580
[15]: https://www.destructoid.com/all-items-and-uses-in-buckshot-roulette/
[16]: https://steamcommunity.com/games/2835570/announcements/detail/4168718495686615764
[17]: https://steamcommunity.com/games/2835570/announcements/detail/4477234095318892694
[18]: https://80.lv/articles/buckshot-roulette-developer-on-making-the-game-solo-feedback-success/
