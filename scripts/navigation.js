
document.documentElement.classList.add("js");
try{
const menu=document.getElementById("menu-button"),nav=document.getElementById("site-nav");
function showView(name){const target=document.querySelector('[data-view="'+name+'"]');if(!target)return;document.querySelectorAll("[data-view]").forEach(view=>view.classList.toggle("active",view===target));document.body.classList.toggle("join-open",name==="join");if(nav)nav.classList.remove("open");if(menu){menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","فتح القائمة")}document.getElementById("top").scrollIntoView({behavior:"smooth",block:"start"})}
window.showMarketView=showView;
document.querySelectorAll("[data-open-join]").forEach(link=>link.addEventListener("click",event=>{event.preventDefault();showView("join")}));
document.querySelectorAll("[data-go-home]").forEach(link=>link.addEventListener("click",event=>{event.preventDefault();showView("market")}));
if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"إغلاق القائمة":"فتح القائمة")});nav.addEventListener("click",event=>{if(event.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}})}
}catch(err){}
