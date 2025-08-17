function clickSound(){
  try{
    const ctx = new (window.AudioContext||window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(420, ctx.currentTime);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.08);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.09);
  }catch(e){}
}
const quotes=[
  "اهدأ… يومٌ جديد يعني فرصة جديدة.",
  "خذ نفسًا عميقًا؛ سترى الطريق أوضح.",
  "خطوة ثابتة اليوم خير من عشرة مؤجّلة.",
  "ركّز على ما يمكنك فعله الآن.",
  "كل تعب يمرّ؛ الثبات لا يضيع.",
  "القلب يطمئن بذكر الله.",
  "سر ببطء… لكن لا تتوقف."
];
function setRandomMotivation(){
  const el=document.getElementById('motivation');
  if(!el) return;
  el.textContent = quotes[Math.floor(Math.random()*quotes.length)];
}
const allSurahs=[
  "الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة",
  "يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه",
  "الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت",
  "الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر",
  "فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق",
  "الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر",
  "الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم",
  "الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات",
  "النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق",
  "الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق",
  "القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل",
  "قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"
];
const withoutBaqara = allSurahs.filter(s=>s!=="البقرة");
function todayKey(){ return new Date().toISOString().slice(0,10); }
function getRotationState(){
  const raw=localStorage.getItem('surah-rotation');
  let state = raw? JSON.parse(raw): {remaining: withoutBaqara, lastDate: null, lastPick: null};
  if(!state.remaining || state.remaining.length===0){ state.remaining = withoutBaqara.slice(); }
  return state;
}
function saveRotationState(s){ localStorage.setItem('surah-rotation', JSON.stringify(s)); }
function pickDailySurah(){
  const s=getRotationState(); const d=todayKey();
  if(s.lastDate===d && s.lastPick){ return s.lastPick; }
  const i=Math.floor(Math.random()*s.remaining.length);
  const pick=s.remaining[i]; s.remaining.splice(i,1);
  s.lastPick=pick; s.lastDate=d; saveRotationState(s); return pick;
}
function setDailySurahLabel(){
  const el=document.getElementById('daily-surah-label'); if(!el) return;
  const s=getRotationState(); const d=todayKey();
  el.textContent=(s.lastDate===d && s.lastPick)? `سورتك اليوم: ${s.lastPick} — ولا تنس البقرة`
                                               : `اضغط "سورة اليوم" لاختيار وردك من غير سورة البقرة`;
}
function openSurahInModal(name){
  clickSound();
  const modal=document.getElementById('modal');
  const frame=document.getElementById('surahFrame');
  const title=document.getElementById('modalTitle');
  if(!modal||!frame||!title) return;
  title.textContent=`سورة ${name}`;
  const map={"البقرة":"2","الفاتحة":"1","آل عمران":"3","النساء":"4","المائدة":"5","الأنعام":"6","الأعراف":"7","الأنفال":"8","التوبة":"9",
"يونس":"10","هود":"11","يوسف":"12","الرعد":"13","إبراهيم":"14","الحجر":"15","النحل":"16","الإسراء":"17","الكهف":"18","مريم":"19","طه":"20",
"الأنبياء":"21","الحج":"22","المؤمنون":"23","النور":"24","الفرقان":"25","الشعراء":"26","النمل":"27","القصص":"28","العنكبوت":"29",
"الروم":"30","لقمان":"31","السجدة":"32","الأحزاب":"33","سبأ":"34","فاطر":"35","يس":"36","الصافات":"37","ص":"38","الزمر":"39","غافر":"40",
"فصلت":"41","الشورى":"42","الزخرف":"43","الدخان":"44","الجاثية":"45","الأحقاف":"46","محمد":"47","الفتح":"48","الحجرات":"49","ق":"50",
"الذاريات":"51","الطور":"52","النجم":"53","القمر":"54","الرحمن":"55","الواقعة":"56","الحديد":"57","المجادلة":"58","الحشر":"59","الممتحنة":"60",
"الصف":"61","الجمعة":"62","المنافقون":"63","التغابن":"64","الطلاق":"65","التحريم":"66","الملك":"67","القلم":"68","الحاقة":"69","المعارج":"70",
"نوح":"71","الجن":"72","المزمل":"73","المدثر":"74","القيامة":"75","الإنسان":"76","المرسلات":"77","النبأ":"78","النازعات":"79","عبس":"80",
"التكوير":"81","الانفطار":"82","المطففين":"83","الانشقاق":"84","البروج":"85","الطارق":"86","الأعلى":"87","الغاشية":"88","الفجر":"89",
"البلد":"90","الشمس":"91","الليل":"92","الضحى":"93","الشرح":"94","التين":"95","العلق":"96","القدر":"97","البينة":"98","الزلزلة":"99",
"العاديات":"100","القارعة":"101","التكاثر":"102","العصر":"103","الهمزة":"104","الفيل":"105","قريش":"106","الماعون":"107","الكوثر":"108",
"الكافرون":"109","النصر":"110","المسد":"111","الإخلاص":"112","الفلق":"113","الناس":"114"};
  const id=map[name]||"1";
  document.getElementById('surahFrame').src="https://quran.com/"+id+"?reading=true&translations=131";
  modal.classList.remove('hidden');
}
function closeModal(){
  const m=document.getElementById('modal'); const f=document.getElementById('surahFrame');
  if(m&&f){ m.classList.add('hidden'); f.src="about:blank"; }
}
const MORNING=[
  {text:"أصبحنا وأصبح الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له…",count:1},
  {text:"اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور.",count:1},
  {text:"سبحان الله وبحمده.",count:100},
  {text:"لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",count:10},
  {text:"رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا.",count:3},
  {text:"اللهم إني أصبحت أشهدك وأشهد حملة عرشك…",count:4},
  {text:"أعوذ بكلمات الله التامات من شر ما خلق.",count:3},
  {text:"حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم.",count:7}
];
const EVENING=[
  {text:"أمسينا وأمسى الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له…",count:1},
  {text:"اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير.",count:1},
  {text:"سبحان الله وبحمده.",count:100},
  {text:"لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",count:10},
  {text:"رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا.",count:3},
  {text:"اللهم أنت ربي لا إله إلا أنت خلقتني وأنا عبدك…",count:1},
  {text:"أعوذ بكلمات الله التامات من شر ما خلق.",count:3},
  {text:"حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم.",count:7}
];
function renderAdhkar(list, container){
  container.innerHTML='';
  list.forEach((item)=>{
    const div=document.createElement('div');
    div.className='zekr';
    div.dataset.count=item.count;
    div.innerHTML=`${item.text} <small>(${item.count})</small>`;
    div.addEventListener('click', ()=>{
      clickSound();
      let c=parseInt(div.dataset.count,10);
      if(c>1){ c-=1; div.dataset.count=c; div.querySelector('small').textContent=`(${c})`; }
      else{ div.classList.add('done'); div.style.pointerEvents='none'; div.style.opacity='0'; setTimeout(()=>div.remove(),180); }
    });
    container.appendChild(div);
  });
}
function today(){ return new Date().toISOString().slice(0,10); }
function setSportHandlers(){
  const done=document.getElementById('sport-done');
  const nudge=document.getElementById('sport-nudge');
  const status=document.getElementById('sport-status');
  if(!done||!nudge||!status) return;
  function render(){
    const d=localStorage.getItem('sport-done-date');
    status.textContent=(d===today())? "✔️ أنجزت رياضتك اليوم. أحسنت!" : "لم تُنجز بعد – تذكرها الآن.";
  }
  done.addEventListener('click', ()=>{ clickSound(); localStorage.setItem('sport-done-date', today()); render(); });
  nudge.addEventListener('click', ()=>{ clickSound(); alert('تذكير لطيف: 10 دقائق حركة الآن تغيّر يومك ✨'); });
  render();
}
function setWaterHandlers(){
  const btn=document.getElementById('drink-water');
  const reset=document.getElementById('reset-water');
  const fill=document.getElementById('water-fill');
  const status=document.getElementById('water-status');
  if(!btn||!reset||!fill||!status) return;
  function getState(){
    const raw=localStorage.getItem('water-state'); const def={date: today(), cups:0};
    if(!raw) return def; const s=JSON.parse(raw); if(s.date!==today()) return def; return s;
  }
  function save(s){ localStorage.setItem('water-state', JSON.stringify(s)); }
  function render(){ const s=getState(); const pct=Math.min(100,(s.cups/8)*100); fill.style.width=pct+'%'; status.textContent=`اليوم: ${s.cups}/8 أكواب`+(s.cups>=8?" — أحسنت 👏":""); }
  btn.addEventListener('click', ()=>{ clickSound(); const s=getState(); if(s.cups<8){ s.cups+=1; save(s); render(); } });
  reset.addEventListener('click', ()=>{ clickSound(); save({date: today(), cups:0}); render(); });
  render();
}
window.addEventListener('DOMContentLoaded', ()=>{
  setRandomMotivation();
  const openBaqara=document.getElementById('open-baqara');
  const pickDaily=document.getElementById('pick-daily-surah');
  const closeModalBtn=document.getElementById('closeModal');
  if(openBaqara){ openBaqara.addEventListener('click', ()=> openSurahInModal('البقرة')); }
  if(pickDaily){
    setDailySurahLabel();
    pickDaily.addEventListener('click', ()=>{
      clickSound();
      const s=pickDailySurah();
      setDailySurahLabel();
      openSurahInModal(s);
      setTimeout(()=> alert('لا تهمل وردك… سيكون هذا طريقك للجنة بإذن الله 🌿'), 400);
    });
  }
  if(closeModalBtn){ closeModalBtn.addEventListener('click', closeModal); }
  const modal=document.getElementById('modal'); if(modal){ modal.addEventListener('click',(e)=>{ if(e.target===modal) closeModal(); }); }
  const showMorning=document.getElementById('show-morning');
  const showEvening=document.getElementById('show-evening');
  const list=document.getElementById('adhkar-list');
  if(showMorning && list){ showMorning.addEventListener('click', ()=>{ clickSound(); renderAdhkar(MORNING, list); }); }
  if(showEvening && list){ showEvening.addEventListener('click', ()=>{ clickSound(); renderAdhkar(EVENING, list); }); }
  setSportHandlers();
  setWaterHandlers();
});
