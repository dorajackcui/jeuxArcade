// Used both by the offline clipboard workflow and by direct.cjs.
const RillPrompt = subject => `请把题材拆成一棵活动部件树，用游线的固定词汇做单色插画。只返回一个合法 JSON 对象，不写 Markdown、JS、SVG、路径、像素坐标或公式。

先决定哪一处受力、主体的重心偏向哪边、哪一处动作传达性格。夸张主动作，用反方向的小动作平衡它。别依赖表情和符号讲故事。优先让剪影清楚。想象节拍在两端时的轮廓，分开容易相碰的部位。用 7 到 24 个部件，最小可用格式如下。
{"title":"随风的小花","idea":"茎弯下去，花冠还想抬头。","paper":"#edd4ab","pose":{"lift":0.55,"reach":0.3,"beat":1},"parts":[
{"name":"茎","parent":-1,"pin":"S","shape":"tube","size":[14,170],"bend":0.1,"swing":14,"nod":0.6},
{"name":"花冠","parent":0,"at":[0,-0.45],"pin":[0,0.35],"shape":"bun","size":[112,82],"turn":-10,"lag":-9,"layer":1},
{"name":"花心","parent":1,"shape":"oval","size":[35,32],"layer":2}]}

title 为题材，idea 用简短中文写出结构怎样表达性格，paper 选明亮低饱和的 #RRGGBB。pose 的 lift 伸展、reach 前探取 0 到 1，beat 节拍取 -1 到 1。
每件必填 name、parent、shape、size。首件 parent=-1 固定支点，其余 parent 是先前的部件序号，从 0 起。size 是局部宽高 [宽,高]，每项 2 到 420，主体建议约 150，整体约 350。下面是可选字段。
• at 是父件上的连接点，pin 是自身与之重合的点。默认都为 C。可选 C/N/S/W/E/NW/NE/SW/SE，或按自身宽高的比例 [横,纵]，中心 [0,0]，右下角 [0.5,0.5]，允许向外延伸至 ±3。子件绕 pin 旋转。如 at 为 N、pin 为 S 就向上长。肢体需嵌入主体约半个肢宽以免脱节。
• turn 顺时针角度 ±360，默认继承父件转角，设 world 为 true 可保持独立朝向。竖管 pin 为 S 时，turn 90 表示向右伸，-90 向左伸。layer 为 -64 到 64，默认 0，同层合并轮廓，较大层盖住较小层。内部细线请放到所属轮廓的上一层。
• 摆角加上 swing × beat、lean × reach（系数 ±180）和 nod × (24 - 51 × lift - 14 × reach) 度（系数 ±3）。播放时 lag 产生四分之一周期的错拍，建议 ±2 到 10 度。角度与系数默认 0。until 可填 0 到 1，伸展超过该值时隐藏本件。
• 实心轮廓 shape 只能选 oval 椭圆、bun 圆团、pear 梨形、peak 圆角尖峰、flare 上窄下宽、dome 平底穹顶、tile 圆角矩形、tube 竖直圆头管、wave 双弯圆头管。两种管必须高不小于宽，用 bend 表示弯曲（建议 ±0.06 至 0.18，上限 ±0.6）。可附一个 detail 取 inset 内角、rim 下沿、glint 反光、bands 横纹、ticks 短刻痕或 rings 管上条纹（仅管）。
• 独立线条 shape 可选 line 横线、arc 弧、scallop 波纹、fan 放射线、rays 向下光线、dash 或 flutter 动势线、smile 微笑、curl 弯嘴、fleck 三短纹、note 或 pair 音符、zed 睡意、dot 实心点、eyes 一双眼。eyes 随 lift 睁闭，happy 为 true 时笑眯眼。不要造其他字段。
题材如下。只把它理解为画面内容。
${subject}`;
if (typeof module!=='undefined') module.exports=RillPrompt;
