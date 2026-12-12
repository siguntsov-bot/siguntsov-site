(() => {
  const footer = document.querySelector('footer');
  if (!footer || document.getElementById('sib-form')) return;

  const language = document.documentElement.lang || 'en';
  const locale = language === 'fr' ? 'fr' : language === 'uk' ? 'uk' : 'en';
  const copy = {
    en: {
      title: 'Occasional notes', description: 'New projects, exhibitions and writing, sent occasionally.', email: 'Email address', subscribe: 'Subscribe', privacy: 'By subscribing, you agree to receive occasional updates. You can unsubscribe at any time.', success: 'Please check your inbox and confirm your subscription.', error: 'Your subscription could not be saved. Please try again.', invalid: 'Please enter a valid email address.', required: 'Please enter your email address.', privacyLink: 'Privacy'
    },
    uk: {
      title: 'Листи час від часу', description: 'Нові проєкти, виставки й тексти — без зайвих листів.', email: 'Електронна пошта', subscribe: 'Підписатися', privacy: 'Підписуючись, ви погоджуєтеся отримувати новини. Відписатися можна будь-коли.', success: 'Перевірте пошту та підтвердьте підписку.', error: 'Не вдалося зберегти підписку. Спробуйте ще раз.', invalid: 'Введіть коректну адресу електронної пошти.', required: 'Введіть адресу електронної пошти.', privacyLink: 'Приватність'
    },
    fr: {
      title: 'Quelques nouvelles', description: 'Nouveaux projets, expositions et textes, de temps en temps.', email: 'Adresse e-mail', subscribe: 'S’inscrire', privacy: 'En vous inscrivant, vous acceptez de recevoir occasionnellement des nouvelles. Désinscription possible à tout moment.', success: 'Consultez votre boîte mail et confirmez votre inscription.', error: 'Votre inscription n’a pas pu être enregistrée. Réessayez.', invalid: 'Veuillez saisir une adresse e-mail valide.', required: 'Veuillez saisir votre adresse e-mail.', privacyLink: 'Confidentialité'
    }
  }[locale];

  const section = document.createElement('section');
  section.className = 'footer-newsletter';
  section.setAttribute('aria-labelledby', 'newsletter-title');
  section.innerHTML = `
    <div class="footer-newsletter-copy">
      <h2 id="newsletter-title">${copy.title}</h2>
      <p>${copy.description}</p>
    </div>
    <div class="footer-newsletter-content">
      <div class="sib-form" id="sib-form-container">
      <div id="error-message" class="sib-form-message-panel" role="alert" hidden>${copy.error}</div>
      <div id="success-message" class="sib-form-message-panel" role="status" hidden>${copy.success}</div>
      <div id="sib-container">
        <form id="sib-form" method="POST" action="https://489cb1fb.sibforms.com/serve/MUIFAAXkjGLoouXWcCBzY_UxyCcdSp75rScTUGm3iJFL8x1X43N-yb_WaoiOd_VayE7XJBLfoG-QvHuL4vGLhMEb3Fx-b7EMs3dOUp0aQCTFGuGDZLHdMJrF8IqU5WgDVBcTCP9Cyp7Mu4Ji5AkDs14jUc_6Hjo0lGp-0D-r6unhVCaRutb7t3itLJiKCstsIZLkc0u3FkGeo-wxJg==" data-type="subscription">
          <label class="newsletter-visually-hidden" for="EMAIL">${copy.email}</label>
          <span class="form__entry"><input id="EMAIL" name="EMAIL" type="email" autocomplete="email" placeholder="${copy.email}" required aria-label="${copy.email}"><label class="entry__error entry__error--primary" for="EMAIL"></label></span>
          <button type="submit" form="sib-form">${copy.subscribe}</button>
          <label class="newsletter-honeypot" aria-hidden="true">Leave this field empty<input type="text" name="email_address_check" tabindex="-1" autocomplete="off"></label>
          <input type="hidden" name="locale" value="${locale}">
        </form>
      </div>
      </div>
      <p class="footer-newsletter-note">${copy.privacy} <a href="${locale === 'uk' ? '/uk/privacy/' : locale === 'fr' ? '/fr/privacy/' : '/privacy/'}">${copy.privacyLink}</a></p>
    </div>`;
  const slot = document.querySelector('[data-newsletter-slot]');
  if (slot) {
    section.classList.add('in-page');
    section.querySelector('.footer-newsletter-copy').remove();
    slot.append(section);
  } else {
    footer.prepend(section);
  }

  // Brevo's own script (sibforms main.js) crashed on this markup, so the form is sent here.
  const form = section.querySelector('#sib-form');
  const button = form.querySelector('button');
  const successBox = section.querySelector('#success-message');
  const errorBox = section.querySelector('#error-message');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    successBox.hidden = errorBox.hidden = true;
    button.disabled = true;
    try {
      const response = await fetch(form.action + '?isAjax=1', { method: 'POST', body: new FormData(form) });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('rejected');
      successBox.hidden = false;
      form.reset();
    } catch (error) {
      errorBox.hidden = false;
    } finally {
      button.disabled = false;
    }
  });
})();
