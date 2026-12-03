(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- i18n ---------- */
  const I18N={
    en:{
      "nav.features":"Features","nav.plugins":"Plugins","nav.repos":"Repos","nav.screens":"Screens","nav.download":"Download",
      "hero.eyebrow":"Android · Pure Kotlin",
      "hero.title":'Watch.<br>Read.<br><span class="soft">Keep track.</span>',
      "hero.lead":"Maru is one calm app for anime and manga. A glass interface, a proper player, a proper reader, and your lists synced to AniList and MyAnimeList.",
      "hero.get":"Get Maru","hero.how":"See how it works",
      "ticker.hls":"HLS streams","ticker.plugins":"QuickJS plugins","ticker.reader":"Manga reader","ticker.offline":"Offline downloads","ticker.amoled":"AMOLED theme",
      "intro.title":"An app that gets out of the way.",
      "intro.body":"Everything in Maru sits on soft glass surfaces over a dark canvas. Big touch targets, rounded shapes, one floating tab bar. The artwork does the talking.",
      "s1.num":"01 · Explore","s1.title":"Start where you left off.","s1.body":"A featured card, your continue list, and a one-tap +1 to mark the next episode or chapter. Anime and manga live side by side.",
      "s2.num":"02 · Details","s2.title":"Everything about a title, one tap from playing.","s2.body":"Status, rating, next episode countdown, quick track and per-series settings. Pick a source or let Maru choose one for you.",
      "s3.num":"03 · Anime","s3.title":"A catalog you can bend to your taste.","s3.body":"Trending, seasonal and top rated. Filter by genre, hide what is already in your library, roll a random pick, and choose two, three or four columns.",
      "s4.num":"04 · Manga","s4.title":"Covers first, noise last.","s4.body":"The same catalog tools for manga, with a reader built for long sessions and chapter downloads for when you are offline.",
      "s5.num":"05 · Player","s5.title":"A player that knows what you came for.","s5.body":"ExoPlayer with HLS support. Browse a theme queue of openings and endings, shuffle, loop, go fullscreen and tune the stream.",
      "s6.num":"06 · Library","s6.title":"Your lists, synced.","s6.body":"Watching, plan to watch, completed, on hold, dropped. Hours watched, chapters read and streaks at a glance. Sync with AniList and MyAnimeList.",
      "s7.num":"07 · Settings","s7.title":"Your app, your rules.","s7.body":"Downloads, player gestures and subtitles, reader comfort, AMOLED and blur, app lock, backup, tracking and developer tools. Searchable, so nothing hides.",
      "plugins.eyebrow":"Sources & Plugins","plugins.title":"Maru ships empty. On purpose.",
      "plugins.body":"There are no built-in content sources. You install the plugins you want, written for the QuickJS engine, and Maru runs them in a sandboxed runtime. The app stays small and the choice stays yours.",
      "plugins.f1":"Lightweight plugin runtime","plugins.f2t":"Your sources","plugins.f2":"Install, update, remove anytime","plugins.f3t":"Auto select","plugins.f3":"Or pick a source per series",
      "repos.eyebrow":"Plugin Repos","repos.title":"More plugins, one tap away.",
      "repos.body":"A repo is a list of plugins anyone can maintain. Add one and Maru shows every plugin inside, ready to install. Tap a repo below and it opens straight in Maru, which asks for your permission before saving it.",
      "repos.official.meta":"6 plugins · anime, manga & torrents · Arabic & English",
      "repos.add":"Add to Maru",
      "repos.hint":"This needs Maru installed on your phone.","repos.hint.link":"Get it here first.",
      "repos.inside":"Inside the official repo","repos.loading":"Loading plugins…","repos.error":"Could not load the plugin list right now.",
      "trackers.title":"Tracking that just works.","trackers.body":"Link AniList or MyAnimeList and Maru keeps progress, scores and statuses in step. Mark an episode and it is saved everywhere.",
      "trackers.c1":"Sync now","trackers.c2":"Conflict handling",
      "gallery.title":"Every screen.","gallery.explore":"Explore","gallery.details":"Details","gallery.player":"Player","gallery.anime":"Anime","gallery.manga":"Manga","gallery.library":"Library","gallery.settings":"Settings",
      "final.title":"Meet Maru.","final.body":"Free to try. Updates arrive from the official releases page.","final.cta":"Download for Android",
      "footer.note":"Maru does not host or provide any content. Anime and manga artwork belongs to its respective owners.",
      "alt.library":"Maru library screen","alt.explore":"Maru Explore screen with featured One Piece card","alt.anime":"Maru anime catalog",
      "badge.anime":"anime","badge.manga":"manga","badge.torrent":"torrent"
    },
    ar:{
      "nav.features":"المميزات","nav.plugins":"الإضافات","nav.repos":"المستودعات","nav.screens":"الشاشات","nav.download":"تحميل",
      "hero.eyebrow":"أندرويد · كوتلن خالص",
      "hero.title":'شاهد.<br>اقرأ.<br><span class="soft">تابع قائمتك.</span>',
      "hero.lead":"مارو تطبيق واحد هادئ يجمع لك الأنمي والمانجا معًا. واجهة زجاجية أنيقة، مشغّل متكامل، قارئ مريح، وقوائمك متزامنة تلقائيًا مع AniList وMyAnimeList.",
      "hero.get":"حمّل مارو","hero.how":"شاهد كيف يعمل",
      "ticker.hls":"بث HLS","ticker.plugins":"إضافات QuickJS","ticker.reader":"قارئ مانجا","ticker.offline":"تحميل بلا إنترنت","ticker.amoled":"سمة AMOLED",
      "intro.title":"تطبيق لا يقف في طريقك.",
      "intro.body":"كل شيء في مارو يجلس على أسطح زجاجية ناعمة فوق خلفية داكنة. أزرار كبيرة سهلة اللمس، زوايا دائرية، وشريط تنقل عائم واحد. الأغلفة هي من يتحدث.",
      "s1.num":"01 · استكشاف","s1.title":"أكمل من حيث توقفت.","s1.body":"بطاقة مميزة، قائمة متابعتك، وزر +1 بلمسة واحدة لتسجيل الحلقة أو الفصل التالي. الأنمي والمانجا جنبًا إلى جنب.",
      "s2.num":"02 · التفاصيل","s2.title":"كل ما يخص العمل، على بُعد لمسة من التشغيل.","s2.body":"الحالة، التقييم، العد التنازلي للحلقة القادمة، تتبع سريع وإعدادات خاصة بكل عمل. اختر المصدر بنفسك أو دع مارو يختار لك.",
      "s3.num":"03 · الأنمي","s3.title":"كتالوج يتشكل على ذوقك.","s3.body":"الأكثر رواجًا، إصدارات الموسم، والأعلى تقييمًا. صفِّ حسب النوع، وأخفِ ما هو موجود في مكتبتك، واسحب اختيارًا عشوائيًا، وحدد عمودين أو ثلاثة أو أربعة.",
      "s4.num":"04 · المانجا","s4.title":"الأغلفة أولًا، والضجيج آخرًا.","s4.body":"أدوات الكتالوج نفسها للمانجا، مع قارئ مصمم للجلسات الطويلة وتحميل الفصول لقراءتها دون اتصال.",
      "s5.num":"05 · المشغّل","s5.title":"مشغّل يعرف ما جئت من أجله.","s5.body":"مشغّل ExoPlayer مع دعم بث HLS. تصفح قائمة الشارات الافتتاحية والختامية، شغّل عشوائيًا، كرّر، انتقل إلى ملء الشاشة واضبط البث على مزاجك.",
      "s6.num":"06 · المكتبة","s6.title":"قوائمك، متزامنة دائمًا.","s6.body":"قيد المشاهدة، في الخطة، مكتمل، متوقف مؤقتًا، متروك. ساعات المشاهدة والفصول المقروءة وسلاسل المواظبة في لمحة واحدة. مزامنة مع AniList وMyAnimeList.",
      "s7.num":"07 · الإعدادات","s7.title":"تطبيقك، بقواعدك.","s7.body":"التحميلات، إيماءات المشغّل والترجمات، راحة القراءة، سمة AMOLED والتمويه، قفل التطبيق، النسخ الاحتياطي، التتبع وأدوات المطور. كل شيء قابل للبحث، فلا شيء يختبئ عنك.",
      "plugins.eyebrow":"المصادر والإضافات","plugins.title":"مارو يأتي فارغًا. عن قصد.",
      "plugins.body":"لا توجد مصادر محتوى مدمجة. أنت من يثبّت الإضافات التي تريدها، المكتوبة لمحرك QuickJS، ويشغّلها مارو في بيئة معزولة وآمنة. يبقى التطبيق خفيفًا، ويبقى الخيار لك.",
      "plugins.f1":"محرك إضافات خفيف وسريع","plugins.f2t":"مصادرك أنت","plugins.f2":"ثبّت وحدّث واحذف متى شئت","plugins.f3t":"اختيار تلقائي","plugins.f3":"أو حدد مصدرًا لكل عمل",
      "repos.eyebrow":"مستودعات الإضافات","repos.title":"إضافات أكثر، بلمسة واحدة.",
      "repos.body":"المستودع قائمة إضافات يمكن لأي شخص إنشاؤها ومشاركتها. أضِف مستودعًا وسيعرض لك مارو كل الإضافات بداخله جاهزة للتثبيت. اضغط على المستودع بالأسفل ليُفتح مباشرة في مارو، وسيطلب منك التطبيق الإذن قبل حفظه.",
      "repos.official.meta":"6 إضافات · أنمي ومانجا وتورنت · بالعربية والإنجليزية",
      "repos.add":"أضف إلى مارو",
      "repos.hint":"تحتاج إلى تثبيت مارو على هاتفك أولًا.","repos.hint.link":"حمّله من هنا.",
      "repos.inside":"داخل المستودع الرسمي","repos.loading":"جارٍ تحميل الإضافات…","repos.error":"تعذّر تحميل قائمة الإضافات حاليًا.",
      "trackers.title":"تتبع يعمل دون عناء.","trackers.body":"اربط AniList أو MyAnimeList وسيحافظ مارو على تطابق تقدمك ودرجاتك وحالاتك. سجّل حلقة واحدة وستُحفظ في كل مكان.",
      "trackers.c1":"مزامنة فورية","trackers.c2":"معالجة التعارضات",
      "gallery.title":"كل الشاشات.","gallery.explore":"استكشاف","gallery.details":"التفاصيل","gallery.player":"المشغّل","gallery.anime":"الأنمي","gallery.manga":"المانجا","gallery.library":"المكتبة","gallery.settings":"الإعدادات",
      "final.title":"تعرّف على مارو.","final.body":"جرّبه مجانًا. تصلك التحديثات من صفحة الإصدارات الرسمية.","final.cta":"حمّل لأندرويد",
      "footer.note":"مارو لا يستضيف أي محتوى ولا يوفّره. أغلفة الأنمي والمانجا ملك لأصحابها.",
      "alt.library":"شاشة المكتبة في مارو","alt.explore":"شاشة استكشاف مارو مع بطاقة ون بيس المميزة","alt.anime":"كتالوج الأنمي في مارو",
      "badge.anime":"أنمي","badge.manga":"مانجا","badge.torrent":"تورنت"
    }
  };

  let lang=localStorage.getItem('maru-lang')||'en';
  const t=k=>(I18N[lang]&&I18N[lang][k])||I18N.en[k]||k;

  function applyLang(){
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n)});
    document.querySelectorAll('[data-i18n-html]').forEach(el=>{el.innerHTML=t(el.dataset.i18nHtml)});
    document.querySelectorAll('[data-i18n-alt]').forEach(el=>{el.setAttribute('alt',t(el.dataset.i18nAlt))});
    const btn=document.getElementById('lang-toggle');
    btn.textContent=lang==='ar'?'EN':'عربي';
    document.title=lang==='ar'?'مارو: الأنمي والمانجا في تطبيق واحد أنيق':'Maru: anime and manga, one glass app';
    renderRepoPlugins();
  }
  document.getElementById('lang-toggle').addEventListener('click',()=>{
    lang=lang==='ar'?'en':'ar';
    localStorage.setItem('maru-lang',lang);
    applyLang();
  });

  /* ---------- plugin repos ---------- */
  const REPO_URL='https://torch121.github.io/maru-site/repos/official/index.json';
  let repoData=null;

  async function loadRepo(){
    if(repoData)return repoData;
    try{
      const r=await fetch(REPO_URL,{cache:'no-store'});
      if(!r.ok)throw 0;
      repoData=await r.json();
    }catch(e){repoData=null}
    return repoData;
  }

  async function renderRepoPlugins(){
    const list=document.getElementById('repo-plugins-list');
    if(!list)return;
    const data=await loadRepo();
    if(!data||!Array.isArray(data.plugins)){
      list.innerHTML='';
      const li=document.createElement('li');li.className='repo-plugin loading';li.textContent=t('repos.error');
      list.appendChild(li);return;
    }
    list.innerHTML='';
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
      const desc=document.createElement('p');desc.className='rp-desc';desc.textContent=p.description||'';
      li.appendChild(top);li.appendChild(desc);
      list.appendChild(li);
    });
  }

  // deep link into Maru: maru://repo/add?url=<index.json>
  document.querySelectorAll('.repo-add').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const url=btn.dataset.repoUrl;
      const deep='maru://repo/add?url='+encodeURIComponent(url);
      const hint=document.getElementById('maru-hint');
      hint.classList.remove('show');
      const start=Date.now();
      window.location.href=deep;
      setTimeout(()=>{
        if(!document.hidden&&Date.now()-start<4000)hint.classList.add('show');
      },1800);
    });
  });

  /* ---------- existing motion ---------- */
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
    const ps=[...document.querySelectorAll('.parallax')];let y=0,tick=false;
    addEventListener('scroll',()=>{y=scrollY;if(!tick){tick=true;requestAnimationFrame(()=>{ps.forEach(p=>{p.style.translate=`0 ${-y*(+p.dataset.speed)*3}px`});tick=false})}},{passive:true});
    // pointer tilt on hero main phone
    const main=document.querySelector('.p-main'),hp=document.querySelector('.hero-phones');
    hp.addEventListener('pointermove',e=>{const r=hp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,yy=(e.clientY-r.top)/r.height-.5;main.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-yy*8}deg)`});
    hp.addEventListener('pointerleave',()=>main.style.transform='');
    main.style.transition='transform .4s cubic-bezier(.2,.8,.2,1)';
  }

  applyLang();
})();
