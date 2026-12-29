// Only marketing parameters from an incoming campaign can travel to the store.
// Names, measurements, query strings and fragments are excluded from event data.
(() => {
  'use strict';
  const site = document.body.dataset.site, root = 'darkpawpet.com';
  const hosts = ['go','names','tools','breeds'].map(s => s+'.'+root);
  const live = location.hostname === site+'.'+root;
  const landing = new URL(document.querySelector('link[rel="canonical"]').href);
  const incoming = new URLSearchParams(location.search);
  const marketing = new URLSearchParams();
  if (!/^(?:darkpawpet_go|pet_collar_tools|(?:names|go|tools|breeds)\.darkpawpet\.com)$/i.test(incoming.get('utm_source')||'')) {
    for (const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','gclid','gbraid','wbraid','rdt_cid','fbclid','msclkid']) {
      const value = incoming.get(key);
      if (value && /^[\w .~+:-]{1,240}$/.test(value) && !/\d[\s-]?\d{3}[\s-]\d{4}/.test(value)) marketing.set(key,value);
    }
  }
  landing.search = marketing.toString();
  const destination = url => {
    if (url.hostname === root) for (const [key,value] of marketing) url.searchParams.set(key,value);
    return url;
  };
  const id='G-HRTJ40V4GR', pref='dpp_guides_analytics', off='ga-disable-'+id;
  const panel=document.querySelector('.dp-consent'), settings=document.querySelector('.dp-settings');
  let active=false, loaded=false;
  const choice=()=>document.cookie.split('; ').find(v=>v.startsWith(pref+'='))?.split('=')[1];
  function tag(){window.dataLayer.push(arguments)}
  function event(name,params={}) {
    if(active && choice()==='yes') tag('event',name,{send_to:id,site_section:site,...params});
  }
  function start(){
    if(!live || active || navigator.globalPrivacyControl) return;
    active=true;
    window[off]=false;
    window.dataLayer=window.dataLayer||[];
    if(loaded){tag('consent','update',{analytics_storage:'granted'});return}
    loaded=true;
    let ref;
    try {ref=new URL(document.referrer)} catch {}
    const internal=ref && (ref.hostname===root || hosts.includes(ref.hostname));
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    tag('config',id,{cookie_domain:root,send_page_view:false,allow_google_signals:false,
      allow_ad_personalization_signals:false,page_location:landing.href,
      page_referrer:ref ? ref.origin+'/' : '',ignore_referrer:!!internal,
      page_title:document.title,site_section:site});
    event('page_view');
    const js=document.createElement('script');
    js.async=true;js.referrerPolicy='no-referrer';
    js.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(js);
  }
  // The calculators have read their initial values. Remove private parameters
  // before loading any third-party analytics or storing a browsing referrer.
  if(live && ['name','measure','chest','neck','phone'].some(k=>incoming.has(k))){
    const current=new URL(location.href);
    for(const key of ['name','measure','chest','neck','phone'])current.searchParams.delete(key);
    history.replaceState(history.state,'',current.pathname+current.search+current.hash);
  }
  if(live){
    settings.hidden=false;
    const protectedMode=!!navigator.globalPrivacyControl;
    const saved=choice();
    panel.hidden=protectedMode || saved==='yes' || saved==='no';
    if(saved==='yes') start();
    settings.onclick=()=>{
      panel.hidden=false;
      panel.querySelector('button').focus({preventScroll:true});
    };
    if(protectedMode){
      panel.querySelector('span').textContent='Analytics are off because your browser sends a privacy signal.';
      panel.querySelector('[data-choice=yes]').hidden=true;
      panel.querySelector('[data-choice=no]').textContent='Close';
    }
    for(const button of panel.querySelectorAll('button')) button.onclick=()=>{
      panel.hidden=true;
      if(protectedMode)return;
      const value=button.dataset.choice;
      document.cookie=pref+'='+value+'; Max-Age=15552000; Path=/; Domain='+root+'; Secure; SameSite=Lax';
      if(value==='yes')start();
      else {
        if(active)tag('consent','update',{analytics_storage:'denied'});
        active=false;window[off]=true;
      }
    };
  }
  function follow(e){
    const a=e.target.closest('a[href]');
    if(!a)return;
    const u=new URL(a.href,location.href);
    if(u.protocol!=='https:')return;
    if(u.hostname===root) {
      if(marketing.size) a.href=destination(u).href;
      if(e.type==='click') event('store_click',{destination_path:u.pathname,link_position:a.closest('.dp-head')?'header':a.closest('footer')?'footer':'content'});
    } else if(e.type==='click' && hosts.includes(u.hostname) && u.hostname!==location.hostname) {
      event(a.id==='taglink'?'name_to_preview':'guide_click',{destination_site:u.hostname.split('.')[0],destination_path:u.pathname});
    }
  }
  for(const type of ['click','auxclick','contextmenu']) document.addEventListener(type,follow,true);
  document.addEventListener('submit',e=>{
    if(['fit','fit-form'].includes(e.target.id))queueMicrotask(()=>{
      if(!e.target.querySelector('#error:not(:empty),#fit-error:not([hidden])'))event('size_guide_open',{destination_site:'tools'});
    });
  });
  document.addEventListener('input',e=>{
    if(site==='tools' && ['pet','phone','tagName','tagPhone'].includes(e.target.id) && !e.target.dataset.used){
      e.target.dataset.used='1';event('preview_edit',{field_type:e.target.type==='tel'?'contact':'lettering'});
    }
  });
})();
