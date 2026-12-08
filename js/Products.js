// ---------- 1.(Products page: show / hide cards by category) ----------
const pageCards = document.querySelector('.page-cards');
const pageTabs = document.querySelector('.page-tabs');
if (pageCards && pageTabs) {
    const cardList = [...pageCards.querySelectorAll('.page-card')];
    const tabList = [...pageTabs.querySelectorAll('.page-tab')];
    const emptyText = document.querySelector('.page-empty');
    const wanted = new URLSearchParams(location.search).get('cat');
    let current = tabList.some((tab) => tab.dataset.cat === wanted) ? wanted : 'all';
    let switching = null;

    const showCards = () => {
        cardList.forEach((card) => {
            card.classList.toggle('is-hidden', current !== 'all' && card.dataset.cat !== current);
        });
        if (emptyText) emptyText.hidden = cardList.some((card) => !card.classList.contains('is-hidden'));
    };
    // keeps the height of the "all" view, so the footer does not jump when a category has few or no products
    const keepHeight = () => {
        pageCards.style.minHeight = '';
        cardList.forEach((card) => card.classList.remove('is-hidden'));
        pageCards.style.minHeight = pageCards.offsetHeight + 'px';
        showCards();
    };
    const markTabs = () => {
        tabList.forEach((tab) => tab.classList.toggle('page-tab-active', tab.dataset.cat === current));
    };

    tabList.forEach((tab) => tab.addEventListener('click', () => {
        if (tab.dataset.cat === current) return;
        current = tab.dataset.cat;
        markTabs();
        clearTimeout(switching);
        pageCards.classList.add('is-fading');
        switching = setTimeout(() => {
            showCards();
            requestAnimationFrame(() => pageCards.classList.remove('is-fading'));
        }, 140);
    }));

    markTabs();
    keepHeight();
    window.addEventListener('resize', keepHeight);
}

// ---------- 2.(Product page) ----------
const productBox = document.querySelector('.page-product');
if (productBox) {
    const p = byId(new URLSearchParams(location.search).get('id'));
    if (!p) {
        productBox.style.display = 'none';
        document.querySelector('.page-product-missing').hidden = false;
    } else {
        document.title = tx(p.name) + ' | M3D Studio';
        const productImg = document.querySelector('.page-product-img');
        productImg.src = imgSrc(p);
        productImg.alt = tx(p.name);
        document.querySelector('.page-crumb-current').textContent = tx(p.name);
        document.querySelector('.page-product-category').textContent = tx(p.category);
        document.querySelector('.page-product-title').textContent = tx(p.name);
        document.querySelector('.page-product-text').textContent = tx(p.long);
        if (p.design) {
            document.querySelector('.page-product-design-name').textContent = tx(p.design);
            document.querySelector('.page-product-design').hidden = false;
        }
        document.querySelector('.page-product .page-wish').dataset.id = p.id;

        const zoomBox = document.querySelector('.page-zoom');
        const zoomImg = document.querySelector('.page-zoom-img');
        const closeZoom = () => zoomBox.classList.remove('page-zoom-open');
        productImg.addEventListener('click', () => {
            zoomImg.src = productImg.src;
            zoomImg.alt = productImg.alt;
            zoomBox.classList.add('page-zoom-open');
        });
        zoomBox.addEventListener('click', closeZoom);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeZoom();
        });
    }
}

// ---------- 3.(Language links) ----------
document.querySelectorAll('#lang-selector a').forEach((a) => {
    if (location.search) a.href += location.search;
});

