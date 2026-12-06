function sidebar(role){
  const u=auth.user;
  const links=role==='seeker'?[['overview','Overview'],['applications','My applications'],['saved','Saved jobs'],['profile','My profile'],['notifications','Notifications']]:role==='employer'?[['overview','Overview'],['jobs','My job posts'],['applicants','Applicants'],['notifications','Notifications']]:[['overview','Overview'],['users','Users'],['companies','Companies'],['jobs','Jobs'],['categories','Categories'],['reports','Reports']];
  const side=document.getElementById('dash-sidebar');
  const toggle=document.querySelector('.dash-menu-toggle');
  const backdrop=document.querySelector('.dash-sidebar-backdrop');
  function closeSidebar(){
    side.classList.remove('open');
    backdrop.classList.remove('visible');
    toggle?.setAttribute('aria-expanded','false');
    toggle?.setAttribute('aria-label','Open dashboard navigation');
    document.body.classList.remove('dashboard-menu-open');
  }
  side.innerHTML=`<button class="dash-sidebar-close" type="button" aria-label="Close dashboard navigation">×</button><div class="dash-user"><strong>${esc(u?.name||'Member')}</strong><small>${esc(u?.company||u?.email||'JOBIFY member')}</small></div><nav class="dash-menu">${links.map((x,i)=>`<a href="#${x[0]}" data-view="${x[0]}" class="${i===0?'active':''}"><span>${['▦','▤','♡','◉','●'][i%5]}</span>${x[1]}</a>`).join('')}<a href="jobs.html"><span>⌕</span>Browse jobs</a></nav>`;
  toggle?.addEventListener('click',()=>{
    const open=toggle.getAttribute('aria-expanded')==='true';
    side.classList.toggle('open',!open);
    backdrop.classList.toggle('visible',!open);
    toggle.setAttribute('aria-expanded',String(!open));
    toggle.setAttribute('aria-label',open?'Open dashboard navigation':'Close dashboard navigation');
    document.body.classList.toggle('dashboard-menu-open',!open);
  });
  side.querySelector('.dash-sidebar-close').addEventListener('click',closeSidebar);
  backdrop?.addEventListener('click',closeSidebar);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSidebar()});
  window.addEventListener('resize',()=>{if(window.innerWidth>768)closeSidebar()});
  side.querySelectorAll('[data-view]').forEach(a=>a.onclick=e=>{
    e.preventDefault();
    side.querySelectorAll('[data-view]').forEach(x=>x.classList.remove('active'));
    a.classList.add('active');
    location.hash=a.dataset.view;
    closeSidebar();
    window.dispatchEvent(new CustomEvent('dashboard-view',{detail:a.dataset.view}));
  });
}
function statCard(n,label){return `<div class="stat-card"><div class="stat-number">${n}</div><div class="stat-label">${label}</div></div>`}
function statusPill(s){return `<span class="status ${esc(s)}">${esc(s)}</span>`}
function emptyState(title,copy,link){return `<div class="empty"><h3>${title}</h3>${copy}${link?`<div style="margin-top:15px">${link}</div>`:''}</div>`}
