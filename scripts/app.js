
try{
document.querySelectorAll('a[href^="#"]:not([data-open-join]):not([data-go-home])').forEach(link=>link.addEventListener("click",event=>{const id=link.getAttribute("href").slice(1),target=document.getElementById(id);if(target){event.preventDefault();target.scrollIntoView({behavior:"smooth",block:"start"})}}));
}catch(err){}
