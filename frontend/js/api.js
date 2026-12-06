const API='/api';
const auth={get token(){return localStorage.getItem('jobify_token')},get user(){try{return JSON.parse(localStorage.getItem('jobify_user')||'null')}catch{return null}},set(data){localStorage.setItem('jobify_token',data.token);localStorage.setItem('jobify_user',JSON.stringify(data.user))},clear(){localStorage.removeItem('jobify_token');localStorage.removeItem('jobify_user')}};
async function api(path,options={}){const headers=new Headers(options.headers||{});if(auth.token)headers.set('Authorization',`Bearer ${auth.token}`);if(options.body&&!(options.body instanceof FormData))headers.set('Content-Type','application/json');const response=await fetch(`${API}${path}`,{...options,headers});let data={};try{data=await response.json()}catch{}if(!response.ok){if(response.status===401&&auth.token){auth.clear()}throw new Error(data.message||'Request failed.')}return data}
function esc(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function money(value){return value?new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value):'Salary not listed'}
function jobCard(job){const company=job.company||job.employer?.company||'Company';const category=job.category?.name||'Opportunity';return `<article class="job-card"><div class="job-card-top"><div class="company-mark">${esc(company[0]||'J')}</div><span class="pill">${esc(category)}</span></div><h3><a href="job-details.html?id=${encodeURIComponent(job._id)}">${esc(job.title)}</a></h3><div class="job-company">${esc(company)}</div><div class="job-meta"><span>${esc(job.location)}</span><span>${esc(job.type)}</span></div><div class="salary">${money(job.salaryMin)}${job.salaryMax?` – ${money(job.salaryMax)}`:''}</div><div style="margin-top:17px;display:flex;justify-content:space-between;align-items:center"><span class="muted" style="font-size:12px">${new Date(job.createdAt).toLocaleDateString()}</span><a class="btn btn-outline btn-sm" href="job-details.html?id=${encodeURIComponent(job._id)}">View job</a></div></article>`}
function setMessage(el,text,kind='error'){el.innerHTML=`<div class="form-message ${kind}">${esc(text)}</div>`}
function requireRole(...roles){const user=auth.user;if(!user){location.href='login.html';return false}if(!roles.includes(user.role)){location.href=user.role==='admin'?'admin-dashboard.html':user.role==='employer'?'employer-dashboard.html':'seeker-dashboard.html';return false}return true}
function nav(){
  const user=auth.user;
  const page=location.pathname.split('/').pop()||'index.html';
  const dashboard=user?user.role==='admin'?'admin-dashboard.html':user.role==='employer'?'employer-dashboard.html':'seeker-dashboard.html':null;
  const active=name=>page===name?' class="active"':'';
  const postJob=user?.role==='employer'?'<a class="btn btn-primary post-job-nav" href="post-job.html">Post a Job</a>':user?.role==='admin'?'<a class="btn btn-primary post-job-nav" href="admin-dashboard.html">Admin</a>':'<a class="btn btn-primary post-job-nav" href="register.html">Post a Job</a>';
  const action=user?`<a class="header-avatar" href="${dashboard}" aria-label="${esc(user.name||'Dashboard')}" title="${esc(user.name||'Dashboard')}">${esc((user.name||'J').slice(0,1).toUpperCase())}</a><a class="btn btn-outline" href="${dashboard}">Dashboard</a><button class="btn btn-primary" type="button" data-logout>Logout</button>${postJob}`:`<a class="btn btn-outline" href="login.html">Login</a><a class="btn btn-primary" href="register.html">Register</a>${postJob}`;
  document.querySelectorAll('[data-nav]').forEach(el=>{
    el.innerHTML=`<div class="container nav"><a class="brand" href="index.html" aria-label="JOBIFY home">JOB<span>IFY</span></a><button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="main-navigation"><span></span><span></span><span></span></button><nav class="navlinks" id="main-navigation" aria-label="Main navigation"><a href="index.html"${active('index.html')}>Home</a><a href="jobs.html"${active('jobs.html')}>Find Jobs</a><a href="companies.html"${active('companies.html')}>Companies</a><a href="about.html"${active('about.html')}>About Us</a><a href="contact.html"${active('contact.html')}>Contact</a><div class="mobile-nav-actions">${action}</div></nav><div class="nav-actions">${action}</div><button class="nav-backdrop" type="button" aria-label="Close navigation menu" tabindex="-1"></button></div>`;
  });
  const toggle=document.querySelector('.menu-toggle');
  const navlinks=document.querySelector('.navlinks');
  const backdrop=document.querySelector('.nav-backdrop');
  function closeMenu(){
    toggle?.setAttribute('aria-expanded','false');
    toggle?.setAttribute('aria-label','Open navigation menu');
    navlinks?.classList.remove('open');
    backdrop?.classList.remove('visible');
    document.body.classList.remove('menu-open');
  }
  toggle?.addEventListener('click',()=>{
    const open=toggle.getAttribute('aria-expanded')==='true';
    toggle.setAttribute('aria-expanded',String(!open));
    toggle.setAttribute('aria-label',open?'Open navigation menu':'Close navigation menu');
    navlinks?.classList.toggle('open',!open);
    backdrop?.classList.toggle('visible',!open);
    document.body.classList.toggle('menu-open',!open);
  });
  backdrop?.addEventListener('click',closeMenu);
  navlinks?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  window.addEventListener('resize',()=>{if(window.innerWidth>900)closeMenu()});
  document.querySelectorAll('[data-logout]').forEach(button=>button.addEventListener('click',()=>{auth.clear();location.href='index.html'}));
}
function footer(){const year=new Date().getFullYear();document.querySelectorAll('[data-footer], footer.footer').forEach(el=>el.innerHTML=`<div class="container footer-grid"><div class="footer-brand"><a class="brand" href="index.html" aria-label="JOBIFY home">JOB<span>IFY</span></a><p>Connecting talented job seekers with employers to build stronger teams and meaningful careers.</p><div class="social-links" aria-label="Social media"><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="X">x</a></div></div><div class="footer-column"><h3>Quick Links</h3><a href="index.html">Home</a><a href="jobs.html">Find Jobs</a><a href="companies.html">Companies</a><a href="about.html">About Us</a><a href="contact.html">Contact</a></div><div class="footer-column"><h3>For Job Seekers</h3><a href="jobs.html">Browse Jobs</a><a href="seeker-profile.html">Create Profile</a><a href="seeker-resume.html">Upload Resume</a><a href="jobs.html">Career Advice</a></div><div class="footer-column"><h3>For Employers</h3><a href="post-job.html">Post a Job</a><a href="applicants.html">Browse Candidates</a><a href="employer-dashboard.html">Employer Dashboard</a><a href="contact.html">Contact Support</a></div></div><div class="footer-bottom"><div class="container"><span>© ${year} JOBIFY. All rights reserved.</span><div><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a></div></div></div>`)}
document.addEventListener('DOMContentLoaded',()=>{nav();footer()});
