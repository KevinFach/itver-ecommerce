/* ============================================
   MARKETPLACE ITVER - JavaScript Compartido
   Logica global: Navbar, Datos Mock, Utilidades
   ============================================ */

// ==========================================
// DATOS MOCK DEL SISTEMA
// ==========================================

const CATEGORIAS = [
  { id: 1, nombre: 'Comida', icono: 'utensils', color: 'bg-orange-100 text-orange-600' },
  { id: 2, nombre: 'Bebidas', icono: 'coffee', color: 'bg-amber-100 text-amber-600' },
  { id: 3, nombre: 'Papeleria', icono: 'book', color: 'bg-blue-100 text-blue-600' },
  { id: 4, nombre: 'Tecnologia', icono: 'laptop', color: 'bg-purple-100 text-purple-600' },
  { id: 5, nombre: 'Ropa', icono: 'shirt', color: 'bg-pink-100 text-pink-600' },
  { id: 6, nombre: 'Accesorios', icono: 'watch', color: 'bg-teal-100 text-teal-600' },
  { id: 7, nombre: 'Servicios', icono: 'wrench', color: 'bg-green-100 text-green-600' },
  { id: 8, nombre: 'Otros', icono: 'box', color: 'bg-gray-100 text-gray-600' },
];

const PRODUCTOS = [
  {
    id: 1,
    nombre: 'Galletas Caseras de Avena',
    descripcion: 'Deliciosas galletas artesanales de avena con chispas de chocolate, horneadas frescas cada dia. Paquete de 6 piezas. Ideales para acompanar tu cafe entre clases.',
    precio: 35,
    stock: 15,
    categoria: 1,
    vendedor: { id: 1, nombre: 'Maria Garcia', iniciales: 'MG', carrera: 'Ing. Industrial', rating: 4.8 },
    rating: 4.7,
    numResenas: 23,
    imagen: 'https://placehold.co/400x300/003366/ffffff?text=Galletas+de+Avena',
    imagenes: [
      'https://placehold.co/600x400/003366/ffffff?text=Galletas+1',
      'https://placehold.co/600x400/004a99/ffffff?text=Galletas+2',
      'https://placehold.co/600x400/0077cc/ffffff?text=Galletas+3',
    ],
    disponible: true,
    fechaPublicacion: '2026-03-01',
  },
  {
    id: 2,
    nombre: 'Apuntes de Calculo Diferencial',
    descripcion: 'Apuntes completos y resumidos del curso de Calculo Diferencial. Incluyen ejercicios resueltos paso a paso, formulario y tips para el examen. Formato PDF impreso y engargolado.',
    precio: 80,
    stock: 8,
    categoria: 3,
    vendedor: { id: 2, nombre: 'Carlos Lopez', iniciales: 'CL', carrera: 'Ing. Sistemas', rating: 4.5 },
    rating: 4.9,
    numResenas: 45,
    imagen: 'https://placehold.co/400x300/004a99/ffffff?text=Apuntes+Calculo',
    imagenes: [
      'https://placehold.co/600x400/004a99/ffffff?text=Apuntes+1',
      'https://placehold.co/600x400/003366/ffffff?text=Apuntes+2',
    ],
    disponible: true,
    fechaPublicacion: '2026-02-28',
  },
  {
    id: 3,
    nombre: 'Cable USB-C Carga Rapida',
    descripcion: 'Cable USB-C de 1.5 metros con carga rapida de 65W. Compatible con la mayoria de dispositivos Android y laptops. Marca generica de buena calidad.',
    precio: 120,
    stock: 5,
    categoria: 4,
    vendedor: { id: 3, nombre: 'Ana Martinez', iniciales: 'AM', carrera: 'Ing. Electronica', rating: 4.6 },
    rating: 4.3,
    numResenas: 12,
    imagen: 'https://placehold.co/400x300/0077cc/ffffff?text=Cable+USB-C',
    imagenes: [
      'https://placehold.co/600x400/0077cc/ffffff?text=Cable+1',
      'https://placehold.co/600x400/003366/ffffff?text=Cable+2',
    ],
    disponible: true,
    fechaPublicacion: '2026-03-05',
  },
  {
    id: 4,
    nombre: 'Burritos de Guisado',
    descripcion: 'Burritos de harina rellenos de guisado del dia (chicharron, picadillo, rajas con queso). Hechos en casa con ingredientes frescos. Se entregan calientitos.',
    precio: 25,
    stock: 20,
    categoria: 1,
    vendedor: { id: 4, nombre: 'Rosa Hernandez', iniciales: 'RH', carrera: 'Lic. Administracion', rating: 4.9 },
    rating: 4.8,
    numResenas: 67,
    imagen: 'https://placehold.co/400x300/001f3f/ffffff?text=Burritos',
    imagenes: [
      'https://placehold.co/600x400/001f3f/ffffff?text=Burritos+1',
      'https://placehold.co/600x400/003366/ffffff?text=Burritos+2',
    ],
    disponible: true,
    fechaPublicacion: '2026-03-08',
  },
  {
    id: 5,
    nombre: 'Playera TecNM Personalizada',
    descripcion: 'Playera tipo polo con el escudo del TecNM bordado. Disponible en tallas S, M, L y XL. Color azul marino y blanco. Material 100% algodon.',
    precio: 180,
    stock: 3,
    categoria: 5,
    vendedor: { id: 5, nombre: 'Pedro Sanchez', iniciales: 'PS', carrera: 'Ing. Gestion', rating: 4.2 },
    rating: 4.1,
    numResenas: 8,
    imagen: 'https://placehold.co/400x300/003366/ffffff?text=Playera+TecNM',
    imagenes: [
      'https://placehold.co/600x400/003366/ffffff?text=Playera+1',
      'https://placehold.co/600x400/004a99/ffffff?text=Playera+2',
    ],
    disponible: true,
    fechaPublicacion: '2026-03-02',
  },
  {
    id: 6,
    nombre: 'Cafe Artesanal de Olla',
    descripcion: 'Cafe de olla preparado con canela y piloncillo. Vaso de 500ml. Cafe de grano de Coatepec, Veracruz. Disponible de 7am a 2pm.',
    precio: 20,
    stock: 30,
    categoria: 2,
    vendedor: { id: 1, nombre: 'Maria Garcia', iniciales: 'MG', carrera: 'Ing. Industrial', rating: 4.8 },
    rating: 4.9,
    numResenas: 89,
    imagen: 'https://placehold.co/400x300/1f2937/ffffff?text=Cafe+de+Olla',
    imagenes: [
      'https://placehold.co/600x400/1f2937/ffffff?text=Cafe+1',
      'https://placehold.co/600x400/003366/ffffff?text=Cafe+2',
    ],
    disponible: true,
    fechaPublicacion: '2026-03-06',
  },
  {
    id: 7,
    nombre: 'Calculadora Cientifica Casio fx-991',
    descripcion: 'Calculadora cientifica Casio fx-991LA X en excelente estado. Usada solo un semestre. Incluye tapa protectora y manual. Ideal para materias de ingenieria.',
    precio: 350,
    stock: 1,
    categoria: 4,
    vendedor: { id: 2, nombre: 'Carlos Lopez', iniciales: 'CL', carrera: 'Ing. Sistemas', rating: 4.5 },
    rating: 4.6,
    numResenas: 5,
    imagen: 'https://placehold.co/400x300/004a99/ffffff?text=Calculadora+Casio',
    imagenes: [
      'https://placehold.co/600x400/004a99/ffffff?text=Calculadora+1',
    ],
    disponible: true,
    fechaPublicacion: '2026-03-04',
  },
  {
    id: 8,
    nombre: 'Servicio de Impresion y Engargolado',
    descripcion: 'Impresiones a color y blanco/negro. Engargolado de trabajos y tareas. Entrega en el mismo dia si se solicita antes de las 2pm. Precios accesibles.',
    precio: 15,
    stock: 99,
    categoria: 7,
    vendedor: { id: 6, nombre: 'Luis Torres', iniciales: 'LT', carrera: 'Ing. Sistemas', rating: 4.7 },
    rating: 4.5,
    numResenas: 34,
    imagen: 'https://placehold.co/400x300/0077cc/ffffff?text=Impresiones',
    imagenes: [
      'https://placehold.co/600x400/0077cc/ffffff?text=Impresion+1',
    ],
    disponible: true,
    fechaPublicacion: '2026-03-07',
  },
  {
    id: 9,
    nombre: 'Audífonos Bluetooth',
    descripcion: 'Audifonos inalambricos Bluetooth 5.0 con cancelacion de ruido. Bateria de 8 horas. Estuche de carga incluido. Color negro.',
    precio: 250,
    stock: 4,
    categoria: 4,
    vendedor: { id: 3, nombre: 'Ana Martinez', iniciales: 'AM', carrera: 'Ing. Electronica', rating: 4.6 },
    rating: 4.4,
    numResenas: 18,
    imagen: 'https://placehold.co/400x300/1e293b/ffffff?text=Audifonos+BT',
    imagenes: [
      'https://placehold.co/600x400/1e293b/ffffff?text=Audifonos+1',
      'https://placehold.co/600x400/003366/ffffff?text=Audifonos+2',
    ],
    disponible: true,
    fechaPublicacion: '2026-03-03',
  },
  {
    id: 10,
    nombre: 'Agua Fresca del Dia',
    descripcion: 'Agua fresca de sabores variados: jamaica, horchata, limon, tamarindo. Vaso de 1 litro. Preparada con ingredientes naturales. Disponible de 8am a 3pm.',
    precio: 15,
    stock: 25,
    categoria: 2,
    vendedor: { id: 4, nombre: 'Rosa Hernandez', iniciales: 'RH', carrera: 'Lic. Administracion', rating: 4.9 },
    rating: 4.7,
    numResenas: 52,
    imagen: 'https://placehold.co/400x300/003366/ffffff?text=Agua+Fresca',
    imagenes: [
      'https://placehold.co/600x400/003366/ffffff?text=Agua+1',
    ],
    disponible: true,
    fechaPublicacion: '2026-03-09',
  },
  {
    id: 11,
    nombre: 'Funda para Laptop 14"',
    descripcion: 'Funda protectora para laptop de 14 pulgadas. Material neopreno resistente al agua. Bolsillo frontal para cargador y accesorios. Color gris.',
    precio: 150,
    stock: 6,
    categoria: 6,
    vendedor: { id: 5, nombre: 'Pedro Sanchez', iniciales: 'PS', carrera: 'Ing. Gestion', rating: 4.2 },
    rating: 4.0,
    numResenas: 7,
    imagen: 'https://placehold.co/400x300/334155/ffffff?text=Funda+Laptop',
    imagenes: [
      'https://placehold.co/600x400/334155/ffffff?text=Funda+1',
    ],
    disponible: true,
    fechaPublicacion: '2026-02-25',
  },
  {
    id: 12,
    nombre: 'Empanadas de Queso',
    descripcion: 'Empanadas de queso Oaxaca recien hechas. Tambien disponibles de pollo y jamon con queso. Paquete de 3 piezas. Se entregan calientitas.',
    precio: 30,
    stock: 0,
    categoria: 1,
    vendedor: { id: 4, nombre: 'Rosa Hernandez', iniciales: 'RH', carrera: 'Lic. Administracion', rating: 4.9 },
    rating: 4.6,
    numResenas: 29,
    imagen: 'https://placehold.co/400x300/001f3f/ffffff?text=Empanadas',
    imagenes: [
      'https://placehold.co/600x400/001f3f/ffffff?text=Empanadas+1',
    ],
    disponible: false,
    fechaPublicacion: '2026-03-01',
  },
];

