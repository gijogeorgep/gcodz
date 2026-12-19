import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export const scroller={lenis:null};

export function initMotion(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const pl=$('#pl');
gsap.registerPlugin(ScrollTrigger);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,TOUCH=matchMedia('(pointer:coarse)').matches;
const EO='expo.out',EI='expo.inOut',P3='power3.out';

/* ---------- data + templates ---------- */

/* ---------- split helpers ---------- */
function chars(el){const t=el.textContent;el.setAttribute('aria-label',t);el.innerHTML=[...t].map((c,i)=>c===' '?' ':`<span class="cw" aria-hidden="true"><span class="ch" style="--i:${i}">${c}</span></span>`).join('');return $$('.ch',el)}
function words(el){const t=el.textContent.trim();el.setAttribute('aria-label',t);el.innerHTML=t.split(' ').map(w=>`<span class="w" aria-hidden="true">${w}</span>`).join('');return $$('.w',el)}
const h1c=chars($('#h1'));h1c.forEach(c=>c.classList.add('grad'));
const sk=chars($('#sk-h')),wk=chars($('#wk-h')),jn=chars($('#jn-h')),rv=chars($('#rv-h')),sv=chars($('#sv-h'));
const lw=words($('#lead'));
const ctEl=$('#ct-h .grad-wrap');const ctc=chars(ctEl);ctc.forEach(c=>c.classList.add('grad'));
const subw=words($('#sub'));

/* ---------- smooth scroll & clean path routing ---------- */
let lenis=null;
if(!RM){lenis=new Lenis({lerp:.085,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);lenis.stop()}

const SECTION_IDS=['about','skills','work','journey','reviews','services','contact','top'];

const goToSection=(secId,push=true)=>{
  const targetId=secId==='top'?'#top':'#'+secId;
  const el=$(targetId);
  if(!el)return;
  const path=secId==='top'?'/':'/'+secId;
  if(push){
    if(window.location.pathname!==path){
      history.pushState(null,'',path);
    }
  }else{
    history.replaceState(null,'',path);
  }
  lenis?lenis.scrollTo(el,{duration:1.6,easing:t=>1-Math.pow(1-t,4)}):el.scrollIntoView();
};

const onNavClick=(e)=>{
  const a=e.target.closest('a[data-section], a[href^="/"], a[href^="#"]');
  if(!a)return;
  const href=a.getAttribute('href')||'';
  if(a.hasAttribute('download')||href.startsWith('http')||href.startsWith('mailto:')||href.startsWith('tel:')||href.startsWith('/favicon')||href.endsWith('.pdf'))return;
  const sec=a.dataset.section||href.replace(/^[\/#]/,'')||'top';
  if(SECTION_IDS.includes(sec)||sec===''){
    e.preventDefault();
    closeMenu();
    goToSection(sec||'top',true);
  }
};

const onPopState=()=>{
  const sec=window.location.pathname.replace(/^\//,'').toLowerCase()||'top';
  if(SECTION_IDS.includes(sec)){
    goToSection(sec,false);
  }
};

document.addEventListener('click',onNavClick);
window.addEventListener('popstate',onPopState);

// Remove any existing hashtag from URL and convert to clean path
if(window.location.hash){
  const hSec=window.location.hash.replace(/^#/,'').toLowerCase();
  history.replaceState(null,'',hSec&&SECTION_IDS.includes(hSec)?'/'+hSec:'/');
}

// Initial deep link scroll on load/refresh (e.g. /contact or /about)
const initialSec=window.location.pathname.replace(/^\//,'').toLowerCase();
if(initialSec&&SECTION_IDS.includes(initialSec)&&initialSec!=='top'){
  setTimeout(()=>{
    const el=$('#'+initialSec);
    if(el){
      lenis?lenis.scrollTo(el,{immediate:true}):el.scrollIntoView();
    }
  },400);
}

/* ---------- nav pill ---------- */
const links=$$('#links a'),pill=$('#pill');let actEl=null;
function pillTo(a,d=.7){if(!a){gsap.to(pill,{opacity:0,duration:.3});return}gsap.to(pill,{x:a.offsetLeft,width:a.offsetWidth,opacity:1,duration:RM?0:d,ease:EO})}
links.forEach(a=>{a.addEventListener('mouseenter',()=>pillTo(a,.55));a.addEventListener('mouseleave',()=>pillTo(actEl,.7))});
function setAct(id){
  actEl=links.find(a=>a.dataset.section===id||a.getAttribute('href')==='/'+id||a.getAttribute('href')==='#'+id)||null;
  links.forEach(a=>a.classList.toggle('act',a===actEl));
  pillTo(actEl);
  const targetPath=id==='top'?'/':'/'+id;
  if(window.location.pathname!==targetPath){
    history.replaceState(null,'',targetPath);
  }
}
$$('[data-nav]').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onToggle:self=>self.isActive&&setAct(s.id)}));
addEventListener('resize',()=>pillTo(actEl,0));

/* ---------- mobile menu ---------- */
const menu=$('#menu'),burger=$('#burger');let mOpen=false;
function openMenu(){mOpen=true;burger.setAttribute('aria-expanded','true');menu.style.visibility='visible';menu.style.pointerEvents='auto';menu.setAttribute('aria-hidden','false');lenis&&lenis.stop();gsap.to(menu,{clipPath:'circle(150% at 90% 5%)',duration:RM?0:1,ease:EI});gsap.fromTo('.menu a span',{yPercent:110},{yPercent:0,duration:RM?0:1,stagger:.07,ease:EO,delay:.25})}
function closeMenu(){if(!mOpen)return;mOpen=false;burger.setAttribute('aria-expanded','false');menu.setAttribute('aria-hidden','true');lenis&&lenis.start();gsap.to(menu,{clipPath:'circle(0% at 90% 5%)',duration:RM?0:.8,ease:EI,onComplete:()=>{menu.style.visibility='hidden';menu.style.pointerEvents='none'}})}
burger.addEventListener('click',()=>mOpen?closeMenu():openMenu());

/* ---------- cursor, magnetic, glow, parallax ---------- */
if(!TOUCH&&!RM){
document.body.classList.add('hc');
const dx=gsap.quickTo('#cd','x',{duration:.15,ease:P3}),dy=gsap.quickTo('#cd','y',{duration:.15,ease:P3}),rx=gsap.quickTo('#cr','x',{duration:.55,ease:P3}),ry=gsap.quickTo('#cr','y',{duration:.55,ease:P3}),gx=gsap.quickTo('#glow','x',{duration:1.4,ease:P3}),gy=gsap.quickTo('#glow','y',{duration:1.4,ease:P3});
const pars=$$('[data-d]').map(e=>({x:gsap.quickTo(e,'x',{duration:1.2,ease:P3}),y:gsap.quickTo(e,'y',{duration:1.2,ease:P3}),d:+e.dataset.d}));
addEventListener('mousemove',e=>{dx(e.clientX);dy(e.clientY);rx(e.clientX);ry(e.clientY);gx(e.clientX);gy(e.clientY);const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;pars.forEach(o=>{o.x(nx*o.d);o.y(ny*o.d)})});
const cr=$('#cr'),cl=$('#cl');
document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-cur]');if(!t){cr.className='cur-ring';cl.textContent='';return}const l=t.dataset.cur;cl.textContent=l;cr.className='cur-ring '+(l?'lbl':'on')});
$$('[data-mag]').forEach(el=>{const qx=gsap.quickTo(el,'x',{duration:.7,ease:EO}),qy=gsap.quickTo(el,'y',{duration:.7,ease:EO});el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.35);qy((e.clientY-r.top-r.height/2)*.35)});el.addEventListener('mouseleave',()=>{qx(0);qy(0)})});
$$('.card').forEach(c=>{const v=$('.vis',c);v.addEventListener('mousemove',e=>{const r=v.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;gsap.to(v,{rotationY:(px-.5)*14,rotationX:(.5-py)*10,transformPerspective:1000,duration:.7,ease:P3});v.querySelector('.shine').style.setProperty('--gx',px*100+'%');v.querySelector('.shine').style.setProperty('--gy',py*100+'%')});v.addEventListener('mouseleave',()=>gsap.to(v,{rotationX:0,rotationY:0,duration:1,ease:EO}))});
const av=$('[data-tilt]');av.addEventListener('mousemove',e=>{const r=av.getBoundingClientRect();gsap.to(av,{rotationY:((e.clientX-r.left)/r.width-.5)*18,rotationX:(.5-(e.clientY-r.top)/r.height)*18,transformPerspective:700,duration:.6,ease:P3})});av.addEventListener('mouseleave',()=>gsap.to(av,{rotationX:0,rotationY:0,duration:1,ease:EO}))}
else{$('#glow').style.display='none'}

