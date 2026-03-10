/* ============================================
   MARKETPLACE ITVER - Catalogo de Productos
   Filtros, busqueda, renderizado de tarjetas
   ============================================ */

let filtros = {
  busqueda: '',
  categoria: 0, // 0 = todas
  precioMin: 0,
  precioMax: 9999,
  ordenar: 'relevancia',
  soloDisponibles: false,
};

/** Renderizar productos en el grid */
function renderProductos() {
  const grid = document.getElementById('productos-grid');
  const countEl = document.getElementById('productos-count');
  if (!grid) return;

  let productos = [...PRODUCTOS];

  // Filtrar por busqueda
  if (filtros.busqueda) {
    const q = filtros.busqueda.toLowerCase();
    productos = productos.filter(p =>
      p.nombre.toLowerCase().includes(q) ||
      p.descripcion.toLowerCase().includes(q) ||
      p.vendedor.nombre.toLowerCase().includes(q)
    );
  }

  // Filtrar por categoria
  if (filtros.categoria > 0) {
    productos = productos.filter(p => p.categoria === filtros.categoria);
  }

  // Filtrar por precio
  productos = productos.filter(p => p.precio >= filtros.precioMin && p.precio <= filtros.precioMax);

  // Solo disponibles
  if (filtros.soloDisponibles) {
    productos = productos.filter(p => p.disponible && p.stock > 0);
  }

  // Ordenar
  switch (filtros.ordenar) {
    case 'precio-asc':
      productos.sort((a, b) => a.precio - b.precio);
      break;
    case 'precio-desc':
      productos.sort((a, b) => b.precio - a.precio);
      break;
    case 'rating':
      productos.sort((a, b) => b.rating - a.rating);
      break;
    case 'recientes':
      productos.sort((a, b) => new Date(b.fechaPublicacion) - new Date(a.fechaPublicacion));
      break;
    default: // relevancia: rating + resenas
      productos.sort((a, b) => (b.rating * b.numResenas) - (a.rating * a.numResenas));
  }

  // Actualizar contador
  if (countEl) {
    countEl.textContent = `${productos.length} producto${productos.length !== 1 ? 's' : ''} encontrado${productos.length !== 1 ? 's' : ''}`;
  }

  // Renderizar
  if (productos.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-16">
        <div class="text-gray-300 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1" stroke="currentColor" class="w-16 h-16 mx-auto"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>
        </div>
        <h3 class="text-lg font-semibold text-gray-600 mb-1">No se encontraron productos</h3>
        <p class="text-gray-400 text-sm">Intenta con otros filtros o terminos de busqueda</p>
        <button onclick="limpiarFiltros()" class="btn-itver-outline mt-4 text-sm">Limpiar Filtros</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = productos.map(p => `
    <div class="bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover group">
      <a href="producto.html?id=${p.id}" class="block">
        <div class="relative overflow-hidden">
          <img src="${p.imagen}" alt="${p.nombre}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300">
          ${p.disponible && p.stock > 0
            ? `<span class="absolute top-3 left-3 badge badge-success">Disponible</span>`
            : `<span class="absolute top-3 left-3 badge badge-danger">Agotado</span>`
          }
          ${p.stock > 0 && p.stock <= 3 ? `<span class="absolute top-3 right-3 badge badge-warning">Quedan ${p.stock}</span>` : ''}
        </div>
        <div class="p-4">
          <p class="text-xs text-blue-600 font-semibold mb-1">${getCategoryName(p.categoria)}</p>
          <h3 class="font-bold text-gray-800 mb-1 line-clamp-2 min-h-[2.5rem]">${p.nombre}</h3>
          <div class="flex items-center gap-2 mb-3">
            ${renderAvatar(p.vendedor.iniciales, 'w-5 h-5', 'bg-blue-900')}
            <span class="text-xs text-gray-500">${p.vendedor.nombre}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-lg font-bold text-blue-900">$${p.precio.toFixed(2)}</span>
            <div class="flex items-center gap-1">
              ${renderStars(p.rating)}
              <span class="text-xs text-gray-400">(${p.numResenas})</span>
            </div>
          </div>
        </div>
      </a>
    </div>
  `).join('');
}

/** Limpiar todos los filtros */
function limpiarFiltros() {
  filtros = { busqueda: '', categoria: 0, precioMin: 0, precioMax: 9999, ordenar: 'relevancia', soloDisponibles: false };

  // Reset UI
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  const catSelect = document.getElementById('filter-categoria');
  if (catSelect) catSelect.value = '0';
  const ordenSelect = document.getElementById('filter-orden');
  if (ordenSelect) ordenSelect.value = 'relevancia';
  const dispCheck = document.getElementById('filter-disponible');
  if (dispCheck) dispCheck.checked = false;
  const precioMin = document.getElementById('filter-precio-min');
  if (precioMin) precioMin.value = '';
  const precioMax = document.getElementById('filter-precio-max');
  if (precioMax) precioMax.value = '';

  // Reset active category buttons
  document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('bg-blue-900', 'text-white'));
  const allBtn = document.querySelector('.cat-btn[data-cat="0"]');
  if (allBtn) allBtn.classList.add('bg-blue-900', 'text-white');

  renderProductos();
}