const RESENAS = [
  { id: 1, productoId: 1, usuario: 'Juan P.', iniciales: 'JP', rating: 5, comentario: 'Las mejores galletas del campus, siempre frescas y con buen sabor.', fecha: '2026-03-07' },
  { id: 2, productoId: 1, usuario: 'Laura S.', iniciales: 'LS', rating: 4, comentario: 'Muy ricas, aunque a veces se acaban rapido. Hay que pedirlas temprano.', fecha: '2026-03-05' },
  { id: 3, productoId: 2, usuario: 'Miguel R.', iniciales: 'MR', rating: 5, comentario: 'Me salvaron el semestre, los ejercicios resueltos estan super claros.', fecha: '2026-03-03' },
  { id: 4, productoId: 4, usuario: 'Sofia V.', iniciales: 'SV', rating: 5, comentario: 'Los burritos de Rosa son lo mejor que puedes comer en el tec. 100% recomendados.', fecha: '2026-03-08' },
  { id: 5, productoId: 6, usuario: 'Diego M.', iniciales: 'DM', rating: 5, comentario: 'El cafe de olla es espectacular, sabe a cafe de verdad. Precio justo.', fecha: '2026-03-06' },
  { id: 6, productoId: 4, usuario: 'Andrea C.', iniciales: 'AC', rating: 5, comentario: 'Deliciosos y siempre calientitos. El mejor desayuno del campus.', fecha: '2026-03-07' },
  { id: 7, productoId: 3, usuario: 'Raul T.', iniciales: 'RT', rating: 4, comentario: 'Buen cable, carga rapido mi celular. El precio esta bien para la calidad.', fecha: '2026-03-04' },
  { id: 8, productoId: 6, usuario: 'Karen L.', iniciales: 'KL', rating: 5, comentario: 'El mejor cafe del tec, de lejos. Lo compro todos los dias.', fecha: '2026-03-08' },
];

