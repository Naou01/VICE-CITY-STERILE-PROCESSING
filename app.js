const APP_BASE=new URL('.',document.querySelector('script[src*="app.js"]')?.src||window.location.href);
let Q=[],CAT={},MSG={},state={xp:0,points:0,answered:0,correct:0,history:[],customRewards:[],customPenalties:[],redeemed:[],penaltyHistory:[],flashcardStatus:{},missionsDone:[],signatureShown:0,streak:0};let session=[],idx=0,locked=false,lastSurprise='',sessionMode='Full Mission',sessionLevel=null,flashIdx=0,sessionStart='';const $=id=>document.getElementById(id);let db;
const difficultyPoints={Beginner:1,Elementary:2,Intermediate:3,Advanced:4,Expert:5};
function dbOpen(){return new Promise((resolve,reject)=>{let req=indexedDB.open('ViceCitySPD',1);req.onupgradeneeded=()=>req.result.createObjectStore('state');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function loadLocal(){try{db=await dbOpen();return await new Promise((resolve,reject)=>{let r=db.transaction('state').objectStore('state').get('player');r.onsuccess=()=>resolve(r.result||{});r.onerror=()=>reject(r.error)})}catch{return JSON.parse(localStorage.vcState||'{}')}}
async function init(){
 const statusEl=$('offline');
 try{
  const loadJson=async name=>{let failures=[];for(const path of [name,'data/'+name]){try{const url=new URL(path,APP_BASE);const r=await fetch(url,{cache:'no-store'});if(!r.ok){failures.push(path+' ('+r.status+')');continue;}return await r.json();}catch(e){failures.push(path+' ('+e.message+')')}}throw new Error('Could not load '+name+'. Tried '+failures.join(' and ')+'. Put the JSON files beside index.html or inside a data folder.');};
  [Q,CAT,MSG]=await Promise.all([loadJson('questions.json'),loadJson('catalogs.json'),loadJson('messages.json')]);
  if(!Array.isArray(Q)||!Q.length)throw new Error('The question bank is empty or invalid.');
  if(!Array.isArray(CAT.rewards)||CAT.rewards.length!==100||!Array.isArray(CAT.penalties)||CAT.penalties.length!==100)throw new Error('The rewards/penalties catalog did not load completely. Expected 100 rewards and 100 penalties.');
  state={...state,...await loadLocal()};
  state.customRewards=state.customRewards||[];state.customPenalties=state.customPenalties||[];state.redeemed=state.redeemed||[];state.penaltyHistory=state.penaltyHistory||[];state.history=state.history||[];state.flashcardStatus=state.flashcardStatus||{};state.missionsDone=state.missionsDone||[];
  updateStats();renderShop();renderPenalties();renderCustom();renderLevels();renderReports();renderMissions();renderFlashcard();
  if('serviceWorker'in navigator)navigator.serviceWorker.register(new URL('sw.js',APP_BASE)).catch(err=>console.warn('Service worker registration failed:',err));
  const status=()=>statusEl.textContent=navigator.onLine?'● Ready · '+Q.length+' questions · '+CAT.rewards.length+' rewards · '+CAT.penalties.length+' penalties':'● Offline mode · '+Q.length+' questions · '+CAT.rewards.length+' rewards · '+CAT.penalties.length+' penalties';status();window.addEventListener('online',status);window.addEventListener('offline',status);
 }catch(err){console.error(err);statusEl.textContent='⚠ App data did not load';let box=document.getElementById('bootError');if(!box){box=document.createElement('div');box.id='bootError';box.className='notice';document.querySelector('main').
