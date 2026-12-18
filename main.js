(()=>{
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const AR={"dl": "تحميل", "dl.a11y": "تنزيل لأندرويد ولينكس", "eb": "أنمي · مانجا · أندرويد · لينكس", "h1": "أنمي ومانجا.<br>في مكان واحد.", "lead": "مارو تطبيق مجاني لمشاهدة الأنمي وقراءة المانجا والمانهوا وتتبّع كل شيء مع AniList وMyAnimeList — في مكان واحد.", "dl.apk": "حمّل لأندرويد", "dl.linux": "حمّل للينكس", "gh": "عرض على GitHub", "req": "أندرويد 8.0 أو أحدث · لينكس (64-بت) · مجاني", "f1": "اكتشف", "f1d": "الأعمال الرائجة والموسمية والمقترحة، مع فلاتر لا تعيقك.", "f2": "شاهد", "f2d": "HLS وDASH وMP4، ترجمات، تبديل الجودة، تخطي المقدمة وصورة داخل صورة.", "f3": "اقرأ", "f3d": "مانجا ومانهوا بوضع الصفحة أو الشريط الطويل، متصلًا أو دون اتصال.", "f4": "تابع", "f4d": "زامن تقدمك ودرجاتك مع AniList وMyAnimeList.", "pl": "مصادرك. اختيارك.", "pld": "لا يحتوي مارو على مصادر مدمجة. أضف إضافات من مستودعات تثق بها.", "rm": "مصادر أنمي ومانجا وتورنت · عربي وإنجليزي", "add": "أضف إلى مارو", "hint": "يتطلب تثبيت مارو.", "hint2": "احصل عليه أولًا.", "avail": "توفر كل مصدر يعتمد على موقعه ولا يُضمن. لا يستضيف مارو أي محتوى.", "sc": "لقطات الشاشة", "faq": "أسئلة", "q1": "هل مارو مجاني؟", "a1": "نعم. نسخ أندرويد ولينكس على GitHub Releases مجانية.", "q2": "ما المنصات المدعومة؟", "a2": "أندرويد 8.0 وأحدث، ولينكس 64-بت (ملف ‎.deb وAppImage على GitHub Releases؛ يُنصح بأوبونتو 24.04 أو أحدث).", "q3": "هل يتضمن مارو مصادر محتوى؟", "a3": "لا. المصادر تأتي من إضافات تثبتها أو مستودعات تضيفها.", "q4": "كيف أحدّث؟", "a4": "من GitHub Releases، أو أضف المستودع إلى Obtainium، أو من الإعدادات ثم متقدم ثم التحقق من التحديثات.", "q5": "أين أبلغ عن خطأ؟", "a5": "افتح issue على GitHub. أبلغ عن المشاكل الأمنية بسرية عبر GitHub Security Advisories.", "fin": "احصل على مارو", "soon": "قريبًا", "now": "متوفر", "desktop": "منصات سطح المكتب", "c1": "AniList + MyAnimeList", "c2": "تنزيلات", "c3": "ترجمات", "c4": "مصادر عبر الإضافات", "fh": "كل شيء في تطبيق واحد", "fhd": "شاهد واقرأ وتابع دون التنقّل بين تطبيقات منفصلة للأنمي والمانجا.", "fin-sub": "مجاني لأندرويد ولينكس. حمّل أحدث إصدار من GitHub Releases.", "why": "لماذا «مارو»؟", "whyd": "كلمة <em>maru</em> (まる / 丸) باليابانية تعني «الكل» — الدائرة الكاملة. وهذه هي فكرة مارو: كل ما يحتاجه الأوتاكو — أنمي ومانجا ومانهوا وتتبّع — مجتمعًا في تطبيق واحد."};
  const EN={};
  $$('[data-i18n]').forEach(el=>{EN[el.dataset.i18n]=el.innerHTML});
  let lang='en';try{lang=localStorage.getItem('maru-lang')==='ar'?'ar':'en'}catch(e){}
  const t=k=>(lang==='ar'&&AR[k])||EN[k]||'';
  function visitorPlatform(){
    const ua=navigator.userAgent||'';
    const p=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||'';
    if(/Android/i.test(ua)||/Android/i.test(p)) return 'android';
    if(/iPhone|iPad|iPod/i.test(ua)||/iOS/i.test(p)) return 'apple';
    if(/Windows/i.test(p)||/Windows/i.test(ua)) return 'windows';
    if(/Mac/i.test(p)||/Macintosh/i.test(ua)) return 'apple';
    if(/Linux/i.test(p)||/Linux/i.test(ua)) return 'linux';
    return 'generic';
  }
  function renderPlatformIcons(){
    const p=visitorPlatform();
    const icons={
      android:'<svg class="visitor-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M17.6 9.48 19.44 6.3a.5.5 0 0 0-.87-.5l-1.86 3.22a9.9 9.9 0 0 0-9.42 0L5.43 5.8a.5.5 0 1 0-.87.5L6.4 9.48A8.5 8.5 0 0 0 2 16h20a8.5 8.5 0 0 0-4.4-6.52ZM7 13.5a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm10 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM4 17h16v1a2 2 0 0 1-2 2h-1v2a1 1 0 0 1-2 0v-2H9v2a1 1 0 0 1-2 0v-2H6a2 2 0 0 1-2-2v-1Z"/></svg>',
      windows:'<svg class="visitor-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M3 5.5 11 4.4v7H3zm9-1.3L21 3v8.4h-9zM3 12.6h8v7l-8-1.1zm9 0h9V21l-9-1.2z"/></svg>',
      linux:'<span class="visitor-icon visitor-linux"></span>',
      apple:'<svg class="visitor-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M16.37 12.2c.02 2.15 1.89 2.86 1.91 2.87-.02.05-.3 1.03-.98 2.03-.59.87-1.2 1.73-2.16 1.75-.94.02-1.25-.56-2.34-.56s-1.43.54-2.32.58c-.93.04-1.64-.94-2.24-1.81-1.22-1.77-2.15-5.01-.9-7.2.62-1.09 1.74-1.78 2.96-1.8.92-.02 1.79.62 2.34.62.55 0 1.59-.77 2.68-.66.46.02 1.75.19 2.58 1.43-.07.04-1.54.9-1.53 2.75ZM14.6 6.3c.49-.59.82-1.4.73-2.22-.71.03-1.57.48-2.08 1.07-.46.53-.86 1.35-.75 2.14.79.06 1.6-.4 2.1-.99Z"/></svg>',
      generic:'<svg class="visitor-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M4 5h16v11H4zM2 18h20v2H2z"/></svg>'
    };
    document.querySelectorAll('[data-platform-icon]').forEach(el=>el.innerHTML=icons[p]);
  }
  function applyLang(){
    const h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';
    $$('[data-i18n]').forEach(el=>{el.innerHTML=t(el.dataset.i18n)});
    $$('[data-i18n-label]').forEach(el=>{
      if(!EN[el.dataset.i18nLabel]) EN[el.dataset.i18nLabel]=el.getAttribute('aria-label');
      el.setAttribute('aria-label',t(el.dataset.i18nLabel));
    });
    $('#lang-toggle').textContent=lang==='ar'?'EN':'عربي';
    document.title=lang==='ar'?'مارو — تطبيق أنمي ومانجا مجاني لأندرويد ولينكس':'Maru — Free Anime & Manga App for Android and Linux';
    const md=document.querySelector('meta[name="description"]');if(md)md.content=lang==='ar'?'مارو تطبيق مجاني للأنمي والمانجا لأندرويد ولينكس: شاهد الأنمي مع الترجمة، واقرأ المانجا والمانهوا، وحمّل الحلقات والفصول، وزامن تتبّعك مع AniList وMyAnimeList. أضف مصادرك عبر الإضافات.':'Maru is a free anime and manga app for Android and Linux: watch anime with subtitles, read manga and manhwa in page or strip mode, download episodes and chapters, and sync tracking with AniList and MyAnimeList. Bring your own sources through plugins.';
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

  renderPlatformIcons();
  applyLang();
  applyThemeShots();
  initScrollMotion();
})();

document.addEventListener('pointerdown',e=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=e.target.closest('.btn,.chip,.icon');if(!t)return;const r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span');s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;t.appendChild(s);setTimeout(()=>s.remove(),650)});