const PEDIDOS = [
  { id: 'PED-001', producto: 'Galletas Caseras de Avena', comprador: 'Juan Perez', cantidad: 2, total: 70, estado: 'entregado', fecha: '2026-03-08' },
  { id: 'PED-002', producto: 'Cafe Artesanal de Olla', comprador: 'Laura Sanchez', cantidad: 1, total: 20, estado: 'aceptado', fecha: '2026-03-09' },
  { id: 'PED-003', producto: 'Burritos de Guisado', comprador: 'Miguel Rodriguez', cantidad: 3, total: 75, estado: 'solicitado', fecha: '2026-03-09' },
  { id: 'PED-004', producto: 'Cable USB-C Carga Rapida', comprador: 'Sofia Vargas', cantidad: 1, total: 120, estado: 'entregado', fecha: '2026-03-07' },
  { id: 'PED-005', producto: 'Apuntes de Calculo', comprador: 'Diego Morales', cantidad: 1, total: 80, estado: 'aceptado', fecha: '2026-03-09' },
  { id: 'PED-006', producto: 'Agua Fresca del Dia', comprador: 'Andrea Cruz', cantidad: 2, total: 30, estado: 'solicitado', fecha: '2026-03-09' },
];

const SOLICITUDES_PERMISO = [
  { id: 'SOL-001', vendedor: 'Maria Garcia', iniciales: 'MG', carrera: 'Ing. Industrial', tipo: 'Comida', fechaSolicitud: '2026-03-01', estado: 'aprobado', documentos: true },
  { id: 'SOL-002', vendedor: 'Carlos Lopez', iniciales: 'CL', carrera: 'Ing. Sistemas', tipo: 'Papeleria', fechaSolicitud: '2026-03-02', estado: 'aprobado', documentos: true },
  { id: 'SOL-003', vendedor: 'Pedro Sanchez', iniciales: 'PS', carrera: 'Ing. Gestion', tipo: 'Ropa', fechaSolicitud: '2026-03-07', estado: 'pendiente', documentos: true },
  { id: 'SOL-004', vendedor: 'Elena Ruiz', iniciales: 'ER', carrera: 'Lic. Contaduria', tipo: 'Comida', fechaSolicitud: '2026-03-08', estado: 'pendiente', documentos: false },
  { id: 'SOL-005', vendedor: 'Ana Martinez', iniciales: 'AM', carrera: 'Ing. Electronica', tipo: 'Tecnologia', fechaSolicitud: '2026-03-05', estado: 'aprobado', documentos: true },
  { id: 'SOL-006', vendedor: 'Fernando Diaz', iniciales: 'FD', carrera: 'Ing. Mecanica', tipo: 'Servicios', fechaSolicitud: '2026-03-09', estado: 'pendiente', documentos: true },
];


