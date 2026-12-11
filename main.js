(()=>{
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const AR={"dl": "تحميل", "eb": "أنمي · مانجا · أندرويد", "h1": "أنمي ومانجا.<br>في مكان واحد.", "lead": "اكتشف، شاهد، اقرأ وتابع، في تطبيق أندرويد واحد.", "dl.apk": "حمّل لأندرويد", "gh": "عرض على GitHub", "req": "أندرويد 8.0 أو أحدث · مجاني", "f1": "اكتشف", "f1d": "الأعمال الرائجة والموسمية والمقترحة، مع فلاتر لا تعيقك.", "f2": "شاهد", "f2d": "HLS وDASH وMP4، ترجمات، تبديل الجودة، تخطي المقدمة وصورة داخل صورة.", "f3": "اقرأ", "f3d": "مانجا ومانهوا بوضع الصفحة أو الشريط الطويل، متصلًا أو دون اتصال.", "f4": "تابع", "f4d": "زامن تقدمك ودرجاتك مع AniList وMyAnimeList.", "pl": "مصادرك. اختيارك.", "pld": "لا يحتوي مارو على مصادر مدمجة. أضف إضافات من مستودعات تثق بها.", "rm": "مصادر أنمي ومانجا وتورنت · عربي وإنجليزي", "add": "أضف إلى مارو", "hint": "يتطلب تثبيت مارو على هاتفك.", "hint2": "احصل عليه أولًا.", "avail": "توفر كل مصدر يعتمد على موقعه ولا يُضمن. لا يستضيف مارو أي محتوى.", "sc": "لقطات الشاشة", "faq": "أسئلة", "q1": "هل مارو مجاني؟", "a1": "نعم. ملف APK على GitHub Releases مجاني.", "q2": "ما إصدارات أندرويد المدعومة؟", "a2": "أندرويد 8.0 وأحدث.", "q3": "هل يتضمن مارو مصادر محتوى؟", "a3": "لا. المصادر تأتي من إضافات تثبتها أو مستودعات تضيفها.", "q4": "كيف أحدّث؟", "a4": "من GitHub Releases، أو أضف المستودع إلى Obtainium، أو من الإعدادات ثم متقدم ثم التحقق من التحديثات.", "q5": "أين أبلغ عن خطأ؟", "a5": "افتح issue على GitHub. أبلغ عن المشاكل الأمنية بسرية عبر GitHub Security Advisories.", "fin": "احصل على مارو"};
  const EN={};
  $$('[data-i18n]').forEach(el=>{EN[el.dataset.i18n]=el.innerHTML});
  let lang='en';try{lang=localStorage.getItem('maru-lang')==='ar'?'ar':'en'}catch(e){}
  const t=k=>(lang==='ar'&&AR[k])||EN[k]||'';
  function applyLang(){
    const h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';
    $$('[data-i18n]').forEach(el=>{el.innerHTML=t(el.dataset.i18n)});
    $('#lang-toggle').textContent=lang==='ar'?'EN':'عربي';
    renderRelease();
  }
  $('#lang-toggle').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';try{localStorage.setItem('maru-lang',lang)}catch(e){}applyLang()});
  $('#theme-toggle').addEventListener('click',()=>{const h=document.documentElement;const n=h.dataset.theme==='light'?'dark':'light';h.dataset.theme=n;try{localStorage.setItem('maru-theme',n)}catch(e){}applyThemeShots()});
  /* ---------- theme-matched screenshots ---------- */
  const SHOT_NAMES={'m-explore':{d360:'54-m-explore-dark-360.webp',d:'53-m-explore-dark.webp',l360:'65-m-explore-light-360.webp',l:'59-m-explore-light.webp'},'m-details':{d360:'40-m-details-dark-360.webp',d:'63-m-details-dark.webp',l360:'73-m-details-light-360.webp',l:'84-m-details-light.webp'},'m-library':{d360:'86-m-library-dark-360.webp',d:'83-m-library-dark.webp',l360:'92-m-library-light-360.webp',l:'94-m-library-light.webp'}};
  function applyThemeShots(){
    const th=document.documentElement.dataset.theme==='light'?'l':'d';
    $$('.themed').forEach(im=>{
      const n=SHOT_NAMES[im.dataset.base];if(!n)return;
      im.src=n[th+'360'];im.srcset=n[th+'360']+' 360w, '+n[th]+' 591w';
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


  applyLang();
  applyThemeShots();
})();

document.addEventListener('pointerdown',e=>{const t=e.target.closest('.btn,.chip,.icon');if(!t)return;const r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span');s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;t.appendChild(s);setTimeout(()=>s.remove(),650)});
