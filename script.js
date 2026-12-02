const data={"01":{title:"너도 그렇다",category:"FILM / NARRATIVE",description:"인물 사이의 거리와 말해지지 않은 감정을 따라가는 단편 영상 프로젝트입니다. 이 영역에 작품의 기획 의도, 시놉시스, 제작 과정과 최종 영상을 추가해 주세요."},"02":{title:"Visual Studies",category:"GRAPHIC DESIGN",description:"타이포그래피와 이미지의 관계를 탐구한 그래픽 디자인 작업입니다. 포스터 이미지, 디자인 콘셉트, 사용한 툴과 제작 과정을 추가할 수 있습니다."},"03":{title:"Between Realities",category:"AI / MOVING IMAGE",description:"AI 기반 이미지 생성과 영상 편집을 활용해 현실과 허상의 경계를 실험한 작업입니다. 생성 이미지와 영상, 프롬프트 및 후반 작업 과정을 추가해 주세요."},"04":{title:"실존과 허상",category:"SPATIAL MEDIA ART",description:"기억과 현재의 감정이 겹쳐지는 순간을 공간과 빛으로 표현하는 미디어 아트 프로젝트입니다. 설치 전경, 프로젝션 또는 LED 영상, 관객 경험을 보여 주세요."}};
const modal=document.querySelector(".modal"),close=()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""};
document.querySelectorAll(".open").forEach(btn=>btn.addEventListener("click",()=>{const id=btn.closest(".project").dataset.id,p=data[id];document.querySelector("#modal-cat").textContent="PROJECT / "+id+" — "+p.category;document.querySelector("#modal-title").textContent=p.title;document.querySelector("#modal-desc").textContent=p.description;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}));
document.querySelector(".close").addEventListener("click",close);modal.addEventListener("click",e=>{if(e.target===modal)close()});document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
document.querySelectorAll(".filters button").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filters .active").classList.remove("active");btn.classList.add("active");const f=btn.dataset.filter;document.querySelectorAll(".project").forEach(card=>card.hidden=f!=="all"&&card.dataset.category!==f)}));
const orb=document.querySelector(".orb");if(matchMedia("(pointer:fine)").matches)addEventListener("pointermove",e=>{orb.style.transform="translate("+((e.clientX/innerWidth-.5)*18)+"px,"+((e.clientY/innerHeight-.5)*18)+"px)"});

/* Pointer-responsive cube tilt. The cube unfolds on hover/focus. */
const cubeWrap=document.querySelector(".cube-wrap");
const cubeEl=document.querySelector(".cube");
if(cubeWrap&&cubeEl&&matchMedia("(pointer:fine)").matches){
  cubeWrap.addEventListener("pointermove",e=>{
    if(cubeWrap.matches(":hover")){
      const r=cubeWrap.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5;
      const y=(e.clientY-r.top)/r.height-.5;
      cubeEl.style.transform="rotateX("+(-y*9)+"deg) rotateY("+(x*9)+"deg)";
    }
  });
  cubeWrap.addEventListener("pointerleave",()=>{cubeEl.style.transform="";});
}
