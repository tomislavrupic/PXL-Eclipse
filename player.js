'use strict';
const $=q=>document.querySelector(q);
const theme=$('#theme'), root=document.documentElement;
const video=$('#demo'), play=$('#play'), seek=$('#seek'), steps=$('#steps');
const chapters=[...document.querySelectorAll('[data-cue]')];
const captions=[
  'Follow the gold hand. Each planet triggers slices of the recording on its own pattern.',
  'Planet 01 moves clockwise. Listen for shorter repeats as it crosses the green ring.',
  'The blue centre freezes the recording. The pattern keeps playing from memory.',
  'All 24 planets play in sequence. Watch the light travel down the strands.'
];
function reflectTheme(){
  const light=root.dataset.theme==='light';
  theme.setAttribute('aria-pressed',String(light));
  $('meta[name=theme-color]').content=light?'#f2f5fa':'#06070c';
}
reflectTheme();
theme.onclick=()=>{
  root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
  try{localStorage.eclipseTheme=root.dataset.theme}catch{}
  reflectTheme();
};
let chapter=0;
function position(t){
  const total=video.duration || 453/30;
  seek.value=t;
  seek.parentElement.style.setProperty('--progress',Math.min(100,t/total*100)+'%');
  $('#elapsed').textContent='0:'+String(t>=total-.02?15:Math.floor(t)).padStart(2,'0');
  seek.setAttribute('aria-valuetext',t.toFixed(1)+' seconds');
  const cue=chapters.reduce((n,button,i)=>t+.001>=Number(button.dataset.cue)?i:n,0);
  if(cue!==chapter){
    chapters[chapter].removeAttribute('aria-current');
    chapters[cue].setAttribute('aria-current','true');
    steps.textContent=captions[cue];
    chapter=cue;
  }
}
function filmUI(){
  play.querySelector('use').setAttribute('href',video.paused?'#start':'#pause');
  play.querySelector('span').textContent=video.paused?(video.ended?'Replay demo':'Play demo'):'Pause demo';
}
function filmError(){ $('#filmError').hidden=false; }
function watch(t){

  if(t!==undefined){
    video.currentTime=t;
    position(t);
  }
  const r=video.getBoundingClientRect();
  if(r.top<0 || r.bottom>innerHeight)video.scrollIntoView({block:'center'});
  $('#filmError').hidden=true;
  video.play().catch(e=>{if(e.name!=='AbortError')filmError();});
}
function toggle(){if(video.paused)watch();else video.pause()}
play.onclick=toggle;
video.onclick=()=>{if(!video.controls)toggle()};
video.onplay=()=>{filmUI()};
video.onpause=video.onended=filmUI;
video.ontimeupdate=video.onseeked=()=>position(video.currentTime);
video.onloadedmetadata=()=>{seek.max=video.duration;position(video.currentTime)};
video.onerror=filmError;
video.querySelector('source').onerror=filmError;
seek.oninput=()=>{
  if(video.networkState===0)video.load();
  video.currentTime=Number(seek.value);
  position(Number(seek.value));
};
chapters.forEach(button=>button.onclick=()=>watch(Number(button.dataset.cue)));
video.controls=false;
const full=$('#full');
full.onclick=async()=>{
  if(video.paused)watch();
  try{
    if(video.requestFullscreen)await video.requestFullscreen();
    else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();
    else video.controls=true;
  }catch{video.controls=true}
};
document.addEventListener('fullscreenchange',()=>video.controls=!!document.fullscreenElement);
video.addEventListener('webkitendfullscreen',()=>video.controls=false);

window.addEventListener('pagehide',()=>video.pause());

const details=[...document.querySelectorAll('[data-detail]')], crop=$('.detailCrop img');
const map=[
  ['24 planets','Close-up of the playable planets in Eclipse',$('#detail').textContent],
  ['16 steps','The numbered sequencer ring with the gold playhead','Select a planet and paint its rhythm onto the numbered ring. Every planet has 16 steps. Drag from a lit step to erase notes instead.'],
  ['Star harp','The flowing strands along the bottom of the painting','Sweep across the strands to play the planets in order. Move lower for louder notes. Switch on Tide and the bass sends ripples across the sky.']
];
details.forEach((button,index)=>button.onclick=()=>{
  details.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  crop.dataset.detail=index;
  crop.alt=map[index][1];
  $('#part').textContent='0'+(index+1)+' / '+map[index][0];
  $('#detail').textContent=map[index][2];
});
