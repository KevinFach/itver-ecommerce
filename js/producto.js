/* ============================================
   MARKETPLACE ITVER - Detalle de Producto
   Galeria, resenas, productos relacionados
   ============================================ */

let productoActual = null;
let imagenActiva = 0;

function initProducto() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id')) || 1;

  productoActual = PRODUCTOS.find(p => p.id === id);
  if (!productoActual) {
    document.getElementById('producto-content').innerHTML = `
      <div class="text-center py-20">
        <h2 class="text-2xl font-bold text-gray-700 mb-2">Producto no encontrado</h2>
        <p class="text-gray-500 mb-4">El producto que buscas no existe o fue eliminado.</p>
        <a href="catalogo.html" class="btn-itver">Volver al Catalogo</a>
      </div>
    `;
    return;
  }

  renderProductoDetalle();
  renderResenas();
  renderRelacionados();
}

function renderProductoDetalle() {
  const p = productoActual;
  const container = document.getElementById('producto-content');

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      <!-- Galeria de imagenes -->
      <div>
        <div class="bg-white rounded-2xl overflow-hidden border border-gray-200 mb-4">
          <img id="imagen-principal" src="${p.imagenes[0]}" alt="${p.nombre}" class="w-full h-[400px] object-cover">
        </div>
        <!-- Thumbnails -->
        <div class="flex gap-3" id="thumbnails">
          ${p.imagenes.map((img, i) => `
            <button onclick="cambiarImagen(${i})" class="thumbnail-btn w-20 h-20 rounded-xl overflow-hidden border-2 ${i === 0 ? 'border-blue-500' : 'border-gray-200'} hover:border-blue-400 transition-colors flex-shrink-0">
              <img src="${img}" alt="Vista ${i + 1}" class="w-full h-full object-cover">
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Informacion del producto -->
      <div>
        <!-- Breadcrumb -->
        <div class="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <a href="catalogo.html" class="hover:text-blue-600 transition-colors">Catalogo</a>
          <span>/</span>
          <a href="catalogo.html?cat=${p.categoria}" class="hover:text-blue-600 transition-colors">${getCategoryName(p.categoria)}</a>
          <span>/</span>
          <span class="text-gray-700">${p.nombre}</span>
        </div>

        <!-- Titulo y rating -->
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">${p.nombre}</h1>
        <div class="flex items-center gap-4 mb-4">
          ${renderStars(p.rating)}
          <span class="text-sm text-gray-500">${p.numResenas} resenas</span>
          <span class="text-sm font-medium ${p.disponible && p.stock > 0 ? 'text-green-600' : 'text-red-500'}">
            ${p.disponible && p.stock > 0 ? 'En stock' : 'Agotado'}
          </span>
        </div>

        <!-- Precio -->
        <div class="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
          <span class="text-3xl font-bold text-blue-900">$${p.precio.toFixed(2)}</span>
          <span class="text-gray-500 ml-1">MXN</span>
          ${p.stock > 0 && p.stock <= 5 ? `<p class="text-sm text-amber-600 font-medium mt-1">Solo quedan ${p.stock} unidades</p>` : ''}
          ${p.stock > 5 ? `<p class="text-sm text-green-600 mt-1">${p.stock} unidades disponibles</p>` : ''}
        </div>

        <!-- Descripcion -->
        <div class="mb-6">
          <h3 class="font-semibold text-gray-900 mb-2">Descripcion</h3>
          <p class="text-gray-600 leading-relaxed text-sm">${p.descripcion}</p>
        </div>

        <!-- Cantidad y boton de compra -->
        <div class="flex items-center gap-4 mb-6">
          <div class="flex items-center border border-gray-200 rounded-lg">
            <button onclick="cambiarCantidad(-1)" class="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-l-lg transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14"/></svg>
            </button>
            <span id="cantidad" class="px-4 py-2 font-semibold text-gray-800 min-w-[3rem] text-center">1</span>
            <button onclick="cambiarCantidad(1)" class="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-r-lg transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>
            </button>
          </div>
          <button onclick="solicitarPedido()" class="btn-itver flex-1 justify-center ${!p.disponible || p.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}" ${!p.disponible || p.stock === 0 ? 'disabled' : ''}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/></svg>
            ${p.disponible && p.stock > 0 ? 'Solicitar Pedido' : 'Producto Agotado'}
          </button>
        </div>

        <!-- Info del vendedor -->
        <div class="bg-white rounded-xl border border-gray-200 p-4">
          <h3 class="font-semibold text-gray-900 mb-3">Vendedor</h3>
          <div class="flex items-center gap-3">
            ${renderAvatar(p.vendedor.iniciales, 'w-12 h-12', 'bg-blue-900')}
            <div class="flex-1">
              <h4 class="font-bold text-gray-800">${p.vendedor.nombre}</h4>
              <p class="text-sm text-gray-500">${p.vendedor.carrera}</p>
              <div class="flex items-center gap-2 mt-1">
                ${renderStars(p.vendedor.rating)}
                <span class="badge badge-success text-xs">Verificado CESA</span>
              </div>
            </div>
          </div>
          <div class="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-3">
            <button class="btn-itver-outline text-xs py-2 justify-center">Ver Perfil</button>
            <button class="btn-itver text-xs py-2 justify-center">Contactar</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function cambiarImagen(index) {
  imagenActiva = index;
  const img = document.getElementById('imagen-principal');
  if (img) {
    img.src = productoActual.imagenes[index];
  }
  // Update thumbnail borders
  document.querySelectorAll('.thumbnail-btn').forEach((btn, i) => {
    btn.classList.toggle('border-blue-500', i === index);
    btn.classList.toggle('border-gray-200', i !== index);
  });
}

let cantidad = 1;
function cambiarCantidad(delta) {
  cantidad = Math.max(1, Math.min(cantidad + delta, productoActual.stock));
  document.getElementById('cantidad').textContent = cantidad;
}

function solicitarPedido() {
  const total = productoActual.precio * cantidad;
  showModal(
    'Confirmar Pedido',
    `
      <div class="space-y-3">
        <div class="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
          <img src="${productoActual.imagen}" alt="${productoActual.nombre}" class="w-16 h-16 object-cover rounded-lg">
          <div>
            <h4 class="font-semibold text-gray-800">${productoActual.nombre}</h4>
            <p class="text-sm text-gray-500">Cantidad: ${cantidad}</p>
          </div>
        </div>
        <div class="flex justify-between items-center pt-2 border-t border-gray-200">
          <span class="font-medium text-gray-600">Total:</span>
          <span class="text-xl font-bold text-blue-900">$${total.toFixed(2)} MXN</span>
        </div>
        <p class="text-xs text-gray-400">El vendedor recibira tu solicitud y coordinaran la entrega en el campus.</p>
      </div>
    `,
    () => {
      showToast('Pedido solicitado exitosamente. El vendedor te contactara pronto.', 'success', 4000);
    }
  );
}

function renderResenas() {
  const container = document.getElementById('resenas-container');
  if (!container) return;

  const resenas = RESENAS.filter(r => r.productoId === productoActual.id);

  container.innerHTML = `
    <div class="bg-white rounded-2xl border border-gray-200 p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-gray-900">Resenas (${resenas.length})</h2>
        <button onclick="mostrarFormResena()" class="btn-itver-outline text-sm">Escribir Resena</button>
      </div>

      <!-- Form de resena (oculto) -->
      <div id="form-resena" class="hidden mb-6 bg-blue-50 rounded-xl p-4 border border-blue-100">
        <h3 class="font-semibold text-gray-800 mb-3">Tu Resena</h3>
        <div class="mb-3">
          <label class="block text-sm font-medium text-gray-700 mb-1">Calificacion</label>
          <div class="flex gap-1" id="rating-stars">
            ${[1,2,3,4,5].map(i => `
              <button onclick="seleccionarRating(${i})" class="rating-star text-gray-300 hover:text-yellow-400 transition-colors" data-rating="${i}">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-8 h-8"><path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clip-rule="evenodd"/></svg>
              </button>
            `).join('')}
          </div>
        </div>
        <textarea class="input-itver h-24 resize-none" placeholder="Escribe tu experiencia con este producto..."></textarea>
        <div class="flex justify-end gap-2 mt-3">
          <button onclick="document.getElementById('form-resena').classList.add('hidden')" class="px-4 py-2 text-sm text-gray-600 hover:text-gray-800">Cancelar</button>
          <button onclick="enviarResena()" class="btn-itver text-sm">Publicar Resena</button>
        </div>
      </div>

      <!-- Lista de resenas -->
      <div class="space-y-4">
        ${resenas.length === 0 ? `
          <p class="text-gray-500 text-center py-8">Este producto aun no tiene resenas. Se el primero en opinar.</p>
        ` : resenas.map(r => `
          <div class="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
            <div class="flex items-center gap-3 mb-2">
              ${renderAvatar(r.iniciales, 'w-9 h-9', 'bg-gray-600')}
              <div>
                <h4 class="font-semibold text-gray-800 text-sm">${r.usuario}</h4>
                <div class="flex items-center gap-2">
                  ${renderStars(r.rating)}
                  <span class="text-xs text-gray-400">${r.fecha}</span>
                </div>
              </div>
            </div>
            <p class="text-sm text-gray-600 ml-12">${r.comentario}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

let ratingSeleccionado = 0;
function seleccionarRating(n) {
  ratingSeleccionado = n;
  document.querySelectorAll('.rating-star').forEach((star, i) => {
    star.classList.toggle('text-yellow-400', i < n);
    star.classList.toggle('text-gray-300', i >= n);
  });
}

function mostrarFormResena() {
  document.getElementById('form-resena').classList.remove('hidden');
}

function enviarResena() {
  if (ratingSeleccionado === 0) {
    showToast('Selecciona una calificacion', 'warning');
    return;
  }
  showToast('Resena publicada exitosamente', 'success');
  document.getElementById('form-resena').classList.add('hidden');
}

function renderRelacionados() {
  const container = document.getElementById('relacionados-container');
  if (!container) return;

  const relacionados = PRODUCTOS
    .filter(p => p.categoria === productoActual.categoria && p.id !== productoActual.id && p.disponible)
    .slice(0, 4);

  if (relacionados.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <div class="mt-12">
      <h2 class="text-xl font-bold text-gray-900 mb-6">Productos Relacionados</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${relacionados.map(p => `
          <a href="producto.html?id=${p.id}" class="bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover block">
            <img src="${p.imagen}" alt="${p.nombre}" class="w-full h-40 object-cover">
            <div class="p-4">
              <h3 class="font-bold text-gray-800 text-sm mb-1 line-clamp-1">${p.nombre}</h3>
              <div class="flex items-center justify-between">
                <span class="font-bold text-blue-900">$${p.precio.toFixed(2)}</span>
                ${renderStars(p.rating)}
              </div>
            </div>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', initProducto);
