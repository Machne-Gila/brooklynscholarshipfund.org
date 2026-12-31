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
}
