const CHECKOUT_URL = "#checkout";

document.querySelectorAll('.checkout-link').forEach(link => link.setAttribute('href', CHECKOUT_URL));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

// Header + scroll progress + sticky CTA
const header = document.querySelector('.site-header');
const progress = document.querySelector('.scroll-progress span');
const sticky = document.getElementById('stickyBuy');
function updateScrollUI(){
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? scrollY / max : 0;
  progress.style.width = `${p * 100}%`;
  header.classList.toggle('scrolled', scrollY > 30);
  sticky.classList.toggle('visible', scrollY > 700 && scrollY < max - 300);
}
addEventListener('scroll', updateScrollUI, {passive:true});
updateScrollUI();

// Cursor glow + hero depth
const glow = document.querySelector('.cursor-glow');
const techCloud = [...document.querySelectorAll('.tech-cloud span')];
if(!reducedMotion && matchMedia('(pointer:fine)').matches){
  addEventListener('pointermove', e => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
    const nx = (e.clientX / innerWidth - .5);
    const ny = (e.clientY / innerHeight - .5);
    techCloud.forEach(el => {
      const d = Number(el.dataset.depth || 1);
      el.style.transform = `translate3d(${nx * 26 * d}px, ${ny * 22 * d}px, 0)`;
    });
  }, {passive:true});
}

// Magnetic buttons
if(!reducedMotion && matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width/2) * .12;
      const y = (e.clientY - r.top - r.height/2) * .16;
      el.style.transform = `translate(${x}px,${y}px)`;
    });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });
}

// 3D tilt cards
if(!reducedMotion && matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const sx = Number(card.dataset.tiltStrength || 7);
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * sx;
      const ry = (px - 0.5) * sx;
      card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
}

if(window.gsap && window.ScrollTrigger && !reducedMotion){
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance
  gsap.from('.hero-copy > *', {opacity:0, y:34, duration:.85, stagger:.09, ease:'power3.out', delay:.15});
  gsap.from('.hero-media-wrap', {opacity:0, x:50, rotateY:-7, duration:1.1, ease:'power3.out', delay:.3});
  gsap.to('.hero-media-frame', {yPercent:5, ease:'none', scrollTrigger:{trigger:'#hero', start:'top top', end:'bottom top', scrub:1.1}});

  // Generic reveals
  gsap.utils.toArray('.section-heading, .experience-intro, .time-copy, .mode-panel, .use-case-track article, .demo-secondary-copy, .faq-item').forEach(el => {
    gsap.from(el,{opacity:0,y:28,duration:.75,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 86%',once:true}});
  });
  gsap.utils.toArray('.feature-3d').forEach((el,i)=>{
    gsap.from(el,{opacity:0,y:46,rotateX:8,duration:.8,delay:(i%3)*.07,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });

  // Main scroll experience
  const stageWrap = document.querySelector('.capture-stage-wrap');
  const steps = gsap.utils.toArray('.capture-step');
  const browser = document.querySelector('.scene-browser');
  const beam = document.querySelector('.scanner-beam');
  const core = document.querySelector('.core-orb');
  const chips = gsap.utils.toArray('.data-chip');
  const packageCard = document.querySelector('.package-card');
  const editorCard = document.querySelector('.editor-card');

  function setStep(index){
    steps.forEach((step,i)=>{
      const active = i===index;
      step.classList.toggle('active',active);
      gsap.to(step,{opacity:active?1:0,y:active?0:24,duration:.3,overwrite:true});
    });
  }

  const tl = gsap.timeline({
    scrollTrigger:{trigger:stageWrap,start:'top top',end:'bottom bottom',scrub:1.05,onUpdate:self=>{
      const idx = Math.min(3, Math.floor(self.progress*4));
      setStep(idx);
    }}
  });
  tl.set([core,packageCard,editorCard,chips],{opacity:0})
    .to(browser,{scale:.93,rotateY:-7,x:-18,duration:1},0)
    .to(beam,{opacity:1,y:290,duration:1.2,ease:'none'},0.05)
    .to(core,{opacity:1,scale:1,duration:.65,ease:'back.out(1.6)'},.72)
    .to(browser,{opacity:.22,scale:.72,x:-150,rotateY:-22,duration:.8},.8)
    .to(chips,{opacity:1,duration:.4,stagger:.05},.92)
    .to('.chip-html',{x:180,y:100,duration:.7},1.05)
    .to('.chip-css',{x:170,y:-35,duration:.7},1.05)
    .to('.chip-assets',{x:-165,y:105,duration:.7},1.05)
    .to('.chip-fonts',{x:-150,y:-18,duration:.7},1.05)
    .to('.chip-webgl',{x:-120,y:-120,duration:.7},1.05)
    .to('.chip-events',{x:115,y:-120,duration:.7},1.05)
    .to(core,{scale:.78,opacity:.28,duration:.6},1.62)
    .to(chips,{scale:.2,opacity:0,duration:.55},1.62)
    .to(packageCard,{opacity:1,scale:1,rotateX:0,duration:.72,ease:'power3.out'},1.72)
    .to(packageCard,{y:-110,scale:.72,opacity:.22,duration:.65},2.38)
    .to(editorCard,{opacity:1,y:0,rotateX:0,duration:.8,ease:'power3.out'},2.42)
    .to('.editor-code b',{scaleX:1.08,transformOrigin:'left center',duration:.25,stagger:.08,yoyo:true,repeat:1},2.72);

  // Secondary demo subtle motion
  gsap.to('.comparison-screen.original',{y:-20,rotateZ:-6,ease:'none',scrollTrigger:{trigger:'.demo-secondary',start:'top bottom',end:'bottom top',scrub:1}});
  gsap.to('.comparison-screen.rebuild',{y:20,rotateZ:6,ease:'none',scrollTrigger:{trigger:'.demo-secondary',start:'top bottom',end:'bottom top',scrub:1}});
}else{
  document.querySelectorAll('.capture-step')[0]?.classList.add('active');
}

// FAQ opening smooth state
for(const item of document.querySelectorAll('.faq-item')){
  item.addEventListener('toggle',()=>{
    if(item.open){
      document.querySelectorAll('.faq-item[open]').forEach(other=>{if(other!==item) other.open=false});
    }
  });
}
