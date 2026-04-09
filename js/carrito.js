(function () {
  const data = window.MiTiendaData;
  if (!data) return;

  const cartTitle = document.getElementById('cart-title');
  const cartList = document.getElementById('cart-list');
  const itemTemplate = document.getElementById('cart-item-template');
  const subtotal = document.getElementById('summary-subtotal');
  const total = document.getElementById('summary-total');
  const checkoutBtn = document.getElementById('checkout-btn');

  function getLineId(item) {
    return item.id + '__' + String(item.size) + '__' + String(item.color);
  }

  function updateSummary(cart) {
    const count = cart.reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);

    const amount = cart.reduce(function (sum, item) {
      return sum + (item.price * item.quantity);
    }, 0);

    cartTitle.textContent = 'Tu Selección (' + count + ' producto' + (count === 1 ? '' : 's') + ')';
    subtotal.textContent = data.formatPrice(amount);
    total.textContent = data.formatPrice(amount);
  }

  function render() {
    const cart = data.getCart();
    cartList.innerHTML = '';

    if (cart.length === 0) {
      cartList.innerHTML = '<p class="cart-empty">Tu carrito está vacío. <a href="catalogo.html">Volver al catálogo</a></p>';
      updateSummary([]);
      return;
    }

    cart.forEach(function (item) {
      const node = itemTemplate.content.firstElementChild.cloneNode(true);
      node.dataset.id = getLineId(item);
      node.querySelector('.cart-img').src = item.image;
      node.querySelector('.cart-img').alt = item.name;
      node.querySelector('.cart-name').textContent = item.name;
      node.querySelector('.cart-size').textContent = item.size;
      node.querySelector('.cart-color').textContent = item.color;
      node.querySelector('.cart-qty').textContent = String(item.quantity);
      node.querySelector('.line-price').textContent = data.formatPrice(item.price * item.quantity);
      cartList.appendChild(node);
    });

    updateSummary(cart);
  }

  function mutateLine(lineId, action) {
    const cart = data.getCart();
    const index = cart.findIndex(function (item) {
      return getLineId(item) === lineId;
    });

    if (index === -1) return;

    if (action === 'plus') {
      cart[index].quantity += 1;
    }

    if (action === 'minus') {
      cart[index].quantity = Math.max(1, cart[index].quantity - 1);
    }

    if (action === 'remove') {
      cart.splice(index, 1);
    }

    data.saveCart(cart);
    render();
  }

  cartList.addEventListener('click', function (event) {
    const button = event.target.closest('[data-act]');
    if (!button) return;
    const row = event.target.closest('.cart-item-row');
    if (!row) return;
    mutateLine(row.dataset.id, button.dataset.act);
  });

  checkoutBtn.addEventListener('click', function () {
    const cart = data.getCart();
    if (cart.length === 0) return;
    data.saveCart([]);
    render();
    alert('Compra finalizada correctamente');
  });

  render();
})();
