// 지그재그 랭킹 수집 — https://zigzag.kr 페이지에서 실행 (카테고리 페이지를 숨은 프레임으로 열어 읽음)
window.__res=null;window.__prog="시작";
(async()=>{
const N=30, sleep=ms=>new Promise(r=>setTimeout(r,ms));
const CATS=[["474","상의"],["2757","니트/카디건"],["436","아우터"],["547","팬츠"],["560","스커트"],["507","원피스"],["538","투피스/세트"],["833","트레이닝"],["845","플러스사이즈"],["795","이너웨어/잠옷"],["582","슈즈"],["623","가방"],["633","주얼리"],["689","패션잡화"],["751","비치웨어"],["2760","임부복"],["1100","스킨케어"],["1102","베이스메이크업"],["1103","아이메이크업"],["1104","립메이크업"],["1671","헤어"],["1107","바디"],["1742","향수"],["2671","폰꾸미기"],["1862","디지털/가전"],["1880","문구/취미"],["1568","홈데코/조명"],["1569","생활용품"],["1575","키친"],["1888","여행용품"],["3382","푸드"]];
function get(d){const m=new Map();for(const a of d.querySelectorAll('a.product-card-link')){const id=(a.href.match(/products\/(\d+)/)||[])[1];if(!id||m.has(id))continue;let c=a.parentElement;while(c&&!(c.querySelector('img')&&/^\d+\n/.test(c.innerText||'')))c=c.parentElement;if(!c||c.querySelectorAll('a.product-card-link').length>2)continue;const L=c.innerText.split('\n').map(s=>s.trim()).filter(Boolean);const pi=L.findIndex((s,k)=>k>2&&/^[\d,]+~?$/.test(s)&&s.length>=4);const disc=L.find(s=>/^\d+%$/.test(s));const imgs=[...c.querySelectorAll('img')].map(x=>x.currentSrc||x.src);const img=imgs.find(s=>/product-image/.test(s))||imgs[0];m.set(id,{r:+L[0],s:L[1],n:L[2],p:pi>=0?+L[pi].replace(/[,~]/g,''):null,d:disc?+disc.slice(0,-1):0,i:img,u:'https://zigzag.kr/catalog/products/'+id,x:''});}const seen=new Set();return [...m.values()].filter(x=>x.r>0).sort((a,b)=>a.r-b.r).filter(x=>!seen.has(x.r)&&seen.add(x.r));}
async function grab(code){
  const f=document.createElement('iframe');f.style.cssText='position:fixed;left:0;top:0;width:1000px;height:3000px;opacity:0.01;pointer-events:none;z-index:-1';
  f.src='https://zigzag.kr/pages/srp-clp-category?category_id='+code;document.body.appendChild(f);
  let it=[];for(let i=0;i<40;i++){await sleep(400);try{const d=f.contentDocument;if(d&&/실시간 .* 랭킹/.test(d.body.innerText||'')){it=get(d);if(it.length>=20)break;}}catch(e){}}
  if(it.length<20){try{f.contentWindow.scrollTo(0,4000);await sleep(1500);const it2=get(f.contentDocument);if(it2.length>it.length)it=it2;}catch(e){}}
  f.remove();return it.slice(0,N);
}
const out={channel:"zigzag",collectedAt:new Date().toISOString(),cats:[]};
for(const [code,name] of CATS){ try{ window.__prog=(out.cats.length+1)+"번째 카테고리";out.cats.push({key:code,name,items:await grab(code)}); }catch(e){ window.__prog=(out.cats.length+1)+"번째 카테고리";out.cats.push({key:code,name,items:[],err:String(e)}); } }
window.__res=JSON.stringify(out);
})().catch(e=>{window.__res=JSON.stringify({error:String(e)})});
"started"
