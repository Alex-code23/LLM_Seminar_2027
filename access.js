const accessHash = '97bda6950aba0ab1d21156efa3425dfff0e40355b72a3cd6a3ade25ebfdd985b';
const accessKey = 'uw-madison-llm-seminar-2027';
const documentRoot = document.documentElement;

let hasAccess = false;
try {
  hasAccess = sessionStorage.getItem(accessKey) === accessHash;
} catch {
  // If storage is unavailable, keep the access prompt visible.
}

if (documentRoot.hasAttribute('data-requires-access')) {
  if (hasAccess) {
    documentRoot.removeAttribute('data-requires-access');
  } else {
    location.replace('index.html' + location.hash);
  }
} else if (hasAccess) {
  location.replace('seminar.html' + location.hash);
} else {
  const form = document.getElementById('access-form');
  const fieldset = form.querySelector('fieldset');
  const input = document.getElementById('access-code');
  const message = document.getElementById('access-message');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    fieldset.disabled = true;
    input.removeAttribute('aria-invalid');
    message.textContent = '';

    try {
      const bytes = new TextEncoder().encode(input.value);
      const digest = await crypto.subtle.digest('SHA-256', bytes);
      const hash = Array.from(new Uint8Array(digest), (byte) =>
        byte.toString(16).padStart(2, '0')
      ).join('');

      if (hash === accessHash) {
        sessionStorage.setItem(accessKey, accessHash);
        location.replace('seminar.html' + location.hash);
        return;
      }

      input.setAttribute('aria-invalid', 'true');
      message.textContent = 'That access code is incorrect.';
    } catch {
      message.textContent = 'Access requires browser storage and a secure connection.';
    }

    fieldset.disabled = false;
    input.focus();
    input.select();
  });

  fieldset.disabled = false;
}
