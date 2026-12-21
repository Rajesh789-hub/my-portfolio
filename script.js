const links=document.getElementById("links"),menu=document.getElementById("menu");
const toggle=o=>{links.classList.toggle("open",o);menu.setAttribute("aria-expanded",o)};
menu.onclick=()=>toggle(!links.classList.contains("open"));
links.addEventListener("click",e=>{if(e.target.closest("a,button"))toggle(false)});
if("IntersectionObserver" in window){
 document.documentElement.classList.add("js");
 const r=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");r.unobserve(e.target)}}),{rootMargin:"0px 0px -40px"});
 document.querySelectorAll(".reveal").forEach(s=>r.observe(s));
 const s=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-40% 0px -55%"});
 document.querySelectorAll("#home,section").forEach(x=>s.observe(x));
}
