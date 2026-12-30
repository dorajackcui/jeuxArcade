// The standalone studio has the same simulation, UI and embedded data as the player.
module.exports=src=>src.replace('<html lang="zh-CN">','<html lang="zh-CN" data-start="studio">').replace('<title>Dice Everything · 补一杆</title>','<title>Dice Everything · 设计台</title>')
