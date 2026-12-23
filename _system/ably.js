// 에이블리 랭킹 수집 — https://m.a-bly.com/ (홈) 페이지에서 실행. 스크립트가 '랭킹' 탭을 눌러 이동함
window.__res=null;window.__prog="시작";
(async()=>{
const TOP=['패션','라이프','뷰티','디지털','푸드'];
const N=100, sleep=ms=>new Promise(r=>setTimeout(r,ms));
const leafs=t=>[...document.querySelectorAll('div,span')].filter(e=>e.childElementCount===0&&e.textContent.trim()===t);
const firstHref=()=>(document.querySelector('a[href*="/goods/"]')||{}).href;
const get=()=>{const m=new Map();for(const a of document.querySelectorAll('a[href*="/goods/"]')){const id=(a.href.match(/goods\/(\d+)/)||[])[1];if(!id||m.has(id))continue;let c=a;while(c&&!(c.querySelector('img[src*="GOODS_THUMB"]')&&/^\d+$/.test((c.innerText||'').split('\n')[0].trim())))c=c.parentElement;if(!c)continue;const L=c.innerText.split('\n').map(s=>s.trim()).filter(s=>s&&!/^\d{1,2}\/\d{1,2}$|오픈$|^AD$/.test(s));const pi=L.findIndex((s,k)=>k>2&&/^[\d,]+$/.test(s)&&s.length>=4);const disc=L.find(s=>/^\d+%$/.test(s));m.set(id,{r:+L[0],s:L[1].replace(/^브랜드 /,''),n:L[2],p:pi>=0?+L[pi].replace(/,/g,''):null,d:disc?+disc.slice(0,-1):0,i:c.querySelector('img[src*="GOODS_THUMB"]').src,u:'https://m.a-bly.com/goods/'+id,x:L.find(s=>/구매중/.test(s))||''});}return [...m.values()].sort((a,b)=>a.r-b.r);};
async function grab(label){
  window.scrollTo(0,0);document.querySelectorAll('div').forEach(d=>{if(d.scrollTop>0)d.scrollTop=0;});
  const before=firstHref();
  if(label){let c;if(TOP.includes(label)){let row=leafs('플레이스')[0];while(row&&!row.innerText.includes('패션'))row=row.parentElement;c=row?[...row.querySelectorAll('div,span')].filter(e=>e.childElementCount===0&&e.textContent.trim()===label):[];}else c=leafs(label);if(!c.length)throw new Error('탭 없음: '+label);c[c.length-1].click();}
  for(let i=0;i<20;i++){await sleep(300);const f=firstHref();if(f&&f!==before)break;}
  await sleep(800);
  let it=get();
  for(let i=0,last=0,stall=0;i<90&&it.length<N&&stall<8;i++){window.scrollTo(0,document.body.scrollHeight);document.querySelectorAll('div').forEach(d=>{if(d.scrollHeight>d.clientHeight+50&&getComputedStyle(d).overflowY!=='visible')d.scrollTop=d.scrollHeight;});await sleep(900);it=get();if(it.length===last)stall++;else{stall=0;last=it.length;}}
  const seen=new Set();return it.filter(x=>x.r>0&&!seen.has(x.r)&&seen.add(x.r)).slice(0,N);
}
for(let i=0;i<20&&!leafs("랭킹").length;i++)await sleep(300);
if(!/\/ranking/.test(location.pathname)){const r=leafs("랭킹");r[0].click();for(let i=0;i<30&&!leafs("플레이스").length;i++)await sleep(300);await sleep(4000);}
const out={channel:"ably",collectedAt:new Date().toISOString(),cats:[]};
const plan=[["전체","전체",null],["패션","패션 전체","패션"],["상의","상의","상의"],["아우터","아우터","아우터"],["팬츠","팬츠","팬츠"],["스커트","스커트","스커트"],["원피스/세트","원피스/세트","원피스/세트"],["트레이닝","트레이닝","트레이닝"],["빅사이즈","빅사이즈","빅사이즈"],["비치웨어","비치웨어","비치웨어"],["신발","신발","신발"],["가방","가방","가방"],["패션소품","패션소품","패션소품"],["주얼리","주얼리","주얼리"],["언더웨어","언더웨어","언더웨어"],["홈웨어","홈웨어","홈웨어"],["뷰티","뷰티","뷰티"],["라이프","라이프","라이프"],["디지털","디지털","디지털"],["푸드","푸드","푸드"]];
for(const [key,name,label] of plan){
  try{ window.__prog=(out.cats.length+1)+"번째 카테고리";let items=await grab(label);for(let t=0;t<2&&items.length<N;t++){await sleep(2000);const again=await grab(label);if(again.length>items.length)items=again;}out.cats.push({key,name,items}); }catch(e){ window.__prog=(out.cats.length+1)+"번째 카테고리";out.cats.push({key,name,items:[],err:String(e)}); }
}
window.__res=JSON.stringify(out);
})().catch(e=>{window.__res=JSON.stringify({error:String(e)})});
"started"
