(async()=>{const H=HartProjects,root=document.getElementById('project-detail'),id=new URLSearchParams(location.search).get('id');function section(title,content){const n=H.el('section',undefined,'project-section');n.append(H.el('h2',title),content);root.append(n)}try{const {creators,projects}=await H.load(),p=projects.find(p=>p.id===id);if(!p){root.replaceChildren(H.el('h1','Project not found','page-heading'));root.firstChild.id='project-title';root.append(H.link('Browse projects',H.local('projects.html')));return}const c=creators.get(p.creatorId);document.title=p.title+' | HART Game Studio';const title=H.el('h1',p.title,'page-heading');title.id='project-title';root.replaceChildren(H.el('p',c.type+' · '+H.arr(p.disciplines).join(' / '),'eyebrow'),title,id==='media-playback-test'?H.el('p',c.name):H.link(c.name,H.local('templates/portfolio.html?id='+encodeURIComponent(c.id))),H.tags(H.arr(p.tools)),H.el('p',p.summary||''));const src=H.media(p.thumbnail);if(src){const img=H.el('img',undefined,'project-hero');img.src=src;img.alt=p.thumbnailAlt||p.title;root.append(img);let still=src,animation=H.media(p.animation);if(animation){
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let playing=false;
const hint=H.el('p','Hover to preview · Tap or press Enter to toggle animation.','media-status');
hint.id='gif-preview-help';
img.tabIndex=0;
img.setAttribute('role','button');
img.setAttribute('aria-describedby',hint.id);
img.style.cursor='pointer';
function setPlaying(next){playing=Boolean(next&&animation);img.src=playing?animation:still;img.setAttribute('aria-pressed',String(playing));img.setAttribute('aria-label',(playing?'Stop':'Play')+' animation: '+img.alt);}
setPlaying(false);
img.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!motion.matches)setPlaying(true)});
img.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')setPlaying(false)});
img.addEventListener('pointercancel',()=>setPlaying(false));
img.addEventListener('click',()=>setPlaying(!playing));
img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)setPlaying(!playing)}});
img.addEventListener('blur',()=>setPlaying(false));
img.addEventListener('error',()=>{if(playing)setPlaying(false)});
motion.addEventListener?.('change',e=>{if(e.matches)setPlaying(false)});
root.append(hint);
if(id==='media-playback-test'){
const panel=H.el('section',undefined,'project-section');
panel.append(H.el('h2','Test a GIF from your computer'),H.el('p','Choose an original GIF. It stays in this browser and is not uploaded to GitHub. Hover over the preview to animate it, or tap the image to toggle playback.'));
const label=H.el('label','Choose GIF file');label.htmlFor='local-gif-test';
const input=H.el('input');input.id='local-gif-test';input.type='file';input.accept='.gif,image/gif';
const note=H.el('p','No local file selected.','media-status');note.setAttribute('role','status');panel.append(label,input,note);root.append(panel);
let blobUrl='',selection=0;
input.addEventListener('change',async()=>{const file=input.files?.[0];if(!file)return;const current=++selection;note.textContent='Reading local GIF…';let bitmap;try{
const header=new Uint8Array(await file.slice(0,6).arrayBuffer());if(!['GIF87a','GIF89a'].includes(String.fromCharCode(...header)))throw Error('Not a GIF');if(file.size>25*1024*1024)throw Error('File exceeds 25 MB');bitmap=await createImageBitmap(file);if(current!==selection)return;
const canvas=document.createElement('canvas');canvas.width=bitmap.width;canvas.height=bitmap.height;canvas.getContext('2d').drawImage(bitmap,0,0);const poster=canvas.toDataURL('image/png');const next=URL.createObjectURL(file);const previous=blobUrl;blobUrl=next;still=poster;animation=blobUrl;img.alt='Local GIF preview';setPlaying(false);if(previous)URL.revokeObjectURL(previous);note.textContent='Local GIF ready ('+bitmap.width+' × '+bitmap.height+'). Hover over the image or tap it.';
}catch(e){if(current===selection)note.textContent='Could not read this GIF. Select the original animated GIF file.'}finally{if(bitmap)bitmap.close()}});
window.addEventListener('pagehide',()=>{if(blobUrl)URL.revokeObjectURL(blobUrl)})
}}}const play=H.itch(p.itchUrl);if(play){const a=H.link('Play on itch.io ↗',play,'btn primary');a.target='_blank';a.rel='noopener noreferrer';root.append(a)}if(H.media(p.video)){const v=H.el('video',undefined,'project-hero');v.controls=true;v.preload='none';v.src=H.media(p.video);if(H.media(p.captions)){const tr=H.el('track');tr.kind='captions';tr.label='English';tr.srclang='en';tr.src=H.media(p.captions);v.append(tr)}section('Demonstration',v)}for(const [key,label] of [['contribution','Individual contribution'],['process','Development process'],['testing','Testing and revisions'],['reflection','Reflection'],['credits','Credits']])if(p[key])section(label,H.el('p',p[key]));if(H.arr(p.evidence).length){const g=H.el('div',undefined,'grid two');for(const item of p.evidence){const f=H.el('figure',undefined,'evidence-item');const s=H.media(item.image);if(s){const i=H.el('img');i.src=s;i.alt=item.alt||item.title||'Development evidence';i.loading='lazy';f.append(i)}f.append(H.el('figcaption',item.title||''),H.el('p',item.description||''));g.append(f)}section('Project breakdown',g)}if(p.code) {const pre=H.el('pre');pre.append(H.el('code',p.code));section('Selected code',pre)}root.append(id==='media-playback-test'?H.link('Back to test gallery →',H.local('projects.html?media-test=1'),'btn secondary'):H.link('View creator portfolio →',H.local('templates/portfolio.html?id='+encodeURIComponent(c.id)),'btn secondary'))}catch{const h=H.el('h1','Project unavailable','page-heading');h.id='project-title';root.replaceChildren(h,H.el('p','Refresh to try again.'))}})();