export const names=['The Gate','Limbo','Lust','Gluttony','Greed','Wrath','Heresy','Violence','Fraud','Treachery'];
export const numerals=['','I','II','III','IV','V','VI','VII','VIII','IX'];
export const notes=[
  '',
  'Within seven walls the poets go on talking. They have all the time in the world, and no hope of leaving.',
  'Minos coils his tail to pass sentence. The wind has torn Paolo and Francesca from their book. It will never put them down.',
  'Dirty rain falls without a break. Three hungry heads share one stomach, and nobody gets to finish lunch.',
  'One side saved everything, the other spent it all. They push the same weights back and forth under the eye of Plutus.',
  'Phlegyas ferries the poets across the Styx. The angry fight on the surface. Under the mud, the sullen mutter.',
  'Inside the walls of Dis, Farinata rises from a burning tomb. Here even a conversation about politics gets heated.',
  'A river, a thorn wood and a desert divide this circle in three. Watch for the Minotaur, the centaurs and the Harpies.',
  'Geryon wears an honest face and hides a sting. Behind him, ten crooked ditches hold the specialists in deception.',
  'The wind from six wings freezes the lake of Cocytus. At the centre of the Earth, the jailer is a prisoner too.'
];
export const cantos=['','IV','V','VI','VII','VII – VIII','IX – XI','XII – XVII','XVIII – XXX','XXXII – XXXIV'];
// vault, haze, light, distant scenery, foreground, enamel, gold leaf
export const colors=[
 ['#4b1824','#a52e20','#ffb935','#84261a','#34212a','#8d241c','#ffbf57'],
 ['#197072','#e79b4a','#ffe7a0','#bd6240','#753633','#245254','#ffbe56'],
 ['#372444','#8c5687','#ffb584','#7d3854','#46243e','#83314a','#f69767'],
 ['#13333a','#3e8277','#dfcb69','#285256','#1c3437','#26514c','#c7d572'],
 ['#873322','#ed8b22','#ffec85','#af5425','#5a2723','#923025','#ffcc58'],
 ['#12323d','#b54c30','#ffae4a','#663341','#362335','#175557','#f39843'],
 ['#561229','#db3524','#ffe06c','#9e201d','#491528','#811827','#ff8b31'],
 ['#371429','#b22b25','#ff933b','#712026','#370e20','#5e2130','#fa7242'],
 ['#211531','#864059','#fc9e54','#582033','#2d182e','#623044','#f19e40'],
 ['#0d2143','#288aaf','#e2ffee','#22648e','#143654','#144670','#8beafa']
];
export const ratio=.95;
export const scale=i=>ratio**(i-1);
export const level=i=>-605*(1-ratio**(i-1))*ratio/(1-ratio);
export const hole=i=>i===9?0:520-33*i;
