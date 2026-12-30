const API_URL = "https://supplyhub-api.manjiros471.workers.dev/api/leads";

const products = [
 {name:"Профессиональная химия",category:"Профессиональная химия",desc:"Средства для ежедневной и генеральной уборки, кухни и санитарных зон."},
 {name:"Бумага и гигиена",category:"Гигиена и бумага",desc:"Туалетная бумага, полотенца, салфетки и диспенсерные системы."},
 {name:"Инвентарь для уборки",category:"Инвентарь",desc:"Мопы, тележки, держатели, щётки и профессиональные аксессуары."},
 {name:"Упаковка и одноразовые товары",category:"Упаковка",desc:"Контейнеры, пакеты, перчатки и расходные материалы для HoReCa."},
 {name:"Дезинфицирующие средства",category:"Профессиональная химия",desc:"Средства для обработки поверхностей и санитарных помещений."},
 {name:"Мешки и хозяйственные расходники",category:"Инвентарь",desc:"Мешки для мусора, губки, салфетки и вспомогательные товары."}
];

const grid=document.querySelector("#products"), search=document.querySelector("#search"), category=document.querySelector("#category");
function render(){
 const q=search.value.toLowerCase(), c=category.value;
 const list=products.filter(p=>(!c||p.category===c)&&(`${p.name} ${p.desc}`.toLowerCase().includes(q)));
 grid.innerHTML=list.map(p=>`<article class="product"><span class="tag">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p><button type="button" data-product="${p.name}">Запросить оптовую цену →</button></article>`).join("")||"<p>Ничего не найдено. Попробуйте изменить запрос.</p>";
}
search.addEventListener("input",render);
category.addEventListener("change",render);
render();

grid.addEventListener("click",e=>{
 const b=e.target.closest("[data-product]");
 if(b){
  document.querySelector('[name="message"]').value=`Интересует оптовое предложение: ${b.dataset.product}. Прошу связаться и уточнить условия.`;
  document.querySelector("#request").scrollIntoView({behavior:"smooth"});
 }
});

document.querySelectorAll("[data-kind]").forEach(b=>b.addEventListener("click",()=>{
 document.querySelector('[name="kind"]').value=b.dataset.kind;
}));

const form=document.querySelector("#leadForm");
const status=document.querySelector("#formStatus");
form.addEventListener("submit",async e=>{
 e.preventDefault();
 const button=form.querySelector('button[type="submit"]');
 const data=Object.fromEntries(new FormData(form));
 button.disabled=true;
 status.textContent="Отправляем запрос…";
 try{
  const response=await fetch(API_URL,{
   method:"POST",
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify(data)
  });
  const result=await response.json().catch(()=>({}));
  if(!response.ok||!result.ok) throw new Error(result.error||"Не удалось отправить заявку");
  status.textContent="Спасибо! Заявка принята. Номер: "+result.id+". Мы свяжемся с вами.";
  form.reset();
 }catch(error){
  status.textContent="Не удалось отправить заявку. Попробуйте позже или свяжитесь с нами другим способом.";
  console.error("SUPPLYHUB lead submission failed:",error);
 }finally{
  button.disabled=false;
 }
});
