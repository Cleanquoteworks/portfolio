'use strict';
(() => {
  const menuButton = document.querySelector('.hamburger');
  const menu = document.getElementById('mobile-nav');
  if (menu && menuButton) {
    const closeMenu = () => { menu.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); };
    menuButton.addEventListener('click', () => {
      const open = !menu.classList.contains('open');
      menu.classList.toggle('open', open);
      menuButton.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  }
  const weakButton = document.getElementById('weak-form-button');
  if (weakButton) weakButton.addEventListener('click', () => {
    document.getElementById('weak-form-feedback').textContent = 'Demonstration only: a generic message like this still leaves location, frequency and premises size unanswered.';
  });
  const form = document.getElementById('quote-form');
  if (!form) return;
  const steps = [...document.querySelectorAll('.form-step')];
  const bars = [...document.querySelectorAll('.steps i')];
  const next = document.getElementById('next-step');
  const previous = document.getElementById('previous-step');
  const indicator = document.getElementById('step-indicator');
  const caption = document.getElementById('step-caption');
  const hint = document.getElementById('step-hint');
  const error = document.getElementById('form-error');
  const summary = document.getElementById('quote-summary');
  let current = 0;
  let lastBrief = '';
  const labels = ['Select a service', 'Premises details', 'Contact details'];
  const card = form.closest('.quote-card');
  const focusHeading = heading => {
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
    window.scrollTo({ top: Math.max(0, window.scrollY + heading.getBoundingClientRect().top - headerHeight - 24), behavior: 'instant' });
  };
  steps.forEach((step, i) => { step.querySelector('h2').id = 'quote-step-' + i; });
  summary.querySelector('h2').id = 'quote-summary-heading';
  const sync = (moveFocus = true) => {
    steps.forEach((step, i) => step.classList.toggle('active', i === current));
    bars.forEach((bar, i) => bar.classList.toggle('active', i <= current));
    indicator.textContent = `STEP 0${current + 1} OF 03`;
    caption.textContent = labels[current];
    previous.style.display = current ? 'inline-flex' : 'none';
    hint.style.display = current ? 'none' : 'inline';
    next.textContent = current === 2 ? 'Create sample lead brief →' : 'Continue →';
    error.textContent = '';
    error.classList.remove('show');
    const heading = steps[current].querySelector('h2');
    card.setAttribute('aria-labelledby', heading.id);
    if (moveFocus) focusHeading(heading);
  };
  const getRadio = name => form.querySelector(`input[name="${name}"]:checked`)?.value || '';
  const showError = message => { error.textContent = message; error.classList.add('show'); };
  const valid = () => {
    if (current === 0 && !getRadio('service')) { showError('Choose a cleaning service to continue.'); return false; }
    if (current === 0 && !form.elements.premises.value) {
      showError('Choose the kind of premises to continue.');
      form.elements.premises.focus(); return false;
    }
    if (current === 1) {
      const postcode = form.elements.postcode.value.trim().toUpperCase();
      // Simple UX check rather than authoritative UK postal-code validation.
      if (postcode.length < 5 || !/^[A-Z0-9 ]+$/.test(postcode)) {
        showError('Enter a UK-style postcode, for example B1 1AA.');
        form.elements.postcode.focus(); return false;
      }
    }
    if (current === 2) {
      const name = form.elements.contactName.value.trim();
      const company = form.elements.company.value.trim();
      const email = form.elements.email.value.trim();
      if (name.length < 2 || company.length < 2) { showError('Enter a sample name and business name.'); return false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('Enter an email address in the format alex@example.com.'); form.elements.email.focus(); return false; }
    }
    return true;
  };
  const populateSummary = () => {
    const entries = [
      ['Service', getRadio('service')],
      ['Premises', form.elements.premises.value],
      ['Floor area', form.elements.area.value],
      ['Frequency', getRadio('frequency')],
      ['Site postcode', form.elements.postcode.value.trim()],
      ['Contact', form.elements.contactName.value.trim()],
      ['Business', form.elements.company.value.trim()],
      ['Email', form.elements.email.value.trim()],
    ];
    const note = form.elements.notes.value.trim();
    if (note) entries.push(['Additional notes', note]);
    const grid = document.getElementById('summary-grid');
    grid.replaceChildren();
    entries.forEach(([label, value]) => {
      const item = document.createElement('div'); item.className = 'summary-item';
      const small = document.createElement('small'); small.textContent = label;
      const strong = document.createElement('strong'); strong.textContent = value;
      item.append(small, strong); grid.appendChild(item);
    });
    lastBrief = 'NORTHLINE — SAMPLE LEAD BRIEF (DEMONSTRATION ONLY)\n' + entries.map(([a,b]) => `${a}: ${b}`).join('\n') + '\nNo details were submitted or saved.';
    form.style.display = 'none'; summary.classList.add('active');
    indicator.textContent = 'DEMO COMPLETE'; caption.textContent = 'Sample lead brief';
    bars.forEach(bar => bar.classList.add('active'));
    const heading = summary.querySelector('h2');
    card.setAttribute('aria-labelledby', heading.id);
    focusHeading(heading);
  };
  next.addEventListener('click', () => {
    if (!valid()) return;
    if (current < 2) { current += 1; sync(); }
    else populateSummary();
  });
  previous.addEventListener('click', () => { if (current > 0) { current -= 1; sync(); } });
  form.addEventListener('submit', e => { e.preventDefault(); if (valid()) { if (current === 2) populateSummary(); else { current += 1; sync(); } } });
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); next.click(); } });
  document.getElementById('restart-quote').addEventListener('click', () => {
    current = 0; form.style.display = ''; summary.classList.remove('active');
    document.getElementById('copy-status').textContent = ''; sync();
  });
  document.getElementById('copy-brief').addEventListener('click', async () => {
    const status = document.getElementById('copy-status');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(lastBrief);
      status.textContent = 'Sample brief copied. No personal information was transmitted.';
    } catch (_) {
      // Fallback for browsers blocking clipboard on file:// URLs.
      const element = document.createElement('textarea'); element.value = lastBrief;
      element.style.position = 'fixed'; element.style.left = '-9999px'; document.body.appendChild(element);
      element.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch (_) { /* no-op */ }
      element.remove();
      status.textContent = copied ? 'Sample brief copied.' : 'Copy is unavailable in this browser. Select the summary above instead.';
    }
  });
  // Prefill demo only; URL contains no personal data.
  const serviceParam = new URLSearchParams(location.search).get('service');
  const serviceMap = { office: 'Office cleaning', retail: 'Retail & hospitality', shared: 'Shared / managed spaces' };
  if (serviceParam && serviceMap[serviceParam]) {
    const radio = [...form.querySelectorAll('input[name="service"]')].find(r => r.value === serviceMap[serviceParam]);
    if (radio) radio.checked = true;
  }
  form.querySelectorAll('input[name="service"]').forEach(radio => {
    radio.addEventListener('change', () => { form.elements.premises.value = ''; });
  });
  sync(false);
})();
