
// assets/app.js
const byId = (id)=>document.getElementById(id);

function renderCards(list){
  const wrap = byId('cards');
  if(!wrap) return;
  if(!list?.length){
    wrap.innerHTML = `<div class="section-sub">No events match your search.</div>`;
    return;
  }
  wrap.innerHTML = list.map(e => `
    <article class="card">
      <img src="${e.image}" alt="${e.name}" />
      <div class="card-body">
        <span class="badge">New</span>
        <h3>${e.name}</h3>
        <div class="meta">
          <div>📅 <strong>${e.date}</strong> • ${e.time}</div>
          <div>📍 ${e.venue}</div>
        </div>
        <p>${e.shortDescription}</p>
        <div class="actions">
          <a class="btn primary" href="event.html?id=${e.id}">Learn More</a>
          <button class="btn ghost" onclick="shareEvent('${e.id}')">Share</button>
        </div>
      </div>
    </article>
  `).join('');
}

function shareEvent(id){
  const e = (window.EVENTS||[]).find(x=>x.id===id);
  if(!e) return;
  const url = `${location.origin}${location.pathname.replace('index.html','')}event.html?id=${e.id}`;
  navigator.clipboard?.writeText(url);
  alert(`Event link copied! ${e.name}`);
}

function search(){
  const q = (byId('searchInput')?.value || '').toLowerCase().trim();
  const list = (window.EVENTS || [])
    .filter(e => [e.name, e.venue, e.shortDescription, ...(e.tags||[])]
      .join(' ').toLowerCase().includes(q));
  renderCards(list);
}

document.addEventListener('DOMContentLoaded', () => {
  renderCards((window.EVENTS || []).slice(0, 6));
  byId('searchBtn')?.addEventListener('click', search);
  byId('searchInput')?.addEventListener('keydown', (ev)=>{
    if(ev.key === 'Enter'){ ev.preventDefault(); search(); }
  });
});
