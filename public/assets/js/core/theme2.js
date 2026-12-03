(function(){
 const root=document.documentElement,btn=document.getElementById("themeBtn"),meta=document.querySelector('meta[name="theme-color"]');
 const mq=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;
 const saved=()=>{try{const v=localStorage.getItem("prabu.theme");return v==="dark"||v==="light"?v:null}catch(e){return null}};
 function apply(t){root.setAttribute("data-theme",t);const d=t==="dark";btn.textContent=d?"☀️":"🌙";const l=d?"Beralih ke mode terang":"Beralih ke mode gelap";btn.title=l;btn.setAttribute("aria-label",l);if(meta)meta.setAttribute("content",d?"#18202a":"#3560d8")}
 window.PrabuThemeApply=apply;
 apply(root.getAttribute("data-theme")||"light");
 btn.addEventListener("click",()=>{const n=root.getAttribute("data-theme")==="dark"?"light":"dark";apply(n);try{localStorage.setItem("prabu.theme",n)}catch(e){};if(window.PrabuCloud)PrabuCloud.api("ui.save",{key:"prabu.theme",value:n}).catch(()=>{})});
 if(mq&&mq.addEventListener)mq.addEventListener("change",e=>{if(!saved())apply(e.matches?"dark":"light")});
  const lo=document.getElementById("logoutBtn");
  if(lo)lo.addEventListener("click",()=>{if(window.PrabuCloud)PrabuCloud.logout().catch(()=>{location.href="login.php"});else location.href="login.php"});
})();