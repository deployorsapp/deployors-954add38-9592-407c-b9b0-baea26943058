
try{
  const products={
    "عود":{store:"رونق",name:"عطر عود ملكي",price:349},
    "مسك":{store:"رونق",name:"دهن مسك فاخر",price:289},
    "عباية":{store:"بيت النورة",name:"عباية كتان",price:459},
    "حقيبة":{store:"بيت النورة",name:"حقيبة جلد طبيعي",price:529},
    "بن":{store:"دار القهوة",name:"بن قهوة مختصة",price:89},
    "أكواب":{store:"دار القهوة",name:"طقم أكواب قهوة",price:129}
  };
  function validPhone(value){return /^[+\d][\d\s-]{7,19}$/.test(value.trim())}
  function validate(id,ok,message){const field=document.getElementById(id),error=document.getElementById(id+"-error");if(!field||!error)return false;error.textContent=ok?"":message;field.setAttribute("aria-invalid",String(!ok));return ok}
  function showStatus(element,text,state){element.textContent=text;element.dataset.state=state}
  const orderForm=document.getElementById("order-form");
  if(orderForm)orderForm.addEventListener("submit",async event=>{
    event.preventDefault();
    const selected=document.getElementById("order-product").value,name=document.getElementById("order-name").value.trim(),phone=document.getElementById("order-phone").value.trim();
    const checks=[validate("order-product",Boolean(products[selected]),"اختر منتجًا."),validate("order-name",name.length>=2&&name.length<=60,"أدخل اسمًا من حرفين على الأقل."),validate("order-phone",validPhone(phone),"أدخل رقم تواصل صحيحًا.")];
    if(checks.includes(false))return;
    const button=orderForm.querySelector("button[type=submit]"),status=document.getElementById("order-status");button.disabled=true;showStatus(status,"جارٍ حفظ الطلب…","");
    try{
      if(!window.Deployors||typeof Deployors.save!=="function")throw new Error("خدمة الحفظ متاحة بعد نشر الموقع.");
      await Deployors.save("orders",{store:products[selected].store,items:[{name:products[selected].name,price:products[selected].price,quantity:1}],name,phone});
      showStatus(status,"حُفظ طلبك لدى صاحب الموقع. توجيهه للتاجر يحتاج ربطًا إضافيًا.","success");
    }catch(err){showStatus(status,err.message,"error")}finally{button.disabled=false}
  });
  const joinForm=document.getElementById("join-form");
  if(joinForm)joinForm.addEventListener("submit",async event=>{
    event.preventDefault();
    const store=document.getElementById("join-store-name").value.trim(),owner=document.getElementById("join-owner").value.trim(),phone=document.getElementById("join-phone").value.trim(),activity=document.getElementById("join-activity").value,plan=document.getElementById("join-plan").value;
    const checks=[validate("join-store-name",store.length>=2&&store.length<=60,"أدخل اسم متجر من حرفين على الأقل."),validate("join-owner",owner.length>=2&&owner.length<=60,"أدخل اسمك من حرفين على الأقل."),validate("join-phone",validPhone(phone),"أدخل رقم تواصل صحيحًا."),validate("join-activity",Boolean(activity),"اختر نوع النشاط."),validate("join-plan",Boolean(plan),"اختر الباقة.")];
    if(checks.includes(false))return;
    const button=joinForm.querySelector("button[type=submit]"),status=document.getElementById("join-status");button.disabled=true;showStatus(status,"جارٍ حفظ طلب الانضمام…","");
    try{
      if(!window.Deployors||typeof Deployors.save!=="function")throw new Error("خدمة الحفظ متاحة بعد نشر الموقع.");
      await Deployors.save("join-requests",{store,owner,phone,activity,plan});
      showStatus(status,"حُفظ طلب الانضمام. إنشاء المتجر يحتاج تجهيزًا لاحقًا.","success");
    }catch(err){showStatus(status,err.message,"error")}finally{button.disabled=false}
  });
  document.querySelectorAll(".field input,.field select").forEach(field=>field.addEventListener("input",()=>{const error=document.getElementById(field.id+"-error");if(error)error.textContent="";field.removeAttribute("aria-invalid")}));
}catch(err){}
