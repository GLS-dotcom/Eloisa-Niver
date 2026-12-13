/* Sistema de trilhas originais individuais — Projeto Eloísa */
(() => {
  'use strict';
  const page = location.pathname.split('/').pop().toLowerCase();
  const tracks = {
    'portal_eloisa.html': ['audio/portal.ogg', 'Portal mágico'],
    'maquina_tempo.html': ['audio/maquina.ogg', 'Memórias no tempo'],
    'galaxia_eloisa.html': ['audio/galaxia.ogg', 'Viagem pela galáxia'],
    'mapa_estelar.html': ['audio/mapa.ogg', 'Expedição estelar'],
    'bolo_eloisa.html': ['audio/bolo.ogg', 'Celebração'],
    'cartao_eloisa.html': ['audio/cartao.ogg', 'Piano delicado'],
    'peonias_eloisa.html': ['audio/peonias.ogg', 'Valsa das peônias']
  };
  const selected = tracks[page] || tracks['portal_eloisa.html'];
  const audio = new Audio(selected[0]);
  audio.loop = true;
  audio.preload = 'none';
  audio.volume = 0.42;
  let enabled = true;
  let started = false;
  try {
    const saved = localStorage.getItem('eloisa_sound_enabled');
    if (saved !== null) enabled = saved === '1';
  } catch (_) {}

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'eloisa-sound-toggle';
  button.setAttribute('aria-label', 'Ativar ou desativar trilha sonora');
  button.setAttribute('aria-pressed', String(enabled));
  Object.assign(button.style, {
    position: 'fixed', right: 'max(16px, env(safe-area-inset-right))',
    bottom: 'max(16px, env(safe-area-inset-bottom))', zIndex: '2147483000',
    display: 'flex', alignItems: 'center', gap: '8px',
    padding: '11px 15px', border: '1px solid rgba(224,190,255,.32)',
    borderRadius: '999px', color: '#f7eaff',
    background: 'rgba(19, 10, 37, .82)', backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)', boxShadow: '0 5px 24px rgba(0,0,0,.28)',
    font: '500 12px/1.2 system-ui, sans-serif', letterSpacing: '.04em',
    cursor: 'pointer', touchAction: 'manipulation'
  });
  const label = document.createElement('span');
  const note = document.createElement('span');
  note.textContent = '♫';
  note.style.cssText = 'font-size:17px;color:#e7c6ff';
  button.append(note, label);

  function refresh() {
    label.textContent = enabled ? (started ? selected[1] : 'Ativar música') : 'Som desligado';
    button.setAttribute('aria-pressed', String(enabled));
    button.style.opacity = enabled ? '1' : '.72';
    note.textContent = enabled ? '♫' : '♪';
  }
  async function start() {
    if (!enabled || started) return;
    try {
      await audio.play();
      started = true;
      refresh();
    } catch (_) {
      label.textContent = 'Toque para ouvir';
    }
  }
  function stop() {
    audio.pause();
    started = false;
    refresh();
  }
  button.addEventListener('click', () => {
    // Primeiro toque no próprio controle inicia a faixa; toques seguintes alternam.
    if (enabled && !started) {
      start();
      return;
    }
    enabled = !enabled;
    try { localStorage.setItem('eloisa_sound_enabled', enabled ? '1' : '0'); } catch (_) {}
    if (enabled) start(); else stop();
    refresh();
  });
  // O navegador só libera áudio após uma ação real do visitante.
  document.addEventListener('pointerdown', event => {
    if (event.target === button || button.contains(event.target)) return;
    start();
  }, { passive: true });
  document.addEventListener('keydown', start);
  audio.addEventListener('error', () => { label.textContent = 'Áudio não encontrado'; });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) audio.pause();
    else if (enabled && started) audio.play().catch(() => {});
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.appendChild(button);
      refresh();
    }, { once: true });
  } else {
    document.body.appendChild(button);
    refresh();
  }
})();
