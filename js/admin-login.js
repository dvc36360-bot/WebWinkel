document.addEventListener('DOMContentLoaded',()=>{
 const form=document.querySelector('#adminLogin');if(!form)return;
 form.addEventListener('submit',async e=>{e.preventDefault();const notice=document.querySelector('#notice');
 if(!window.sb){notice.textContent='Supabase kon nie laai nie.';return;}
 const {data,error}=await sb.auth.signInWithPassword({email:form.email.value.trim(),password:form.password.value});
 if(error){notice.textContent=error.message;return;}
 const {data:admin,error:adminError}=await sb.from('admin_users').select('user_id').eq('user_id',data.user.id).maybeSingle();
 if(adminError||!admin){await sb.auth.signOut();notice.textContent='Hierdie rekening het nie admin-toegang nie.';return;}
 location.href='dashboard.html';
 });
});
