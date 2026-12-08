/* Presentation only. Existing routes and permissions remain authoritative. */
(()=>{
 const root=document.getElementById('app'), main=root.parentElement;
 const shell=document.createElement('aside'); shell.id='pt-workspace-nav'; shell.hidden=true; main.insertBefore(shell,root);
 const labels={account:['Mon compte','My account','user'],merchant:['Ma boutique','My store','store'],messages:['Messages','Messages','message'],admin:['Administration','Administration','shield'],sales:['Espace commercial','Sales workspace','chart'],repchat:['Messages equipe','Team messages','message']};
 const paths={user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',store:'<path d="M3 10l2-6h14l2 6M4 10v10h16V10M9 20v-7h6v7M3 10h18"/>',message:'<path d="M3 4h18v13H9l-6 4z"/>',shield:'<path d="M12 3l9 4v6c0 5-9 9-9 9s-9-4-9-9V7z"/>',chart:'<path d="M4 20V4M4 20h17M8 16v-5M13 16V7M18 16V4"/>'};
 const icon=k=>`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[k]}</svg>`;
 let signature='';
 function sync(){
  const active=typeof page!=='undefined'&&page!=='market';
  main.classList.toggle('pt-workspace',active); shell.hidden=!active;
  if(!active){signature='';return;}
  const signed=!!user, isAdmin=!!profile?.admin, isRep=!!repAccount?.active;
  const routes=['account',...(signed?['messages','merchant']:[]),...(isAdmin?['admin']:[]),...(isAdmin||isRep?['sales','repchat']:[])];
  const sig=JSON.stringify([page,fr,signed,isAdmin,isRep]);
  if(sig!==signature){signature=sig; shell.innerHTML=`<div class="pt-ws-brand">PARTORA <small>${t('ESPACE PERSONNEL','WORKSPACE')}</small></div><nav aria-label="${t('Navigation personnelle','Workspace navigation')}">${routes.map(k=>`<button type="button" data-route="${k}" ${page===k?'aria-current="page"':''}>${icon(labels[k][2])}<span>${t(labels[k][0],labels[k][1])}</span></button>`).join('')}</nav><button type="button" data-route="market" class="pt-ws-back">${t('Retour au marche','Back to marketplace')} &rarr;</button>`;}
  root.dataset.workspacePage=page;
  for(const el of root.querySelectorAll('section')){if(el.querySelector('[data-earnings]'))el.classList.add('pt-earnings');if(el.querySelector('[data-performance]'))el.classList.add('pt-performance');}
 }
 shell.addEventListener('click',e=>{const b=e.target.closest('[data-route]');if(b)go(b.dataset.route)});
 new MutationObserver(sync).observe(root,{childList:true,subtree:true});
 new MutationObserver(sync).observe(document.getElementById('nav'),{childList:true});
 sync();
})();
