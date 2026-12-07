(()=>{
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const REL='https://github.com/Torch121/Maru-releases/releases';

  /* ---------- i18n: English is read from the HTML, Arabic lives here ---------- */
  const AR={
    "skip":"انتقل إلى المحتوى",
    "nav.features":"المميزات","nav.player":"المشغّل","nav.plugins":"الإضافات","nav.screens":"لقطات الشاشة","nav.faq":"الأسئلة الشائعة","nav.styles":"الأنماط","st.kicker":"مظهران","st.title":"زجاج سائل أو Material.","st.lead":"يأتي مارو بنمطين للواجهة. اختر ما يناسبك من الإعدادات، المظهر.","st.glass":"زجاج سائل","st.material":"Material","nav.download":"تحميل",
    "hero.title":"أنمي ومانجا. في مكان واحد.",
    "hero.lead":"اكتشف، شاهد، اقرأ، وتابع تقدمك في تطبيق أندرويد واحد صُمّم حولك.",
    "hero.get":"حمّل لأندرويد","hero.src":"عرض على GitHub","hero.req":"يتطلب أندرويد 8.0 أو أحدث",
    "f.kicker":"التطبيق","f.title":"أربعة أشياء، مُتقنة.","f.lead":"بُني مارو حول ما تفعله كل يوم: تجد عملًا، تشاهده، تقرؤه، وتُبقي قوائمك محدّثة.",
    "d.title":"اكتشف","d.body":"تصفّح الأعمال الرائجة وإصدارات الموسم، واحصل على ترشيحات تُحسب على جهازك، وصفِّ كتالوجات الأنمي والمانجا كما تحب.",
    "d.l1":"صفحة استكشاف قابلة للتخصيص: أعد ترتيب الصفوف أو أخفِها","d.l2":"ترشيحات «لأجلك» تُحسب على جهازك","d.l3":"صفِّ حسب النوع والسنة والموسم والحالة والصيغة والتقييم","d.l4":"إعدادات تصفية محفوظة، واختيار عشوائي، وإخفاء ما هو في مكتبتك",
    "w.title":"شاهد","w.body":"مشغّل فيديو كامل بالأدوات التي تتوقعها، وتلك التي ستحتاجها لاحقًا.",
    "w.l1":"تشغيل HLS وDASH وMP4","w.l2":"ترجمات VTT وSRT خارجية مع خيارات للتنسيق","w.l3":"تبديل الجودة وتخطي المقدمة","w.l4":"صورة داخل صورة وقفل الاتجاه","w.more":"استعرض المشغّل",
    "r.title":"اقرأ","r.body":"قارئ للمانجا والمانهوا والمانهوا الكورية مصمم للجلسات الطويلة، متصلًا أو دون اتصال.",
    "r.l1":"وضع الصفحة الواحدة والصفحتين والشريط الطويل","r.l2":"اتجاه من اليمين لليسار ومن اليسار لليمين وعمودي","r.l3":"أوضاع الملاءمة والتكبير بالنقر المزدوج ومناطق اللمس","r.l4":"خلفيات للقارئ من الأسود الصافي إلى السيبيا الدافئة","r.l5":"تحميل الفصول للقراءة دون اتصال",
    "t.title":"تابع","t.body":"تضم مكتبتك كل ما تشاهده وتقرؤه في قوائم تتحكم بها. سجّل الدخول إلى AniList أو MyAnimeList وسيزامن مارو الحالة والتقدم والتقييمات في الاتجاهين.",
    "t.l1":"تصنيفات وترتيب مخصص، من آخر تحديث إلى أكثر تقدمًا","t.l2":"إحصاءات المكتبة: ساعات المشاهدة والفصول المقروءة","t.l3":"التحكم بالتعارض: اسألني كل مرة، أو فضّل الموقع، أو فضّل الجهاز","t.l4":"تصدير نسخة JSON احتياطية واستعادتها",
    "p.kicker":"المشغّل","p.title":"مبني على ExoPlayer.","p.lead":"يشغّل مارو ما تقدمه مصادرك، مع إعدادات للتفاصيل التي تحدد إن كانت الحلقة مريحة.",
    "p.s1t":"الصيغ","p.s1":"HLS وDASH وMP4 مع ترويسات مخصصة لكل بث، وتشغيل HLS دون اتصال للحلقات المحمّلة.",
    "p.s2t":"الترجمة","p.s2":"اختر ملفات VTT أو SRT خارجية وعدّل نمط الحواف.",
    "p.s3t":"المصادر","p.s3":"بدّل الجودة، ودع مارو يجدّد رابط البث بهدوء عند انتهاء صلاحيته.",
    "p.s4t":"التحكم","p.s4":"تخطي المقدمة، صورة داخل صورة، شريط المشغّل المصغّر، قفل الاتجاه وإيماءات قابلة للضبط.",
    "p.s5t":"التفضيلات","p.s5":"إعدادات التخزين المؤقت (زمن استجابة منخفض، متوازن، كبير) ووضع الأجواء بخلفية موفّرة للطاقة أو كاملة.",
    "pl.kicker":"الإضافات","pl.title":"مصادرك. اختيارك.","pl.lead":"لا يحتوي مارو على أي مصادر محتوى مدمجة. أنت تضيف الإضافات التي تريدها من مستودعات تثق بها. يبقى التطبيق خفيفًا ويبقى الخيار لك.",
    "pl.a1":"أضف مستودعًا","pl.a1d":"المستودع قائمة إضافات يمكن لأي شخص استضافتها.",
    "pl.a2":"راجع الإضافة","pl.a2d":"اطّلع على صلاحياتها بلغة واضحة قبل التثبيت.",
    "pl.a3":"ثبّتها","pl.a3d":"حدّثها أو احذفها متى شئت.",
    "pl.a4":"اختر مصدرًا","pl.a4d":"اختيار تلقائي، أو حدد مصدرًا لكل عمل.",
    "pl.a5":"شاهد أو اقرأ","pl.a5d":"يتولى المشغّل والقارئ الباقي.",
    "pl.how":"كيف تعمل الإضافات","pl.qjs":"الإضافات برامج جافاسكربت صغيرة. يشغّلها مارو عبر QuickJS، وهو محرك جافاسكربت خفيف، داخل بيئة معزولة بحدود للمعالج والذاكرة والوقت.",
    "pl.p1":"صلاحيات صريحة للشبكة والتخزين والإعدادات والتشفير","pl.p2":"قوائم مضيفين مسموحة وفرض HTTPS","pl.p3":"مستودعات موثّقة بتواقيع Ed25519","pl.p4":"الإضافات المحلية المستقلة تحمل شارة «غير موثّق»",
    "pl.note":"أنت مسؤول عن الإضافات التي تثبّتها. مارو لا يستضيف أي محتوى ولا يوفّره.",
    "repos.eyebrow":"المستودع الرسمي","repos.official.meta":"6 إضافات · أنمي ومانجا وتورنت · بالعربية والإنجليزية","repos.add":"أضف إلى مارو",
    "repos.hint":"تحتاج إلى تثبيت مارو على هاتفك أولًا.","repos.hint.link":"حمّله من هنا.","repos.loading":"جارٍ تحميل الإضافات…","repos.error":"تعذّر تحميل قائمة الإضافات حاليًا.",
    "repos.avail":"يعتمد توفر كل مصدر على موقعه ولا يمكن ضمانه.",
    "s.kicker":"التخصيص","s.title":"اجعله يناسب طريقة استخدامك.","s.lead":"الإعدادات مجمّعة وقابلة للبحث، فيسهل الوصول إلى أي تغيير.",
    "s.a":"المظهر","s.ad":"واجهة زجاجية أو عادية، أسود AMOLED، وخيارات التمويه والشبكة.",
    "s.b":"المشغّل","s.bd":"تخطي المقدمة والخاتمة، الترجمة، الإيماءات والمفكّك.",
    "s.c":"القارئ","s.cd":"الأوضاع والإيماءات والراحة وألوان الخلفية.",
    "s.d":"التحميلات","s.dd":"سياسة الشبكة، موقع التخزين، حدود الطابور، واي فاي فقط، وحذف المشاهَد تلقائيًا.",
    "s.e":"الخصوصية","s.ed":"وضع التخفّي، قفل بالبصمة، DNS عبر HTTPS، البروكسي والنسخ الاحتياطي.",
    "g.kicker":"لقطات الشاشة","g.title":"نظرة أقرب.","g.lead":"انقر على لقطة لتكبيرها. استخدم مفاتيح الأسهم للتنقل بينها.",
    "gallery.explore":"استكشاف","gallery.details":"تفاصيل العمل","gallery.player":"المشغّل","gallery.anime":"كتالوج الأنمي","gallery.manga":"كتالوج المانجا","gallery.library":"المكتبة","gallery.settings":"الإعدادات",
    "alt.explore":"شاشة الاستكشاف مع عمل مميز وقائمة المتابعة","alt.details":"تفاصيل العمل مع زري المشاهدة والتتبع","alt.anime":"كتالوج الأنمي مع المرشحات وشبكة الملصقات","alt.manga":"كتالوج المانجا مع المرشحات وشبكة الملصقات","alt.player":"مشغّل الفيديو مع قائمة المقاطع أسفله","alt.library":"المكتبة مع قوائم المشاهدة والقراءة والإحصاءات","alt.settings":"فئات الإعدادات",
    "prev":"السابق","next":"التالي","close":"إغلاق",
    "q.kicker":"الأسئلة الشائعة","q.title":"أسئلتك، بإجابات واضحة.",
    "q1":"ما هو مارو؟","a1":"تطبيق أندرويد لاكتشاف الأنمي والمانجا والمانهوا ومشاهدتها وقراءتها وتتبعها.",
    "q2":"ما إصدارات أندرويد المدعومة؟","a2":"أندرويد 8.0 (API 26) وما بعده.",
    "q3":"هل مارو مجاني؟","a3":"ملف APK على صفحة الإصدارات في GitHub مجاني للتحميل.",
    "q4":"هل يتضمن مارو مصادر محتوى؟","a4":"لا. يأتي مارو دون أي مصادر مدمجة. المصادر تأتي من إضافات تثبّتها أو مستودعات تضيفها.",
    "q5":"كيف تعمل الإضافات؟","a5":"الإضافات برامج جافاسكربت تعمل في بيئة QuickJS معزولة. تراجع صلاحياتها قبل التثبيت، ويمكنك تحديثها أو حذفها في أي وقت.",
    "q6":"هل يمكنني المزامنة مع AniList وMyAnimeList؟","a6":"نعم. سجّل الدخول إلى أي منهما لمزامنة الحالة وتقدم الحلقات والفصول والتقييمات. وإذا اختلف الموقع عن جهازك، تختار أن يسألك التطبيق، أو تفضّل الموقع، أو تفضّل بيانات الجهاز.",
    "q7":"هل يمكنني القراءة دون اتصال؟","a7":"نعم. يمكن تحميل فصول المانجا صفحةً صفحة، وتحميل حلقات الأنمي للتشغيل دون اتصال.",
    "q8":"من أين أحصل على التحديثات؟","a8":"النسخ الرسمية وملفات التحقق على صفحة الإصدارات في GitHub. يمكنك أيضًا إضافة المستودع إلى Obtainium، أو استخدام الإعدادات ثم متقدم ثم التحقق من التحديثات داخل مارو.",
    "q9":"أين أبلغ عن خطأ؟","a9":"افتح بلاغًا على GitHub. أما المشكلات الأمنية فأبلغ عنها بشكل خاص عبر GitHub Security Advisories.",
    "final.title":"اجعل تجربة الأنمي والمانجا تجربتك.","final.cta":"حمّل لأندرويد",
    "foot.about":"تطبيق أندرويد للأنمي والمانجا، بمصادر تختارها أنت.","foot.product":"المنتج","foot.res":"المراجع","foot.docs":"التوثيق","foot.log":"سجل التغييرات","foot.com":"المجتمع","foot.issues":"البلاغات","foot.legal":"قانوني","foot.disc":"إخلاء المسؤولية","foot.sec":"سياسة الأمان",
    "footer.note":"مارو لا يستضيف أي محتوى ولا يوفّره. أغلفة الأنمي والمانجا ملك لأصحابها.",
    "_title":"مارو: الأنمي والمانجا لأندرويد",
    "_desc":"مارو تطبيق أندرويد لاكتشاف الأنمي والمانجا ومشاهدتها وقراءتها وتتبعها. أضف مصادرك عبر الإضافات وزامن مع AniList وMyAnimeList.",
    "badge.anime":"أنمي","badge.manga":"مانجا","badge.torrent":"تورنت","badge.unverified":"غير موثّق"
  };
  // capture English from the markup once
  const EN={};
  $$('[data-i18n]').forEach(el=>{EN[el.dataset.i18n]=el.textContent});
  $$('[data-i18n-alt]').forEach(el=>{EN[el.dataset.i18nAlt]=el.getAttribute('alt')});
  Object.assign(EN,{"prev":"Previous","next":"Next","close":"Close","_title":document.title,"_desc":$('meta[name=description]').content,
    "badge.anime":"anime","badge.manga":"manga","badge.torrent":"torrent","repos.error":"Could not load the plugin list right now."});
  let lang='en';try{lang=localStorage.getItem('maru-lang')==='ar'?'ar':'en'}catch(e){}
  const t=k=>((lang==='ar'?AR:EN)[k])||EN[k]||k;

  /* ---------- theme ---------- */
  const root=document.documentElement,mq=matchMedia('(prefers-color-scheme: light)');
  const TL={en:{light:'Switch to light mode',dark:'Switch to dark mode',lbl:{light:'Light mode',dark:'Dark mode'}},ar:{light:'التبديل إلى المظهر الفاتح',dark:'التبديل إلى المظهر الداكن',lbl:{light:'المظهر الفاتح',dark:'المظهر الداكن'}}};
  let stored=null;try{stored=localStorage.getItem('maru-theme')}catch(e){}
  const curTheme=()=>root.dataset.theme==='light'?'light':'dark';
  function renderTheme(){
    const cur=curTheme(),next=cur==='light'?'dark':'light',L=TL[lang];
    $('#theme-toggle').setAttribute('aria-label',L[next]);
    $('#theme-row').setAttribute('aria-label',L[next]);
    $('#theme-row-label').textContent=L.lbl[next];
    $('meta[name=theme-color]').content=cur==='light'?'#fafafa':'#09090b';
  }
  function setTheme(v,save){
    root.dataset.theme=v;
    if(save){try{localStorage.setItem('maru-theme',v)}catch(e){}}
    renderTheme();
  }
  const flip=()=>setTheme(curTheme()==='light'?'dark':'light',true);
  $('#theme-toggle').addEventListener('click',flip);
  $('#theme-row').addEventListener('click',flip);
  mq.addEventListener&&mq.addEventListener('change',e=>{let s=null;try{s=localStorage.getItem('maru-theme')}catch(x){}if(s!=='light'&&s!=='dark')setTheme(e.matches?'light':'dark',false)});

  function applyLang(){
    const h=document.documentElement;
    h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';
    $$('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n)});
    $$('[data-i18n-alt]').forEach(el=>el.setAttribute('alt',t(el.dataset.i18nAlt)));
    $$('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));
    $$('.slide-btn').forEach(b=>b.setAttribute('aria-label',(lang==='ar'?'تكبير: ':'Enlarge: ')+t(b.dataset.cap)));
    $('#lang-toggle').textContent=lang==='ar'?'EN':'عربي';
    $('#lang-toggle').setAttribute('aria-label',lang==='ar'?'Switch to English':'التبديل إلى العربية');
    $('#menu-btn').setAttribute('aria-label',lang==='ar'?'القائمة':'Menu');
    document.title=t('_title');$('meta[name=description]').content=t('_desc');
    renderTheme();renderRelease();renderRepoPlugins();
    h.classList.remove('pending');
  }
  $('#lang-toggle').addEventListener('click',()=>{
    lang=lang==='ar'?'en':'ar';
    try{localStorage.setItem('maru-lang',lang)}catch(e){}
    applyLang();
  });

  /* ---------- latest release (falls back to nothing if the API is unreachable) ---------- */
  let release=null;
  fetch('https://api.github.com/repos/Torch121/Maru-releases/releases/latest').then(r=>r.ok?r.json():null).then(j=>{if(j&&j.tag_name){release=j;renderRelease()}}).catch(()=>{});
  function renderRelease(){
    $$('.release-meta').forEach(el=>{el.textContent=release?(lang==='ar'?'الإصدار ':'Latest ')+release.tag_name:''});
  }

  /* ---------- plugin repo ---------- */
  const REPO_URL='https://torch121.github.io/maru-site/repos/official/index.json';
  let repoData=null;
  async function loadRepo(){
    if(repoData)return repoData;
    try{const r=await fetch(REPO_URL,{cache:'no-store'});if(!r.ok)throw 0;repoData=await r.json()}catch(e){repoData=null}
    return repoData;
  }
  async function renderRepoPlugins(){
    const list=$('#repo-plugins-list');if(!list)return;
    const data=await loadRepo();
    list.innerHTML='';
    if(!data||!Array.isArray(data.plugins)){
      const li=document.createElement('li');li.className='repo-plugin loading';li.textContent=t('repos.error');list.appendChild(li);return;
    }
    data.plugins.forEach(p=>{
      const li=document.createElement('li');li.className='repo-plugin';
      const top=document.createElement('div');top.className='rp-top';
      const name=document.createElement('b');name.textContent=p.name;top.appendChild(name);
      const badges=document.createElement('span');badges.className='rp-badges';
      const mk=(txt,cls)=>{const s=document.createElement('span');s.className='rp-badge'+(cls?' '+cls:'');s.textContent=txt;badges.appendChild(s)};
      if(p.mediaType)mk(t('badge.'+p.mediaType)||p.mediaType);
      if(p.torrent)mk(t('badge.torrent'),'tor');
      if(p.lang)mk(p.lang.toUpperCase());
      if(p.versionName)mk('v'+p.versionName);
      top.appendChild(badges);
      const desc=document.createElement('p');desc.className='rp-desc';desc.dir='ltr';desc.textContent=p.description||'';
      if(lang==='ar')desc.style.textAlign='right';
      li.appendChild(top);li.appendChild(desc);list.appendChild(li);
    });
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

  /* ---------- nav ---------- */
  const nav=$('#nav'),btn=$('#menu-btn');
  const onScroll=()=>nav.classList.toggle('scrolled',scrollY>8);
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  const setMenu=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
  btn.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
  $$('#menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
  const secs=['features','player','plugins','gallery','faq'].map(id=>document.getElementById(id));
  const links=$$('#menu a');
  const so=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));
  }),{rootMargin:'-40% 0px -55% 0px'});
  secs.forEach(s=>s&&so.observe(s));

  /* ---------- style tabs ---------- */
  $$('.style-tab').forEach(t=>t.addEventListener('click',()=>{
    $$('.style-tab').forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);$('#'+x.getAttribute('aria-controls')).hidden=!on});
  }));

  /* ---------- gallery + lightbox ---------- */
  const rail=$('#rail'),slides=$$('.slide');
  const step=()=>(slides[0].getBoundingClientRect().width+24)*(lang==='ar'?-1:1);
  $('#gal-next').addEventListener('click',()=>rail.scrollBy({left:step(),behavior:reduce?'auto':'smooth'}));
  $('#gal-prev').addEventListener('click',()=>rail.scrollBy({left:-step(),behavior:reduce?'auto':'smooth'}));
  rail.addEventListener('keydown',e=>{
    const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;
    e.preventDefault();rail.scrollBy({left:d*(slides[0].getBoundingClientRect().width+24),behavior:reduce?'auto':'smooth'});
  });
  const lb=$('#lightbox'),lbImg=$('#lb-img'),lbCap=$('#lb-cap');let cur=0,opener=null;
  const imgs=slides.map(s=>$('img',s));
  function show(i){
    cur=(i+slides.length)%slides.length;
    const im=imgs[cur];
    lbImg.src=im.currentSrc.includes('-360')?im.src.replace('-360',''):im.currentSrc||im.src.replace('-360','');
    lbImg.alt=im.alt;lbCap.textContent=$('figcaption',slides[cur]).textContent;
  }
  slides.forEach((s,i)=>$('.slide-btn',s).addEventListener('click',e=>{opener=e.currentTarget;show(i);lb.showModal()}));
  $('#lb-close').addEventListener('click',()=>lb.close());
  $('#lb-prev').addEventListener('click',()=>show(cur+(lang==='ar'?1:-1)));
  $('#lb-next').addEventListener('click',()=>show(cur+(lang==='ar'?-1:1)));
  lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
  lb.addEventListener('close',()=>{if(opener)opener.focus();rail.scrollTo({left:slides[cur].offsetLeft-rail.offsetLeft-parseFloat(getComputedStyle(rail).paddingInlineStart||0),behavior:'auto'})});
  lb.addEventListener('keydown',e=>{
    const rtl=lang==='ar';
    if(e.key==='ArrowRight')show(cur+(rtl?-1:1));
    if(e.key==='ArrowLeft')show(cur+(rtl?1:-1));
  });
  let sx=null;
  lb.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',e=>{
    if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;
    if(Math.abs(dx)>50)show(cur+((dx<0)!==(lang==='ar')?1:-1));
  });

  /* ---------- entrance (subtle, off for reduced motion) ---------- */
  if(!reduce&&'IntersectionObserver' in window){
    document.documentElement.classList.add("js");
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
    $$('.section .sec-head,.feature,.steps-list,.plugin-grid>.panel,.specs,.faq').forEach(el=>{
      if(el.getBoundingClientRect().top<innerHeight)return;
      el.classList.add('reveal');io.observe(el);
    });
  }

  applyLang();
})();
