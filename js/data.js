(function () {
  const products = [
    {
      id: '1',
      sku: 'MIT-NIK-001',
      name: 'Air Max Essential',
      brand: 'NIKE',
      price: 450000,
      category: 'Running',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1200',
      thumbnails: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=1200'
      ],
      description: 'Diseñadas para ofrecer comodidad y estilo, las Air Max Essential cuentan con la icónica amortiguación Air para un soporte superior durante todo el día.',
      colors: ['#e4f126', '#000000', '#ef4343'],
      sizes: [7, 8, 9, 10, 11],
      stock: 12
    },
    {
      id: '2',
      sku: 'MIT-ADI-002',
      name: 'Forum Low Classic',
      brand: 'ADIDAS',
      price: 380000,
      category: 'Lifestyle',
      image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1200',
      thumbnails: [
        'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=1200'
      ],
      description: 'Un clásico atemporal que nunca pasa de moda. Las Forum Low combinan el estilo retro del baloncesto con una comodidad moderna para el uso diario.',
      colors: ['#f4d9e2', '#ffffff', '#111111'],
      sizes: [7, 8, 9, 10, 11],
      stock: 9
    },
    {
      id: '3',
      sku: 'MIT-PUM-003',
      name: 'Nitro Elite Perf',
      brand: 'PUMA',
      price: 490000,
      category: 'Entrenamiento',
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1200',
      thumbnails: [
        'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1200'
      ],
      description: 'Lleva tu rendimiento al siguiente nivel con las Nitro Elite. Tecnología de espuma avanzada para una respuesta explosiva en cada zancada.',
      colors: ['#ffffff', '#111111'],
      sizes: [8, 9, 10, 11, 12],
      stock: 5
    },
    {
      id: '4',
      sku: 'MIT-VAN-004',
      name: 'Old Skool Black',
      brand: 'VANS',
      price: 250000,
      category: 'Lifestyle',
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=1200',
      thumbnails: [
        'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=1200'
      ],
      description: 'El calzado icónico de skate que se convirtió en un básico de la moda urbana. Durabilidad y estilo inconfundible.',
      colors: ['#000000', '#ffffff'],
      sizes: [6, 7, 8, 9, 10],
      stock: 20
    },
    {
      id: '5',
      sku: 'MIT-NWB-005',
      name: '574 Heritage Edition',
      brand: 'NEW BALANCE',
      price: 410000,
      category: 'Lifestyle',
      image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=1200',
      thumbnails: [
        'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=1200'
      ],
      description: 'La silueta más emblemática de New Balance. Versatilidad, confort y un diseño que trasciende las tendencias.',
      colors: ['#4a5d23', '#000000', '#808080'],
      sizes: [7, 8, 9, 10, 11],
      stock: 12
    },
    {
      id: '6',
      sku: 'MIT-NIK-006',
      name: 'Nike Zoom Freak 4 "Volt"',
      brand: 'NIKE',
      price: 580000,
      category: 'Básquetbol',
      image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1200',
      thumbnails: [
        'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=1200'
      ],
      description: 'Domina la cancha con el estilo electrizante de las Zoom Freak 4. Diseñadas para cambios de dirección rápidos y una amortiguación reactiva, estas zapatillas combinan malla técnica transpirable con soporte lateral.',
      colors: ['#e4f126', '#000000', '#ef4343'],
      sizes: [7, 8, 9, 10, 11],
      stock: 12
    }
  ];

  function formatPrice(value) {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value);
  }

  function getCart() {
    try {
      const raw = localStorage.getItem('mitienda-cart');
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem('mitienda-cart', JSON.stringify(cart));
  }

  function findProduct(id) {
    return products.find((item) => item.id === id) || null;
  }

  function addToCart(productId, quantity, size, color) {
    const product = findProduct(productId);
    if (!product) return;

    const cart = getCart();
    const existing = cart.find((item) => item.id === productId && item.size === size && item.color === color);

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
        size,
        color,
        quantity
      });
    }

    saveCart(cart);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.quantity, 0);
  }

  function searchProducts(query) {
    const term = String(query || '').trim().toLowerCase();
    if (!term) return [];

    return products.filter((item) => {
      return item.name.toLowerCase().includes(term)
        || item.brand.toLowerCase().includes(term)
        || item.sku.toLowerCase().includes(term);
    });
  }

  window.MiTiendaData = {
    products,
    formatPrice,
    getCart,
    saveCart,
    findProduct,
    addToCart,
    getCartCount,
    searchProducts
  };
})();
