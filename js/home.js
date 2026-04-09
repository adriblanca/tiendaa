(function () {
  const data = window.MiTiendaData;
  if (!data) return;

  const featuredGrid = document.getElementById('home-featured-grid');
  const categoryGrid = document.getElementById('home-category-grid');
  const cardTemplate = document.getElementById('card-template');
  const cartCount = document.getElementById('cart-count');

  function refreshCartCount() {
    if (cartCount) {
      cartCount.textContent = String(data.getCartCount());
    }
  }

  function fillCard(node, item) {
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
      btn.addEventListener('click', function () {
        data.addToCart(item.id, 1, item.sizes[0], item.colors[0]);
        refreshCartCount();
      });
    }
  }

  function renderFeatured() {
    if (!featuredGrid || !cardTemplate) return;

    featuredGrid.innerHTML = '';
    data.products.slice(0, 4).forEach(function (item) {
      const node = cardTemplate.content.firstElementChild.cloneNode(true);
      fillCard(node, item);
      featuredGrid.appendChild(node);
    });
  }

  function renderCategories() {
    if (!categoryGrid) return;

    const list = [
      { name: 'Running', image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&q=80&w=900' },
      { name: 'Lifestyle', image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=900' },
      { name: 'Entrenamiento', image: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=900' },
      { name: 'Básquetbol', image: 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&q=80&w=900' }
    ];

    categoryGrid.innerHTML = list.map(function (category) {
      return '<a class="home-category" href="catalogo.html?cat=' + encodeURIComponent(category.name) + '">'
        + '<img src="' + category.image + '" alt="' + category.name + '">'
        + '<span>' + category.name + '</span>'
        + '</a>';
    }).join('');
  }

  renderFeatured();
  renderCategories();
  refreshCartCount();
})();
