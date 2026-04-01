const form = document.getElementById('email-form');
const input = document.getElementById('email-input');
const btn = document.getElementById('check-btn');
const btnText = btn.querySelector('.btn-text');
const btnLoader = btn.querySelector('.btn-loader');
const resultEl = document.getElementById('result');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = input.value.trim();
  if (!email) return;

  // Show loading state
  setLoading(true);
  resultEl.hidden = true;

  try {
    const res = await fetch(`https://www.disify.com/api/email/${encodeURIComponent(email)}`);

    if (!res.ok) throw new Error('API request failed');

    const data = await res.json();
    showResult(email, data);
  } catch (err) {
    showError(email, err.message);
  } finally {
    setLoading(false);
  }
});

function setLoading(loading) {
  btn.disabled = loading;
  btnText.hidden = loading;
  btnLoader.hidden = !loading;
}

function showResult(email, data) {
  const { format, disposable, dns, alias } = data;

  // Determine verdict
  let verdict, icon, cls;

  if (!format) {
    verdict = 'Invalid Email Format';
    icon = '❌';
    cls = 'danger';
  } else if (disposable) {
    verdict = 'Likely Fraudulent';
    icon = '⚠️';
    cls = 'danger';
  } else if (!dns) {
    verdict = 'Suspicious Domain';
    icon = '⚠️';
    cls = 'warn';
  } else {
    verdict = 'Looks Legitimate';
    icon = '✅';
    cls = 'safe';
  }

  // Set class
  resultEl.className = `result ${cls}`;

  // Header
  document.getElementById('result-icon').textContent = icon;
  document.getElementById('result-title').textContent = verdict;
  document.getElementById('result-email').textContent = email;

  // Detail badges
  const details = document.getElementById('result-details');
  details.innerHTML = '';

  const badges = [
    { label: 'Format', ok: format },
    { label: 'DNS Valid', ok: dns },
    { label: 'Disposable', ok: !disposable, trueLabel: 'Not Disposable', falseLabel: 'Disposable' },
  ];

  if (alias) {
    badges.push({ label: 'Alias', ok: false, trueLabel: '', falseLabel: 'Alias Detected' });
  }

  badges.forEach(b => {
    const dot = b.ok ? 'green' : 'red';
    const text = b.ok
      ? (b.trueLabel || `${b.label} ✓`)
      : (b.falseLabel || `${b.label} ✗`);

    details.innerHTML += `
      <span class="badge">
        <span class="dot ${dot}"></span>
        ${text}
      </span>`;
  });

  resultEl.hidden = false;
}

function showError(email, message) {
  resultEl.className = 'result warn';
  document.getElementById('result-icon').textContent = '⚡';
  document.getElementById('result-title').textContent = 'Could Not Verify';
  document.getElementById('result-email').textContent = `${email} — ${message}`;
  document.getElementById('result-details').innerHTML = `
    <span class="badge">
      <span class="dot yellow"></span>
      Try again later
    </span>`;
  resultEl.hidden = false;
}
