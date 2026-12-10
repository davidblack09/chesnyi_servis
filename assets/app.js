
// =====================================
// EMAILJS — ИНИЦИАЛИЗАЦИЯ
// =====================================

if (window.emailjs) {
  emailjs.init({
    publicKey: "Kw3aXyx9bwtu4JsKK"
  });
}


// =====================================
// МОБИЛЬНОЕ МЕНЮ
// =====================================

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav?.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(!!isOpen));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});


// =====================================
// ТЕКУЩИЙ ГОД
// =====================================

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// =====================================
// ОТПРАВКА ФОРМЫ ЧЕРЕЗ EMAILJS
// =====================================

const form = document.getElementById('requestForm');
const statusBox = document.getElementById('formStatus');

form?.addEventListener('submit', async (event) => {

  event.preventDefault();

  if (!form.reportValidity()) return;

  // Защита от спама
  const honey = form.querySelector('[name="_honey"]');

  if (honey?.value.trim()) return;

  const submitButton = form.querySelector('.submit-button');

  submitButton.disabled = true;
  submitButton.textContent = 'ВІДПРАВЛЕННЯ...';

  statusBox.textContent = '';

  try {

    if (!window.emailjs) {
      throw new Error('Не вдалося завантажити сервіс надсилання. Оновіть сторінку та спробуйте ще раз.');
    }

    await emailjs.sendForm(
      'service_nmvz4tf',
      'template_xibaipr',
      form
    );

    statusBox.textContent =
      'Дякуємо! Вашу заявку успішно надіслано.';

    statusBox.style.color = 'green';

    form.reset();

  } catch (error) {

    console.error('EMAILJS ERROR:', error);
    console.error('ERROR TEXT:', error.text);

    statusBox.textContent =
      'Не вдалося надіслати заявку: ' +
      (error.text || error.message || 'Спробуйте ще раз.');

    statusBox.style.color = 'red';

  } finally {

    submitButton.disabled = false;
    submitButton.textContent = 'НАДІСЛАТИ ЗАЯВКУ';

  }

});
