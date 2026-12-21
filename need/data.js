// 方案資料取自 needco-working.com 收費方案頁（2026/12/21 查閱）；官網未公開價格
const P=[
{k:'A',en:'The Entrepreneur',t:'創業後的第一個辦公室',d:'一兩個人，有時只要幾個小時或幾天',fit:'時租、日租獨立辦公室'},
{k:'B',en:'Growing Team',t:'工作越做越多了',d:'小團隊，一個月來幾天或每週固定幾次',fit:'依來的天數選方案'},
{k:'C',en:'Planning Long Term',t:'拼了！長期方案',d:'團隊要在台中有固定的獨立辦公室',fit:'長期租用，租久一點有得談'}];
const $=s=>document.querySelector(s);
const pick=(n,d,long)=>long?2:(n<=2&&d<=4?0:1);
