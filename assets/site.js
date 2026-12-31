{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],money=n=>'$'+Math.round(n).toLocaleString('en-US'),menu=document.getElementById('menu');
document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('nav a'))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false});
$$('[data-calc]').forEach(f=>{
  const q=s=>f.querySelector(s),range=q('input'),CAP=1700;let g=1;
  const draw=()=>{const gift=+range.value,cap=CAP*g,credit=Math.min(gift,cap),pct=Math.round(credit/gift*100);
    range.style.setProperty('--f',(gift-100)/4900*100+'%');q('.out').textContent=q('.r-gift').textContent=money(gift);
    q('.r-credit').textContent='−'+money(credit);q('.r-cost').textContent=money(gift-credit);q('.bar i').style.width=pct+'%';q('.bar b').textContent=pct+'% credited';
    q('.cap').textContent='Credit limit '+money(cap);
    q('.fine').textContent=(g===2?'Each spouse gives in their own name, up to $1,700 each. ':'')+(gift>cap?'The amount above '+money(cap)+' can be a regular deductible gift. ':'')+'Assumes you owe at least that much federal income tax. Unused credit carries forward up to 5 years.';
    q('.pledge').href='mailto:donations@brooklynscholarshipfund.org?subject='+encodeURIComponent('Pledge: '+money(gift))+'&body='+encodeURIComponent("I'd like to pledge a 2027 Section 25F gift of "+money(gift)+(g===2?' (my spouse and I, each giving in our own name).':'.'))};
  $$('.tog button',f).forEach(b=>b.addEventListener('click',()=>{g=+b.dataset.g;$$('.tog button',f).forEach(x=>x.setAttribute('aria-pressed',x===b));
    if(g===2&&+range.value===CAP)range.value=CAP*2;if(g===1&&+range.value===CAP*2)range.value=CAP;draw()}));
  range.addEventListener('input',draw);f.addEventListener('submit',e=>e.preventDefault());draw();
});
document.getElementById('year').textContent=new Date().getFullYear();

// Counts gifts that come from our Google ads. Off while the ID is empty. Only a visitor who arrives from an ad
// (Google adds gclid, gbraid or wbraid to the address) loads anything from Google. Google's cookie then lets the
// give page report that a gift was made. The ID looks like AW-123456789 and must match the give app's GOOGLE_ADS_ID.
const GOOGLE_ADS_ID='';
if(GOOGLE_ADS_ID&&/[?&](gclid|gbraid|wbraid)=/.test(location.search)&&!navigator.globalPrivacyControl){
  window.dataLayer=window.dataLayer||[];
  const gtag=function(){window.dataLayer.push(arguments)};
  gtag('consent','default',{ad_personalization:'denied',analytics_storage:'denied'});
  gtag('js',new Date());
  gtag('config',GOOGLE_ADS_ID,{send_page_view:false,allow_ad_personalization_signals:false,allow_enhanced_conversions:false});
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GOOGLE_ADS_ID);document.head.appendChild(s);
}
}
