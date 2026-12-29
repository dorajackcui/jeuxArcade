// Compact route index. A stop is a place to look around, not a quest.
// Alternate views are the same world at different marks in the timetable.
// [camera, name, seconds, optional wind time, only when pasture is open]
export const places=[
  {id:'church',name:'劳特布龙嫩',local:'Lauterbrunnen',icon:'chapel',hour:6.69,views:[
    ['cover','桥上的清晨',-121],['church','围着钟楼',-114],['postLT','寄信的人',-115.31],
    ['veil','崖下听水',-102],['bank','沿着白吕奇讷河',-79]
  ]},
  {id:'lower',name:'谷底车站',local:'Talstation',icon:'lift',hour:7.36,views:[
    ['streetLT','站前街',-92],['boardingL','等候上山',7.43],['daybreak','关门前',30.31],
    ['lowerLift','一号塔',49.79],['tower','离开村子',94.29],['overheadGr','越过树梢',237.1]
  ]},
  {id:'upper',name:'山林换乘站',local:'Grütschalp',icon:'train',hour:8.59,views:[
    ['loggia','看台',274],['terraceGr','靠窗的座位',331],['walkGr','走向列车',310.84],
    ['mailGr','搬运邮袋',315.65],['boardGr','等候发车',325]
  ]},
  {id:'water',name:'铁桥上游',local:'Staubbach',icon:'brook',hour:10.15,views:[
    ['base','溪水上的列车',536.574],['counterstream','上游',530.54],['foot','从树梢看桥',535.768],
    ['crest','听见牛铃',421.07,3.9,true],['blacknose','黑鼻小羊',587.16,.319,true]
  ]},
  {id:'winter',name:'温特雷格',local:'Winteregg',icon:'parasol',hour:13.63,views:[
    ['double','站台会车',639.744],['parallel','双线的午后',662.032],['folding','咖啡座',640.316],
    ['swing','花丛与秋千',673],['ride','坐上秋千',676,12.423]
  ]},
  {id:'pasture',name:'高山牧道',local:'Höhenweg',icon:'fir',hour:15.35,views:[
    ['ravine','石拱桥',737.875],['heifer','回头的牛犊',745,3.25,true],
    ['steeples','隔着草坡',745.03],['viaduct','穿进杉林',758.725],['lastBridge','村口的桥',961.566]
  ]},
  {id:'station',name:'米伦车站',local:'Mürren BLM',icon:'envelope',hour:18.48,views:[
    ['squareM','站前小广场',1108.473],['stepM','下车',1006.92],['delivery','卸车',1019.934],
    ['stepsM','最后几级台阶',1088.166],['destination','旅馆门廊',1124.461],
    ['handover','到了',1129.454],['letter','她的信',1136.701]
  ]},
  {id:'home',name:'米伦村心',local:'Mürren',icon:'mountains',hour:18.77,views:[
    ['eye','黄路标与雪山',1391],['street','灯火之间',1397],['alongside','遇见一只猫',1453.18],
    ['twin','俯瞰村子',1449],['bird/10/.868','乘着山风',1446,19.914]
  ]}
];
export const fromChapter=[0,1,2,3,4,5,6,7];
export const localName={lower:'谷底车站',upper:'山林换乘站',winter:'温特雷格',village:'米伦'};
export const stationId={lower:1,upper:2,winter:4,village:6};
export function routeViews(stop,season){
  return places[stop].views.filter(q=>!q[4]||season!=='winter');
}
export function locationOf(stop,camera){
  return places[stop].views.find(q=>q[0]===camera);
}

// A three-way photo album and departure board use the same names.
// Continuous time can be scrubbed all the way back down, including stops.
export const tickets=[
  {key:'aerial',title:'吊厢上山',subtitle:'谷底 → 换乘站',id:'lift',start:35,end:275,from:'lower',to:'upper',icon:'lift'},
  {key:'mail',title:'开往米伦',subtitle:'换乘站 → 米伦',id:0,start:337,end:997,from:'upper',to:'village',icon:'train'},
  {key:'local',title:'离开米伦',subtitle:'米伦 → 换乘站',id:1,start:337,end:997,from:'village',to:'upper',icon:'train'},
  {key:'down',title:'吊厢下山',subtitle:'换乘站 → 谷底',id:'lift',start:382,end:622,from:'upper',to:'lower',icon:'lift'}
];
export function carriage(t){
  return t.id==='lift'?[
    ['platformHorizon','临窗'],['glass','俯望'],['viewGr','山林侧'],['chase','车外'],['terrace','侧窗']
  ]:[
    ['drive','司机室'],['wideSill','山谷侧'],['left','山坡侧'],['chase','车外'],['aboard','客舱']
  ];
}
