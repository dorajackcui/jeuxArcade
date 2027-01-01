export const hosts = {
  fox:  {name:'狐仙', title:'守灯人', token:'狐火'},
  crane:{name:'鹤君', title:'渡水人', token:'鹤羽'},
  stag: {name:'鹿王', title:'寻灯人', token:'青鹿'},
  raven:{name:'玄鸦', title:'司钟人', token:'玄鸦'}
};

export const rules = {
  gate:  {name:'山门', short:'自留单张吉签可以再抽一次', text:'先选左端或右端，翻签前决定给谁。吉签点灯，凶签灭灯。点满自己的六盏灯，或熄灭对方的灯就赢。三阵抽完比灯数。狐仙借你一盏，你有四盏，她有两盏。'},
  tide:  {name:'回澜', tide:true, short:'单抽后，同侧新露出的签移到另一端', text:'单抽左签后，紧挨它的签自动移到最右边。右抽则相反。双签不移位。明暗和私看都跟随原签。'},
  spark: {name:'引灯', spark:true, short:'单抽灯芯签，送出也能再抽', text:'带金色灯芯的签随签阵移动。单抽它，无论吉凶、给谁，都能再抽一次。每回合仍最多两手，双签不触发。'},
  frost: {name:'封霜', frost:true, short:'单抽后封住同一端，双签解封', text:'单抽后，刚取签的一端结霜，下一手只能选另一端。可用合欢铃同时取两端并解封。末签和新阵不受封霜限制。'},
  summit:{name:'归灯', tide:true, spark:true, short:'单抽移位，单取灯芯可连动', text:'回澜与引灯同时生效。单抽后，同侧新露出的签移到另一端。单取灯芯签仍可连动。双签不移位、不连动。'},
  plain: {name:'常阵',short:'自留吉签可再抽，最多连续两手',text:'单抽一张吉签留给自己，能再抽一次。连续第二手和双签必定换手。'}
};

export const chapters = [
  {
    name:'朱门借火', host:'fox', rule:'gate', level:'gentle', lamps:[4,2],
    story:'你在山脚捡到一盏旧灯。灯纸上，妹妹歪歪扭扭写着你的名字。她进山找你，已经三天没回家。',
    line:'“她把灯留给了你。那她，拿什么照路？”',
    after:'狐仙递给你一根焦黑的灯捻。火光一亮，石阶上浮出一串小脚印，直通水边。',
    tip:'第一阵左起第二张必为吉。先选左签，用流风扇移走它，再把露出的吉签留给自己，就能连抽。'
  },
  {
    name:'鹤渡横波', host:'crane', rule:'tide', level:'gentle', lamps:[3,3],
    story:'桥下漂着许多灯。鹤君抖开一封浸湿的信。那是你每年都写、从没寄出的一封家书。',
    line:'“她等在对岸。你可还记得，自己离家多久了？”',
    after:'信纸透出半枚指印。你想起来了。三年前的这一晚，你在桥上松开了妹妹的手。',
    tip:'回澜会把相邻那张挪到另一端。先看被挤进内侧的是哪张签，再决定从哪边抽。'
  },
  {
    name:'深林引路', host:'stag', rule:'spark', level:'normal', lamps:[3,3],
    story:'松间挂满写着姓名的灯，唯有一盏熄了。鹿王低头，金角上缠着妹妹的红头绳。',
    line:'“这条路，活人走一遍，灯里的人走三年。”',
    after:'认出红绳的那一刻，你看见自己空空的袖子。原来，一直没回家的人是你。',
    tip:'灯芯凶签也有用。把它送出去就能让对面少一盏灯，自己还能再取一签。'
  },
  {
    name:'雪寺寒钟', host:'raven', rule:'frost', level:'normal', lamps:[3,3],
    story:'钟声把雪震落。妹妹站在寺前，正把自己灯里的油一滴滴倒进你的灯盏。玄鸦伸手拦住你。',
    line:'“等这盏灯烧尽，桥上就只能回去一个人了。”',
    after:'钟锤停在半空。你捧着两盏灯跑上石阶，发现狐仙一直在山顶等着。',
    tip:'连动同样受霜封。想拿左起第二张，可以用扇把它移到手边。双签能破霜。'
  },
  {
    name:'长明殿', host:'fox', rule:'summit', level:'normal', lamps:[3,3],
    story:'狐仙摘下灯罩，里面躺着一小片重叠的影子。一头是你，一头是当年抓着你衣袖的小姑娘。',
    line:'“这是最后一局。赢了，你来决定把灯留给谁。”',
    after:'天色将明。妹妹睡在殿门边，你手心里只剩最后一缕能照见归途的火。',
    tip:'回澜能把另一端的灯芯藏起来。合欢铃不会触发回澜，也能截走对方要用的灯芯。'
  }
];

export const endings = [
  {title:'灯照归人', choice:'把火交给妹妹', line:'她在桥头醒来。天亮了，袖口系着两截打了死结的红绳。每逢上元，山顶的狐仙身旁，总会多一个替人点灯的影子。'},
  {title:'万家灯火', choice:'把火分给山灯', line:'你拨开捻子，火星沿石阶一盏接一盏地亮起来。妹妹循着灯火下了山。此后她走过的每一扇窗里，都有人替你轻声道一句晚安。'}
];
export const ruleOf = state => rules[state.rule] || rules.plain;
export const hostOf = state => hosts[state.host] || hosts.fox;
export const numerals = '零一二三四五六七八九十';
export const indexName = i => i <= 10 ? numerals[i] : '十'+numerals[i-10];
