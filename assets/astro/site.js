(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  const t = (pt, en) => (document.documentElement.lang.startsWith('pt') ? pt : en);
  const modal = $('#modal'),
    panel = $('#dialog-content');
  const copy = (id) => document.getElementById(id).content.cloneNode(true);
  function popup(content, cls = '') {
    modal.className = cls;
    panel.replaceChildren(content);
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    $('.close').focus({ preventScroll: true });
  }
  modal.addEventListener('close', () => {
    if (!modal.open) panel.replaceChildren();
  });
  function contact() {
    popup(copy('contact'), 'contactbox');
    const a = Math.floor(Math.random() * 8) + 2,
      b = Math.floor(Math.random() * 8) + 1;
    $('.sum label').textContent = a + ' + ' + b + ' =';
    const input = $('#solution');
    input.focus();
    $('#verify').onsubmit = (e) => {
      e.preventDefault();
      if (input.value.trim() !== String(a + b)) {
        $('#feedback').textContent = t('Confira a soma e tente novamente.', 'Check the sum and try again.');
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        input.select();
        return;
      }
      const address = String.fromCharCode(
        ...[71, 75, 93, 86, 86, 77, 34, 37, 44, 32, 35, 53, 15, 21, 43, 5, 19, 29, 81, 230, 251].map(
          (v, i) => v ^ (37 + i * 5),
        ),
      );
      const link = document.createElement('a');
      link.href = 'mailto:' + address;
      link.textContent = address;
      link.className = 'mailresult';
      $('#verify').replaceWith(link);
      link.focus();
    };
  }
  const menu = $('.burger');
  function toggleNav(open) {
    $('#nav').classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  function theme() {
    const mode = $('.mode'),
      dark = document.documentElement.dataset.dark === '1';
    mode.title = dark ? t('Modo claro', 'Light mode') : t('Modo escuro', 'Dark mode');
    mode.setAttribute('aria-label', mode.title);
  }
  theme();
  const slides = all('template.slide');
  let current = 0;
  function changeScene(step) {
    current = (current + step + slides.length) % slides.length;
    const parts = slides[current].content.cloneNode(true);
    $('.scene').replaceWith(parts.firstElementChild);
    $('.sceneinfo').replaceChildren(parts);
    $('.controls span').textContent =
      String(current + 1).padStart(2, '0') + '  /  ' + String(slides.length).padStart(2, '0');
  }
  function filterMembers(id) {
    for (const button of all('.tabs button'))
      button.classList.toggle('active', button.dataset.do === 'cat' + id);
    for (const card of all('.members .member')) card.hidden = id !== '0' && card.dataset.level !== id;
  }
  const search = $('#search'),
    year = $('#year');
  function filterPapers() {
    const plain = (s) =>
      s
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
    const q = plain(search.value);
    let count = 0;
    for (const item of all('.paper')) {
      const meta = item.querySelector('.mono').textContent.trim();
      item.hidden =
        (year.value !== 'all' && year.value !== meta) ||
        !plain(item.textContent + ' ' + item.querySelector('a').href).includes(q);
      if (!item.hidden) count++;
    }
    $('#noresults').hidden = count !== 0;
  }
  if (search) {
    search.addEventListener('input', filterPapers);
    year.addEventListener('change', filterPapers);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#nav').classList.contains('open')) {
      toggleNav(false);
      menu.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (e.target === modal) {
      const r = modal.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        modal.close();
      return;
    }
    const el = e.target.closest('button[data-do]');
    if (!el) return;
    const k = el.dataset.do;
    if (k === 'menu') return toggleNav(!$('#nav').classList.contains('open'));
    if (k === 'close') return modal.close();
    if (k === 'contact') return contact();
    if (k === 'mode') {
      const next = document.documentElement.dataset.dark === '1' ? '0' : '1';
      document.documentElement.dataset.dark = next;
      theme();
      try {
        localStorage.setItem('astro-theme', next);
      } catch {}
      return;
    }
    if (k === 'top') return window.scrollTo(0, 0);
    if (k === 'join' || k === 'collabs') return $('#' + k).scrollIntoView();
    if (k === 'clear') {
      year.value = 'all';
      search.value = '';
      filterPapers();
      search.focus();
      return;
    }
    if (k === 'next' || k === 'prev') return changeScene(k === 'next' ? 1 : -1);
    if (k.startsWith('cat')) return filterMembers(k.slice(3));
    if (k === 'bio' || k.startsWith('topic')) return popup(copy(k));
    if (el.classList.contains('photo')) {
      const figure = el.closest('figure').cloneNode(true),
        button = figure.querySelector('button');
      button.replaceWith(button.querySelector('img'));
      popup(figure, k.startsWith('enlarge-') ? 'lightbox news-lightbox' : 'lightbox');
    }
  });
  const map = $('.visitmap');
  if (map) {
    const failed = () => {
      map.hidden = true;
      $('.mapError').hidden = false;
    };
    map.addEventListener('error', failed);
    if (map.complete && !map.naturalWidth) failed();
  }
  window.addEventListener('pageshow', () => {
    toggleNav(false);
    if (search) filterPapers();
    try {
      const saved = localStorage.getItem('astro-theme');
      if (saved === '1' || saved === '0') {
        document.documentElement.dataset.dark = saved;
        theme();
      }
    } catch {}
  });
})();
