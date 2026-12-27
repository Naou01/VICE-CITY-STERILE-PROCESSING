const CACHE='vice-city-spd-flat-layout-v15';
const BASE=new URL('./',self.registration.scope);

const FILES=[
  '',
  'index.html',
  'style.css',
  'app.js',
  'manifest.webmanifest',
  'questions.json',
  'catalogs.json',
  'messages.json',
  'icon-192.png',
  'icon-512.png',
  'icon-192-maskable.png',
  'icon-512-maskable.png',
  'apple-touch-icon.png',
  'vice-city-official.png',
  'Sterile_Processing_Reviewer_Mock_Exam_EN-ES.pdf',
  'Sterile_Processing_Workbook_Reviewer_Mock_Exam_EN-ES.pdf'
];

self.addEventListener('install',event=>
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);

    await Promise.all(FILES.map(async file=>{
      try{
        const url=new URL(file,BASE);
        const response=await fetch(url,{cache:'reload'});
        if(response.ok)await cache.put(url,response);
      }catch(error){
        console.warn('Optional cache miss:',file,error);
      }
    }));

    await self.skipWaiting();
  })())
);

self.addEventListener('activate',event=>
  event.waitUntil((async()=>{
    const keys=await caches.keys();

    await Promise.all(
      keys
        .filter(key=>key.startsWith('vice-city-')&&key!==CACHE)
        .map(key=>caches.delete(key))
    );

    await self.clients.claim();
  })())
);

self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;

  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin)return;

  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(event.request);

    if(cached)return cached;

    try{
      const response=await fetch(event.request);

      if(response.ok){
        await cache.put(event.request,response.clone());
      }

      return response;
    }catch(error){
      if(event.request.mode==='navigate'){
        return (await cache.match(new URL('index.html',BASE)))||Response.error();
      }

      return Response.error();
    }
  })();
});
