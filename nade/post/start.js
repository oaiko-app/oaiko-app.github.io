'use strict';
window.oaikoPost(document.getElementById('postOffice'),{
 initial:new URLSearchParams(location.search).get('from'),
 art:{"walk0":[[10,10,547,334],"life/walk0.webp"],"walk1":[[10,10,545,335],"life/walk1.webp"],"walk2":[[10,10,543,335],"life/walk2.webp"],"walk3":[[10,10,561,338],"life/walk3.webp"],"turn1":[[0,10,582,446],"life/turn1.webp"],"turn2":[[10,10,535,485],"life/turn2.webp"],"peek1":[[10,10,506,401],"life/peek1.webp"],"peek2":[[10,10,508,401],"life/peek2.webp"],"peek3":[[10,10,509,441],"life/peek3.webp"],"rest0":[[10,10,510,448],"life/rest0.webp"],"rest1":[[10,10,570,375],"life/rest1.webp"],"rest2":[[10,10,600,337],"life/rest2.webp"],"rest3":[[10,10,584,323],"life/rest3.webp"],"wash1":[[10,10,385,540],"life/wash1.webp"],"wash2":[[10,10,384,540],"life/wash2.webp"]},
 breedSheets:{"black":"life-breeds/black.webp","campbell":"life-breeds/campbell.webp","cream":"life-breeds/cream.webp","djungarian":"life-breeds/djungarian.webp","longhair":"life-breeds/longhair.webp","normal":"life-breeds/normal.webp","panda":"life-breeds/panda.webp","pearl":"life-breeds/pearl.webp","robo":"life-breeds/robo.webp","satin":"life-breeds/satin.webp"}
});
document.getElementById('loading').remove();
