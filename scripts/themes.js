
try{
  const previews={perfume:{store:"رونق",title:"عطور تترك أثرًا",description:"تفاصيل شرقية بروح معاصرة.",price:"349 ر.س",photo:"perfume-oud",alt:"عطر عود ملكي"},fashion:{store:"بيت النورة",title:"أناقة تشبهك",description:"قطع مختارة بتفاصيل هادئة.",price:"459 ر.س",photo:"abaya-black",alt:"عباية كتان"},coffee:{store:"دار القهوة",title:"لحظتك تبدأ بفنجان",description:"بن مختص لأوقاتك اليومية.",price:"89 ر.س",photo:"coffee-beans",alt:"بن قهوة مختصة"}};
  document.querySelectorAll("[data-preview]").forEach(button=>button.addEventListener("click",()=>{
    const item=previews[button.dataset.preview];if(!item)return;
    document.querySelectorAll("[data-preview]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    document.getElementById("preview-store").textContent=item.store;
    document.getElementById("preview-title").textContent=item.title;
    document.getElementById("preview-description").textContent=item.description;
    document.getElementById("preview-price").textContent=item.price;
    const image=document.getElementById("preview-image");image.setAttribute("data-photo",item.photo);image.alt=item.alt;
  }));
}catch(err){}
