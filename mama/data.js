// n 名稱 p 起價 hi 選配上限 k 系列 jar 醬瓶數 tea 茶盒/茶包組 v 官網標示素食
const D=[
{n:'影饗禮盒｜龍眼花茶 1 盒＋素食精選醬 1 入',p:900,k:'影饗',jar:1,tea:1,v:1},
{n:'影饗禮盒｜龍眼花茶 1 盒＋精選醬 1 入',p:900,hi:1300,k:'影饗',jar:1,tea:1},
{n:'山海禮盒｜小農系列（茶包 8 包＋果醬 2 瓶）',p:1020,k:'山海',jar:2,tea:1},
{n:'影饗禮盒｜精選醬 3 入',p:1120,hi:2320,k:'影饗',jar:3,tea:0},
{n:'影饗禮盒｜龍眼花茶 1 盒＋素食精選醬 2 入',p:1220,k:'影饗',jar:2,tea:1,v:1},
{n:'影饗禮盒｜龍眼花茶 1 盒＋精選醬 2 入',p:1220,hi:2020,k:'影饗',jar:2,tea:1},
{n:'山海禮盒｜精選醬 4 入',p:1380,hi:2980,k:'山海',jar:4,tea:0},
{n:'金典禮盒｜茶 2 盒＋精選醬 2 入',p:1630,hi:2430,k:'金典',jar:2,tea:2},
{n:'金典禮盒｜茶 2 盒＋精選醬 3 入',p:1950,hi:3150,k:'金典',jar:3,tea:2}];
const $=s=>document.querySelector(s),f=n=>n.toLocaleString('zh-TW');
const pick=(b,veg,logo)=>D.filter(x=>x.p<=b&&(!veg||x.v)&&(!logo||x.k==='影饗')).sort((a,c)=>c.p-a.p||(c.hi||0)-(a.hi||0));
const back=(iso,n)=>{const[y,m,d]=iso.split('-').map(Number),t=new Date(y,m-1,d);while(n){t.setDate(t.getDate()-1);if(t.getDay()%6)n--}return `${t.getMonth()+1}/${t.getDate()}`};
