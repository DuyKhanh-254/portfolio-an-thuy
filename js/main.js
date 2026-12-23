(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* hộ chiếu */
  const passport = $('#passport'), openBtn = $('#openPass'), data = $('.data');
  data.inert = true;
  function flip(open) {
    passport.classList.toggle('open', open);
    data.inert = !open;
    openBtn.setAttribute('aria-expanded', open);
    openBtn.textContent = open ? 'Gập hộ chiếu' : 'Mở hộ chiếu';
    if (open && innerWidth <= 860) passport.scrollIntoView({ block: 'center' });
  }
  openBtn.addEventListener('click', () => flip(!passport.classList.contains('open')));
  $('#booklet').addEventListener('click', () => flip(true));

  /* mục đang xem, máy bay */
  const links = $$('.top span a');
  const spy = () => {
    let on = '';
    links.forEach((a) => { if ($(a.hash).getBoundingClientRect().top < innerHeight * 0.45) on = a.hash; });
    links.forEach((a) => (a.hash === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  addEventListener('scroll', spy, { passive: true });
  spy();
  new IntersectionObserver((list, o) => { if (list[0].isIntersecting) { $('#du-an').classList.add('go'); o.disconnect(); } }, { threshold: 0.15 }).observe($('#du-an'));

  /* sáu chuyến bay */
  const passes = $$('.pass'), visa = $('#visa'), body = $('#vBody');
  let cur = 1;
  function openVisa(n) {
    cur = n;
    body.replaceChildren($(`#v${n}`).content.cloneNode(true));
    if (!visa.open) visa.showModal();
    visa.scrollTop = 0;
    const p = passes[n - 1];
    if (!p.classList.contains('seen')) {
      p.classList.add('seen', 'thunk');
      $('#count').textContent = `Đã đóng dấu ${$$('.pass.seen').length} / 6`;
    }
  }
  passes.forEach((p) => p.addEventListener('click', () => openVisa(+p.dataset.n)));
  $('#vPrev').addEventListener('click', () => openVisa(((cur + 4) % 6) + 1));
  $('#vNext').addEventListener('click', () => openVisa((cur % 6) + 1));

  /* ảnh lớn và đọc báo cáo */
  const lb = $('#lb'), pv = $('#pv'), box = $('#pvPages');
  let zoom = 1;
  const setZoom = (z) => { zoom = Math.min(2, Math.max(0.6, z)); box.style.setProperty('--z', zoom); };
  document.addEventListener('click', (e) => {
    const z = e.target.closest('[data-zoom]'), r = e.target.closest('[data-read]');
    if (z) { $('#lbImg').src = z.dataset.zoom; $('#lbImg').alt = z.dataset.cap; $('#lbCap').textContent = z.dataset.cap; lb.showModal(); }
    if (r) {
      const n = r.dataset.read;
      $('#pvTitle').textContent = `Báo cáo Bài ${n}`;
      $('#pvDl').href = `assets/pdf/bai-${n}.pdf`;
      $('#pvDl').setAttribute('download', `KieuAnThuy_25032224_Bai${n}.pdf`);
      box.innerHTML = window.PAGES[n].map(([w, h], i) => `<img src="assets/pages/b${n}-${i + 1}.webp" width="${w}" height="${h}" alt="Trang ${i + 1}" loading="lazy">`).join('');
      setZoom(1); pv.showModal(); box.scrollTop = 0;
    }
    const d = e.target.closest('[data-close]') ? e.target.closest('dialog') : e.target.matches('dialog') ? e.target : null;
    if (d) d.close();
  });
  $('#pvIn').addEventListener('click', () => setZoom(zoom + 0.2));
  $('#pvOut').addEventListener('click', () => setZoom(zoom - 0.2));
})();
