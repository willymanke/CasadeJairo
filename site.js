const copyButton = document.querySelector('#copy');
copyButton.addEventListener('click', async () => {
  const status = document.querySelector('#status');
  try {
    await navigator.clipboard.writeText('45878768000109');
    status.textContent = 'Chave Pix copiada.';
  } catch {
    status.textContent = 'Selecione e copie o CNPJ acima.';
  }
});
