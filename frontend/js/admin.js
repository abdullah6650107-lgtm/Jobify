let adminData={users:[],jobs:[],companies:[],categories:[],reports:[],stats:{}};

function adminRender(view){
  const root=document.getElementById('admin-content');

  if(view==='users'){
    root.innerHTML=`<div class="panel table-wrap"><div class="toolbar"><input id="user-search" class="form-control" placeholder="Filter name or email"></div><table class="data-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Account</th><th></th></tr></thead><tbody id="user-rows"></tbody></table></div>`;
    function rows(){
      const q=document.getElementById('user-search').value.toLowerCase();
      document.getElementById('user-rows').innerHTML=adminData.users.filter(u=>`${u.name} ${u.email}`.toLowerCase().includes(q)).map(u=>`<tr><td><strong>${esc(u.name)}</strong></td><td>${esc(u.email)}</td><td><select data-role="${u._id}" class="form-control">${['seeker','employer','admin'].map(r=>`<option ${u.role===r?'selected':''}>${r}</option>`).join('')}</select></td><td>${new Date(u.createdAt).toLocaleDateString()}</td><td>${u.isActive?'<span class="status active">Active</span>':'<span class="status rejected">Disabled</span>'}</td><td><button data-toggle="${u._id}" class="btn ${u.isActive?'btn-danger':'btn-outline'} btn-sm">${u.isActive?'Disable':'Enable'}</button></td></tr>`).join('');
    }
    rows();
    document.getElementById('user-search').oninput=rows;
    root.querySelectorAll('[data-toggle]').forEach(b=>b.onclick=()=>updateUser(b.dataset.toggle,{isActive:!adminData.users.find(u=>u._id===b.dataset.toggle).isActive}));
    root.querySelectorAll('[data-role]').forEach(s=>s.onchange=()=>updateUser(s.dataset.role,{role:s.value}));
    return;
  }

  if(view==='jobs'){
    root.innerHTML=`<div class="panel table-wrap"><table class="data-table"><thead><tr><th>Role</th><th>Company</th><th>Employer</th><th>Category</th><th>Posted</th><th>Status</th><th></th></tr></thead><tbody>${adminData.jobs.map(j=>`<tr><td><a href="job-details.html?id=${j._id}"><strong>${esc(j.title)}</strong></a></td><td>${esc(j.company)}</td><td>${esc(j.employer?.email||'—')}</td><td>${esc(j.category?.name||'—')}</td><td>${new Date(j.createdAt).toLocaleDateString()}</td><td>${statusPill(j.status)}</td><td><button class="btn btn-danger btn-sm" data-delete="${j._id}">Delete</button></td></tr>`).join('')}</tbody></table></div>`;
    root.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>removeAdminJob(b.dataset.delete));
    return;
  }

  if(view==='companies'){
    root.innerHTML=`<div class="panel table-wrap"><table class="data-table"><thead><tr><th>Company</th><th>Employer</th><th>Location</th><th>Verified</th><th>Status</th><th></th></tr></thead><tbody>${adminData.companies.map(c=>`<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.employer?.email||'—')}</td><td>${esc(c.location||'—')}</td><td>${c.verified?'Verified':'Not verified'}</td><td><select class="form-control" data-company-status="${c._id}">${['pending','active','suspended'].map(s=>`<option ${c.status===s?'selected':''}>${s}</option>`).join('')}</select></td><td><button class="btn ${c.verified?'btn-outline':'btn-primary'} btn-sm" data-company-verify="${c._id}" data-verified="${c.verified?'1':'0'}">${c.verified?'Unverify':'Verify'}</button></td></tr>`).join('')}</tbody></table></div>`;
    root.querySelectorAll('[data-company-status]').forEach(s=>s.onchange=()=>updateCompany(s.dataset.companyStatus,{status:s.value}));
    root.querySelectorAll('[data-company-verify]').forEach(b=>b.onclick=()=>updateCompany(b.dataset.companyVerify,{verified:b.dataset.verified==='0'}));
    return;
  }

  if(view==='categories'){
    root.innerHTML=`<div class="panel"><form id="category-form" class="toolbar"><input id="category-name" class="form-control" placeholder="New category name" required><button class="btn btn-primary btn-sm">Add category</button></form><div class="table-wrap"><table class="data-table"><thead><tr><th>Name</th><th>Slug</th><th></th></tr></thead><tbody>${adminData.categories.map(c=>`<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.slug)}</td><td><button class="btn btn-outline btn-sm" data-category-edit="${c._id}" data-name="${esc(c.name)}">Rename</button> <button class="btn btn-danger btn-sm" data-category-delete="${c._id}">Delete</button></td></tr>`).join('')}</tbody></table></div></div>`;
    document.getElementById('category-form').onsubmit=async e=>{
      e.preventDefault();
      try{await api('/admin/categories',{method:'POST',body:JSON.stringify({name:document.getElementById('category-name').value})});await loadAdmin();adminRender('categories')}catch(err){alert(err.message)}
    };
    root.querySelectorAll('[data-category-edit]').forEach(b=>b.onclick=async()=>{
      const name=prompt('Category name',b.dataset.name);
      if(!name||name===b.dataset.name)return;
      try{await api(`/admin/categories/${b.dataset.categoryEdit}`,{method:'PATCH',body:JSON.stringify({name})});await loadAdmin();adminRender('categories')}catch(err){alert(err.message)}
    });
    root.querySelectorAll('[data-category-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this category?'))return;try{await api(`/admin/categories/${b.dataset.categoryDelete}`,{method:'DELETE'});await loadAdmin();adminRender('categories')}catch(err){alert(err.message)}});
    return;
  }

  if(view==='reports'){
    root.innerHTML=`<div class="panel table-wrap"><table class="data-table"><thead><tr><th>Job</th><th>Reporter</th><th>Reason</th><th>Status</th><th></th></tr></thead><tbody>${adminData.reports.map(r=>`<tr><td><strong>${esc(r.job?.title||'Removed job')}</strong></td><td>${esc(r.reporter?.email||'—')}</td><td>${esc(r.reason)}</td><td><select class="form-control" data-report-status="${r._id}">${['open','reviewed','resolved','dismissed'].map(s=>`<option ${r.status===s?'selected':''}>${s}</option>`).join('')}</select></td><td>${r.job?`<a href="job-details.html?id=${r.job._id}" class="btn btn-outline btn-sm">View</a>`:''}</td></tr>`).join('')||'<tr><td colspan="5">No reports have been submitted.</td></tr>'}</tbody></table></div>`;
    root.querySelectorAll('[data-report-status]').forEach(s=>s.onchange=()=>updateReport(s.dataset.reportStatus,s.value));
    return;
  }

  const s=adminData.stats;
  root.innerHTML=`<div class="dash-stats">${statCard(s.users,'Total users')}${statCard(s.seekers,'Job seekers')}${statCard(s.employers,'Employers')}${statCard(s.activeJobs,'Active jobs')}</div><div class="dash-stats">${statCard(s.jobs,'All jobs')}${statCard(s.applications,'Applications')}${statCard(adminData.companies.length,'Companies')}${statCard(adminData.reports.filter(r=>r.status==='open').length,'Open reports')}</div><div class="panel"><div class="section-head"><div><h2 style="font-size:19px;margin:0">Recent users</h2><span class="muted">Latest accounts across JOBIFY</span></div><a href="#users" data-admin-go="users" style="color:var(--blue)">Manage users →</a></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead><tbody>${adminData.users.slice(0,6).map(u=>`<tr><td><strong>${esc(u.name)}</strong></td><td>${esc(u.email)}</td><td>${esc(u.role)}</td><td>${new Date(u.createdAt).toLocaleDateString()}</td></tr>`).join('')}</tbody></table></div></div>`;
  root.querySelector('[data-admin-go]')?.addEventListener('click',e=>{e.preventDefault();location.hash='users';adminRender('users')});
}

