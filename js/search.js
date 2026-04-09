(function () {
  const data = window.MiTiendaData;
  const input = document.getElementById('search-input');
  const box = document.getElementById('search-suggestions');

  if (!data || !input || !box) return;

  function render() {
    const query = input.value.trim();
    const items = data.searchProducts(query).slice(0, 6);

    if (!query || items.length === 0) {
      box.innerHTML = '';
      box.classList.remove('open');
      return;
    }

    box.innerHTML = items.map(function (item) {
      return '<a href="producto.html?id=' + item.id + '">'
        + '<span>' + item.name + '</span>'
        + '<small>' + item.sku + '</small>'
        + '</a>';
    }).join('');

    box.classList.add('open');
  }

  input.addEventListener('input', render);

  input.addEventListener('focus', render);

  input.addEventListener('blur', function () {
    setTimeout(function () {
      box.classList.remove('open');
    }, 120);
  });

  input.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter') return;

    const match = data.searchProducts(input.value.trim())[0];
    if (match) {
      window.location.href = 'producto.html?id=' + match.id;
    }
  });
})();
