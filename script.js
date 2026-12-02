const data={"01":{title:"너도 그렇다",category:"FILM / NARRATIVE",description:"인물 사이의 거리와 말해지지 않은 감정을 따라가는 단편 영상 프로젝트입니다. 작품의 기획 의도, 시놉시스, 제작 과정과 최종 영상을 추가해 주세요."},"02":{title:"Visual Studies",category:"GRAPHIC DESIGN",description:"타이포그래피와 이미지의 관계를 탐구한 그래픽 디자인 작업입니다. 포스터 이미지, 디자인 콘셉트, 사용한 툴과 제작 과정을 추가할 수 있습니다."},"03":{title:"Between Realities",category:"AI / MOVING IMAGE",description:"AI 기반 이미지 생성과 영상 편집을 활용해 현실과 허상의 경계를 실험한 작업입니다. 생성 이미지와 영상, 프롬프트 및 후반 작업 과정을 추가해 주세요."},"04":{title:"실존과 허상",category:"SPATIAL MEDIA ART",description:"기억과 현재의 감정이 겹쳐지는 순간을 공간과 빛으로 표현하는 미디어 아트 프로젝트입니다. 설치 전경, 프로젝션 또는 LED 영상, 관객 경험을 보여 주세요."}};
const modal=document.querySelector(".modal");
const closeModal=()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";};
document.querySelectorAll(".project .open").forEach(btn=>btn.addEventListener("click",()=>{const project=btn.closest(".project"),item=data[project.dataset.id];if(!item)return;document.querySelector("#modal-cat").textContent="PROJECT / "+project.dataset.id+" — "+item.category;document.querySelector("#modal-title").textContent=item.title;document.querySelector("#modal-desc").textContent=item.description;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}));
document.querySelector(".close").addEventListener("click",closeModal);modal.addEventListener("click",event=>{if(event.target===modal)closeModal();});document.addEventListener("keydown",event=>{if(event.key==="Escape")closeModal();});
document.querySelectorAll(".filters button").forEach(button=>button.addEventListener("click",()=>{document.querySelector(".filters .active")?.classList.remove("active");button.classList.add("active");const filter=button.dataset.filter;document.querySelectorAll("#works .project").forEach(card=>{card.hidden=filter!=="all"&&card.dataset.category!==filter;});requestAnimationFrame(renderScroll);}));
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const projects=[...document.querySelectorAll("#works .scroll-project")];
if(!reduceMotion&&"IntersectionObserver"in window){const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target);}}),{threshold:.05});projects.forEach(project=>observer.observe(project));}else projects.forEach(project=>project.classList.add("is-visible"));
const progress=document.querySelector(".scroll-progress"),heroTitle=document.querySelector(".hero-title");
let scheduled=false;
function renderScroll(){
 const max=document.documentElement.scrollHeight-window.innerHeight;
 if(progress)progress.style.width=(max>0?window.scrollY/max*100:0)+"%";
 if(!reduceMotion&&heroTitle&&window.scrollY<window.innerHeight){const amount=window.scrollY/window.innerHeight;heroTitle.style.transform="translate3d(0,"+(amount*42)+"px,0)";heroTitle.style.opacity=String(1-amount*.22);}
 if(!reduceMotion)projects.forEach(project=>{
  if(project.hidden)return;
  const cube=project.querySelector(".art-cube"),info=project.querySelector(".info"),open=project.querySelector(".open");
  if(!cube||!open)return;
  const rect=project.getBoundingClientRect(),center=rect.top+rect.height/2,dist=(center-window.innerHeight*.5)/(window.innerHeight*.9);
  const clamped=Math.max(-1.25,Math.min(1.25,dist));
  cube.style.setProperty("--scroll-turn",(clamped*-13)+"deg");
  cube.style.setProperty("--scroll-tilt",(clamped*7)+"deg");
  cube.style.setProperty("--cube-scale",String(1-Math.min(1,Math.abs(clamped))*.12));
  if(info){info.style.setProperty("--info-opacity",String(Math.max(.2,1-Math.max(0,Math.abs(clamped)-.35)*1.1)));info.style.setProperty("--info-y",(clamped*32)+"px");}
 });
 scheduled=false;
}
window.addEventListener("scroll",()=>{if(!scheduled){window.requestAnimationFrame(renderScroll);scheduled=true;}},{passive:true});
window.addEventListener("resize",renderScroll);renderScroll();