/* ---------- particles (lazy, paused offscreen) ---------- */
function particles(){if(RM)return;const c=$('#cv'),x=c.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);let w,h,P=[],m={x:-9999,y:-9999},on=true;
function rs(){w=c.width=c.clientWidth*dpr;h=c.height=c.clientHeight*dpr;const n=TOUCH?28:Math.min(80,Math.round(w/dpr/16));P=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35*dpr,vy:(Math.random()-.5)*.35*dpr,r:(Math.random()*1.3+.5)*dpr}))}
rs();addEventListener('resize',rs);
if(!TOUCH)addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();m.x=(e.clientX-r.left)*dpr;m.y=(e.clientY-r.top)*dpr});
new IntersectionObserver(en=>{on=en[0].isIntersecting;if(on)loop()}).observe(c);
function loop(){if(!on)return;x.clearRect(0,0,w,h);const L=120*dpr;for(let i=0;i<P.length;i++){const p=P[i],ddx=p.x-m.x,ddy=p.y-m.y,d=Math.hypot(ddx,ddy);if(d<160*dpr){const f=(1-d/(160*dpr))*.9;p.vx+=ddx/d*f*.06;p.vy+=ddy/d*f*.06}p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=w;if(p.x>w)p.x=0;if(p.y<0)p.y=h;if(p.y>h)p.y=0;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fillStyle='rgba(180,200,255,.7)';x.fill();for(let j=i+1;j<P.length;j++){const q=P[j],dd=Math.hypot(p.x-q.x,p.y-q.y);if(dd<L){x.strokeStyle=`rgba(124,92,255,${(1-dd/L)*.35})`;x.lineWidth=dpr*.6;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}requestAnimationFrame(loop)}
loop()}

/* ---------- terminal typing ---------- */
const TXT=[`<span class="k">const</span> <span class="f">developer</span> = {\n  name: <span class="s">'Gijo George P'</span>,\n  role: <span class="s">'MERN Stack Developer'</span>,\n  stack: [<span class="s">'MongoDB'</span>, <span class="s">'Express'</span>, <span class="s">'React'</span>, <span class="s">'Node'</span>],\n  focus: <span class="s">'Scalable Web Apps & UI'</span>\n};\n\n<span class="k">await</span> developer.<span class="f">deploy</span>(<span class="s">'production'</span>);`];
function typeTerm(){const pre=$('#tp');if(!pre)return;const src=TXT[0];if(RM){pre.innerHTML=src;return}
let i=0,out='';const tokens=src.match(/<[^>]+>|&[a-z]+;|[\s\S]/g);(function step(){if(i>=tokens.length){setTimeout(()=>{i=0;out='';step()},4200);return}const t=tokens[i++];out+=t;let open=(out.match(/<span/g)||[]).length-(out.match(/<\/span>/g)||[]).length;pre.innerHTML=out+'</span>'.repeat(Math.max(0,open));setTimeout(step,t.length>1?0:38+Math.random()*50)})()}

/* ---------- scroll animations ---------- */
function scrollAnims(){
if(RM){$$('[data-n]').forEach(e=>e.textContent=e.dataset.n+(e.dataset.suffix||''));$$('.it .yr').forEach(e=>e.textContent=e.dataset.label||e.dataset.y);lw.forEach(w=>w.style.opacity=1);return}
/* background colour transitions */
$$('[data-bg]').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 60%',end:'bottom 60%',onToggle:self=>self.isActive&&gsap.to(document.body,{backgroundColor:s.dataset.bg,duration:1.2,ease:'power2.out'})}));
/* parallax */
$$('[data-speed]').forEach(e=>gsap.to(e,{yPercent:-+e.dataset.speed*4,ease:'none',scrollTrigger:{trigger:e.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
gsap.to('.hero-bg',{yPercent:18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.hero h1',{scale:.9,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
/* about: word-by-word scrub + counters */
gsap.set(lw,{opacity:.14});gsap.to(lw,{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'#lead',start:'top 78%',end:'bottom 45%',scrub:.6}});
gsap.from('.stick .avatar',{scale:.6,opacity:0,rotation:-12,duration:1.4,ease:EO,scrollTrigger:{trigger:'.stick',start:'top 80%'}});
gsap.from('.stats>div',{y:50,opacity:0,stagger:.14,duration:1.1,ease:EO,scrollTrigger:{trigger:'.stats',start:'top 88%'}});
$$('[data-n]').forEach(el=>{const o={v:0},suf=el.dataset.suffix||'';ScrollTrigger.create({trigger:el,start:'top 92%',once:true,onEnter:()=>gsap.to(o,{v:+el.dataset.n,duration:2.2,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)+suf})})});
/* skills: scale + rotate from centre */
gsap.from(sk,{yPercent:110,rotation:6,stagger:.04,duration:1.1,ease:EO,scrollTrigger:{trigger:'#sk-h',start:'top 85%'}});
gsap.from('.badge',{scale:.3,rotation:-14,opacity:0,stagger:{each:.05,from:'center'},duration:1,ease:EO,scrollTrigger:{trigger:'#badges',start:'top 85%'}});
$$('.bar-r').forEach((r,i)=>gsap.from($('b',r),{scaleX:0,duration:1.6,ease:EI,delay:i*.1,scrollTrigger:{trigger:r,start:'top 92%'}}));
/* projects */
gsap.from(wk,{yPercent:110,stagger:.04,duration:1.1,ease:EO,scrollTrigger:{trigger:'#wk-h',start:'top 85%'}});
const mm=gsap.matchMedia();
mm.add('(min-width:901px)',()=>{
  const tr=$('#track');
  const trWrap=$('#trackWrap');
  const cards=$$('.card');
  const totalCards=cards.length;
  const pinnedCardCount=4;

  const getStep=()=>{
    if(cards.length>1){
      const diff=cards[1].offsetLeft-cards[0].offsetLeft;
      if(diff>50)return diff;
    }
    return Math.min(innerWidth*0.66,810);
  };

  const getDist4=()=>{
    return (pinnedCardCount-1)*getStep();
  };

  let manualOffset=0;

  const updateUI=()=>{
    const step=getStep();
    const wrapX=gsap.getProperty(trWrap,'x')||0;
    const trackX=gsap.getProperty(tr,'x')||0;
    const totalDisplacement=-(wrapX+trackX);
    const activeIndex=Math.max(0,Math.min(totalCards-1,Math.round(totalDisplacement/step)));

    const curIdxEl=$('#curIdx');
    if(curIdxEl)curIdxEl.textContent=String(activeIndex+1).padStart(2,'0');

    const pb=$('#pb');
    if(pb)gsap.set(pb,{scaleX:(activeIndex+1)/totalCards});

    const prevBtns=[$('#slidePrev'),$('#trackArrowPrev')];
    const nextBtns=[$('#slideNext'),$('#trackArrowNext')];
    prevBtns.forEach(b=>{if(b)b.disabled=activeIndex<=0;});
    nextBtns.forEach(b=>{if(b)b.disabled=activeIndex>=totalCards-1;});

    const hintEl=$('#trackHintText span');
    if(hintEl){
      if(activeIndex<3){
        hintEl.innerHTML=`Showing project <b>${activeIndex+1} of ${totalCards}</b> &bull; Scroll down to browse`;
      }else if(activeIndex===3){
        hintEl.innerHTML=`<b>Project 4 of ${totalCards}</b> &bull; Scroll down to continue to Journey, or slide right for ${totalCards-4} more projects &rarr;`;
      }else{
        hintEl.innerHTML=`<b>Project ${activeIndex+1} of ${totalCards}</b> &bull; Slide to explore all projects`;
      }
    }
  };

  gsap.to(trWrap,{
    x:()=>-getDist4(),
    ease:'none',
    scrollTrigger:{
      trigger:'#work',
      pin:true,
      scrub:1,
      start:'top top',
      end:()=>'+='+getDist4(),
      invalidateOnRefresh:true,
      onUpdate:()=>updateUI()
    }
  });

  const slideTo=(delta)=>{
    const step=getStep();
    const currentX=gsap.getProperty(tr,'x')||0;
    const targetX=Math.round(currentX/step)*step+(delta*step);
    const minX=-(totalCards-pinnedCardCount)*step;
    const maxX=(pinnedCardCount-1)*step;
    const clamped=Math.max(minX,Math.min(maxX,targetX));
    manualOffset=clamped;
    gsap.to(tr,{
      x:clamped,
      duration:0.65,
      ease:'power2.out',
      onUpdate:updateUI,
      onComplete:updateUI
    });
  };

  const onNext=()=>slideTo(-1);
  const onPrev=()=>slideTo(1);

  const btnNext=$('#slideNext');
  const btnPrev=$('#slidePrev');
  const arrowNext=$('#trackArrowNext');
  const arrowPrev=$('#trackArrowPrev');
  const ctaPill=$('#slideCtaPill');

  btnNext?.addEventListener('click',onNext);
  btnPrev?.addEventListener('click',onPrev);
  arrowNext?.addEventListener('click',onNext);
  arrowPrev?.addEventListener('click',onPrev);
  ctaPill?.addEventListener('click',onNext);

  let isDragging=false,startX=0,currentManualX=0,dragDelta=0;

  const onPointerDown=(e)=>{
    if(e.target.closest('button'))return;
    isDragging=true;
    startX=e.clientX;
    dragDelta=0;
    gsap.killTweensOf(tr);
    currentManualX=gsap.getProperty(tr,'x')||0;
  };

  const onPointerMove=(e)=>{
    if(!isDragging)return;
    dragDelta=e.clientX-startX;
    if(Math.abs(dragDelta)>6){
      document.body.classList.add('is-dragging-card');
    }
    const step=getStep();
    const minX=-(totalCards-1)*step;
    const maxX=(pinnedCardCount-1)*step;
    const newX=Math.max(minX,Math.min(maxX,currentManualX+dragDelta));
    gsap.set(tr,{x:newX});
    updateUI();
  };

  const onPointerUp=()=>{
    if(!isDragging)return;
    isDragging=false;
    setTimeout(()=>{
      document.body.classList.remove('is-dragging-card');
    },60);
    const step=getStep();
    const currentX=gsap.getProperty(tr,'x')||0;
    const targetX=Math.round(currentX/step)*step;
    const minX=-(totalCards-pinnedCardCount)*step;
    const maxX=(pinnedCardCount-1)*step;
    const clampedTarget=Math.max(minX,Math.min(maxX,targetX));
    manualOffset=clampedTarget;
    gsap.to(tr,{x:clampedTarget,duration:0.5,ease:'power2.out',onUpdate:updateUI,onComplete:updateUI});
  };

  tr.addEventListener('pointerdown',onPointerDown);
  window.addEventListener('pointermove',onPointerMove);
  window.addEventListener('pointerup',onPointerUp);
  window.addEventListener('pointercancel',onPointerUp);

  const onWheel=(e)=>{
    if(Math.abs(e.deltaX)>15&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){
      e.preventDefault();
      slideTo(e.deltaX>0?-1:1);
    }
  };
  tr.addEventListener('wheel',onWheel,{passive:false});

  updateUI();

  cards.forEach(c=>{
    gsap.fromTo($('.mask',c),{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1.4,ease:EI,scrollTrigger:{trigger:'#work',start:'top 55%'},delay:Math.min(0.5,+c.dataset.i*0.08)});
    gsap.from($('.meta',c),{y:24,opacity:0,duration:1,ease:EO,delay:Math.min(0.7,0.3+c.dataset.i*0.08),scrollTrigger:{trigger:'#work',start:'top 55%'}});
  });

  return ()=>{
    btnNext?.removeEventListener('click',onNext);
    btnPrev?.removeEventListener('click',onPrev);
    arrowNext?.removeEventListener('click',onNext);
    arrowPrev?.removeEventListener('click',onPrev);
    ctaPill?.removeEventListener('click',onNext);
    tr.removeEventListener('pointerdown',onPointerDown);
    window.removeEventListener('pointermove',onPointerMove);
    window.removeEventListener('pointerup',onPointerUp);
    window.removeEventListener('pointercancel',onPointerUp);
    tr.removeEventListener('wheel',onWheel);
  };
});
mm.add('(max-width:900px)',()=>{$$('.card').forEach(c=>{
  gsap.fromTo($('.mask',c),{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1.3,ease:EI,scrollTrigger:{trigger:c,start:'top 82%'}});
  gsap.from($('.meta',c),{y:24,opacity:0,duration:1,ease:EO,scrollTrigger:{trigger:c,start:'top 80%'}});
})});
/* timeline */
gsap.from(jn,{yPercent:110,stagger:.04,duration:1.1,ease:EO,scrollTrigger:{trigger:'#jn-h',start:'top 85%'}});
gsap.to('#tf',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl',start:'top 60%',end:'bottom 70%',scrub:.5}});
$$('.it').forEach(it=>{
  ScrollTrigger.create({trigger:it,start:'top 62%',toggleClass:{targets:it,className:'on'}});
  gsap.from([$('.yr',it),$('h4',it),$('p',it)],{x:60,opacity:0,stagger:.12,duration:1.1,ease:EO,scrollTrigger:{trigger:it,start:'top 80%'}});
  const y=$('.yr',it);
  if(y){
    const targetY=+y.dataset.y||2025,label=y.dataset.label||String(targetY),o={v:targetY-10};
    ScrollTrigger.create({
      trigger:it,
      start:'top 80%',
      once:true,
      onEnter:()=>gsap.fromTo(o,{v:targetY-10},{v:targetY,duration:1.4,ease:'power2.out',onUpdate:()=>{
        y.textContent=(Math.round(o.v)===targetY)?label:Math.round(o.v);
      }})
    });
  }
});
gsap.from('.cred-card',{y:40,opacity:0,stagger:.12,duration:1,ease:EO,scrollTrigger:{trigger:'.creds-wrap',start:'top 85%'}});
/* testimonials */
gsap.from(rv,{yPercent:110,stagger:.04,duration:1.1,ease:EO,scrollTrigger:{trigger:'#rv-h',start:'top 85%'}});
gsap.from('.rv-summary',{y:24,opacity:0,duration:.9,ease:EO,scrollTrigger:{trigger:'.rv-head',start:'top 85%'}});
/* services */
gsap.from(sv,{yPercent:110,stagger:.04,duration:1.1,ease:EO,scrollTrigger:{trigger:'#sv-h',start:'top 85%'}});
gsap.from('.sv-sub',{y:20,opacity:0,duration:.9,ease:EO,scrollTrigger:{trigger:'.sv-head',start:'top 85%'}});
/* contact */
gsap.from(ctc,{yPercent:120,rotationX:-80,transformOrigin:'50% 100%',stagger:.025,duration:1.3,ease:EO,scrollTrigger:{trigger:'#ct-h',start:'top 80%'}});
gsap.from('.fld,#send',{y:40,opacity:0,stagger:.1,duration:1,ease:EO,scrollTrigger:{trigger:'.crow',start:'top 85%'}});
gsap.from('.soc a',{scale:0,rotation:-180,stagger:.1,duration:1.1,ease:EO,scrollTrigger:{trigger:'.soc',start:'top 92%'}});
gsap.from('.cglow',{scale:.4,opacity:0,duration:2,ease:EO,scrollTrigger:{trigger:'#contact',start:'top 70%'}});
/* final transition */
gsap.from('#foot .foot-brand',{yPercent:60,opacity:0,scale:.9,ease:'none',scrollTrigger:{trigger:'#foot',start:'top bottom',end:'bottom bottom',scrub:true}})}

/* ---------- form ---------- */

addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
/* ---------- intro / preloader ---------- */
function intro(){
const tl=gsap.timeline({defaults:{ease:EO}});
tl.from('.nav',{yPercent:-160,opacity:0,duration:1.2},0)
.from($('#eb'),{y:20,opacity:0,duration:1},.1)
.from(h1c,{yPercent:115,rotation:8,stagger:.07,duration:1.5},.15)
.from(subw,{y:30,opacity:0,stagger:.05,duration:1},.7)
.from('.acts>*',{y:30,opacity:0,stagger:.1,duration:1},1)
.from('.hero-profile-wrap',{opacity:0,scale:1.06,duration:1.8},0)
.from('.mern-orbit,.mern-node',{scale:0,opacity:0,stagger:.12,duration:1.3},.9)
.from('.orb',{opacity:0,scale:.5,stagger:.2,duration:2.4},0)
.from('.scrollind',{opacity:0,y:20,duration:1},1.4)
.add(()=>{lenis&&lenis.start();typeTerm();particles();ScrollTrigger.refresh()},.6)}
function boot(){
  const hc=chars($('#plHello'));
  hc.forEach(c=>c.classList.add('grad'));
  const tl=gsap.timeline();
  tl.from(hc,{yPercent:120,rotation:8,stagger:.06,duration:1.1,ease:EO,delay:.15})
  .to('#plHello',{scale:1.06,duration:1.4,ease:'power1.inOut'},'<')
  .to(hc,{yPercent:-120,stagger:.03,duration:.7,ease:'power3.in'},'>.25')
  .to(pl,{clipPath:'inset(0 0 100% 0)',duration:1.1,ease:EI},'>-.2')
  .add(intro,'-=.7')
  .set(pl,{display:'none'})
}
scrollAnims();
if(RM){pl.style.display='none';typeTerm();setAct('top')}else{setAct('top');boot()}
document.fonts&&document.fonts.ready.then(()=>ScrollTrigger.refresh());ScrollTrigger.refresh();
scroller.lenis=lenis;
return()=>{document.removeEventListener('click',onNavClick);window.removeEventListener('popstate',onPopState);ScrollTrigger.getAll().forEach(t=>t.kill());lenis&&lenis.destroy();gsap.globalTimeline.clear()}
}