async function updateUser(id,body){try{await api(`/admin/users/${id}`,{method:'PATCH',body:JSON.stringify(body)});await loadAdmin();adminRender(location.hash.slice(1)||'overview')}catch(e){alert(e.message)}}
async function updateCompany(id,body){try{await api(`/admin/companies/${id}`,{method:'PATCH',body:JSON.stringify(body)});await loadAdmin();adminRender('companies')}catch(e){alert(e.message)}}
async function updateReport(id,status){try{await api(`/reports/${id}`,{method:'PATCH',body:JSON.stringify({status})});await loadAdmin();adminRender('reports')}catch(e){alert(e.message)}}
async function removeAdminJob(id){if(!confirm('Delete this job and its applications?'))return;try{await api(`/jobs/${id}`,{method:'DELETE'});await loadAdmin();adminRender('jobs')}catch(e){alert(e.message)}}

async function loadAdmin(){
  const[stats,users,jobs,companies,categories,reports]=await Promise.all([
    api('/admin/stats'),api('/admin/users'),api('/admin/jobs'),api('/admin/companies'),api('/admin/categories'),api('/admin/reports')
  ]);
  adminData={stats,users:users.users,jobs:jobs.jobs,companies:companies.companies,categories:categories.categories,reports:reports.reports};
}

document.addEventListener('DOMContentLoaded',async()=>{
  if(!requireRole('admin'))return;
  sidebar('admin');
  try{
    await loadAdmin();
    const view=['overview','users','jobs','companies','categories','reports'].includes(location.hash.slice(1))?location.hash.slice(1):'overview';
    adminRender(view);
    window.addEventListener('dashboard-view',e=>adminRender(e.detail));
  }catch(e){document.getElementById('admin-content').innerHTML=`<div class="empty">${esc(e.message)}</div>`}
});
