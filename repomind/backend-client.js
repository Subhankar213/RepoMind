(function(){
  async function api(url, options){const r=await fetch(url,options);if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||'Request failed');return r.json();}
  window.RepoMindAPI={health:()=>api('/api/health'),history:()=>api('/api/history'),chat:(message)=>api('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message})}),analyze:(target)=>api('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({target})}),search:(q)=>api('/api/search?q='+encodeURIComponent(q))};
  function toast(text){let n=document.getElementById('repomind-backend-toast');if(!n){n=document.createElement('div');n.id='repomind-backend-toast';n.style.cssText='position:fixed;right:18px;bottom:82px;z-index:99999;max-width:360px;padding:10px 14px;border-radius:10px;background:#1b2230;color:#eef1ff;border:1px solid rgba(255,255,255,.12);font:12px Inter,Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3)';document.body.appendChild(n)}n.textContent=text;n.style.display='block';clearTimeout(n._t);n._t=setTimeout(()=>n.style.display='none',3500)}
  document.addEventListener('DOMContentLoaded',()=>{
    const ta=[...document.querySelectorAll('textarea')].find(x=>(x.placeholder||'').toLowerCase().includes('ask repomind'));
    if(ta){const buttons=[...document.querySelectorAll('button')];const send=buttons.find(b=>b.contains(ta)?false:(b.textContent||'').toLowerCase().includes('send'))||buttons.find(b=>{const i=b.querySelector('.material-symbols-outlined');return i&&['send','arrow_upward'].includes((i.textContent||'').trim())});
      const submit=async()=>{const q=ta.value.trim();if(!q)return;ta.disabled=true;try{const x=await window.RepoMindAPI.chat(q);ta.value='';toast(x.reply)}catch(e){toast('Backend error: '+e.message)}finally{ta.disabled=false;ta.focus()}};
      if(send)send.addEventListener('click',e=>{e.preventDefault();submit()});ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();submit()}});
    }
    const search=[...document.querySelectorAll('input')].find(x=>(x.placeholder||'').toLowerCase().includes('search'));
    if(search)search.addEventListener('keydown',async e=>{if(e.key==='Enter'&&search.value.trim()){try{const x=await window.RepoMindAPI.search(search.value.trim());toast(x.results[0]?.title||'No results')}catch(err){toast('Backend error: '+err.message)}}});
  });
})();
