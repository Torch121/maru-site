(()=>{
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const AR={"dl": "تحميل", "dl.a11y": "تنزيل لأندرويد ولينكس", "eb": "أنمي · مانجا · أندرويد · لينكس", "h1": "أنمي ومانجا.<br>في مكان واحد.", "lead": "اكتشف، شاهد، اقرأ وتابع، في تطبيق واحد.", "dl.apk": "حمّل لأندرويد", "dl.linux": "حمّل للينكس", "gh": "عرض على GitHub", "req": "أندرويد 8.0 أو أحدث · لينكس (64-بت) · مجاني", "f1": "اكتشف", "f1d": "الأعمال الرائجة والموسمية والمقترحة، مع فلاتر لا تعيقك.", "f2": "شاهد", "f2d": "HLS وDASH وMP4، ترجمات، تبديل الجودة، تخطي المقدمة وصورة داخل صورة.", "f3": "اقرأ", "f3d": "مانجا ومانهوا بوضع الصفحة أو الشريط الطويل، متصلًا أو دون اتصال.", "f4": "تابع", "f4d": "زامن تقدمك ودرجاتك مع AniList وMyAnimeList.", "pl": "مصادرك. اختيارك.", "pld": "لا يحتوي مارو على مصادر مدمجة. أضف إضافات من مستودعات تثق بها.", "rm": "مصادر أنمي ومانجا وتورنت · عربي وإنجليزي", "add": "أضف إلى مارو", "hint": "يتطلب تثبيت مارو.", "hint2": "احصل عليه أولًا.", "avail": "توفر كل مصدر يعتمد على موقعه ولا يُضمن. لا يستضيف مارو أي محتوى.", "sc": "لقطات الشاشة", "faq": "أسئلة", "q1": "هل مارو مجاني؟", "a1": "نعم. نسخ أندرويد ولينكس على GitHub Releases مجانية.", "q2": "ما المنصات المدعومة؟", "a2": "أندرويد 8.0 وأحدث، ولينكس 64-بت (ملف ‎.deb وAppImage على GitHub Releases؛ يُنصح بأوبونتو 24.04 أو أحدث).", "q3": "هل يتضمن مارو مصادر محتوى؟", "a3": "لا. المصادر تأتي من إضافات تثبتها أو مستودعات تضيفها.", "q4": "كيف أحدّث؟", "a4": "من GitHub Releases، أو أضف المستودع إلى Obtainium، أو من الإعدادات ثم متقدم ثم التحقق من التحديثات.", "q5": "أين أبلغ عن خطأ؟", "a5": "افتح issue على GitHub. أبلغ عن المشاكل الأمنية بسرية عبر GitHub Security Advisories.", "fin": "احصل على مارو", "soon": "قريبًا", "now": "متوفر", "desktop": "منصات سطح المكتب"};
  const EN={};
  $$('[data-i18n]').forEach(el=>{EN[el.dataset.i18n]=el.innerHTML});
  let lang='en';try{lang=localStorage.getItem('maru-lang')==='ar'?'ar':'en'}catch(e){}
  const t=k=>(lang==='ar'&&AR[k])||EN[k]||'';
  function applyLang(){
    const h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';
    $$('[data-i18n]').forEach(el=>{el.innerHTML=t(el.dataset.i18n)});
    $$('[data-i18n-label]').forEach(el=>{
      if(!EN[el.dataset.i18nLabel]) EN[el.dataset.i18nLabel]=el.getAttribute('aria-label');
      el.setAttribute('aria-label',t(el.dataset.i18nLabel));
    });
    $('#lang-toggle').textContent=lang==='ar'?'EN':'عربي';
    renderRelease();
  }
  $('#lang-toggle').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';try{localStorage.setItem('maru-lang',lang)}catch(e){}applyLang()});
  $('#theme-toggle').addEventListener('click',()=>{const h=document.documentElement;const n=h.dataset.theme==='light'?'dark':'light';h.dataset.theme=n;try{localStorage.setItem('maru-theme',n)}catch(e){}applyThemeShots()});
  /* ---------- theme-matched screenshots ---------- */
  function applyThemeShots(){
    const th=document.documentElement.dataset.theme==='light'?'light':'dark';
    $$('.themed').forEach(im=>{
      const base=`maru-1530-${im.dataset.base}-${th}`;
      im.srcset=`${base}-360.webp 360w, ${base}.webp 591w`;
      im.src=`${base}-360.webp`;
    });
  }
  /* ---------- latest release (falls back to nothing if the API is unreachable) ---------- */
  let release=null;
  fetch('https://api.github.com/repos/Torch121/Maru-releases/releases/latest').then(r=>r.ok?r.json():null).then(j=>{if(j&&j.tag_name){release=j;renderRelease()}}).catch(()=>{});
  function renderRelease(){
    $$('.release-meta').forEach(el=>{el.textContent=release?(lang==='ar'?'الإصدار ':'Latest ')+release.tag_name:''});
  }

  // deep link into Maru: maru://repo/add?url=<index.json>
  $$('.repo-add').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const deep='maru://repo/add?url='+encodeURIComponent(btn.dataset.repoUrl);
      const hint=$('#maru-hint');hint.classList.remove('show');
      const start=Date.now();
      window.location.href=deep;
      setTimeout(()=>{if(!document.hidden&&Date.now()-start<4000)hint.classList.add('show')},1800);
    });
  });


  /* ---------- viewport motion; no hidden content or scroll handlers ---------- */
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
  function initScrollMotion(){
    if(reduceMotion.matches||!('IntersectionObserver' in window)||!Element.prototype.animate) return;
    const animations=new Set();
    const observer=new IntersectionObserver(entries=>{
      let stagger=0;
      entries.forEach(({target,isIntersecting})=>{
        if(!isIntersecting) return;
        observer.unobserve(target);
        if(reduceMotion.matches||target.matches(':focus-within')) return;
        const animation=target.animate([
          {opacity:.35,translate:'0 16px'},
          {opacity:1,translate:'0 0'}
        ],{duration:500,delay:Math.min(stagger++,3)*44,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});
        animations.add(animation);
        animation.onfinish=animation.oncancel=()=>animations.delete(animation);
        target.addEventListener('focusin',()=>animation.cancel(),{once:true});
      });
    },{threshold:.12});
    const targets=$$('.shots img, .grid4 .card, #plugins > *, #gallery > :not(.gal), .gal img, #faq > :not(.faq), .faq details, .final > *');
    targets.forEach(el=>observer.observe(el));
    reduceMotion.addEventListener?.('change',()=>{
      if(!reduceMotion.matches) return;
      observer.disconnect();
      animations.forEach(animation=>animation.cancel());
    });
  }

  applyLang();
  applyThemeShots();
  initScrollMotion();
})();

document.addEventListener('pointerdown',e=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=e.target.closest('.btn,.chip,.icon');if(!t)return;const r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span');s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;t.appendChild(s);setTimeout(()=>s.remove(),650)});
