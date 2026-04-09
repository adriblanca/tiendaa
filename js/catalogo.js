(function () {
  const data = window.MiTiendaData;
  if (!data) return;

  const categoryFilters = document.getElementById('category-filters');
  const brandFilters = document.getElementById('brand-filters');
  const sizeFilters = document.getElementById('size-filters');
  const colorFilters = document.getElementById('color-filters');
  const priceRange = document.getElementById('price-range');
  const priceLabel = document.getElementById('price-label');
  const grid = document.getElementById('product-grid');
  const searchInput = document.getElementById('search-input');
  const suggestions = document.getElementById('search-suggestions');
  const resultsCount = document.getElementById('results-count');
  const clearFilters = document.getElementById('clear-filters');
  const sortSelect = document.getElementById('sort-select');
  const cardTemplate = document.getElementById('card-template');
  const cartCount = document.getElementById('cart-count');
  const homeFeatured = document.getElementById('home-featured-grid');
  const homeCategories = document.getElementById('home-category-grid');

  const categories = ['Todos los Tenis', 'Running', 'Lifestyle', 'Entrenamiento', 'Básquetbol'];
  const brands = ['NIKE', 'ADIDAS', 'PUMA', 'NEW BALANCE', 'VANS'];

  const allSizes = Array.from(new Set(data.products.flatMap(function (item) {
    return item.sizes;
  }))).sort(function (a, b) {
    return a - b;
  });

  const allColors = Array.from(new Set(data.products.flatMap(function (item) {
    return item.colors;
  })));

  const state = {
    category: 'Todos los Tenis',
    query: '',
    maxPrice: 1000000,
    selectedBrands: [],
    selectedSizes: [],
    selectedColors: [],
    sortBy: 'relevance'
  };

  function refreshCartCount() {
    cartCount.textContent = String(data.getCartCount());
  }

  function renderCategoryFilters() {
    categoryFilters.innerHTML = categories.map(function (name) {
      const active = state.category === name ? 'active' : '';
      return '<button class="' + active + '" data-category="' + name + '" type="button">' + name + '</button>';
    }).join('');
  }

  function renderBrandFilters() {
    brandFilters.innerHTML = brands.map(function (name) {
      const checked = state.selectedBrands.includes(name) ? 'checked' : '';
      return '<label class="check-row"><input data-brand="' + name + '" type="checkbox" ' + checked + '> ' + name + '</label>';
    }).join('');
  }

  function renderSizeFilters() {
    sizeFilters.innerHTML = allSizes.map(function (size) {
      const active = state.selectedSizes.includes(size) ? 'active' : '';
      return '<button class="size-pill ' + active + '" data-size="' + size + '" type="button">' + size + '</button>';
    }).join('');
  }

  function renderColorFilters() {
    colorFilters.innerHTML = allColors.map(function (color) {
      const active = state.selectedColors.includes(color) ? 'active' : '';
      return '<button class="color-pill ' + active + '" data-color="' + color + '" type="button" style="background:' + color + '" aria-label="Color"></button>';
    }).join('');
  }

  function normalize(text) {
    return String(text || '').toLowerCase().trim();
  }

  function getFiltered() {
    const q = normalize(state.query);
    const filtered = data.products.filter(function (item) {
      const matchCategory = state.category === 'Todos los Tenis' || item.category === state.category;
      const matchBrand = state.selectedBrands.length === 0 || state.selectedBrands.includes(item.brand);
      const matchPrice = item.price <= state.maxPrice;
      const matchSize = state.selectedSizes.length === 0 || state.selectedSizes.some(function (size) {
        return item.sizes.includes(size);
      });
      const matchColor = state.selectedColors.length === 0 || state.selectedColors.some(function (color) {
        return item.colors.includes(color);
      });
      const matchSearch = q.length === 0
        || normalize(item.name).includes(q)
        || normalize(item.brand).includes(q)
        || normalize(item.sku).includes(q);

      return matchCategory && matchBrand && matchPrice && matchSize && matchColor && matchSearch;
    });

    if (state.sortBy === 'price-desc') {
      filtered.sort(function (a, b) { return b.price - a.price; });
    } else if (state.sortBy === 'price-asc') {
      filtered.sort(function (a, b) { return a.price - b.price; });
    } else if (state.sortBy === 'name-asc') {
      filtered.sort(function (a, b) { return a.name.localeCompare(b.name); });
    }

    return filtered;
  }

  function fillCard(node, item, showButton) {
    const link = node.querySelector('.card-image-link');
    const image = node.querySelector('.card-image');
    const brand = node.querySelector('.card-brand');
    const title = node.querySelector('.card-title');
    const price = node.querySelector('.card-price');
    const btn = node.querySelector('.card-btn');

    link.href = 'producto.html?id=' + item.id;
    image.src = item.image;
    image.alt = item.name;
    brand.textContent = item.brand;
    title.textContent = item.name;
    price.textContent = data.formatPrice(item.price);

    if (btn) {
      if (!showButton) {
        btn.style.display = 'none';
      } else {
        btn.style.display = '';
        btn.addEventListener('click', function () {
          data.addToCart(item.id, 1, item.sizes[0], item.colors[0]);
          refreshCartCount();
        });
      }
    }
  }

  function renderProducts() {
    const list = getFiltered();
    resultsCount.textContent = String(list.length);
    grid.innerHTML = '';

    list.forEach(function (item) {
      const node = cardTemplate.content.firstElementChild.cloneNode(true);
      fillCard(node, item, true);
      grid.appendChild(node);
    });
  }

  function renderHomeFeatured() {
    if (!homeFeatured) return;
    const featured = data.products.slice(0, 4);
    homeFeatured.innerHTML = '';

    featured.forEach(function (item) {
      const node = cardTemplate.content.firstElementChild.cloneNode(true);
      fillCard(node, item, false);
      homeFeatured.appendChild(node);
    });
  }

  function renderHomeCategories() {
    if (!homeCategories) return;

    const categoryImages = {
      Running: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&q=80&w=900',
      Lifestyle: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=900',
      Entrenamiento: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=900',
      'Básquetbol': 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&q=80&w=900'
    };

    homeCategories.innerHTML = categories.slice(1).map(function (category) {
      return '<button class="home-category" data-category="' + category + '" type="button">'
        + '<img src="' + categoryImages[category] + '" alt="' + category + '">'
        + '<span>' + category + '</span>'
        + '</button>';
    }).join('');
  }

  function renderSuggestions() {
    if (!suggestions) return;
    const items = data.searchProducts(state.query).slice(0, 6);

    if (!state.query.trim() || items.length === 0) {
      suggestions.innerHTML = '';
      suggestions.classList.remove('open');
      return;
    }

    suggestions.innerHTML = items.map(function (item) {
      return '<a href="producto.html?id=' + item.id + '">'
        + '<span>' + item.name + '</span>'
        + '<small>' + item.sku + '</small>'
        + '</a>';
    }).join('');

    suggestions.classList.add('open');
  }

  function resetFiltersState() {
    state.category = 'Todos los Tenis';
    state.selectedBrands = [];
    state.selectedSizes = [];
    state.selectedColors = [];
    state.maxPrice = 1000000;
    state.query = '';
    state.sortBy = 'relevance';
  }

  function bindEvents() {
    categoryFilters.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-category]');
      if (!btn) return;
      state.category = btn.dataset.category;
      renderCategoryFilters();
      renderProducts();
    });

    brandFilters.addEventListener('change', function (event) {
      const input = event.target.closest('[data-brand]');
      if (!input) return;

      if (input.checked) {
        state.selectedBrands.push(input.dataset.brand);
      } else {
        state.selectedBrands = state.selectedBrands.filter(function (name) {
          return name !== input.dataset.brand;
        });
      }

      renderProducts();
    });

    sizeFilters.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-size]');
      if (!btn) return;
      const size = Number(btn.dataset.size);

      if (state.selectedSizes.includes(size)) {
        state.selectedSizes = state.selectedSizes.filter(function (item) { return item !== size; });
      } else {
        state.selectedSizes.push(size);
      }

      renderSizeFilters();
      renderProducts();
    });

    colorFilters.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-color]');
      if (!btn) return;
      const color = btn.dataset.color;

      if (state.selectedColors.includes(color)) {
        state.selectedColors = state.selectedColors.filter(function (item) { return item !== color; });
      } else {
        state.selectedColors.push(color);
      }

      renderColorFilters();
      renderProducts();
    });

    priceRange.addEventListener('input', function () {
      state.maxPrice = Number(priceRange.value);
      priceLabel.textContent = data.formatPrice(state.maxPrice);
      renderProducts();
    });

    sortSelect.addEventListener('change', function () {
      state.sortBy = sortSelect.value;
      renderProducts();
    });

    searchInput.addEventListener('input', function () {
      state.query = searchInput.value;
      renderProducts();
      renderSuggestions();
    });

    searchInput.addEventListener('blur', function () {
      setTimeout(function () {
        suggestions.classList.remove('open');
      }, 120);
    });

    searchInput.addEventListener('focus', function () {
      renderSuggestions();
    });

    clearFilters.addEventListener('click', function () {
      resetFiltersState();
      searchInput.value = '';
      priceRange.value = '1000000';
      sortSelect.value = 'relevance';
      priceLabel.textContent = data.formatPrice(1000000);
      renderCategoryFilters();
      renderBrandFilters();
      renderSizeFilters();
      renderColorFilters();
      renderProducts();
      renderSuggestions();
    });

    if (homeCategories) {
      homeCategories.addEventListener('click', function (event) {
        const btn = event.target.closest('[data-category]');
        if (!btn) return;

        state.category = btn.dataset.category;
        renderCategoryFilters();
        renderProducts();
        window.location.hash = '#catalogo-productos';
      });
    }
  }

  function init() {
    resetFiltersState();

    const urlCategory = new URLSearchParams(window.location.search).get('cat');
    if (urlCategory && categories.includes(urlCategory)) {
      state.category = urlCategory;
    }

    priceLabel.textContent = data.formatPrice(state.maxPrice);
    renderCategoryFilters();
    renderBrandFilters();
    renderSizeFilters();
    renderColorFilters();
    renderProducts();
    renderHomeFeatured();
    renderHomeCategories();
    renderSuggestions();
    refreshCartCount();
    bindEvents();
  }

  init();
})();
