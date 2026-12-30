
document.documentElement.classList.add("js");
try{
  const button=document.getElementById("menu-button"),nav=document.getElementById("site-nav");
  if(button&&nav){
    button.addEventListener("click",()=>{const open=nav.classList.toggle("open");button.setAttribute("aria-expanded",String(open));button.setAttribute("aria-label",open?"إغلاق القائمة":"فتح القائمة")});
    nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","فتح القائمة")}});
  }
}catch(err){}
