/* ============================================
   MARKETPLACE ITVER - Dashboard Vendedor
   Metricas, pedidos, inventario, permisos
   ============================================ */

let dashboardTab = 'resumen';

function initDashboard() {
  renderDashboardContent();
}

function switchDashboardTab(tab) {
  dashboardTab = tab;
  // Update active tab visuals
  document.querySelectorAll('.dash-tab').forEach(t => {
    t.classList.remove('bg-blue-900', 'text-white');
    t.classList.add('text-gray-600', 'hover:bg-gray-100');
  });
  const activeTab = document.querySelector(`.dash-tab[data-tab="${tab}"]`);
  if (activeTab) {
    activeTab.classList.add('bg-blue-900', 'text-white');
    activeTab.classList.remove('text-gray-600', 'hover:bg-gray-100');
  }
  renderDashboardContent();
}

function renderDashboardContent() {
  const content = document.getElementById('dashboard-content');
  if (!content) return;

  switch (dashboardTab) {
    case 'resumen':
      renderResumen(content);
      break;
    case 'pedidos':
      renderPedidos(content);
      break;
    case 'inventario':
      renderInventario(content);
      break;
    case 'permisos':
      renderPermisos(content);
      break;
  }
}

function renderResumen(container) {
  const totalVentas = PEDIDOS.filter(p => p.estado === 'entregado').reduce((sum, p) => sum + p.total, 0);
  const pedidosPendientes = PEDIDOS.filter(p => p.estado === 'solicitado').length;
  const pedidosAceptados = PEDIDOS.filter(p => p.estado === 'aceptado').length;
  const totalPedidos = PEDIDOS.length;

  container.innerHTML = `
    <!-- Metricas -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div class="metric-card">
        <div class="flex items-center justify-between mb-3">
          <span class="text-sm font-medium text-gray-500">Ingresos del Mes</span>
          <div class="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
            ${ICONS.money}
          </div>
        </div>
        <p class="text-2xl font-bold text-gray-900">$${totalVentas.toFixed(2)}</p>
        <p class="text-xs text-green-600 mt-1 font-medium">+12% vs. mes anterior</p>
      </div>

      <div class="metric-card">
        <div class="flex items-center justify-between mb-3">
          <span class="text-sm font-medium text-gray-500">Pedidos Totales</span>
          <div class="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
            ${ICONS.package}
          </div>
        </div>
        <p class="text-2xl font-bold text-gray-900">${totalPedidos}</p>
        <p class="text-xs text-gray-500 mt-1">${pedidosPendientes} pendientes, ${pedidosAceptados} aceptados</p>
      </div>

      <div class="metric-card">
        <div class="flex items-center justify-between mb-3">
          <span class="text-sm font-medium text-gray-500">Productos Activos</span>
          <div class="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
            ${ICONS.store}
          </div>
        </div>
        <p class="text-2xl font-bold text-gray-900">${PRODUCTOS.filter(p => p.disponible).length}</p>
        <p class="text-xs text-gray-500 mt-1">${PRODUCTOS.filter(p => !p.disponible || p.stock === 0).length} agotados</p>
      </div>

      <div class="metric-card">
        <div class="flex items-center justify-between mb-3">
          <span class="text-sm font-medium text-gray-500">Calificacion</span>
          <div class="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clip-rule="evenodd"/></svg>
          </div>
        </div>
        <p class="text-2xl font-bold text-gray-900">4.8</p>
        <p class="text-xs text-gray-500 mt-1">Basado en 89 resenas</p>
      </div>
    </div>

    <!-- Pedidos recientes + Grafica -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Pedidos recientes -->
      <div class="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-bold text-gray-900">Pedidos Recientes</h3>
          <button onclick="switchDashboardTab('pedidos')" class="text-sm text-blue-600 hover:text-blue-800 font-medium">Ver todos</button>
        </div>
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Producto</th>
                <th>Comprador</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              ${PEDIDOS.slice(0, 5).map(p => `
                <tr>
                  <td class="font-mono text-xs text-gray-500">${p.id}</td>
                  <td class="font-medium">${p.producto}</td>
                  <td class="text-gray-600">${p.comprador}</td>
                  <td class="font-semibold">$${p.total.toFixed(2)}</td>
                  <td>${getStatusBadge(p.estado)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Grafica de ventas (barras CSS) -->
      <div class="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 class="font-bold text-gray-900 mb-4">Ventas de la Semana</h3>
        <div class="space-y-3">
          ${[
            { dia: 'Lun', valor: 65 },
            { dia: 'Mar', valor: 45 },
            { dia: 'Mie', valor: 80 },
            { dia: 'Jue', valor: 55 },
            { dia: 'Vie', valor: 90 },
            { dia: 'Sab', valor: 30 },
            { dia: 'Dom', valor: 20 },
          ].map(d => `
            <div class="flex items-center gap-3">
              <span class="text-xs font-medium text-gray-500 w-8">${d.dia}</span>
              <div class="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                <div class="progress-bar bg-gradient-to-r from-blue-900 to-blue-600 h-full rounded-full flex items-center justify-end pr-2" style="width: ${d.valor}%">
                  <span class="text-xs font-semibold text-white">${d.valor}%</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <p class="text-xs text-gray-400 mt-4 text-center">Porcentaje relativo al dia con mas ventas</p>
      </div>
    </div>
  `;
}

function renderPedidos(container) {
  container.innerHTML = `
    <div class="bg-white rounded-2xl border border-gray-200 p-6">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-lg font-bold text-gray-900">Gestion de Pedidos</h3>
        <div class="flex gap-2">
          <select class="input-itver text-sm w-auto" onchange="filtrarPedidosPorEstado(this.value)">
            <option value="todos">Todos</option>
            <option value="solicitado">Solicitados</option>
            <option value="aceptado">Aceptados</option>
            <option value="entregado">Entregados</option>
          </select>
        </div>
      </div>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Producto</th>
              <th>Comprador</th>
              <th>Cantidad</th>
              <th>Total</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="pedidos-tbody">
            ${PEDIDOS.map(p => renderPedidoRow(p)).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderPedidoRow(p) {
  return `
    <tr>
      <td class="font-mono text-xs text-gray-500">${p.id}</td>
      <td class="font-medium">${p.producto}</td>
      <td class="text-gray-600">${p.comprador}</td>
      <td class="text-center">${p.cantidad}</td>
      <td class="font-semibold">$${p.total.toFixed(2)}</td>
      <td class="text-gray-500 text-xs">${p.fecha}</td>
      <td>${getStatusBadge(p.estado)}</td>
      <td>
        <div class="flex items-center gap-1">
          ${p.estado === 'solicitado' ? `
            <button onclick="cambiarEstadoPedido('${p.id}', 'aceptado')" class="text-green-600 hover:bg-green-50 p-1.5 rounded-lg transition-colors" title="Aceptar">
              ${ICONS.check}
            </button>
            <button onclick="cambiarEstadoPedido('${p.id}', 'cancelado')" class="text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-colors" title="Rechazar">
              ${ICONS.close}
            </button>
          ` : ''}
          ${p.estado === 'aceptado' ? `
            <button onclick="cambiarEstadoPedido('${p.id}', 'entregado')" class="text-blue-600 hover:bg-blue-50 p-1.5 rounded-lg transition-colors" title="Marcar Entregado">
              ${ICONS.check}
            </button>
          ` : ''}
          ${p.estado === 'entregado' || p.estado === 'cancelado' ? `
            <span class="text-xs text-gray-400">-</span>
          ` : ''}
        </div>
      </td>
    </tr>
  `;
}

function cambiarEstadoPedido(id, nuevoEstado) {
  const pedido = PEDIDOS.find(p => p.id === id);
  if (pedido) {
    pedido.estado = nuevoEstado;
    showToast(`Pedido ${id} actualizado a: ${nuevoEstado}`, 'success');
    renderDashboardContent();
  }
}

function filtrarPedidosPorEstado(estado) {
  const tbody = document.getElementById('pedidos-tbody');
  if (!tbody) return;

  const pedidosFiltrados = estado === 'todos' ? PEDIDOS : PEDIDOS.filter(p => p.estado === estado);
  tbody.innerHTML = pedidosFiltrados.map(p => renderPedidoRow(p)).join('');
}

function renderInventario(container) {
  // Simular que solo mostramos productos del vendedor actual (Maria Garcia, id:1)
  const misProductos = PRODUCTOS.filter(p => p.vendedor.id === 1 || p.vendedor.id === 4);

  container.innerHTML = `
    <div class="bg-white rounded-2xl border border-gray-200 p-6">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-lg font-bold text-gray-900">Mi Inventario</h3>
        <button onclick="mostrarFormProducto()" class="btn-itver text-sm">
          ${ICONS.plus}
          Agregar Producto
        </button>
      </div>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Categoria</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Rating</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${misProductos.map(p => `
              <tr>
                <td>
                  <div class="flex items-center gap-3">
                    <img src="${p.imagen}" alt="${p.nombre}" class="w-10 h-10 rounded-lg object-cover">
                    <span class="font-medium">${p.nombre}</span>
                  </div>
                </td>
                <td><span class="text-xs font-medium text-blue-600">${getCategoryName(p.categoria)}</span></td>
                <td class="font-semibold">$${p.precio.toFixed(2)}</td>
                <td>
                  <span class="${p.stock === 0 ? 'text-red-500 font-semibold' : p.stock <= 5 ? 'text-amber-600 font-semibold' : 'text-gray-700'}">${p.stock}</span>
                </td>
                <td>${renderStars(p.rating)}</td>
                <td>
                  ${p.disponible && p.stock > 0
                    ? '<span class="badge badge-success">Activo</span>'
                    : '<span class="badge badge-danger">Agotado</span>'}
                </td>
                <td>
                  <div class="flex items-center gap-1">
                    <button class="text-blue-600 hover:bg-blue-50 p-1.5 rounded-lg transition-colors" title="Editar">
                      ${ICONS.pencil}
                    </button>
                    <button class="text-gray-400 hover:bg-gray-50 p-1.5 rounded-lg transition-colors" title="Ver">
                      ${ICONS.eye}
                    </button>
                    <button onclick="eliminarProducto(${p.id})" class="text-red-400 hover:bg-red-50 p-1.5 rounded-lg transition-colors" title="Eliminar">
                      ${ICONS.trash}
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function mostrarFormProducto() {
  showModal('Agregar Producto', `
    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Nombre del Producto</label>
        <input type="text" class="input-itver" placeholder="Ej: Galletas de Avena">
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
        <select class="input-itver">
          ${CATEGORIAS.map(c => `<option value="${c.id}">${c.nombre}</option>`).join('')}
        </select>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Precio (MXN)</label>
          <input type="number" class="input-itver" placeholder="0.00" min="0">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Stock</label>
          <input type="number" class="input-itver" placeholder="0" min="0">
        </div>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Descripcion</label>
        <textarea class="input-itver h-24 resize-none" placeholder="Describe tu producto..."></textarea>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Imagen</label>
        <div class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
          <div class="text-gray-400 mb-2">
            ${ICONS.plus}
          </div>
          <p class="text-sm text-gray-500">Haz clic para subir una imagen</p>
          <p class="text-xs text-gray-400 mt-1">PNG, JPG hasta 5MB</p>
        </div>
      </div>
    </div>
  `, () => {
    showToast('Producto agregado exitosamente. Sera visible una vez aprobado por CESA.', 'success', 4000);
  });
}

function eliminarProducto(id) {
  showModal('Eliminar Producto', `
    <p class="text-gray-600">Estas seguro de que quieres eliminar este producto? Esta accion no se puede deshacer.</p>
  `, () => {
    showToast('Producto eliminado exitosamente', 'success');
    renderDashboardContent();
  });
}

function renderPermisos(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <!-- Estado actual del permiso -->
      <div class="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Estado de mis Permisos</h3>
        <div class="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
          <div class="text-green-600 mt-0.5">
            ${ICONS.shield}
          </div>
          <div>
            <h4 class="font-semibold text-green-800">Permiso de Venta Aprobado</h4>
            <p class="text-sm text-green-600 mt-1">Tu permiso de venta en la categoria "Comida" fue aprobado por el CESA el 01/03/2026.</p>
            <p class="text-xs text-green-500 mt-2">Vigencia: 01/03/2026 - 30/06/2026 (Semestre Ene-Jun 2026)</p>
          </div>
        </div>
      </div>

      <!-- Solicitar nuevo permiso -->
      <div class="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Solicitar Nuevo Permiso</h3>
        <form class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Categoria de Venta</label>
            <select class="input-itver">
              ${CATEGORIAS.map(c => `<option value="${c.id}">${c.nombre}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Descripcion de tu emprendimiento</label>
            <textarea class="input-itver h-24 resize-none" placeholder="Describe que productos vas a vender y tu motivacion..."></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Documentos Requeridos</label>
            <div class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <div class="text-gray-400 mb-2 flex justify-center">
                ${ICONS.plus}
              </div>
              <p class="text-sm text-gray-500">Sube tu credencial vigente y comprobante de inscripcion</p>
              <p class="text-xs text-gray-400 mt-1">PDF, PNG, JPG hasta 10MB</p>
            </div>
          </div>
          <button type="button" onclick="showToast('Solicitud enviada. El CESA revisara tu solicitud en 24-48 horas.', 'success', 4000)" class="btn-itver w-full justify-center">
            Enviar Solicitud
          </button>
        </form>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', initDashboard);
