
try{
  document.querySelectorAll(".plan-choice").forEach(button=>button.addEventListener("click",()=>{
    const select=document.getElementById("join-plan"),section=document.getElementById("join");
    if(select&&section){select.value=button.dataset.plan;section.scrollIntoView({behavior:"smooth"});select.focus({preventScroll:true})}
  }));
}catch(err){}
