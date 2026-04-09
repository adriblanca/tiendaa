(function () {
  const data = window.MiTiendaData;
  if (!data) return;

  const profileForm = document.getElementById('profile-form');
  const profileName = document.getElementById('profile-name');
  const profileEmail = document.getElementById('profile-email');
  const profilePhone = document.getElementById('profile-phone');

  const addressForm = document.getElementById('address-form');
  const addressName = document.getElementById('address-name');
  const addressLine = document.getElementById('address-line');
  const addressCity = document.getElementById('address-city');
  const addressList = document.getElementById('address-list');

  const orderList = document.getElementById('order-list');
  const trackingSelect = document.getElementById('tracking-select');
  const trackingDetail = document.getElementById('tracking-detail');
  const cartCount = document.getElementById('cart-count');

  function getProfile() {
    try {
      const raw = localStorage.getItem('mitienda-profile');
      return raw ? JSON.parse(raw) : {
        name: 'Cliente MiTienda',
        email: 'cliente@correo.com',
        phone: '+57 300 000 0000'
      };
    } catch (error) {
      return {
        name: 'Cliente MiTienda',
        email: 'cliente@correo.com',
        phone: '+57 300 000 0000'
      };
    }
  }

  function saveProfile(profile) {
    localStorage.setItem('mitienda-profile', JSON.stringify(profile));
  }

  function getAddresses() {
    try {
      const raw = localStorage.getItem('mitienda-addresses');
      return raw ? JSON.parse(raw) : [
        { name: 'Casa', line: 'Calle 10 #22-11', city: 'Neiva' }
      ];
    } catch (error) {
      return [{ name: 'Casa', line: 'Calle 10 #22-11', city: 'Neiva' }];
    }
  }

  function saveAddresses(addresses) {
    localStorage.setItem('mitienda-addresses', JSON.stringify(addresses));
  }

  function getOrders() {
    return [
      {
        id: 'MT-2045',
        date: '2026-04-02',
        status: 'entregado',
        total: 980000,
        tracking: 'Entregado en portería el 04/04 a las 4:35 PM.'
      },
      {
        id: 'MT-2088',
        date: '2026-04-04',
        status: 'en-camino',
        total: 450000,
        tracking: 'Tu pedido va en camino. Llegada estimada: mañana entre 2:00 PM y 6:00 PM.'
      },
      {
        id: 'MT-2110',
        date: '2026-04-06',
        status: 'procesando',
        total: 250000,
        tracking: 'Pago confirmado. Estamos preparando tu pedido para despacho.'
      }
    ];
  }

  function statusLabel(status) {
    if (status === 'entregado') return 'ENTREGADO';
    if (status === 'en-camino') return 'EN CAMINO';
    return 'PROCESANDO';
  }

  function renderCartCount() {
    cartCount.textContent = String(data.getCartCount());
  }

  function renderProfile() {
    const profile = getProfile();
    profileName.value = profile.name;
    profileEmail.value = profile.email;
    profilePhone.value = profile.phone;
  }

  function renderAddresses() {
    const addresses = getAddresses();
    addressList.innerHTML = addresses.map(function (address, index) {
      return '<article class="address-item">'
        + '<strong>' + address.name + '</strong><br>'
        + address.line + '<br>'
        + address.city + '<br>'
        + '<button class="btn-line" type="button" data-remove-address="' + index + '" style="margin-top:8px;">ELIMINAR</button>'
        + '</article>';
    }).join('');
  }

  function renderOrders() {
    const orders = getOrders();

    orderList.innerHTML = orders.map(function (order) {
      return '<article class="order-item">'
        + '<header><strong>' + order.id + '</strong><span class="status-pill status-' + order.status + '">' + statusLabel(order.status) + '</span></header>'
        + '<p>Fecha: ' + order.date + '</p>'
        + '<p>Total: ' + data.formatPrice(order.total) + '</p>'
        + '</article>';
    }).join('');

    trackingSelect.innerHTML = orders.map(function (order) {
      return '<option value="' + order.id + '">' + order.id + ' - ' + statusLabel(order.status) + '</option>';
    }).join('');

    renderTrackingDetail(orders[0].id);
  }

  function renderTrackingDetail(orderId) {
    const order = getOrders().find(function (item) { return item.id === orderId; });
    if (!order) return;

    trackingDetail.innerHTML = '<h3 style="margin-top:0;">Pedido ' + order.id + '</h3>'
      + '<p><strong>Estado:</strong> ' + statusLabel(order.status) + '</p>'
      + '<p>' + order.tracking + '</p>';
  }

  profileForm.addEventListener('submit', function (event) {
    event.preventDefault();
    saveProfile({
      name: profileName.value.trim(),
      email: profileEmail.value.trim(),
      phone: profilePhone.value.trim()
    });
    alert('Perfil actualizado correctamente');
  });

  addressForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const addresses = getAddresses();

    addresses.push({
      name: addressName.value.trim(),
      line: addressLine.value.trim(),
      city: addressCity.value.trim()
    });

    saveAddresses(addresses);
    addressForm.reset();
    renderAddresses();
  });

  addressList.addEventListener('click', function (event) {
    const button = event.target.closest('[data-remove-address]');
    if (!button) return;

    const index = Number(button.dataset.removeAddress);
    const addresses = getAddresses();
    addresses.splice(index, 1);
    saveAddresses(addresses);
    renderAddresses();
  });

  trackingSelect.addEventListener('change', function () {
    renderTrackingDetail(trackingSelect.value);
  });

  renderCartCount();
  renderProfile();
  renderAddresses();
  renderOrders();
})();
