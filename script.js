// Copy ISBN button
const copyBtn = document.getElementById('copy-isbn');
const copyMsg = document.getElementById('copy-msg');

if (copyBtn && copyMsg) {
  copyBtn.addEventListener('click', async () => {
    const isbn = copyBtn.dataset.isbn;
    try {
      await navigator.clipboard.writeText(isbn);
    } catch {
      const ta = Object.assign(document.createElement('textarea'), {
        value: isbn,
        style: 'position:fixed;opacity:0'
      });
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    copyMsg.textContent = '✓ Copied';
    clearTimeout(copyBtn._t);
    copyBtn._t = setTimeout(() => { copyMsg.textContent = ''; }, 2000);
  });
}
