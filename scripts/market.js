
try{
  const search=document.getElementById("stores-search"),category=document.getElementById("store-category"),storeCards=[...document.querySelectorAll(".store-card")],storeEmpty=document.getElementById("stores-empty");
  function filterStores(){
    const query=search.value.trim().toLowerCase(),kind=category.value;
    let count=0;
    storeCards.forEach(card=>{const match=(!query||(card.dataset.storeName+" "+card.dataset.category).toLowerCase().includes(query))&&(kind==="all"||kind===card.dataset.category);card.hidden=!match;if(match)count++});
    storeEmpty.hidden=count>0;
  }
  if(search&&category&&storeEmpty){search.addEventListener("input",filterStores);category.addEventListener("change",filterStores)}
  const productFilter=document.getElementById("product-store-filter"),productCards=[...document.querySelectorAll(".product-card")],productEmpty=document.getElementById("products-empty");
  function filterProducts(){let count=0;productCards.forEach(card=>{const match=productFilter.value==="all"||card.dataset.store===productFilter.value;card.hidden=!match;if(match)count++});productEmpty.hidden=count>0}
  if(productFilter&&productEmpty){productFilter.addEventListener("change",filterProducts);document.querySelectorAll(".store-select").forEach(button=>button.addEventListener("click",()=>{productFilter.value=button.dataset.store;filterProducts();document.getElementById("products").scrollIntoView({behavior:"smooth"})}))}
  document.querySelectorAll(".choose-product").forEach(button=>button.addEventListener("click",()=>{const select=document.getElementById("order-product"),section=document.getElementById("order");if(select&&section){select.value=button.dataset.product;section.scrollIntoView({behavior:"smooth"});select.focus({preventScroll:true})}}));
}catch(err){}
