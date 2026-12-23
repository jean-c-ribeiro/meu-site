(() => {
  const form = document.querySelector('#contato-projeto');
  if (!form) return;
  const submit = form.querySelector('button[type=submit]');
  const status = form.querySelector('[data-contact-status]');
  const label = submit.querySelector('[data-contact-label]');
  const message = form.elements.namedItem('message');
  const count = form.querySelector('[data-contact-count]');
  const dialog = document.querySelector('#lc-contato-sucesso');
  const refreshCount = () => { count.textContent = message.value.length + ' / ' + message.maxLength; };
  function showStatus(value, state) {
    status.textContent = value;
    status.dataset.state = state;
    status.hidden = !value;
  }
  message.addEventListener('input', refreshCount);
  dialog.addEventListener('close', () => submit.focus({ preventScroll: true }));
  refreshCount();
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const data = new FormData(form);
    for (const name of ['nome', 'email', 'message']) {
      const value = String(data.get(name) ?? '').trim();
      if (!value) {
        showStatus('Preencha seu nome, e-mail e a descrição do projeto.', 'error');
        form.elements.namedItem(name).focus();
        return;
      }
      data.set(name, value);
    }
    submit.disabled = true;
    submit.dataset.sending = 'true';
    label.textContent = 'Enviando…';
    showStatus('Enviando sua mensagem…', 'sending');
    let accepted = false;
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: data,
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(22000),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok === true) {
        accepted = true;
        form.reset();
        refreshCount();
        showStatus('Mensagem enviada. Vamos responder pelo e-mail informado.', 'success');
      } else if (response.status === 429) {
        showStatus('Muitos envios em pouco tempo. Aguarde um pouco. Sua mensagem ficou preenchida.', 'error');
      } else if (response.ok) {
        showStatus('Não consegui confirmar o envio. Sua mensagem ficou preenchida.', 'error');
      } else {
        showStatus('Não foi possível enviar agora. Sua mensagem ficou preenchida para tentar novamente.', 'error');
      }
    } catch {
      showStatus('Não consegui confirmar o envio. Verifique sua conexão. Sua mensagem ficou preenchida.', 'error');
    } finally {
      submit.disabled = false;
      delete submit.dataset.sending;
      label.textContent = 'Enviar mensagem';
    }
    if (accepted && typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal();
  });
})();
