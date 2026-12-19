const FORMS = [
  {
    id: 'audit-agence',
    title: 'Audit Agence',
    subtitle: 'Contrôle et suivi agence',
    formUrl: 'https://docs.google.com/forms/d/1lXrP07fZqQdQ627_oMEz1rca6chiYXEnIJRItx9Wsd0/viewform',
    accentBg: '#EFF6FF',
    accentColor: '#1D4ED8',
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="2"/>
      <path d="M9 21V15h6v6"/>
      <path d="M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01"/>
    </svg>`,
  },
  {
    id: 'audit-chantier',
    title: 'Audit Chantier',
    subtitle: 'Vérification terrain et sécurité chantier',
    formUrl: 'https://docs.google.com/forms/d/1huZB9Ks-mz3DuoaKRYGGrPwwTQcBhvE2fapmk2xx8es/viewform',
    accentBg: '#FFFBEB',
    accentColor: '#B45309',
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
      <rect x="9" y="3" width="6" height="4" rx="1"/>
      <path d="m9 14 2 2 4-4"/>
    </svg>`,
  },
  {
    id: 'revue-vehicule',
    title: 'Revue de véhicule',
    subtitle: 'Inspection et état du véhicule',
    formUrl: 'https://docs.google.com/forms/d/1kUSToPhQSGn1HvUUd4FAx40Mu2QwlOW3U9XLFpnF0Y4/viewform',
    accentBg: '#ECFDF5',
    accentColor: '#0F766E',
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
      <path d="M15 18H9"/>
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
      <circle cx="17" cy="18" r="2"/>
      <circle cx="7" cy="18" r="2"/>
    </svg>`,
  },
  {
    id: 'declaration-qsse-terrain',
    title: 'Déclaration QSSE & Terrain',
    subtitle: 'Remontée terrain, sécurité & environnement',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfwZvuCa6mx-VtdvFrGwmy3csf3MZRmgoRyRJibDV7v6uGEpQ/viewform',
    accentBg: '#FEF2F2',
    accentColor: '#DC2626',
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>`,
  },
  {
    id: 'enregistrement-qsse',
    title: 'Enregistrement QSSE',
    subtitle: 'Suivi et enregistrement QSSE HYDROCORP',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSek1xTux0aclmUypB-p6Kk32tJ-MlYObSe-LPNb2cJad5Q2DQ/viewform',
    accentBg: '#EEF2FF',
    accentColor: '#4338CA',
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <path d="m9 15 2 2 4-4"/>
    </svg>`,
  },
];

let deferredInstallPrompt = null;

function $(selector) {
  return document.querySelector(selector);
}

function toEmbeddedUrl(rawUrl) {
  const url = new URL(rawUrl);
  url.searchParams.set('embedded', 'true');
  return url.toString();
}

function renderForms() {
  const container = $('#forms-list');
  container.innerHTML = FORMS.map(
    (form) => `
      <button type="button" class="form-card" role="listitem" data-form-id="${form.id}">
        <span class="form-card-icon" style="background:${form.accentBg};color:${form.accentColor}">
          ${form.icon}
        </span>
        <span class="form-card-body">
          <span class="form-card-title" style="display:block">${form.title}</span>
          <span class="form-card-hint" style="display:block">${form.subtitle}</span>
        </span>
        <span class="form-card-arrow" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </span>
      </button>
    `
  ).join('');
}

function openForm(formId) {
  const form = FORMS.find((f) => f.id === formId);
  if (!form) return;

  const viewer = $('#form-viewer');
  const iframe = $('#viewer-iframe');
  const loading = $('#viewer-loading');

  $('#viewer-title').textContent = form.title;
  $('#viewer-external-link').href = form.formUrl;
  loading.classList.remove('hidden');

  iframe.onload = () => {
    loading.classList.add('hidden');
  };
  iframe.src = toEmbeddedUrl(form.formUrl);
  viewer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeForm() {
  const viewer = $('#form-viewer');
  const iframe = $('#viewer-iframe');
  viewer.classList.add('hidden');
  iframe.onload = null;
  iframe.src = 'about:blank';
  document.body.style.overflow = '';
}

function setupOfflineBanner() {
  const update = () => {
    $('#offline-banner').classList.toggle('hidden', navigator.onLine);
  };
  window.addEventListener('online', update);
  window.addEventListener('offline', update);
  update();
}

function setupPwa() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('#install-pwa-btn').classList.remove('hidden');
  });

  $('#install-pwa-btn').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $('#install-pwa-btn').classList.add('hidden');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderForms();
  setupOfflineBanner();
  setupPwa();

  $('#forms-list').addEventListener('click', (e) => {
    const card = e.target.closest('[data-form-id]');
    if (card) openForm(card.dataset.formId);
  });

  $('#viewer-back-btn').addEventListener('click', closeForm);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#form-viewer').classList.contains('hidden')) {
      closeForm();
    }
  });
});
