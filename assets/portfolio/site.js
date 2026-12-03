'use strict';
(() => {
const {projects,certifications,skills,contacts}=window.PORTFOLIO_DATA;
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags=items=>`<div class="tags">${items.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
const detailButton=p=>`<button class="detail-button" type="button" data-project="${p.id}" aria-label="Voir le projet : ${esc(p.title)}">Voir le projet</button>`;
const projectPhoto=p=>`<img class="project-photo" src="${esc(p.image)}" alt="" width="800" height="450" loading="lazy" decoding="async">`;
const highlights=[25,26,28];
$('featured').innerHTML=highlights.map(id=>projects.find(p=>p.id===id)).filter(Boolean).map(p=>`<article><span class="category">${esc(p.category)}</span><h3>${esc(p.title)}</h3>${projectPhoto(p)}<p>${esc(p.subtitle)}</p>${tags(p.tech.slice(0,4))}${detailButton(p)}</article>`).join('');
let projectFilter='Tous',certFilter='Tous';
function makeFilters(id,categories,onSelect){
 $(id).innerHTML=categories.map((c,i)=>`<button type="button" aria-pressed="${i===0}" data-filter="${esc(c)}">${esc(c)}</button>`).join('');
 $(id).addEventListener('click',e=>{const b=e.target.closest('button[data-filter]');if(!b)return;$(id).querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));onSelect(b.dataset.filter);});
}
function renderProjects(){
 const query=$('search').value.trim().toLocaleLowerCase('fr');
 const selected=projects.filter(p=>(projectFilter==='Tous'||p.category===projectFilter)&&[p.title,p.subtitle,p.category,...p.tech].join(' ').toLocaleLowerCase('fr').includes(query));
 $('project-status').textContent=`${selected.length} projet${selected.length>1?'s':''} sur ${projects.length}`;
 $('project-list').innerHTML=selected.length?selected.map(p=>`<article class="project-row"><span class="category">${esc(p.category)}</span><h3>${esc(p.title)}</h3>${projectPhoto(p)}<p>${esc(p.subtitle)}</p>${tags(p.tech)}${detailButton(p)}</article>`).join(''):'<p class="empty">Aucun projet ne correspond à cette recherche. Essayez un autre mot ou une autre catégorie.</p>';
}
makeFilters('project-filters',['Tous',...new Set(projects.map(p=>p.category))],c=>{projectFilter=c;renderProjects();});
$('search').addEventListener('input',renderProjects);renderProjects();
$('skills').innerHTML=skills.map(s=>`<article><h3>${esc(s.category)}</h3><p>${s.items.map(esc).join(' · ')}</p></article>`).join('');
$('diplomas').innerHTML=certifications.filter(c=>c.featured).map(c=>`<a class="diploma" href="${esc(c.pdfUrl)}" target="_blank" rel="noopener noreferrer"><p class="eyebrow">${esc(c.level)} · ${esc(c.date)}</p><h3>${esc(c.title)}</h3><p>${esc(c.subtitle)}<br>${esc(c.issuer)}</p><span class="document-link">Consulter le diplôme (PDF)</span></a>`).join('');
function renderCerts(){const selected=certifications.filter(c=>certFilter==='Tous'||c.category===certFilter);$('cert-status').textContent=`${selected.length} document${selected.length>1?'s':''} sur ${certifications.length}`;$('cert-list').innerHTML=selected.map(c=>`<a class="cert-row" href="${esc(c.pdfUrl)}" target="_blank" rel="noopener noreferrer"><h3>${esc(c.title)}</h3><p>${esc(c.issuer)} · ${esc(c.date)} · ${esc(c.category)}</p><span class="document-link">Consulter le PDF</span></a>`).join('');}
makeFilters('cert-filters',['Tous',...new Set(certifications.map(c=>c.category))],c=>{certFilter=c;renderCerts();});renderCerts();
$('contacts').innerHTML=contacts.map(c=>`<a href="${esc(c.url)}"${c.url.startsWith('http')?' target="_blank" rel="noopener noreferrer"':''}>${esc(c.name)}</a>`).join('');
$('year').textContent=new Date().getFullYear();
const dialog=$('project-dialog');let lastTrigger;
document.addEventListener('click',e=>{const button=e.target.closest('[data-project]');if(!button)return;const p=projects.find(p=>p.id===Number(button.dataset.project));if(!p)return;lastTrigger=button;
 $('dialog-body').innerHTML=`<p class="category">${esc(p.category)}</p><h2 id="dialog-title">${esc(p.title)}</h2><p>${esc(p.description)}</p><h3>Technologies</h3>${tags(p.tech)}<h3>Travail réalisé</h3><ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>${p.skills?.length?`<h3>Compétences mobilisées</h3>${tags(p.skills)}`:''}${p.value?`<h3>Objectif et apport du projet</h3><p class="project-context">${esc(p.value)}</p>`:''}${p.codeSnippet?`<details><summary>Consulter l’extrait de code</summary><pre><code>${esc(p.codeSnippet)}</code></pre></details>`:''}<div class="dialog-actions"><a class="button primary" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">Consulter le code sur GitHub</a>${p.demo?`<a class="button" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Ouvrir la démonstration</a>`:''}</div>`;
 dialog.showModal();document.body.classList.add('modal-open');dialog.scrollTop=0;$('close-dialog').focus();
});
$('close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastTrigger?.focus();});
})();
