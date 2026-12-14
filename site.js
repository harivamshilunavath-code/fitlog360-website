(function(){
  var d=document,root=d.documentElement,GA=root.getAttribute('data-ga')||'';
  function track(n,p){try{if(window.gtag&&window.__ffConsent)window.gtag('event',n,p||{})}catch(e){}}
  function loadGA(){
    if(!GA||window.__ffGA)return;window.__ffGA=1;window.__ffConsent=1;
    var s=d.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA);d.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
    gtag('js',new Date());gtag('config',GA,{anonymize_ip:true});
  }
  if(GA){
    var c=null;try{c=localStorage.getItem('ff-consent')}catch(e){}
    if(c==='yes')loadGA();
    else if(c!=='no'){
      var b=d.createElement('div');b.className='consent';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');
      b.innerHTML='<span>We use a cookie to count visits and see which pages help. No names or health details.</span><span><button class="n" type="button">No thanks</button> <button class="y" type="button">OK</button></span>';
      b.querySelector('.y').onclick=function(){try{localStorage.setItem('ff-consent','yes')}catch(e){}b.remove();loadGA()};
      b.querySelector('.n').onclick=function(){try{localStorage.setItem('ff-consent','no')}catch(e){}b.remove()};
      d.body.appendChild(b);
    }
  }
  d.addEventListener('click',function(e){
    var a=e.target.closest('[data-play]');if(a)track('play_store_click',{placement:a.getAttribute('data-play'),page:location.pathname});
  });
  d.querySelectorAll('details.q').forEach(function(x){x.addEventListener('toggle',function(){if(x.open)track('faq_open',{q:(x.querySelector('summary')||{}).textContent})})});
  var cb=d.getElementById('copybtn');
  if(cb)cb.addEventListener('click',function(){
    var st=d.getElementById('copyst'),t=d.getElementById('copytxt').innerText;
    try{navigator.clipboard.writeText(t).then(function(){st.textContent='Copied.'},function(){st.textContent='Could not copy. Please select the text and copy it.'})}
    catch(e){st.textContent='Could not copy. Please select the text and copy it.'}
  });
  track('page_view_ff',{page:location.pathname});
})();
