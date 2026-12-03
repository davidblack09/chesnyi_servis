} catch (error) {
  console.error("EMAILJS ERROR:", error);
  console.error("ERROR TEXT:", error.text);

  formStatus.textContent =
    "Помилка: " + (error.text || error.message || "невідома помилка");

  formStatus.style.color = "red";
}
await emailjs.sendForm(
  "service_nmvz4tf",
  "template_xibaipr",
  requestForm
);
emailjs.init({
  publicKey: "Kw3aXyx9bwtu4JsKK"
});
event.preventDefault();
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Замініть на username свого Telegram без символу @.
const TELEGRAM_USERNAME = 'YOUR_TELEGRAM_USERNAME';

const form = document.getElementById('requestForm');
const statusBox = document.getElementById('formStatus');

form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const message = [
    '🟢 Нова заявка — Чесний Сервіс',
    `Ім’я: ${data.get('name')}`,
    `Телефон: ${data.get('phone')}`,
    `Марка кавомашини: ${data.get('brand')}`,
    `Проблема: ${data.get('problem')}`,
    `Район / адреса: ${data.get('area')}`,
    `Передача: ${data.get('handover')}`
  ].join('\n');

  const username = TELEGRAM_USERNAME.trim().replace(/^@/, '');
  const url = username && username !== 'YOUR_TELEGRAM_USERNAME'
    ? `https://t.me/${encodeURIComponent(username)}?text=${encodeURIComponent(message)}`
    : `https://t.me/share/url?url=${encodeURIComponent('https://example.com')}&text=${encodeURIComponent(message)}`;

  statusBox.textContent = 'Telegram відкриється з підготовленим текстом. Перевірте заявку та натисніть «Надіслати».';
  window.open(url, '_blank', 'noopener,noreferrer');
});