// ==========================================
// ICONOS SVG (Heroicons)
// ==========================================

const ICONS = {
  search: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>`,
  cart: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/></svg>`,
  user: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"/></svg>`,
  menu: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>`,
  close: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>`,
  star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clip-rule="evenodd"/></svg>`,
  starEmpty: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>`,
  package: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"/></svg>`,
  chart: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>`,
  shield: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/></svg>`,
  home: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg>`,
  store: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z"/></svg>`,
  arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg>`,
  eye: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/></svg>`,
  plus: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>`,
  minus: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14"/></svg>`,
  filter: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"/></svg>`,
  trash: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>`,
  pencil: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"/></svg>`,
  bell: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"/></svg>`,
  warning: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/></svg>`,
  users: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>`,
  money: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>`,
};


// ==========================================
// FUNCIONES UTILITARIAS
// ==========================================

/** Genera HTML de estrellas de rating */
function renderStars(rating, size = 'w-4 h-4') {
  let html = '<div class="stars flex items-center gap-0.5">';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += `<span class="star text-yellow-400">${ICONS.star}</span>`;
    } else {
      html += `<span class="star-empty text-gray-300">${ICONS.starEmpty}</span>`;
    }
  }
  html += `<span class="ml-1 text-sm text-gray-500">(${rating})</span>`;
  html += '</div>';
  return html;
}

/** Formatea precio en MXN */
function formatPrice(price) {
  return `$${price.toFixed(2)} MXN`;
}

/** Genera avatar con iniciales */
function renderAvatar(initials, size = 'w-10 h-10', bgColor = 'bg-blue-900') {
  return `<div class="avatar-initials ${size} ${bgColor} text-white text-sm">${initials}</div>`;
}

/** Obtener nombre de categoria por ID */
function getCategoryName(id) {
  const cat = CATEGORIAS.find(c => c.id === id);
  return cat ? cat.nombre : 'Sin categoria';
}

/** Obtener badge de estado */
function getStatusBadge(estado) {
  const estados = {
    solicitado: { class: 'badge-warning', text: 'Solicitado' },
    aceptado: { class: 'badge-info', text: 'Aceptado' },
    entregado: { class: 'badge-success', text: 'Entregado' },
    cancelado: { class: 'badge-danger', text: 'Cancelado' },
    aprobado: { class: 'badge-success', text: 'Aprobado' },
    pendiente: { class: 'badge-pending', text: 'Pendiente' },
    rechazado: { class: 'badge-danger', text: 'Rechazado' },
  };
  const e = estados[estado] || { class: 'badge-info', text: estado };
  return `<span class="badge ${e.class}">${e.text}</span>`;
}


// ==========================================
// NAVBAR DINAMICA
// ==========================================

function renderNavbar(activePage = '') {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  nav.innerHTML = `
    <nav class="navbar-glass fixed top-0 left-0 right-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <a href="index.html" class="flex items-center gap-2 text-white font-bold text-lg">
            <div class="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span class="text-blue-900 font-black text-sm">IT</span>
            </div>
            <span class="hidden sm:block">Marketplace <span class="text-blue-300">ITVER</span></span>
          </a>
          
          <!-- Menu Desktop -->
          <div class="hidden md:flex items-center gap-1">
            <a href="index.html" class="px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activePage === 'inicio' ? 'bg-white/15 text-white' : 'text-blue-200 hover:text-white hover:bg-white/10'}">Inicio</a>
            <a href="catalogo.html" class="px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activePage === 'catalogo' ? 'bg-white/15 text-white' : 'text-blue-200 hover:text-white hover:bg-white/10'}">Catalogo</a>
            <a href="dashboard-vendedor.html" class="px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activePage === 'dashboard' ? 'bg-white/15 text-white' : 'text-blue-200 hover:text-white hover:bg-white/10'}">Mi Tienda</a>
            <a href="admin-cesa.html" class="px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activePage === 'admin' ? 'bg-white/15 text-white' : 'text-blue-200 hover:text-white hover:bg-white/10'}">CESA</a>
          </div>
          
          <!-- Actions -->
          <div class="flex items-center gap-3">
            <a href="catalogo.html" class="text-blue-200 hover:text-white transition-colors">${ICONS.search}</a>
            <a href="#" class="text-blue-200 hover:text-white transition-colors relative">
              ${ICONS.cart}
              <span class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
            </a>
            <a href="login.html" class="hidden sm:flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors">
              ${ICONS.user}
              <span>Entrar</span>
            </a>
            <!-- Mobile menu button -->
            <button id="mobile-menu-btn" class="md:hidden text-white p-1">
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </div>
      
      <!-- Mobile Menu -->
      <div id="mobile-menu" class="md:hidden hidden bg-blue-950/95 border-t border-white/10">
        <div class="px-4 py-3 space-y-1">
          <a href="index.html" class="block px-3 py-2 rounded-lg text-sm font-medium ${activePage === 'inicio' ? 'bg-white/15 text-white' : 'text-blue-200 hover:bg-white/10'}">Inicio</a>
          <a href="catalogo.html" class="block px-3 py-2 rounded-lg text-sm font-medium ${activePage === 'catalogo' ? 'bg-white/15 text-white' : 'text-blue-200 hover:bg-white/10'}">Catalogo</a>
          <a href="dashboard-vendedor.html" class="block px-3 py-2 rounded-lg text-sm font-medium ${activePage === 'dashboard' ? 'bg-white/15 text-white' : 'text-blue-200 hover:bg-white/10'}">Mi Tienda</a>
          <a href="admin-cesa.html" class="block px-3 py-2 rounded-lg text-sm font-medium ${activePage === 'admin' ? 'bg-white/15 text-white' : 'text-blue-200 hover:bg-white/10'}">CESA</a>
          <a href="login.html" class="block px-3 py-2 rounded-lg text-sm font-medium text-blue-200 hover:bg-white/10">Iniciar Sesion</a>
        </div>
      </div>
    </nav>
  `;

  // Toggle mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
}


// ==========================================
// FOOTER DINAMICO
// ==========================================

function renderFooter() {
  const footer = document.getElementById('footer');
  if (!footer) return;

  footer.innerHTML = `
    <footer class="bg-gray-900 text-gray-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <!-- Branding -->
          <div class="md:col-span-1">
            <div class="flex items-center gap-2 mb-4">
              <div class="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span class="text-blue-900 font-black text-sm">IT</span>
              </div>
              <span class="text-white font-bold text-lg">Marketplace <span class="text-blue-400">ITVER</span></span>
            </div>
            <p class="text-sm text-gray-400 leading-relaxed">
              Plataforma de comercio estudiantil del Instituto Tecnologico de Veracruz. Compra y vende de forma segura.
            </p>
          </div>
          
          <!-- Links rapidos -->
          <div>
            <h4 class="text-white font-semibold mb-4">Navegacion</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="index.html" class="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="catalogo.html" class="hover:text-white transition-colors">Catalogo</a></li>
              <li><a href="login.html" class="hover:text-white transition-colors">Iniciar Sesion</a></li>
              <li><a href="login.html" class="hover:text-white transition-colors">Registrarse</a></li>
            </ul>
          </div>
          
          <!-- Informacion -->
          <div>
            <h4 class="text-white font-semibold mb-4">Informacion</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="hover:text-white transition-colors">Como Funciona</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Reglamento CESA</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Politica de Privacidad</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Terminos de Uso</a></li>
            </ul>
          </div>
          
          <!-- Contacto -->
          <div>
            <h4 class="text-white font-semibold mb-4">Contacto</h4>
            <ul class="space-y-2 text-sm">
              <li class="flex items-center gap-2">
                <span>Instituto Tecnologico de Veracruz</span>
              </li>
              <li>
                <a href="mailto:marketplace@veracruz.tecnm.mx" class="hover:text-white transition-colors">marketplace@veracruz.tecnm.mx</a>
              </li>
              <li>
                <span>Miguel Angel de Quevedo 2779, Veracruz, Ver.</span>
              </li>
            </ul>
          </div>
        </div>
        
        <!-- Bottom -->
        <div class="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-sm text-gray-500">2026 Marketplace ITVER. Proyecto estudiantil del TecNM.</p>
          <p class="text-sm text-gray-500">Regulado por CESA - Comite Ejecutivo de la Sociedad de Alumnos</p>
        </div>
      </div>
    </footer>
  `;
}


// ==========================================
// SISTEMA DE TOASTS / NOTIFICACIONES
// ==========================================

function showToast(message, type = 'info', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()" class="ml-2 opacity-70 hover:opacity-100">${ICONS.close}</button>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}


// ==========================================
// MODAL REUTILIZABLE
// ==========================================

function showModal(title, content, onConfirm = null) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal-content">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-bold text-gray-800">${title}</h3>
        <button class="modal-close text-gray-400 hover:text-gray-600">${ICONS.close}</button>
      </div>
      <div class="mb-6 text-gray-600">${content}</div>
      <div class="flex justify-end gap-3">
        <button class="modal-close px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium text-sm">Cancelar</button>
        ${onConfirm ? '<button class="modal-confirm btn-itver text-sm">Confirmar</button>' : ''}
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('active'));

  // Close handlers
  overlay.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      overlay.classList.remove('active');
      setTimeout(() => overlay.remove(), 300);
    });
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      setTimeout(() => overlay.remove(), 300);
    }
  });

  if (onConfirm) {
    overlay.querySelector('.modal-confirm').addEventListener('click', () => {
      onConfirm();
      overlay.classList.remove('active');
      setTimeout(() => overlay.remove(), 300);
    });
  }
}


// ==========================================
// ANIMACION DE CONTADORES
// ==========================================

function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const counter = setInterval(() => {
    start += step;
    if (start >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(start).toLocaleString();
    }
  }, 16);
}

/** Observer para animar contadores al ser visibles */
function initCounterObserver() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-counter'));
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}


// ==========================================
// INICIALIZACION GLOBAL
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // Detectar pagina activa para resaltar en navbar
  const path = window.location.pathname;
  let activePage = '';
  if (path.includes('index') || path.endsWith('/')) activePage = 'inicio';
  else if (path.includes('catalogo')) activePage = 'catalogo';
  else if (path.includes('dashboard')) activePage = 'dashboard';
  else if (path.includes('admin')) activePage = 'admin';
  else if (path.includes('login')) activePage = 'login';

  renderNavbar(activePage);
  renderFooter();
  initCounterObserver();
});
