// Contact form: sends the message to Formspree (the backend) with fetch,
// so the visitor stays on the page and sees a status message.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var statusEl = document.getElementById('cf-status');
  var sendBtn = form.querySelector('button[type="submit"]');

  function setStatus(text, kind) {
    statusEl.textContent = text;
    statusEl.className = 'form-status' + (kind ? ' ' + kind : '');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      setStatus('Please add your name, a valid email, and a message.', 'err');
      return;
    }

    sendBtn.disabled = true;
    setStatus('Sending...', '');

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (res.ok) {
          form.reset();
          setStatus('Thanks, your message reached me. I will reply soon.', 'ok');
        } else {
          setStatus('Something went wrong. Please email me directly instead.', 'err');
        }
      })
      .catch(function () {
        setStatus('Network error. Please try again or email me directly.', 'err');
      })
      .then(function () {
        sendBtn.disabled = false;
      });
  });
})();
