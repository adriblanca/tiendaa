(function () {
  const data = window.MiTiendaData;
  if (!data) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id') || '6';
  const product = data.findProduct(productId) || data.products[0];

  const mainImage = document.getElementById('main-image');
  const thumbs = document.getElementById('thumbs');
  const detailBrand = document.getElementById('detail-brand');
  const detailName = document.getElementById('detail-name');
  const detailPrice = document.getElementById('detail-price');
  const detailStock = document.getElementById('detail-stock');
  const detailDescription = document.getElementById('detail-description');
  const detailColors = document.getElementById('detail-colors');
  const detailSizes = document.getElementById('detail-sizes');
  const qtyValue = document.getElementById('qty-value');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const addMain = document.getElementById('add-main');
  const relatedGrid = document.getElementById('related-grid');
  const relatedTemplate = document.getElementById('related-card-template');
  const cartCount = document.getElementById('cart-count');

  let currentQty = 1;
  let selectedSize = product.sizes[0];
  let selectedColor = product.colors[0];

  function refreshCartCount() {
    cartCount.textContent = String(data.getCartCount());
  }

  function setMainImage(url) {
    mainImage.src = url;
    mainImage.alt = product.name;
  }

  function renderThumbs() {
    thumbs.innerHTML = '';
    product.thumbnails.forEach(function (url) {
      const btn = document.createElement('button');
      const img = document.createElement('img');
      img.src = url;
      img.alt = product.name;
      btn.appendChild(img);
      btn.addEventListener('click', function () {
        setMainImage(url);
      });
      thumbs.appendChild(btn);
    });
  }

  function renderColors() {
    detailColors.innerHTML = '';
    product.colors.forEach(function (color) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'color-dot';
      dot.style.background = color;
      dot.addEventListener('click', function () {
        selectedColor = color;
      });
      detailColors.appendChild(dot);
    });
  }

  function renderSizes() {
    detailSizes.innerHTML = '';
    product.sizes.forEach(function (size, index) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = String(size);
      if (index === 0) btn.classList.add('active');
      btn.addEventListener('click', function () {
        selectedSize = size;
        detailSizes.querySelectorAll('button').forEach(function (node) {
          node.classList.remove('active');
        });
        btn.classList.add('active');
      });
      detailSizes.appendChild(btn);
    });
  }

  function renderProduct() {
    detailBrand.textContent = product.brand;
    detailName.textContent = product.name;
    detailPrice.textContent = data.formatPrice(product.price);
    detailStock.textContent = '● ' + product.stock + ' unidades en stock';
    detailDescription.textContent = product.description;
    setMainImage(product.thumbnails[0]);
    renderThumbs();
    renderColors();
    renderSizes();
  }

  function renderRelated() {
    const list = data.products.filter(function (item) {
      return item.id !== product.id;
    }).slice(0, 3);

    relatedGrid.innerHTML = '';
    list.forEach(function (item) {
      const node = relatedTemplate.content.firstElementChild.cloneNode(true);
      const link = node.querySelector('.card-image-link');
      const image = node.querySelector('.card-image');
      const brand = node.querySelector('.card-brand');
      const title = node.querySelector('.card-title');
      const price = node.querySelector('.card-price');

      link.href = 'producto.html?id=' + item.id;
      image.src = item.image;
      image.alt = item.name;
      brand.textContent = item.brand;
      title.textContent = item.name;
      price.textContent = data.formatPrice(item.price);
      relatedGrid.appendChild(node);
    });
  }

  qtyMinus.addEventListener('click', function () {
    currentQty = Math.max(1, currentQty - 1);
    qtyValue.textContent = String(currentQty);
  });

  qtyPlus.addEventListener('click', function () {
    currentQty += 1;
    qtyValue.textContent = String(currentQty);
  });

  addMain.addEventListener('click', function () {
    data.addToCart(product.id, currentQty, selectedSize, selectedColor);
    refreshCartCount();
  });

  renderProduct();
  renderRelated();
  refreshCartCount();
})();
