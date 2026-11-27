// 무신사 랭킹 수집 — https://www.musinsa.com 페이지에서 실행
window.__res=null;window.__prog="시작";
(async()=>{
const N=30;
const CATS=[["000","전체"],["001","상의"],["002","아우터"],["003","바지"],["100","원피스/스커트"],["004","가방"],["103","신발"],["120","모자"],["101","소품"],["026","속옷/홈웨어"],["104","뷰티"],["017","스포츠/레저"],["102","디지털/라이프"],["122","푸드/헬스"],["106","키즈"]];
const out={channel:"musinsa",collectedAt:new Date().toISOString(),cats:[]};
for(const [code,name] of CATS){
  try{
    const j=await (await fetch(`https://api.musinsa.com/api2/hm/web/v5/pans/ranking/sections/199?storeCode=musinsa&categoryCode=${code}&gf=F`,{credentials:'include'})).json();
    const items=j.data.modules.filter(m=>m.type==='MULTICOLUMN').flatMap(m=>m.items||[]).filter(i=>i.type==='PRODUCT_COLUMN');
    window.__prog=(out.cats.length+1)+"번째 카테고리";out.cats.push({key:code,name,items:items.slice(0,N).map((i,k)=>({r:i.image.rank||k+1,s:i.info.brandName,n:i.info.productName,p:i.info.finalPrice,d:i.info.discountRatio||0,i:i.image.url,u:i.onClick.url,x:((i.image.labels||[])[0]||{}).text||''}))});
  }catch(e){ window.__prog=(out.cats.length+1)+"번째 카테고리";out.cats.push({key:code,name,items:[],err:String(e)}); }
  await new Promise(r=>setTimeout(r,300));
}
window.__res=JSON.stringify(out);
})().catch(e=>{window.__res=JSON.stringify({error:String(e)})});
"started"
