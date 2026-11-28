document.addEventListener('DOMContentLoaded',()=>{
 const admin=location.pathname.includes('/admin/');
 const file=location.pathname.split('/').pop().toLowerCase();
 const header=document.querySelector('header.topbar'); if(!header)return;
 const base=admin?'':'', root=admin?'../':'';
 const links=admin?[
  ['Dashboard','dashboard.html'],['Products','products.html'],['Orders','orders.html'],['Clients','clients.html'],['Payments','payments.html'],['Subscriptions','subscriptions.html'],['Notifications','notifications.html'],['Emails','emails.html']
 ]:[['Home','home.html'],['Orders','orders.html'],['Websites','websites.html'],['Payments','payments.html'],['Notifications','notifications.html'],['Profile','profile.html']];
 const nav=links.map(([label,url])=>`<a href="${url}">${label}</a>`).join('');
 const settings=file==='settings.html';
 header.innerHTML=`<a class="brand" href="${root}${admin?'admin/dashboard.html':'home.html'}"><img src="${root}assets/webwinkel-logo.jpg" alt="WebWinkel"></a>
 <div class="top-actions"><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" data-menu-toggle><span></span><span></span><span></span></button>
 ${settings?'<button class="gear-link" type="button" data-settings-back aria-label="Back" title="Back" style="font-size:24px;color:white">←</button>':`<a class="gear-link" href="settings.html" aria-label="Settings" title="Settings"><span style="font-size:22px;color:white">⚙</span></a>`}</div>
 <nav class="nav" data-menu>${nav}<button id="logout" class="secondary" type="button">Log out</button></nav>`;
 const toggle=header.querySelector('[data-menu-toggle]'); const menu=header.querySelector('[data-menu]');
 toggle?.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 header.querySelectorAll('a[href="settings.html"]').forEach(a=>a.addEventListener('click',()=>sessionStorage.setItem(admin?'ww-admin-settings-from':'ww-client-settings-from',location.href)));
 const back=header.querySelector('[data-settings-back]'); if(back) back.addEventListener('click',()=>{const key=admin?'ww-admin-settings-from':'ww-client-settings-from';const prev=sessionStorage.getItem(key);location.href=prev|| (admin?'dashboard.html':'home.html');});
 header.querySelector('#logout')?.addEventListener('click',async()=>{if(window.sb)await sb.auth.signOut();location.href=admin?'login.html':'login.html';});
});
