function load(i){cancelAdvance();if(i<0||i>99||i>s.unlocked)return; worldActive=false;level=i;s.level=i;save();errors=0;finished=false;move=null;A.replaceChildren();C.replaceChildren();$('feedback').textContent='';$('next').hidden=true;$('title').textContent=names[i][s.lang==='my'?1:0];$('zone').textContent=`ZONE ${Math.floor(i/5)+1} • LEVEL ${i+1}`;$('progress').textContent='';hud();hint('Tap or drag to play.','နှိပ်ပါ သို့မဟုတ် ဆွဲရွှေ့ပါ။');let lesson=['Labels teach AI categories.','Label တွေက AI ကို အမျိုးအစားသင်ပေးတယ်။'];missions[i]();}

$('next').onclick=advanceMission;$('lang').onclick=()=>{s.lang=s.lang==='en'?'my':'en';save();load(level)};$('sound').onclick=()=>{s.sound=!s.sound;save();hud();startAudio()};$('shop').onclick=()=>{cancelAdvance();worldActive=false;move=null;A.innerHTML=robot()+'<div class="items"></div>';C.replaceChildren();$('next').hidden=true;$('title').textContent=tr('Robot garage','ရိုဘော့အလုပ်ရုံ');hint('Choose a skin. New skins cost 40 coins.','အရောင်ရွေးပါ။ အသစ်တစ်ခု ၄၀ coins။');colors.forEach((c,k)=>{let b=btn(s.owned.includes(k)?'✓':'40 🪙',()=>{if(!s.owned.includes(k)){if(s.coins<40)return feedback('Not enough coins','Coins မလုံလောက်ပါ');s.coins-=40;s.owned.push(k)}s.skin=k;save();hud();A.querySelector('svg').outerHTML=robot();b.textContent='✓'});b.style.background=c;b.style.color='#101a35';A.lastChild.append(b)});C.append(btn(tr('Back to mission','စွန့်စားခန်းသို့'),()=>load(level)))};document.addEventListener('keydown',e=>{let d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}[e.key];if(d&&move){e.preventDefault();move(...d)}});window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;$('install').hidden=false});$('install').onclick=async()=>{if(installEvent){await installEvent.prompt();installEvent=null;$('install').hidden=true}};try{window.Telegram?.WebApp?.ready();window.Telegram?.WebApp?.expand()}catch{}// Check for new releases at startup and on returning to the app.
if ('serviceWorker' in navigator) {
  const workers = navigator.serviceWorker;
  let hadController = !!workers.controller;
  let reloading = false;
  workers.addEventListener('controllerchange', () => {
    if (hadController && !reloading) {
      reloading = true;
      location.reload();
    }
    hadController = true;
  });
  workers.register('./sw.js', {updateViaCache: 'none'}).then(registration => {
    let lastCheck = 0;
    const checkUpdate = () => {
      if (Date.now() - lastCheck < 15000) return;
      lastCheck = Date.now();
      registration.update().catch(() => {});
    };
    checkUpdate();
    window.addEventListener('focus', checkUpdate);
    window.addEventListener('online', checkUpdate);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') checkUpdate();
    });
  }).catch(() => {});
}
load(Math.min(99,s.unlocked));
