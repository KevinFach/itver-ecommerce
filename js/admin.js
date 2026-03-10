/* ============================================
   MARKETPLACE ITVER - Panel Admin CESA
   Metricas MIS, permisos, moderacion
   ============================================ */

let adminTab = 'metricas';

function initAdmin() {
  renderAdminContent();
}

function switchAdminTab(tab) {
  adminTab = tab;
  document.querySelectorAll('.admin-tab').forEach(t => {
    t.classList.remove('bg-blue-900', 'text-white');
    t.classList.add('text-gray-600', 'hover:bg-gray-100');
  });
  const activeTab = document.querySelector(`.admin-tab[data-tab="${tab}"]`);
  if (activeTab) {
    activeTab.classList.add('bg-blue-900', 'text-white');
    activeTab.classList.remove('text-gray-600', 'hover:bg-gray-100');
  }
  renderAdminContent();
}

function renderAdminContent() {
  const content = document.getElementById('admin-content');
  if (!content) return;

  switch (adminTab) {
    case 'metricas':
      renderMetricas(content);
      break;
    case 'permisos':
      renderAdminPermisos(content);
      break;
    case 'usuarios':
      renderUsuarios(content);
      break;
    case 'reportes':
      renderReportes(content);
      break;
  }
}

function renderMetricas(container) {
  container.innerHTML = `
    <!-- Metricas principales -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div class="metric-card border-l-4 border-l-blue-600">
        <div class="flex items-center justify-between mb-3">
          <span class="text-sm font-medium text-gray-500">Total Transacciones</span>
          <div class="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
            ${ICONS.chart}
          </div>
        </div>
        <p class="text-2xl font-bold text-gray-900">2,847</p>
        <p class="text-xs text-green-600 mt-1 font-medium">+18% este semestre</p>
      </div>

      <div class="metric-card border-l-4 border-l-green-600">
        <div class="flex items-center justify-between mb-3">
          <span class="text-sm font-medium text-gray-500">Vendedores Activos</span>
          <div class="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
            ${ICONS.users}
          </div>
        </div>
        <p class="text-2xl font-bold text-gray-900">150</p>
        <p class="text-xs text-gray-500 mt-1">38 nuevos este mes</p>
      </div>

      <div class="metric-card border-l-4 border-l-purple-600">
        <div class="flex items-center justify-between mb-3">
          <span class="text-sm font-medium text-gray-500">Productos Publicados</span>
          <div class="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
            ${ICONS.store}
          </div>
        </div>
        <p class="text-2xl font-bold text-gray-900">523</p>
        <p class="text-xs text-gray-500 mt-1">En 8 categorias</p>
      </div>

      <div class="metric-card border-l-4 border-l-amber-500">
        <div class="flex items-center justify-between mb-3">
          <span class="text-sm font-medium text-gray-500">Solicitudes Pendientes</span>
          <div class="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600">
            ${ICONS.bell}
          </div>
        </div>
        <p class="text-2xl font-bold text-gray-900">${SOLICITUDES_PERMISO.filter(s => s.estado === 'pendiente').length}</p>
        <p class="text-xs text-amber-600 mt-1 font-medium">Requieren atencion</p>
      </div>
    </div>

    <!-- Graficas -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <!-- Ventas por categoria -->
      <div class="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 class="font-bold text-gray-900 mb-6">Ventas por Categoria</h3>
        <div class="space-y-4">
          ${[
            { nombre: 'Comida', porcentaje: 35, color: 'from-orange-500 to-orange-400', ventas: 998 },
            { nombre: 'Bebidas', porcentaje: 22, color: 'from-amber-500 to-amber-400', ventas: 626 },
            { nombre: 'Papeleria', porcentaje: 15, color: 'from-blue-600 to-blue-500', ventas: 427 },
            { nombre: 'Tecnologia', porcentaje: 12, color: 'from-purple-600 to-purple-500', ventas: 342 },
            { nombre: 'Servicios', porcentaje: 8, color: 'from-green-600 to-green-500', ventas: 228 },
            { nombre: 'Ropa', porcentaje: 5, color: 'from-pink-500 to-pink-400', ventas: 142 },
            { nombre: 'Accesorios', porcentaje: 3, color: 'from-teal-500 to-teal-400', ventas: 84 },
          ].map(c => `
            <div>
              <div class="flex items-center justify-between mb-1">
                <span class="text-sm font-medium text-gray-700">${c.nombre}</span>
                <span class="text-sm text-gray-500">${c.ventas} ventas (${c.porcentaje}%)</span>
              </div>
              <div class="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div class="progress-bar bg-gradient-to-r ${c.color} h-full rounded-full" style="width: ${c.porcentaje}%"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Trafico por hora -->
      <div class="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 class="font-bold text-gray-900 mb-6">Trafico por Hora del Dia</h3>
        <div class="flex items-end gap-2 h-48">
          ${[
            { hora: '7', valor: 15 },
            { hora: '8', valor: 45 },
            { hora: '9', valor: 75 },
            { hora: '10', valor: 90 },
            { hora: '11', valor: 85 },
            { hora: '12', valor: 100 },
            { hora: '13', valor: 95 },
            { hora: '14', valor: 70 },
            { hora: '15', valor: 50 },
            { hora: '16', valor: 35 },
            { hora: '17', valor: 20 },
            { hora: '18', valor: 10 },
          ].map(h => `
            <div class="flex-1 flex flex-col items-center gap-1">
              <div class="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-md transition-all hover:from-blue-700 hover:to-blue-500" style="height: ${h.valor}%"></div>
              <span class="text-xs text-gray-500">${h.hora}</span>
            </div>
          `).join('')}
        </div>
        <p class="text-xs text-gray-400 mt-4 text-center">Hora pico: 12:00 - 13:00 hrs (hora de descanso)</p>
      </div>
    </div>

    <!-- Actividad reciente -->
    <div class="bg-white rounded-2xl border border-gray-200 p-6">
      <h3 class="font-bold text-gray-900 mb-4">Actividad Reciente del Sistema</h3>
      <div class="space-y-3">
        ${[
          { tipo: 'success', texto: 'Maria Garcia publico un nuevo producto: "Galletas de Avena"', tiempo: 'Hace 2 horas' },
          { tipo: 'info', texto: 'Pedro Sanchez solicito permiso de venta en categoria "Ropa"', tiempo: 'Hace 3 horas' },
          { tipo: 'warning', texto: 'Elena Ruiz envio solicitud incompleta (faltan documentos)', tiempo: 'Hace 5 horas' },
          { tipo: 'success', texto: '15 transacciones completadas exitosamente hoy', tiempo: 'Hace 6 horas' },
          { tipo: 'info', texto: 'Fernando Diaz solicito permiso de venta en categoria "Servicios"', tiempo: 'Hace 8 horas' },
        ].map(a => `
          <div class="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
            <div class="w-2 h-2 rounded-full mt-2 flex-shrink-0 ${a.tipo === 'success' ? 'bg-green-500' : a.tipo === 'info' ? 'bg-blue-500' : 'bg-amber-500'}"></div>
            <div class="flex-1">
              <p class="text-sm text-gray-700">${a.texto}</p>
              <p class="text-xs text-gray-400 mt-0.5">${a.tiempo}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAdminPermisos(container) {
  const pendientes = SOLICITUDES_PERMISO.filter(s => s.estado === 'pendiente');
  const aprobadas = SOLICITUDES_PERMISO.filter(s => s.estado === 'aprobado');

  container.innerHTML = `
    <!-- Solicitudes pendientes -->
    <div class="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h3 class="text-lg font-bold text-gray-900">Solicitudes Pendientes</h3>
          <p class="text-sm text-gray-500">${pendientes.length} solicitudes esperan revision</p>
        </div>
        <span class="badge badge-warning text-sm">${pendientes.length} pendientes</span>
      </div>

      <div class="space-y-4">
        ${pendientes.map(s => `
          <div class="border border-gray-200 rounded-xl p-4 hover:border-blue-200 transition-colors">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                ${renderAvatar(s.iniciales, 'w-12 h-12', 'bg-blue-900')}
                <div>
                  <h4 class="font-bold text-gray-800">${s.vendedor}</h4>
                  <p class="text-sm text-gray-500">${s.carrera}</p>
                  <div class="flex items-center gap-2 mt-1">
                    <span class="text-xs text-gray-400">Categoria: <strong class="text-gray-600">${s.tipo}</strong></span>
                    <span class="text-xs text-gray-400">|</span>
                    <span class="text-xs text-gray-400">Solicitud: ${s.fechaSolicitud}</span>
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="badge ${s.documentos ? 'badge-success' : 'badge-danger'} text-xs">
                  ${s.documentos ? 'Documentos completos' : 'Documentos incompletos'}
                </span>
                <button onclick="aprobarPermiso('${s.id}')" class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${!s.documentos ? 'opacity-50 cursor-not-allowed' : ''}" ${!s.documentos ? 'disabled' : ''}>
                  ${ICONS.check} Aprobar
                </button>
                <button onclick="rechazarPermiso('${s.id}')" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1">
                  ${ICONS.close} Rechazar
                </button>
              </div>
            </div>
          </div>
        `).join('')}
        ${pendientes.length === 0 ? '<p class="text-gray-500 text-center py-8">No hay solicitudes pendientes.</p>' : ''}
      </div>
    </div>

    <!-- Permisos aprobados -->
    <div class="bg-white rounded-2xl border border-gray-200 p-6">
      <h3 class="text-lg font-bold text-gray-900 mb-4">Permisos Aprobados</h3>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Vendedor</th>
              <th>Carrera</th>
              <th>Categoria</th>
              <th>Fecha Aprobacion</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${aprobadas.map(s => `
              <tr>
                <td class="font-mono text-xs text-gray-500">${s.id}</td>
                <td>
                  <div class="flex items-center gap-2">
                    ${renderAvatar(s.iniciales, 'w-7 h-7', 'bg-blue-900')}
                    <span class="font-medium">${s.vendedor}</span>
                  </div>
                </td>
                <td class="text-gray-500 text-sm">${s.carrera}</td>
                <td><span class="badge badge-info">${s.tipo}</span></td>
                <td class="text-gray-500 text-sm">${s.fechaSolicitud}</td>
                <td>${getStatusBadge(s.estado)}</td>
                <td>
                  <button onclick="revocarPermiso('${s.id}')" class="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors text-xs font-medium">
                    Revocar
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function aprobarPermiso(id) {
  const sol = SOLICITUDES_PERMISO.find(s => s.id === id);
  if (sol) {
    sol.estado = 'aprobado';
    showToast(`Permiso de ${sol.vendedor} aprobado exitosamente`, 'success');
    renderAdminContent();
  }
}

function rechazarPermiso(id) {
  showModal('Rechazar Solicitud', `
    <div class="space-y-3">
      <p class="text-gray-600">Indica el motivo del rechazo para notificar al solicitante:</p>
      <textarea class="input-itver h-24 resize-none" placeholder="Motivo del rechazo..."></textarea>
    </div>
  `, () => {
    const sol = SOLICITUDES_PERMISO.find(s => s.id === id);
    if (sol) {
      sol.estado = 'rechazado';
      showToast(`Solicitud ${id} rechazada`, 'warning');
      renderAdminContent();
    }
  });
}

function revocarPermiso(id) {
  showModal('Revocar Permiso', `
    <p class="text-gray-600">Estas seguro de revocar este permiso de venta? El vendedor sera notificado y sus productos seran desactivados.</p>
  `, () => {
    const sol = SOLICITUDES_PERMISO.find(s => s.id === id);
    if (sol) {
      sol.estado = 'rechazado';
      showToast(`Permiso ${id} revocado`, 'warning');
      renderAdminContent();
    }
  });
}

function renderUsuarios(container) {
  const vendedores = [
    { nombre: 'Maria Garcia', iniciales: 'MG', carrera: 'Ing. Industrial', productos: 3, ventas: 89, rating: 4.8, estado: 'activo' },
    { nombre: 'Carlos Lopez', iniciales: 'CL', carrera: 'Ing. Sistemas', productos: 2, ventas: 50, rating: 4.5, estado: 'activo' },
    { nombre: 'Ana Martinez', iniciales: 'AM', carrera: 'Ing. Electronica', productos: 2, ventas: 30, rating: 4.6, estado: 'activo' },
    { nombre: 'Rosa Hernandez', iniciales: 'RH', carrera: 'Lic. Administracion', productos: 3, ventas: 148, rating: 4.9, estado: 'activo' },
    { nombre: 'Pedro Sanchez', iniciales: 'PS', carrera: 'Ing. Gestion', productos: 2, ventas: 15, rating: 4.2, estado: 'pendiente' },
    { nombre: 'Luis Torres', iniciales: 'LT', carrera: 'Ing. Sistemas', productos: 1, ventas: 34, rating: 4.7, estado: 'activo' },
  ];

  container.innerHTML = `
    <div class="bg-white rounded-2xl border border-gray-200 p-6">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h3 class="text-lg font-bold text-gray-900">Gestion de Usuarios</h3>
          <p class="text-sm text-gray-500">${vendedores.length} vendedores registrados</p>
        </div>
        <div class="relative">
          <input type="text" class="input-itver pl-10 text-sm w-64" placeholder="Buscar vendedor..." id="search-users">
          <div class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            ${ICONS.search}
          </div>
        </div>
      </div>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Vendedor</th>
              <th>Carrera</th>
              <th>Productos</th>
              <th>Ventas</th>
              <th>Rating</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${vendedores.map(v => `
              <tr>
                <td>
                  <div class="flex items-center gap-3">
                    ${renderAvatar(v.iniciales, 'w-9 h-9', 'bg-blue-900')}
                    <span class="font-medium">${v.nombre}</span>
                  </div>
                </td>
                <td class="text-gray-500 text-sm">${v.carrera}</td>
                <td class="text-center font-semibold">${v.productos}</td>
                <td class="text-center font-semibold">${v.ventas}</td>
                <td>${renderStars(v.rating)}</td>
                <td>${v.estado === 'activo' ? '<span class="badge badge-success">Activo</span>' : '<span class="badge badge-pending">Pendiente</span>'}</td>
                <td>
                  <div class="flex items-center gap-1">
                    <button class="text-blue-600 hover:bg-blue-50 p-1.5 rounded-lg transition-colors" title="Ver perfil">
                      ${ICONS.eye}
                    </button>
                    <button onclick="showToast('Advertencia enviada al vendedor', 'warning')" class="text-amber-500 hover:bg-amber-50 p-1.5 rounded-lg transition-colors" title="Advertir">
                      ${ICONS.warning}
                    </button>
                    <button onclick="suspenderUsuario('${v.nombre}')" class="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors" title="Suspender">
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

function suspenderUsuario(nombre) {
  showModal('Suspender Usuario', `
    <div class="space-y-3">
      <p class="text-gray-600">Estas seguro de suspender a <strong>${nombre}</strong>? Sus productos seran desactivados temporalmente.</p>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Motivo de suspension</label>
        <textarea class="input-itver h-20 resize-none" placeholder="Detalla el motivo..."></textarea>
      </div>
    </div>
  `, () => {
    showToast(`${nombre} ha sido suspendido`, 'warning');
  });
}

function renderReportes(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <!-- Resumen ejecutivo -->
      <div class="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 class="text-lg font-bold text-gray-900 mb-6">Resumen Ejecutivo - Semestre Ene-Jun 2026</h3>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="text-center p-6 bg-blue-50 rounded-xl border border-blue-100">
            <p class="text-3xl font-bold text-blue-900">$47,580</p>
            <p class="text-sm text-blue-600 mt-1 font-medium">Volumen Total Transacciones</p>
            <p class="text-xs text-gray-500 mt-2">Equivalente al periodo</p>
          </div>
          <div class="text-center p-6 bg-green-50 rounded-xl border border-green-100">
            <p class="text-3xl font-bold text-green-700">94%</p>
            <p class="text-sm text-green-600 mt-1 font-medium">Tasa de Satisfaccion</p>
            <p class="text-xs text-gray-500 mt-2">Basado en resenas 4+ estrellas</p>
          </div>
          <div class="text-center p-6 bg-purple-50 rounded-xl border border-purple-100">
            <p class="text-3xl font-bold text-purple-700">0</p>
            <p class="text-sm text-purple-600 mt-1 font-medium">Incidentes Reportados</p>
            <p class="text-xs text-gray-500 mt-2">Sin incidentes de seguridad</p>
          </div>
        </div>

        <!-- Distribucion semanal -->
        <h4 class="font-semibold text-gray-800 mb-4">Distribucion de Ventas por Semana</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          ${[
            { semana: 'Semana 1-2 (Inicio)', valor: 45, nota: 'Alta demanda por inicio de semestre' },
            { semana: 'Semana 3-4', valor: 65, nota: 'Estabilizacion del mercado' },
            { semana: 'Semana 5-6', valor: 55, nota: 'Periodo de examenes parciales' },
            { semana: 'Semana 7-8 (Actual)', valor: 80, nota: 'Crecimiento sostenido' },
          ].map(s => `
            <div class="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-medium text-gray-700">${s.semana}</span>
                <span class="text-sm font-bold text-blue-900">${s.valor}%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div class="progress-bar bg-gradient-to-r from-blue-900 to-blue-500 h-full rounded-full" style="width: ${s.valor}%"></div>
              </div>
              <p class="text-xs text-gray-400 mt-2">${s.nota}</p>
            </div>
          `).join('')}
        </div>

        <!-- Top vendedores -->
        <h4 class="font-semibold text-gray-800 mb-4">Top 5 Vendedores del Semestre</h4>
        <div class="space-y-3">
          ${[
            { pos: 1, nombre: 'Rosa Hernandez', ventas: 148, ingreso: '$4,440', rating: 4.9, medalla: 'bg-yellow-400' },
            { pos: 2, nombre: 'Maria Garcia', ventas: 89, ingreso: '$2,670', rating: 4.8, medalla: 'bg-gray-400' },
            { pos: 3, nombre: 'Carlos Lopez', ventas: 50, ingreso: '$4,000', rating: 4.5, medalla: 'bg-amber-600' },
            { pos: 4, nombre: 'Luis Torres', ventas: 34, ingreso: '$510', rating: 4.7, medalla: 'bg-blue-200' },
            { pos: 5, nombre: 'Ana Martinez', ventas: 30, ingreso: '$3,600', rating: 4.6, medalla: 'bg-blue-200' },
          ].map(v => `
            <div class="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <div class="w-8 h-8 ${v.medalla} rounded-full flex items-center justify-center font-bold text-sm text-white">${v.pos}</div>
              <div class="flex-1">
                <h5 class="font-semibold text-gray-800">${v.nombre}</h5>
                <p class="text-xs text-gray-500">${v.ventas} ventas - ${v.ingreso} MXN</p>
              </div>
              ${renderStars(v.rating)}
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Boton de exportar -->
      <div class="flex justify-end gap-3">
        <button onclick="showToast('Reporte exportado a PDF exitosamente', 'success')" class="btn-itver-outline text-sm">
          Exportar a PDF
        </button>
        <button onclick="showToast('Datos exportados a Excel exitosamente', 'success')" class="btn-itver text-sm">
          Exportar a Excel
        </button>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', initAdmin);
