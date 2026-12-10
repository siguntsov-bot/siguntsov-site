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
  footer.prepend(section);

  window.REQUIRED_CODE_ERROR_MESSAGE = 'Please choose a country code';
  window.LOCALE = locale;
  window.EMAIL_INVALID_MESSAGE = window.SMS_INVALID_MESSAGE = copy.invalid;
  window.REQUIRED_ERROR_MESSAGE = copy.required;
  window.GENERIC_INVALID_MESSAGE = copy.invalid;
  window.INVALID_NUMBER = copy.invalid;
  window.INVALID_DATE = copy.invalid;
  window.REQUIRED_MULTISELECT_MESSAGE = copy.required;
  window.translation = { common: { selectedList: '{quantity} list selected', selectedLists: '{quantity} lists selected', selectedOption: '{quantity} selected', selectedOptions: '{quantity} selected' } };
  window.AUTOHIDE = false;

  const script = document.createElement('script');
  script.defer = true;
  script.src = 'https://sibforms.com/forms/end-form/build/main.js';
  document.body.appendChild(script);
})();
