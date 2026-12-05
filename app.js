const photo = id => `assets/${id}.jpg`;
const profiles = [
  {id:'dark',name:'The dark side has better horns',creator:'Midnight Fleece',image:'black-ram',tags:['dark','curls','wool'],label:'DARK FLOCK',type:'Ram portrait',rating:10,desc:'A brooding stare. A magnificent set of spirals. Absolutely no plans beyond standing in a field and looking like the final boss of a farming game.',facts:['Mood: ominous','Special skill: dramatic staring','Dress code: all black']},
  {id:'alpine',name:'Peak performance. Literally.',creator:'Alpine Attitude',image:'alpine-goat',tags:['goats'],label:'MOUNTAIN ROYALTY',type:'Goat portrait',rating:9,desc:'Some creators have a home studio. This one has an entire mountain. The horns are excellent. The Wi-Fi is considerably less impressive.',facts:['Mood: above it all','Special skill: climbing','Dress code: alpine casual']},
  {id:'snow',name:'Good wool. Bad intentions.',creator:'Sir Bleats-a-Lot',image:'white-goat',tags:['goats','wool'],label:'FRESH FLEECE',type:'Goat portrait',rating:8,desc:'Soft appearance. Unreadable expression. Could be contemplating the universe. Could be contemplating eating your jacket. Either way, excellent horns.',facts:['Mood: unbothered','Special skill: side-eye','Dress code: winter white']},
  {id:'curl',name:'This fleece has a fan club',creator:'Count Bleatcula',image:'dark-sheep',tags:['dark','wool'],label:'EDITOR’S PICK',type:'Sheep portrait',rating:0,desc:'An honorary member of the horn appreciation society. No towering spirals here, just an excellent dark fleece and the expression of someone judging your entire search history.',facts:['Mood: dark academia','Special skill: judging','Dress code: midnight velvet']},
  {id:'long',name:'No filter. Just exceptional horns.',creator:'The Horn Identity',image:'longhorn-goat',tags:['goats'],label:'NATURAL TALENT',type:'Goat portrait',rating:9,desc:'The beard. The horns. The confidence of an animal that has never once paid rent. A masterclass in doing the absolute minimum with maximum presence.',facts:['Mood: distinguished','Special skill: beard maintenance','Dress code: rugged chic']},
  {id:'pasture',name:'Black wool, main character energy',creator:'Pasture Bedtime',image:'field-sheep',tags:['dark','curls','wool'],label:'DARK FLOCK',type:'Ram portrait',rating:9,desc:'Not a phase. Not a costume. Just a very dark sheep in a very green field. The contrast is intentional. The grass stains are not.',facts:['Mood: misunderstood','Special skill: standing out','Dress code: black on black']},
  {id:'mountain',name:'Built different. Mostly horns.',creator:'G.O.A.T. Behaviour',image:'pasture-goat',tags:['goats','curls'],label:'SERIOUS CURLS',type:'Goat portrait',rating:10,desc:'The profile picture you wish you had. This much horn requires no introduction, only a respectful distance and perhaps a small offering of grass.',facts:['Mood: majestic','Special skill: headshots','Dress code: earth tones']},
  {id:'lamb',name:'I was told there would be snacks',creator:'Little Lamb Energy',image:'little-lamb',tags:['wool'],label:'HONORARY MEMBER',type:'Lamb photograph',rating:0,desc:'No horns yet. Still somehow the most powerful member of the flock. Has contributed absolutely nothing to this website except being unbearably cute.',facts:['Mood: snack-motivated','Special skill: being a lamb','Dress code: cloud']}
];
const grid = document.querySelector('#profile-grid');
let currentFilter = 'all', currentView = 'all', query = '', toastTimer;
let saved = new Set();
try { const items = JSON.parse(localStorage.getItem('hornhub-saved') || '[]'); if(Array.isArray(items)) saved = new Set(items.filter(id=>profiles.some(p=>p.id===id))); } catch {}
const bookmark = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg>';
function notify(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3000);}
function persist(){try{localStorage.setItem('hornhub-saved',JSON.stringify([...saved]));}catch{}document.querySelector('#saved-count').textContent=saved.size;}
function render(){
  let list=profiles.filter(p=>(currentFilter==='all'||p.tags.includes(currentFilter))&&(currentView!=='saved'||saved.has(p.id))&&`${p.name} ${p.creator} ${p.label} ${p.type} ${p.tags.join(' ')}`.toLowerCase().includes(query));
  const sort=document.querySelector('#sort').value;
  if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
  if(sort==='horns')list.sort((a,b)=>b.rating-a.rating);
  grid.innerHTML=list.map(p=>`<article class="card"><div class="thumb"><button class="open-profile" data-profile="${p.id}" aria-label="View ${p.creator} profile"><img src="${photo(p.image)}" alt="${p.type} from the ${p.creator} collection" loading="lazy"><span class="card-tag ${p.id==='curl'?'gold':''}">${p.label}</span><span class="thumb-bottom"><span>PHOTO</span><span class="horn-rating">${p.rating?`♈ ${p.rating}/10`:'100% wool'}</span></span></button><button class="save ${saved.has(p.id)?'saved':''}" data-save="${p.id}" aria-label="${saved.has(p.id)?'Remove':'Save'} ${p.creator}" aria-pressed="${saved.has(p.id)}">${bookmark}</button></div><h3><button class="card-title" data-profile="${p.id}">${p.name}</button></h3><div class="card-meta"><span>${p.creator}<span class="creator-dot" aria-hidden="true">✦</span></span><span>${p.type}</span></div></article>`).join('');
  document.querySelector('#empty').hidden=!!list.length;
  document.querySelector('#empty-message').textContent=currentView==='saved'?'Save a few favorites using the bookmark on each photo.':'Try a different search or category.';
  document.querySelector('#results-count').textContent=`${list.length} ${list.length===1?'portrait':'portraits'}`;
  document.querySelectorAll('[data-filter]').forEach(b=>{const selected=b.dataset.filter===currentFilter;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',selected);});
  document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===currentView));
  document.querySelector('#browse-title').textContent=currentView==='saved'?'Your carefully curated horns':currentView==='dark'?'Welcome to the dark flock':'Recommended for ewe';
  persist();
}
function toggleSave(id){if(saved.has(id)){saved.delete(id);notify('Removed from your collection. The flock understands.');}else{saved.add(id);notify('Saved. Your taste in horns is impeccable.');}render();const b=document.querySelector('#dialog-save');if(b&&b.dataset.save===id){b.textContent=saved.has(id)?'Saved to your collection':'Save to my collection';b.setAttribute('aria-pressed',saved.has(id));}}
function showDialog(id){const d=document.querySelector(id);if(!d.open)d.showModal();}
function openProfile(id){const p=profiles.find(x=>x.id===id);if(!p)return;document.querySelector('#profile-content').innerHTML=`<img class="profile-image" src="${photo(p.image,1400)}" alt="${p.type} from the ${p.creator} collection"><div class="profile-body"><span class="eyebrow orange">${p.label} · FICTIONAL FLOCK PROFILE</span><h2 id="profile-title">${p.creator}</h2><p>${p.desc}</p><div class="profile-details">${p.facts.map(f=>`<span>${f}</span>`).join('')}</div><div class="profile-actions"><button class="primary" id="dialog-save" data-save="${p.id}" aria-pressed="${saved.has(p.id)}">${saved.has(p.id)?'Saved to your collection':'Save to my collection'}</button><button class="secondary" id="next-profile">Meet another member</button></div><p class="parody-note">A real animal photo with a made-up personality. Horn ratings are highly unscientific.</p></div>`;showDialog('#profile-dialog');document.querySelector('#next-profile').onclick=()=>openProfile(profiles[(profiles.indexOf(p)+1)%profiles.length].id);}
function browse(){document.querySelector('#browse').scrollIntoView({behavior:'smooth'});}
document.addEventListener('click',e=>{const save=e.target.closest('[data-save]');if(save){toggleSave(save.dataset.save);return;}const profile=e.target.closest('[data-profile]');if(profile){openProfile(profile.dataset.profile);return;}if(e.target.closest('[data-vip]'))showDialog('#vip-dialog');if(e.target.closest('[data-close]'))e.target.closest('dialog').close();});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{currentFilter=b.dataset.filter;if(currentView==='dark')currentView='all';render();}));
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.view==='creators'){document.querySelector('#head-lamb').scrollIntoView({behavior:'smooth'});return;}currentView=b.dataset.view;currentFilter=currentView==='dark'?'dark':'all';query='';document.querySelector('#search').value='';render();browse();}));
document.querySelector('#search').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();render();});
document.querySelector('#search-form').addEventListener('submit',e=>{e.preventDefault();browse();});
document.querySelector('#sort').addEventListener('change',render);
document.querySelector('#explore').onclick=browse;
document.querySelector('#meet-lamb').onclick=()=>document.querySelector('#head-lamb').scrollIntoView({behavior:'smooth'});
document.querySelector('#reset').onclick=()=>{currentFilter='all';currentView='all';query='';document.querySelector('#search').value='';render();};
document.querySelector('#accept-vip').onclick=()=>{document.querySelector('#vip-dialog').close();notify('VIP activated. Your payment of zero dollars was received.');};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!document.body.classList.contains('age-pending')&&!document.querySelector('dialog[open]')&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){e.preventDefault();document.querySelector('#search').focus();}});
function info(title,html){document.querySelector('#info-title').textContent=title;document.querySelector('#info-content').innerHTML=html;showDialog('#info-dialog');}
document.querySelector('#about').onclick=()=>info('A very elaborate lamb joke.','<p>HornHub.vip is a wholesome, fan-made parody made for <a href="https://www.twitch.tv/thatdamnlamb" target="_blank" rel="noopener noreferrer">ThatDamnLamb</a>. The entire premise is literal horns. On actual sheep and goats.</p><p>Every animal profile is fictional. There are no accounts, subscriptions, payments, or uploads. Your saved collection stays in this browser.</p><p>Independent fan project. Not affiliated with or endorsed by ThatDamnLamb, Twitch, or any adult platform.</p>');
document.querySelector('#credits').onclick=()=>info('A round of applause for the flock.', '<p>Real animal photographs from Unsplash, bundled with this page. All personalities, captions, and horn ratings are fictional.</p><ul><li><a href="https://unsplash.com/photos/Uuf03IqES9k" target="_blank" rel="noopener noreferrer">Featured ram · Erwin Bosman</a></li><li><a href="https://unsplash.com/photos/ihzw1c6zKwM" target="_blank" rel="noopener noreferrer">Dark sheep · Erwin Bosman</a></li><li><a href="https://unsplash.com/photos/NO72sr1IuD8" target="_blank" rel="noopener noreferrer">Alpine goat · Jan Krivec</a></li><li><a href="https://unsplash.com/photos/qAYs9xEw4fA" target="_blank" rel="noopener noreferrer">White goat · Mpho Hlakudi</a></li><li><a href="https://unsplash.com/photos/T0TEYWCM9ek" target="_blank" rel="noopener noreferrer">Long-horned goat · Jessica Weiller</a></li><li><a href="https://unsplash.com/photos/5UWRb6vNfxo" target="_blank" rel="noopener noreferrer">Pasture goat · Virginia Long</a></li><li><a href="https://unsplash.com/photos/1GRm2Kdwykc" target="_blank" rel="noopener noreferrer">Field sheep · Karsten Winegeart</a></li><li><a href="https://unsplash.com/photos/thVnHFmr9eI" target="_blank" rel="noopener noreferrer">Jumping lamb · Jonathan Mabey</a></li><li><a href="https://www.twitch.tv/thatdamnlamb" target="_blank" rel="noopener noreferrer">ThatDamnLamb’s banner and avatar · her public Twitch channel</a></li></ul><p>Twitch artwork belongs to its respective creators. This is an unofficial fan-made parody.</p>');
// Network-independent illustration for blocked or unavailable external photography.
const fallback='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><rect width="600" height="400" fill="#282820"/><path d="M244 190C65 140 180 15 235 116C135 56 150 199 254 150M356 190C535 140 420 15 365 116C465 56 450 199 346 150" fill="none" stroke="#a08a65" stroke-width="19"/><path d="m235 155 65 25 65-25-21 130-44 44-44-44Z" fill="#191b18" stroke="#6f6e5c" stroke-width="3"/><path d="m260 211 20 9m60-9-20 9m-33 57 13 9 13-9" fill="none" stroke="#d0ad6b" stroke-width="5"/><text x="300" y="370" text-anchor="middle" fill="#bcaa8c" font-family="sans-serif" font-size="16">A magnificent horn illustration. Photo unavailable.</text></svg>');
function useFallback(img){if(!img.dataset.fallback){img.dataset.fallback='true';img.src=fallback;img.alt='Illustrated ram with curled horns; original photo unavailable';}}
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')useFallback(e.target);},true);
document.querySelectorAll('img').forEach(img=>{if(img.complete&&!img.naturalWidth)useFallback(img);});
const ageGate = document.querySelector('#age-gate');
const siteContent = document.querySelector('#site-content');
const ageYes = document.querySelector('#age-yes');
const ageNo = document.querySelector('#age-no');
const changeAgeChoice = document.querySelector('#change-age-choice');
function openAgeGate() {
  document.body.classList.add('photos-blurred', 'age-pending');
  siteContent.inert = true;
  ageGate.hidden = false;
  document.querySelector('#age-title').focus();
}
function chooseAgeChoice(showPhotos) {
  document.body.classList.toggle('photos-blurred', !showPhotos);
  document.body.classList.remove('age-pending');
  ageGate.hidden = true;
  siteContent.inert = false;
  changeAgeChoice.textContent = `Horn visibility: ${showPhotos ? 'clear' : 'blurred'} · change choice`;
  document.querySelector('#explore').focus({preventScroll:true});
  notify(showPhotos ? 'Horn inspection passed. Enjoy the view.' : 'Woolly mode enabled. Every photo stays blurred.');
}
ageYes.addEventListener('click', () => chooseAgeChoice(true));
ageNo.addEventListener('click', () => chooseAgeChoice(false));
changeAgeChoice.addEventListener('click', openAgeGate);
ageGate.addEventListener('keydown', e => {
  if (e.key === 'Tab') {
    const active = document.activeElement;
    if (e.shiftKey && (active === ageYes || active === document.querySelector('#age-title'))) {
      e.preventDefault(); ageNo.focus();
    } else if (!e.shiftKey && active === ageNo) {
      e.preventDefault(); ageYes.focus();
    }
  }
});
render();
openAgeGate();
