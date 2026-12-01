(() => {
  'use strict';

  const searchInput = document.getElementById('searchInput');
  const chips = document.querySelectorAll('.chip-btn');
  const cards = document.querySelectorAll('.video-preview');
  const themeBtn = document.getElementById('themeToggleBtn');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');

  // Inject smooth Play Overlay on every video thumbnail
  document.querySelectorAll('.thumbnail-row').forEach((row) => {
    const overlay = document.createElement('div');
    overlay.className = 'play-overlay';
    overlay.innerHTML = '<span class="play-pill">▶ Watch Now</span>';
    row.appendChild(overlay);
  });

  // Theme Toggle (Dark Neon Studio <-> Crisp Light Mode)
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light-mode');
      themeBtn.textContent = isLight ? '🌙 Dark' : '☀️ Light';
    });
  }

  // Sidebar Active State
  sidebarLinks.forEach((link) => {
    link.addEventListener('click', () => {
      sidebarLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Search & Chip Filter
  let activeChip = 'all';

  function filterVideos() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const matchQuery = !q || text.includes(q);
      const matchChip = activeChip === 'all' || text.includes(activeChip);
      card.style.display = matchQuery && matchChip ? '' : 'none';
    });
  }

  searchInput?.addEventListener('input', filterVideos);

  chips.forEach((btn) => {
    btn.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      activeChip = (btn.dataset.chip || 'all').toLowerCase();
      filterVideos();
    });
  });

  // Interactive Theater Player Modal
  const modal = document.getElementById('playerModal');
  const iframe = document.getElementById('playerIframe');
  const modalTitle = document.getElementById('modalVideoTitle');
  const modalChannel = document.getElementById('modalVideoChannel');
  const modalExternal = document.getElementById('modalExternalLink');
  const modalClose = document.getElementById('modalCloseBtn');

  function getYoutubeId(url) {
    try {
      const u = new URL(url);
      return u.searchParams.get('v') || '';
    } catch {
      return '';
    }
  }

  function closeModal() {
    if (!modal || !iframe) return;
    modal.classList.remove('open');
    iframe.src = '';
  }

  cards.forEach((card) => {
    const link = card.querySelector('.thumbnail-row a');
    if (!link) return;
    card.addEventListener('click', (e) => {
      // Allow direct channel links to navigate normally
      if (e.target.closest('.channel-picture a')) return;
      e.preventDefault();
      const href = link.getAttribute('href') || '';
      const vidId = getYoutubeId(href);
      const title = card.querySelector('.video-title, .video-info p')?.textContent?.trim() || 'Video Preview';
      const author = card.querySelector('.video-author')?.textContent?.trim() || 'Creator';

      if (modalTitle) modalTitle.textContent = title;
      if (modalChannel) modalChannel.textContent = author;
      if (modalExternal) modalExternal.href = href;
      if (iframe && vidId) {
        iframe.src = `https://www.youtube.com/embed/${vidId}?autoplay=1`;
      }
      modal?.classList.add('open');
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();
