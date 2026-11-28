/* WebWinkel route protection. Supabase RLS remains the real data-security boundary. */
(async()=>{
 const path=location.pathname; const isAdmin=path.includes('/admin/');
 const file=path.split('/').pop().toLowerCase();
 const publicPages=isAdmin?['login.html']:['index.html','signup.html','login.html'];
 if(publicPages.includes(file)) return;
 if(!window.sb){console.error('Supabase client not ready');return;}
 const {data:{user},error}=await sb.auth.getUser();
 const login=isAdmin?'login.html':'login.html';
 if(error||!user){location.replace(login);return;}
 if(isAdmin){
   const {data,error:adminError}=await sb.from('admin_users').select('user_id').eq('user_id',user.id).maybeSingle();
   if(adminError||!data){await sb.auth.signOut();location.replace('login.html');return;}
 } else if(file==='settings.html'){
   // Store previous same-area page when the settings button is used.
   const back=document.querySelector('[data-settings-back]');
   if(back){back.addEventListener('click',()=>{const fallback='home.html'; const previous=sessionStorage.getItem('ww-client-settings-from'); location.href=(previous && previous!==location.href)?previous:fallback;});}
 }
})();
