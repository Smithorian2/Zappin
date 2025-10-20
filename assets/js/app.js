document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Simple tabs handler (for how-it-works)
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const buttons = group.querySelectorAll('[role="tab"]');
    const panels = group.querySelectorAll('[role="tabpanel"]');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('aria-controls');
        buttons.forEach(b => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
        panels.forEach(p => p.hidden = p.id !== target);
      });
    });
  });

  // Wizard (onboarding)
  document.querySelectorAll('[data-wizard]').forEach(wizard => {
    const panels = Array.from(wizard.querySelectorAll('[data-wizard-panel]'));
    const stepEl = wizard.querySelector('[data-wizard-step]');
    let index = 0;
    const update = () => {
      panels.forEach((p, i) => p.hidden = i !== index);
      if (stepEl) stepEl.textContent = String(index + 1);
      const prev = wizard.querySelector('[data-wizard-prev]');
      if (prev) prev.disabled = index === 0;
      const next = wizard.querySelector('[data-wizard-next]');
      if (next) next.textContent = index === panels.length - 1 ? 'Finish' : 'Next';
    };
    wizard.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.matches('[data-wizard-prev]')) { e.preventDefault(); index = Math.max(0, index - 1); update(); }
      if (target.matches('[data-wizard-next]')) { e.preventDefault(); index = Math.min(panels.length - 1, index + 1); update(); }
    });
    update();
  });

  // Checkout plan preview
  const amountInput = document.getElementById('amount');
  const planSelect = document.getElementById('plan');
  const previewBtn = document.getElementById('preview');
  const preview = document.getElementById('plan-preview');
  const calc = () => {
    if (!amountInput || !planSelect || !preview) return;
    const value = Number(amountInput.value);
    const plan = planSelect.value;
    if (!value || value <= 0) { preview.textContent = 'Enter a valid amount.'; return; }
    if (plan === 'now') { preview.textContent = `Pay £${value.toFixed(2)} today.`; return; }
    const count = Number(plan);
    const per = Math.ceil((value / count) * 100) / 100;
    let text = `£${per.toFixed(2)} today`;
    for (let i = 1; i < count; i++) {
      text += `, £${per.toFixed(2)} in ${i * 30} days`;
    }
    preview.textContent = text + '.';
  };
  if (previewBtn) previewBtn.addEventListener('click', (e) => { e.preventDefault(); calc(); });
});
