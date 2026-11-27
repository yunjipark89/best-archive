// 29CM 베스트 수집 — https://www.29cm.co.kr 페이지에서 실행 (일간·여성·전체연령 기준)
window.__res=null;window.__prog="시작";
(async()=>{
const N=30, sleep=ms=>new Promise(r=>setTimeout(r,ms));
const CATS=[["all","전체",""],["268100100","여성의류 전체","268100100"],["268103100","상의","268100100&categoryMediumCode=268103100"],["268105100","니트웨어","268100100&categoryMediumCode=268105100"],["268102100","아우터","268100100&categoryMediumCode=268102100"],["268106100","바지","268100100&categoryMediumCode=268106100"],["268107100","스커트","268100100&categoryMediumCode=268107100"],["268104100","원피스","268100100&categoryMediumCode=268104100"],["268117100","셋업","268100100&categoryMediumCode=268117100"],["268110100","홈웨어","268100100&categoryMediumCode=268110100"],["269100100","여성가방","269100100"],["270100100","여성슈즈","270100100"],["271100100","여성액세서리","271100100"],["305100100","여성주얼리","305100100"],["310100100","여성모자","310100100"],["266100100","뷰티","266100100"],["291100100","가구/인테리어","291100100"],["292100100","주방/생활","292100100"],["293100100","가전","293100100"],["294100100","컴퓨터/디지털","294100100"],["289100100","푸드","289100100"],["286100100","레저","286100100"],["290100100","키즈","290100100"]];
function get(d){const m=new Map();for(const a of d.querySelectorAll('a[href*="/product/catalog/"]')){const id=a.href.match(/catalog\/(\d+)/)[1];if(m.has(id))continue;let c=a;while(c&&!(c.querySelector('img')&&/^\d+\n/.test(c.innerText||'')&&c.querySelector('a[href*="/store/brand/"]')))c=c.parentElement;if(!c)continue;if(new Set([...c.querySelectorAll('a[href*="/product/catalog/"]')].map(x=>x.href)).size>1)continue;const L=c.innerText.split('\n').map(s=>s.trim()).filter(Boolean);const brand=(c.querySelector('a[href*="/store/brand/"]').innerText||'').trim().split('\n')[0];const bi=L.indexOf(brand);const disc=L.find(s=>/^\d+%$/.test(s));const pi=L.findIndex((s,k)=>k>bi+1&&/^[\d,]+$/.test(s)&&s.length>=4);const im=c.querySelector('img');m.set(id,{r:+L[0],s:brand,n:L[bi+1],p:pi>=0?+L[pi].replace(/,/g,''):null,d:disc?+disc.slice(0,-1):0,i:im.currentSrc||im.src,u:'https://www.29cm.co.kr/product/'+id,x:''});}return [...m.values()].filter(x=>x.r>0).sort((a,b)=>a.r-b.r);}
async function grab(q){
  const f=document.createElement('iframe');f.style.cssText='position:fixed;left:0;top:0;width:1000px;height:4000px;opacity:0.01;pointer-events:none;z-index:-1';
  f.src='https://www.29cm.co.kr/best-products?period=DAILY&ranking=POPULARITY&gender=F&age=ALL'+(q?'&categoryLargeCode='+q:'');document.body.appendChild(f);
  let it=[];for(let i=0;i<40;i++){await sleep(400);try{const d=f.contentDocument;if(d&&d.querySelector('a[href*="/product/catalog/"]')){await sleep(800);it=get(d);break;}}catch(e){}}
  for(let i=0;i<8&&it.length<N;i++){try{f.contentWindow.scrollTo(0,f.contentDocument.body.scrollHeight);await sleep(1200);it=get(f.contentDocument);}catch(e){break;}}
  f.remove();return it.slice(0,N);
}
const out={channel:"29cm",collectedAt:new Date().toISOString(),cats:[]};
for(const [key,name,q] of CATS){ try{ window.__prog=(out.cats.length+1)+"번째 카테고리";out.cats.push({key,name,items:await grab(q)}); }catch(e){ window.__prog=(out.cats.length+1)+"번째 카테고리";out.cats.push({key,name,items:[],err:String(e)}); } }
window.__res=JSON.stringify(out);
})().catch(e=>{window.__res=JSON.stringify({error:String(e)})});
"started"
