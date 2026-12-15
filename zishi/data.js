const D={items:[{id:'6',name:'龍眼蜜酥餅綜合 6 入',price:450},{id:'12',name:'龍眼蜜酥餅綜合 12 入',price:850}],tier:20,off:.95,freeShip:3};
const calc=(id,n)=>{const p=D.items.find(x=>x.id===id),sub=p.price*n,total=n>=D.tier?Math.round(sub*D.off):sub;return{p,sub,total,save:sub-total,ship:n>=D.freeShip}};
const $=s=>document.querySelector(s),fmt=n=>n.toLocaleString('zh-TW');
