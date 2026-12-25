(() => {
  'use strict';
  // Analytics is loaded only after the visitor grants analytics consent.
  const CONFIG = { ga4: 'G-6DXMR47QW4', metaPixel: '' };
  const configured = Boolean(CONFIG.ga4 || CONFIG.metaPixel);
  const KEY = 'siguntsov-consent-v1';
  const TTL = 180 * 24 * 60 * 60 * 1000;
  const lang = (document.documentElement.lang || 'en').slice(0, 2);
  const copy = {
    en: {title:'Your privacy', intro:'Choose whether this site may use optional analytics. You can change this choice at any time.', necessary:'Necessary', necessaryText:'Remembering your privacy choice.', analytics:'Analytics', analyticsText:'Help understand visits and improve the site (Google Analytics).', marketing:'Marketing', marketingText:'Measure advertising and campaign interactions (Meta Pixel).', accept:'Accept analytics', reject:'Reject optional', customize:'Choose settings', save:'Save choice', back:'Back', settings:'Cookie settings', off:'Optional analytics are not active yet. No analytics tags are loaded.', close:'Close'},
    uk: {title:'Ваші налаштування приватності', intro:'Оберіть, чи може сайт використовувати аналітику. Ви можете змінити вибір будь-коли.', necessary:'Необхідні', necessaryText:'Зберігання вашого вибору щодо приватності.', analytics:'Аналітика', analyticsText:'Допомагає розуміти відвідування та покращувати сайт (Google Analytics).', marketing:'Маркетинг', marketingText:'Вимірювання взаємодії з рекламою та кампаніями (Meta Pixel).', accept:'Дозволити аналітику', reject:'Відхилити додаткові', customize:'Налаштувати', save:'Зберегти вибір', back:'Назад', settings:'Налаштування файлів cookie', off:'Аналітика поки не активна. Теги аналітики не завантажуються.', close:'Закрити'},
    fr: {title:'Votre confidentialité', intro:'Choisissez si ce site peut utiliser des outils facultatifs de mesure d’audience. Vous pouvez modifier ce choix à tout moment.', necessary:'Nécessaires', necessaryText:'Mémoriser votre choix de confidentialité.', analytics:'Mesure d’audience', analyticsText:'Comprendre les visites et améliorer le site (Google Analytics).', marketing:'Marketing', marketingText:'Mesurer les interactions avec les campagnes publicitaires (Meta Pixel).', accept:'Autoriser la mesure', reject:'Tout refuser', customize:'Personnaliser', save:'Enregistrer mon choix', back:'Retour', settings:'Préférences cookies', off:'La mesure d’audience n’est pas encore active. Aucun tag analytique n’est chargé.', close:'Fermer'}
  }[lang] || null;
  const t = copy || {
    title:'Your privacy', intro:'Choose whether this site may use optional analytics. You can change this choice at any time.', necessary:'Necessary', necessaryText:'Remembering your privacy choice.', analytics:'Analytics', analyticsText:'Help understand visits and improve the site (Google Analytics).', marketing:'Marketing', marketingText:'Measure advertising and campaign interactions (Meta Pixel).', accept:'Accept analytics', reject:'Reject optional', customize:'Choose settings', save:'Save choice', back:'Back', settings:'Cookie settings', off:'Optional analytics are not active yet. No analytics tags are loaded.', close:'Close'
  };
  const read = () => {
    try {
      const item = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!item || !item.updatedAt || Date.now() - item.updatedAt > TTL) return null;
      return item;
    } catch { return null; }
  };
  const text = (tag, value) => { const node = document.createElement(tag); node.textContent = value; return node; };
  let state = read();
  let analyticsStarted = false, marketingStarted = false;

  function addGoogleAnalytics() {
    if (!CONFIG.ga4 || analyticsStarted) return;
    analyticsStarted = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('consent', 'default', { analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' });
    window.gtag('consent', 'update', { analytics_storage:'granted' });
    window.gtag('config', CONFIG.ga4, {
      anonymize_ip:true, send_page_view:false, allow_google_signals:false,
      allow_ad_personalization_signals:false,
      page_location:location.origin + location.pathname
    });
    window.gtag('event', 'page_view', { page_title:document.title, page_location:location.origin + location.pathname });
    if (/\/projects\/[^/]+\/?$/.test(location.pathname)) {
      window.gtag('event', 'project_view', {project_slug:location.pathname.split('/').filter(Boolean).at(-1)});
    }
    const s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.ga4);
    document.head.appendChild(s);
  }
  function track(name, params={}) {
    if (CONFIG.ga4 && state?.analytics && analyticsStarted && window.gtag) window.gtag('event', name, params);
  }
  function addMetaPixel() {
    if (!CONFIG.metaPixel || marketingStarted) return;
    marketingStarted = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('consent', 'grant'); window.fbq('init', CONFIG.metaPixel); window.fbq('track', 'PageView');
  }
  function apply(choice) {
    if (choice.analytics) addGoogleAnalytics();
    else if (analyticsStarted && window.gtag) window.gtag('consent','update',{analytics_storage:'denied'});
    if (choice.marketing) addMetaPixel();
    else if (marketingStarted && window.fbq) window.fbq('consent','revoke');
  }
  function save(choice) {
    state = { necessary:true, analytics:!!choice.analytics, marketing:!!choice.marketing, updatedAt:Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
    apply(state); banner.hidden = true; modal.hidden = true;
  }
  const banner = document.createElement('section'); banner.className='consent-banner'; banner.hidden=true;
  banner.setAttribute('aria-label',t.title);
  const modal = document.createElement('div'); modal.className='consent-modal-wrap'; modal.hidden=true;
  modal.innerHTML = '<div class="consent-shade"></div><section class="consent-modal" role="dialog" aria-modal="true" aria-labelledby="consent-title"></section>';
  const panel = modal.querySelector('.consent-modal');
  function heading(intro=true) {
    panel.replaceChildren(); panel.append(text('h2', t.title)); panel.lastChild.id='consent-title';
    if (intro) panel.append(text('p', t.intro));
  }
  function openSettings() {
    heading();
    if (!configured) {
      panel.append(text('p',t.off));
      const actions=document.createElement('div'); actions.className='consent-actions';
      const close=document.createElement('button'); close.type='button'; close.textContent=t.close; close.addEventListener('click',()=>{modal.hidden=true;});
      actions.append(close); panel.append(actions); modal.hidden=false; banner.hidden=true; close.focus(); return;
    }
    const rows = [['necessary',t.necessary,t.necessaryText,true,true]];
    if (CONFIG.ga4) rows.push(['analytics',t.analytics,t.analyticsText,false,!!state?.analytics]);
    if (CONFIG.metaPixel) rows.push(['marketing',t.marketing,t.marketingText,false,!!state?.marketing]);
    for (const [id,label,detail,locked,checked] of rows) {
      const row=document.createElement('label'); row.className='consent-choice';
      const copy=document.createElement('span'); copy.append(text('strong',label),text('small',detail));
      const input=document.createElement('input'); input.type='checkbox'; input.checked=checked; input.disabled=locked; input.name=id;
      row.append(copy,input); panel.append(row);
    }
    const actions=document.createElement('div'); actions.className='consent-actions';
    const back=document.createElement('button'); back.type='button'; back.textContent=state?t.back:t.close; back.addEventListener('click',()=>{modal.hidden=true;if(!state&&configured)banner.hidden=false;});
    const saveButton=document.createElement('button'); saveButton.type='button'; saveButton.textContent=t.save; saveButton.addEventListener('click',()=>save({analytics:!!CONFIG.ga4&&!!panel.querySelector('[name=analytics]')?.checked,marketing:!!CONFIG.metaPixel&&!!panel.querySelector('[name=marketing]')?.checked}));
    actions.append(back,saveButton); panel.append(actions); modal.hidden=false; banner.hidden=true;
    panel.querySelector('button').focus();
  }
  function showBanner() {
    if (!configured || state) return;
    banner.replaceChildren(text('strong',t.title),text('p',t.intro));
    const actions=document.createElement('div'); actions.className='consent-actions';
    const accept=document.createElement('button'); accept.type='button'; accept.textContent=t.accept; accept.addEventListener('click',()=>save({analytics:!!CONFIG.ga4,marketing:!!CONFIG.metaPixel}));
    const reject=document.createElement('button'); reject.type='button'; reject.textContent=t.reject; reject.addEventListener('click',()=>save({analytics:false,marketing:false}));
    const customize=document.createElement('button'); customize.type='button'; customize.textContent=t.customize; customize.addEventListener('click',openSettings);
    actions.append(accept,reject,customize); banner.append(actions); banner.hidden=false;
  }
  document.body.append(banner,modal);
  modal.querySelector('.consent-shade').addEventListener('click',()=>{ if(state)modal.hidden=true; });
  document.addEventListener('click',e=>{if(e.target.closest('[data-consent-open]')){e.preventDefault();openSettings();}});
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.startsWith('mailto:')) {
      track('contact_click', {contact_method:'email'});
      return;
    }
    let target;
    try { target = new URL(href, location.href); } catch { return; }
    if (target.origin === location.origin) return;
    const card = link.closest('.publication-card, .project-press');
    if (card) {
      const label = (link.textContent || card.querySelector('h2,h3,h4')?.textContent || '').trim().slice(0,100);
      track('publication_click', {publication:label, link_domain:target.hostname});
    } else {
      track('outbound_click', {link_domain:target.hostname});
    }
  });
  let newsletterEventSent = false;
  function watchNewsletterSuccess() {
    const success = document.getElementById('success-message');
    if (!success || success.dataset.analyticsWatched) return;
    success.dataset.analyticsWatched = 'true';
    const report = () => {
      if (!newsletterEventSent && !success.hidden && success.textContent.trim()) {
        newsletterEventSent = true;
        track('newsletter_confirmation_requested');
      }
    };
    new MutationObserver(report).observe(success, {attributes:true, attributeFilter:['hidden', 'class', 'style']});
    report();
  }
  watchNewsletterSuccess();
  new MutationObserver(watchNewsletterSuccess).observe(document.documentElement, {childList:true, subtree:true});
  if (state) apply(state); else showBanner();
})();
