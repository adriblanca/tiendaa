(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const payload = {
      name: document.getElementById('contact-name').value.trim(),
      email: document.getElementById('contact-email').value.trim(),
      order: document.getElementById('contact-order').value.trim(),
      message: document.getElementById('contact-message').value.trim(),
      date: new Date().toISOString()
    };

    try {
      const historyRaw = localStorage.getItem('mitienda-contact-requests');
      const history = historyRaw ? JSON.parse(historyRaw) : [];
      history.push(payload);
      localStorage.setItem('mitienda-contact-requests', JSON.stringify(history));
    } catch (error) {
    }

    alert('Mensaje enviado correctamente. Te responderemos pronto.');
    form.reset();
  });
})();
