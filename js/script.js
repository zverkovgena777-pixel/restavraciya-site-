const AVITO_PROFILE_URL = 'https://www.avito.ru/';
document.getElementById('avitoLinkBtn').href = AVITO_PROFILE_URL;

document.querySelectorAll('.case-media img').forEach((img) => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    img.parentElement.classList.add('is-broken');
  });
});

document.getElementById('quickForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const service = document.getElementById('serviceSelect').value;
  const city = document.getElementById('citySelect').value;
  const phone = document.getElementById('clientPhone').value.trim();
  const message = `Здравствуйте, Макс! Заявка с сайта:\n• Услуга: ${service}\n• Город: ${city}\n• Мой телефон: ${phone}`;
  window.open(`https://wa.me/79094682323?text=${encodeURIComponent(message)}`, '_blank');
});
