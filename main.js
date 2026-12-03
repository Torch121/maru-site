(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  requestAnimationFrame(()=>document.querySelectorAll('.hero .reveal').forEach(el=>el.classList.add('in')));

  // scroll-linked phone swap
  const steps=[...document.querySelectorAll('.step')],shots=[...document.querySelectorAll('.shot')];
  const so=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){
      const i=+e.target.dataset.i;
      steps.forEach(s=>s.classList.toggle('on',s===e.target));
      shots.forEach(s=>s.classList.toggle('on',+s.dataset.i===i));
    }
  }),{rootMargin:'-45% 0px -45% 0px'});
  steps.forEach(s=>so.observe(s));

  // gentle parallax
  if(!reduce){
    const ps=[...document.querySelectorAll('.parallax')];let y=0,t=false;
    addEventListener('scroll',()=>{y=scrollY;if(!t){t=true;requestAnimationFrame(()=>{ps.forEach(p=>{p.style.translate=`0 ${-y*(+p.dataset.speed)*3}px`});t=false})}},{passive:true});
    // pointer tilt on hero main phone
    const main=document.querySelector('.p-main'),hp=document.querySelector('.hero-phones');
    hp.addEventListener('pointermove',e=>{const r=hp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,yy=(e.clientY-r.top)/r.height-.5;main.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-yy*8}deg)`});
    hp.addEventListener('pointerleave',()=>main.style.transform='');
    main.style.transition='transform .4s cubic-bezier(.2,.8,.2,1)';
  }
})();
