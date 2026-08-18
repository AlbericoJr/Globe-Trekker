document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Header: sombra ao rolar + barra de progresso ---------- */
  const header = document.getElementById('header');
  const progressBar = document.getElementById('progressBar');
  const scrollTopBtn = document.getElementById('scrollTop');

  function onScroll(){
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 12);
    scrollTopBtn.classList.toggle('show', scrollY > 500);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Menu mobile (hamburguer) ---------- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mainNav.classList.toggle('open');
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mainNav.classList.remove('open');
    });
  });

  /* ---------- Revelar elementos ao rolar (Intersection Observer) ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealItems.forEach(item => revealObserver.observe(item));

  /* ---------- Abas de destinos (Popular / EUA / Europa...) ---------- */
  const destTabs = document.querySelectorAll('.tab[data-tab]');
  const destCards = document.querySelectorAll('.dest-card[data-tab]');
  const destGrid = document.getElementById('destGrid');

  function filterDestinations(tabKey){
    if (!destGrid) return;
    destGrid.classList.add('dest-grid--swap');
    destCards.forEach(card => {
      if (card.dataset.tab === tabKey) {
        card.hidden = false;
        card.style.animation = 'none';
        // força reflow para reiniciar a animação de entrada dos cartões
        void card.offsetWidth;
        card.style.animation = '';
      } else {
        card.hidden = true;
      }
    });
  }

  destTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      destTabs.forEach(t => t.classList.remove('tab--active'));
      tab.classList.add('tab--active');
      filterDestinations(tab.dataset.tab);
    });
  });

  /* ---------- Botão "Mais" (revela regiões extras: América do Sul, Caribe) ---------- */
  const tabMore = document.getElementById('tabMore');
  const destTabsWrap = document.getElementById('destTabs');
  if (tabMore && destTabsWrap) {
    tabMore.addEventListener('click', () => {
      destTabsWrap.classList.toggle('tabs--expanded');
    });
  }

  /* ---------- Abas do Blog (Todos / Comida e Bebida / Compras / Hotéis / Orçamento) ---------- */
  const catTabs = document.querySelectorAll('.cat-tab[data-category]');
  const blogCards = document.querySelectorAll('.article-card[data-category]');
  const blogEmpty = document.getElementById('blogEmpty');

  function filterBlog(category){
    let visibleCount = 0;
    blogCards.forEach(card => {
      const match = category === 'todos' || card.dataset.category === category;
      card.hidden = !match;
      if (match) {
        visibleCount++;
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = '';
      }
    });
    if (blogEmpty) blogEmpty.hidden = visibleCount > 0;
  }

  catTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      catTabs.forEach(t => t.classList.remove('tab--active'));
      tab.classList.add('tab--active');
      filterBlog(tab.dataset.category);
    });
  });

  /* ---------- Curtir destinos (coração) ---------- */
  document.querySelectorAll('.dest-card__like').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const icon = btn.querySelector('i');
      const liked = btn.classList.toggle('liked');
      icon.classList.toggle('fa-regular', !liked);
      icon.classList.toggle('fa-solid', liked);
      btn.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }],
        { duration: 400, easing: 'ease-out' }
      );
    });
  });

  /* ---------- Abas da Loja (Todos / Malas / Acessórios / Eletrônicos / Guias) ---------- */
  const shopTabs = document.querySelectorAll('.shop-tab[data-shopcat]');
  const shopCards = document.querySelectorAll('.product-card[data-category]');
  const shopEmpty = document.getElementById('shopEmpty');

  function filterShop(category){
    let visibleCount = 0;
    shopCards.forEach(card => {
      const match = category === 'todos' || card.dataset.category === category;
      card.hidden = !match;
      if (match) {
        visibleCount++;
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = '';
      }
    });
    if (shopEmpty) shopEmpty.hidden = visibleCount > 0;
  }

  shopTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      shopTabs.forEach(t => t.classList.remove('tab--active'));
      tab.classList.add('tab--active');
      filterShop(tab.dataset.shopcat);
    });
  });

  /* ---------- Favoritar produto (coração) ---------- */
  document.querySelectorAll('.product-card__wish').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const icon = btn.querySelector('i');
      const liked = btn.classList.toggle('liked');
      icon.classList.toggle('fa-regular', !liked);
      icon.classList.toggle('fa-solid', liked);
      btn.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }],
        { duration: 400, easing: 'ease-out' }
      );
    });
  });

  /* ---------- Carrinho de compras (contador flutuante) ---------- */
  const cartCount = document.getElementById('cartCount');
  let cartTotal = 0;

  document.querySelectorAll('.product-card__add').forEach(btn => {
    btn.addEventListener('click', () => {
      cartTotal++;
      if (cartCount) cartCount.textContent = cartTotal;
      const icon = btn.querySelector('i');
      icon.classList.remove('fa-plus');
      icon.classList.add('fa-check');
      btn.classList.add('added');
      btn.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }],
        { duration: 350, easing: 'ease-out' }
      );
      setTimeout(() => {
        icon.classList.remove('fa-check');
        icon.classList.add('fa-plus');
        btn.classList.remove('added');
      }, 1200);
    });
  });

  const cartFab = document.getElementById('cartFab');
  if (cartFab) {
    cartFab.addEventListener('click', (e) => {
      e.preventDefault();
      cartFab.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(0.88)' }, { transform: 'scale(1)' }],
        { duration: 250, easing: 'ease-out' }
      );
    });
  }

  /* ---------- Botão "Ver detalhes" dos planos de viagem ---------- */
  document.querySelectorAll('.plan-card').forEach(card => {
    const detailBtn = card.querySelector('.plan-card__footer .btn');
    const planForm = document.getElementById('planForm');
    if (detailBtn && planForm) {
      detailBtn.addEventListener('click', () => {
        const title = card.querySelector('h3')?.textContent.trim() || '';
        const input = planForm.querySelector('input');
        if (input) input.value = title;
        planForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (input) input.focus();
      });
    }
  });

  /* ---------- Carrossel simples dos pontinhos em destaques ---------- */
  const dots = document.querySelectorAll('.highlight-media__dots .dot');
  if (dots.length) {
    let dotIndex = 0;
    setInterval(() => {
      dots[dotIndex].classList.remove('dot--active');
      dotIndex = (dotIndex + 1) % dots.length;
      dots[dotIndex].classList.add('dot--active');
    }, 3000);
  }

  /* ---------- Formulários com confirmação (newsletter, orçamento etc.) ---------- */
  document.querySelectorAll('form[data-toast]').forEach(form => {
    const toast = document.getElementById(form.dataset.toast);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (toast) toast.classList.add('show');
      form.reset();
      if (toast) setTimeout(() => toast.classList.remove('show'), 4000);
    });
  });

  /* ---------- Rolagem suave para links internos ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- Botão "Assistir vídeo" ---------- */
  const playBtn = document.querySelector('.play-btn');
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      playBtn.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(0.85)' }, { transform: 'scale(1)' }],
        { duration: 300, easing: 'ease-out' }
      );
    });
  }
});