/** Inicializar catalogo */
function initCatalogo() {
  // Leer parametros de URL
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('cat');
  if (catParam) {
    filtros.categoria = parseInt(catParam);
  }

  // Busqueda
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      filtros.busqueda = e.target.value;
      renderProductos();
    });
  }

  // Filtro de categoria (select)
  const catSelect = document.getElementById('filter-categoria');
  if (catSelect) {
    catSelect.value = filtros.categoria.toString();
    catSelect.addEventListener('change', (e) => {
      filtros.categoria = parseInt(e.target.value);
      renderProductos();
    });
  }

  // Filtro de orden
  const ordenSelect = document.getElementById('filter-orden');
  if (ordenSelect) {
    ordenSelect.addEventListener('change', (e) => {
      filtros.ordenar = e.target.value;
      renderProductos();
    });
  }

  // Solo disponibles
  const dispCheck = document.getElementById('filter-disponible');
  if (dispCheck) {
    dispCheck.addEventListener('change', (e) => {
      filtros.soloDisponibles = e.target.checked;
      renderProductos();
    });
  }

  // Precio min/max
  const precioMin = document.getElementById('filter-precio-min');
  const precioMax = document.getElementById('filter-precio-max');
  if (precioMin) {
    precioMin.addEventListener('change', (e) => {
      filtros.precioMin = parseFloat(e.target.value) || 0;
      renderProductos();
    });
  }
  if (precioMax) {
    precioMax.addEventListener('change', (e) => {
      filtros.precioMax = parseFloat(e.target.value) || 9999;
      renderProductos();
    });
  }

  // Botones de categoria rapida
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = parseInt(btn.getAttribute('data-cat'));
      filtros.categoria = cat;
      if (catSelect) catSelect.value = cat.toString();

      // Visual feedback
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('bg-blue-900', 'text-white'));
      btn.classList.add('bg-blue-900', 'text-white');

      renderProductos();
    });
  });

  // Marcar boton activo si se vino con parametro
  if (filtros.categoria > 0) {
    document.querySelectorAll('.cat-btn').forEach(btn => {
      const cat = parseInt(btn.getAttribute('data-cat'));
      if (cat === filtros.categoria) {
        btn.classList.add('bg-blue-900', 'text-white');
      }
    });
  }

  // Toggle sidebar mobile
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar-filters');
  const sidebarClose = document.getElementById('sidebar-close');
  const sidebarOverlay = document.getElementById('sidebar-overlay');

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.remove('-translate-x-full');
      sidebarOverlay.classList.remove('hidden');
    });
  }
  if (sidebarClose && sidebar) {
    sidebarClose.addEventListener('click', () => {
      sidebar.classList.add('-translate-x-full');
      sidebarOverlay.classList.add('hidden');
    });
  }
  if (sidebarOverlay && sidebar) {
    sidebarOverlay.addEventListener('click', () => {
      sidebar.classList.add('-translate-x-full');
      sidebarOverlay.classList.add('hidden');
    });
  }

  renderProductos();
}

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', initCatalogo);
