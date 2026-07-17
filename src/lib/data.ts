export interface Maquina {
  id: string;
  nombre: string;
  tipo: string;
  estado: 'Encendida' | 'Apagada' | 'Mantenimiento' | 'Movimiento';
  combustible: number; // Porcentaje
  horometro: number;
  operador: string;
  lat: number;
  lng: number;
  dieselHoy: number;
  proximoMantenimiento: string;
  imagen?: string;
}

export const maquinaria: Maquina[] = [
  {
    id: "M001",
    nombre: "Excavadora CAT 320",
    tipo: "Excavadora",
    estado: "Encendida",
    combustible: 65,
    horometro: 1245.5,
    operador: "Juan Pérez",
    lat: 19.4326,
    lng: -99.1332,
    dieselHoy: 85,
    proximoMantenimiento: "2026-05-20"
  },
  {
    id: "M002",
    nombre: "Retroexcavadora JD 310L",
    tipo: "Retroexcavadora",
    estado: "Mantenimiento",
    combustible: 42,
    horometro: 890.2,
    operador: "Pedro Gómez",
    lat: 19.4284,
    lng: -99.1276,
    dieselHoy: 45,
    proximoMantenimiento: "2026-04-28"
  },
  {
    id: "M003",
    nombre: "Grúa Liebherr LTM",
    tipo: "Grúa",
    estado: "Apagada",
    combustible: 88,
    horometro: 456.8,
    operador: "Roberto Díaz",
    lat: 19.4350,
    lng: -99.1412,
    dieselHoy: 0,
    proximoMantenimiento: "2026-06-15"
  },
  {
    id: "M004",
    nombre: "Camión Volteo Kenworth",
    tipo: "Transporte",
    estado: "Movimiento",
    combustible: 15,
    horometro: 3421.1,
    operador: "Luis Torres",
    lat: 19.4190,
    lng: -99.1300,
    dieselHoy: 120,
    proximoMantenimiento: "2026-05-05"
  }
];

export interface Trabajador {
  id: string;
  nombre: string;
  puesto: string;
  estado: 'Activo' | 'Inactivo' | 'Vacaciones';
  entrada: string;
  telefono: string;
  proyectos: string[];
  avatar: string;
  sueldoFiscal: number;    // Lo que se paga por tarjeta (IMSS)
  sueldoEfectivo: number;  // El "complemento" en efectivo
  metodoPago: 'Tarjeta' | 'Efectivo' | 'Mixto';
}

export const trabajadores: Trabajador[] = [
  {
    id: "T001",
    nombre: "Juan Pérez",
    puesto: "Operador de Excavadora",
    estado: "Activo",
    entrada: "07:05 AM",
    telefono: "555-0123",
    proyectos: ["Valle Sur"],
    avatar: "JP",
    sueldoFiscal: 2500,
    sueldoEfectivo: 3500,
    metodoPago: 'Mixto'
  },
  {
    id: "T002",
    nombre: "Pedro Gómez",
    puesto: "Operador de Retro",
    estado: "Activo",
    entrada: "06:58 AM",
    telefono: "555-4567",
    proyectos: ["Remodelación Centro"],
    avatar: "PG",
    sueldoFiscal: 2500,
    sueldoEfectivo: 3000,
    metodoPago: 'Mixto'
  },
  {
    id: "T003",
    nombre: "Ana Martínez",
    puesto: "Administradora de Obra",
    estado: "Activo",
    entrada: "08:30 AM",
    telefono: "555-8899",
    proyectos: ["General"],
    avatar: "AM",
    sueldoFiscal: 12000,
    sueldoEfectivo: 0,
    metodoPago: 'Tarjeta'
  },
  {
    id: "T004",
    nombre: "Luis Torres",
    puesto: "Chofer de Volteo",
    estado: "Activo",
    entrada: "08:15 AM",
    telefono: "555-3344",
    proyectos: ["Valle Sur"],
    avatar: "LT",
    sueldoFiscal: 2200,
    sueldoEfectivo: 2800,
    metodoPago: 'Mixto'
  }
];

export interface HitoProgreso {
  fecha: string;
  planificado: number; // Porcentaje 0-100
  real: number;        // Porcentaje 0-100
}

export interface Proyecto {
  id: string;
  nombre: string;
  cliente: string;
  presupuesto: number;
  gastado: number;
  progreso: number; // Porcentaje
  estado: 'En Proceso' | 'Finalizado' | 'Pausado';
  ubicacion: string;
  fechaInicio: string;
  fechaFin: string;
  historicoProgreso?: HitoProgreso[];
}

export const proyectos: Proyecto[] = [
  {
    id: "P001",
    nombre: "Fraccionamiento Valle Sur",
    cliente: "Inmobiliaria ARCO",
    presupuesto: 1200000,
    gastado: 950000,
    progreso: 85,
    estado: "En Proceso",
    ubicacion: "Querétaro, Qro.",
    fechaInicio: "2025-01-10",
    fechaFin: "2025-05-30",
    historicoProgreso: [
      { fecha: "Ene", planificado: 10, real: 8 },
      { fecha: "Feb", planificado: 30, real: 25 },
      { fecha: "Mar", planificado: 50, real: 48 },
      { fecha: "Abr", planificado: 75, real: 72 },
      { fecha: "May", planificado: 90, real: 85 }
    ]
  },
  {
    id: "P002",
    nombre: "Remodelación Centro Histórico",
    cliente: "Gobierno CDMX",
    presupuesto: 4500000,
    gastado: 1200000,
    progreso: 32,
    estado: "En Proceso",
    ubicacion: "Centro, CDMX",
    fechaInicio: "2025-03-01",
    fechaFin: "2025-12-15",
    historicoProgreso: [
      { fecha: "Mar", planificado: 15, real: 10 },
      { fecha: "Abr", planificado: 30, real: 28 },
      { fecha: "May", planificado: 45, real: 32 }
    ]
  },
  {
    id: "P003",
    nombre: "Puente Atizapán",
    cliente: "SCT",
    presupuesto: 8900000,
    gastado: 8900000,
    progreso: 100,
    estado: "Finalizado",
    ubicacion: "Atizapán, EdoMex",
    fechaInicio: "2024-06-15",
    fechaFin: "2025-04-20",
    historicoProgreso: [
      { fecha: "Nov", planificado: 20, real: 20 },
      { fecha: "Dic", planificado: 45, real: 40 },
      { fecha: "Ene", planificado: 70, real: 72 },
      { fecha: "Feb", planificado: 90, real: 88 },
      { fecha: "Mar", planificado: 100, real: 100 }
    ]
  }
];


export interface CargaCombustible {
  id: string;
  maquinaId: string;
  fecha: string;
  litros: number;
  costo: number;
  operador: string;
  lugar: string;
}

export const cargasCombustible: CargaCombustible[] = [
  { id: "F001", maquinaId: "M001", fecha: "2025-04-27", litros: 150, costo: 3450, operador: "Juan Pérez", lugar: "Gasolinera Norte" },
  { id: "F002", maquinaId: "M004", fecha: "2025-04-27", litros: 200, costo: 4600, operador: "Luis Torres", lugar: "Autoconsumo Obra Valle Sur" },
  { id: "F003", maquinaId: "M002", fecha: "2025-04-26", litros: 80, costo: 1840, operador: "Pedro Gómez", lugar: "Gasolinera Centro" },
];

export interface RegistroAsistencia {
  id: string;
  trabajadorId: string;
  fecha: string;
  horaEntrada: string;
  horaSalida?: string;
  estado: 'Puntual' | 'Retardo' | 'Falta' | 'Justificado';
  ubicacion: string;
}

export const registrosAsistencia: RegistroAsistencia[] = [
  { id: "A001", trabajadorId: "T001", fecha: "2025-04-27", horaEntrada: "07:05 AM", estado: "Puntual", ubicacion: "Obra Valle Sur" },
  { id: "A002", trabajadorId: "T002", fecha: "2025-04-27", horaEntrada: "06:58 AM", estado: "Puntual", ubicacion: "Obra Centro" },
  { id: "A003", trabajadorId: "T004", fecha: "2025-04-27", horaEntrada: "08:15 AM", estado: "Retardo", ubicacion: "Obra Valle Sur" },
  { id: "A004", trabajadorId: "T003", fecha: "2025-04-27", horaEntrada: "08:30 AM", estado: "Puntual", ubicacion: "Oficina Central" },
];

export interface ArticuloInventario {
  id: string;
  nombre: string;
  categoria: string;
  stock: number;
  stockMinimo: number;
  unidad: string;
  precioUnitario: number;
  proveedor: string;
}

export const inventario: ArticuloInventario[] = [
  { id: "I001", nombre: "Filtro de Aceite CAT", categoria: "Refacciones", stock: 12, stockMinimo: 5, unidad: "Pza", precioUnitario: 450, proveedor: "CAT México" },
  { id: "I002", nombre: "Aceite Hidráulico SAE 10W", categoria: "Lubricantes", stock: 45, stockMinimo: 100, unidad: "Galones", precioUnitario: 1200, proveedor: "Lubricantes Especializados" },
  { id: "I003", nombre: "Llanta para Volteo 11R22.5", categoria: "Neumáticos", stock: 4, stockMinimo: 4, unidad: "Pza", precioUnitario: 8500, proveedor: "Michelin" },
];

export interface RegistroMantenimiento {
  id: string;
  maquinaId: string;
  tipo: 'Correctivo' | 'Preventivo';
  descripcion: string;
  fecha: string;
  horasServicio: number;
  costo: number;
  proximoServicioHoras: number;
}

export const mantenimiento: RegistroMantenimiento[] = [
  { id: "S001", maquinaId: "M001", tipo: "Preventivo", descripcion: "Cambio de aceite y filtros de motor", fecha: "2025-04-10", horasServicio: 1200, costo: 5500, proximoServicioHoras: 1450 },
  { id: "S002", maquinaId: "M002", tipo: "Correctivo", descripcion: "Reparación de manguera hidráulica", fecha: "2025-04-20", horasServicio: 880, costo: 2200, proximoServicioHoras: 1100 },
];

export interface Cliente {
  id: string;
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  obrasActivas: number;
}

export const clientes: Cliente[] = [
  { id: "C001", nombre: "Ing. Alberto Ruiz", empresa: "Inmobiliaria ARCO", correo: "aruiz@arco.com", telefono: "555-9988", obrasActivas: 1 },
  { id: "C002", nombre: "Lic. Martha Silva", empresa: "Gobierno CDMX", correo: "msilva@gob.mx", telefono: "555-1122", obrasActivas: 1 },
];

export interface Cotizacion {
  id: string;
  clienteId: string;
  descripcion: string;
  monto: number;
  fecha: string;
  estado: 'Pendiente' | 'Aceptada' | 'Rechazada';
}

export const cotizaciones: Cotizacion[] = [
  { id: "Q001", clienteId: "C001", descripcion: "Renta de Excavadora 320 por 100 horas", monto: 125000, fecha: "2025-04-25", estado: "Aceptada" },
  { id: "Q002", clienteId: "C001", descripcion: "Movimiento de tierras Valle Sur - Fase 2", monto: 450000, fecha: "2025-04-27", estado: "Pendiente" },
];

export interface Transaccion {
  id: string;
  tipo: 'Ingreso' | 'Egreso';
  categoria: string;
  monto: number;
  fecha: string;
  descripcion: string;
}

export const finanzas: Transaccion[] = [
  { id: "TX001", tipo: "Egreso", categoria: "Combustible", monto: 4600, fecha: "2025-04-27", descripcion: "Carga diésel M004" },
  { id: "TX002", tipo: "Ingreso", categoria: "Pago Cliente", monto: 125000, fecha: "2025-04-26", descripcion: "Anticipo Renta Excavadora" },
  { id: "TX003", tipo: "Egreso", categoria: "Nómina", monto: 45000, fecha: "2025-04-25", descripcion: "Pago semana 16 - Operadores" },
];

export interface Documento {
  id: string;
  nombre: string;
  tipo: 'Contrato' | 'ID' | 'Factura' | 'Manual';
  fecha: string;
  tamano: string;
  propietario: string;
}

export const documentos: Documento[] = [
  { id: "D001", nombre: "Contrato_Valle_Sur_Fase1.pdf", tipo: "Contrato", fecha: "2025-01-10", tamano: "2.4 MB", propietario: "Inmobiliaria ARCO" },
  { id: "D002", nombre: "INE_Juan_Perez.jpg", tipo: "ID", fecha: "2025-02-15", tamano: "1.2 MB", propietario: "Juan Pérez" },
  { id: "D003", nombre: "Factura_Diesel_Abril.pdf", tipo: "Factura", fecha: "2025-04-27", tamano: "0.5 MB", propietario: "SVR Constructora" },
];

export interface Incidente {
  id: string;
  titulo: string;
  descripcion: string;
  prioridad: 'Baja' | 'Media' | 'Alta' | 'Crítica';
  estado: 'Abierto' | 'En Revisión' | 'Resuelto';
  fecha: string;
  maquinaId?: string;
  obra: string;
}

export const incidentes: Incidente[] = [
  { id: "IN001", titulo: "Fuga de aceite hidráulico", descripcion: "Se detectó fuga en manguera principal", prioridad: "Alta", estado: "En Revisión", fecha: "2025-04-27", maquinaId: "M001", obra: "Valle Sur" },
  { id: "IN002", titulo: "Retraso por clima", descripcion: "Lluvia intensa impidió colado de losa", prioridad: "Baja", estado: "Abierto", fecha: "2025-04-26", obra: "Remodelación Centro" },
];

export interface Bitacora {
  id: string;
  maquinaId: string;
  actividad: string;
  horas: number;
  fecha: string;
  obra: string;
}

export const operaciones: Bitacora[] = [
  { id: "B001", maquinaId: "M001", actividad: "Excavación para cimentación profunda", horas: 8, fecha: "2025-04-27", obra: "Valle Sur" },
  { id: "B002", maquinaId: "M004", actividad: "Acarreo de escombro a tiro autorizado", horas: 6, fecha: "2025-04-27", obra: "Valle Sur" },
];

export interface LecturaHorometro {
  id: string;
  maquinaId: string;
  fecha: string;
  lecturaInicial: number;
  lecturaFinal: number;
  horasTrabajadas: number;
}

export const lecturasHorometro: LecturaHorometro[] = [
  { id: "H001", maquinaId: "M001", fecha: "2025-04-27", lecturaInicial: 1237.5, lecturaFinal: 1245.5, horasTrabajadas: 8 },
  { id: "H002", maquinaId: "M002", fecha: "2025-04-27", lecturaInicial: 885.2, lecturaFinal: 890.2, horasTrabajadas: 5 },
  { id: "H003", maquinaId: "M004", fecha: "2025-04-27", lecturaInicial: 3415.1, lecturaFinal: 3421.1, horasTrabajadas: 6 },
];

export interface ReporteCampo {
  id: string;
  tipo: 'Mecanico' | 'Operador' | 'Pipero' | 'Checador';
  usuario: string;
  maquinaId?: string;
  obra: string;
  fecha: string;
  hora: string;
  descripcion: string;
  estado: 'Pendiente' | 'Visto' | 'Atendido';
  detalles?: any;
}

export const reportesCampo: ReporteCampo[] = [
  { 
    id: "RC001", 
    tipo: "Mecanico", 
    usuario: "Ricardo M.", 
    maquinaId: "M001", 
    obra: "Valle Sur", 
    fecha: "2025-04-27", 
    hora: "10:30 AM", 
    descripcion: "Se completó reparación de cadena izquierda. Tensor ajustado.",
    estado: "Pendiente"
  },
  { 
    id: "RC002", 
    tipo: "Pipero", 
    usuario: "Marcos G.", 
    maquinaId: "M004", 
    obra: "Valle Sur", 
    fecha: "2025-04-27", 
    hora: "02:15 PM", 
    descripcion: "Suministro de 200L de diésel. Tanque lleno.",
    estado: "Visto",
    detalles: { litros: 200, costo: 4600 }
  },
  { 
    id: "RC003", 
    tipo: "Operador", 
    usuario: "Juan P.", 
    maquinaId: "M001", 
    obra: "Valle Sur", 
    fecha: "2025-04-27", 
    hora: "07:15 AM", 
    descripcion: "Reporte matutino: Aceite OK, Agua OK, Diésel 65%. Listo para trabajar.",
    estado: "Atendido"
  }
];

export interface APUItem {
  nombre: string;
  unidad: string;
  cantidad: number;
  costoUnitario: number;
}

export interface APUTemplate {
  id: string;
  nombre: string;
  unidad: string;
  materiales: APUItem[];
  manoDeObra: APUItem[];
  maquinaria: APUItem[];
}

export const apuTemplates: APUTemplate[] = [
  {
    id: "APU001",
    nombre: "Colado de Losa de Concreto f'c=250 kg/cm²",
    unidad: "m²",
    materiales: [
      { nombre: "Concreto Premezclado f'c=250", unidad: "m³", cantidad: 0.12, costoUnitario: 2200 },
      { nombre: "Malla Electrosoldada 6-6/10-10", unidad: "m²", cantidad: 1.15, costoUnitario: 45 },
      { nombre: "Madera para Cimbra (Uso)", unidad: "pt", cantidad: 2.5, costoUnitario: 18 }
    ],
    manoDeObra: [
      { nombre: "Cuadrilla de Albañilería (1 Oficial + 2 Ayudantes)", unidad: "jor", cantidad: 0.05, costoUnitario: 1800 },
      { nombre: "Cabo de Oficios", unidad: "jor", cantidad: 0.005, costoUnitario: 2200 }
    ],
    maquinaria: [
      { nombre: "Vibrador para Concreto 4HP", unidad: "hr", cantidad: 0.2, costoUnitario: 150 },
      { nombre: "Herramienta Menor (3% Mano de Obra)", unidad: "%mo", cantidad: 1, costoUnitario: 3.5 }
    ]
  },
  {
    id: "APU002",
    nombre: "Excavación Mecánica en Terreno Tipo B",
    unidad: "m³",
    materiales: [],
    manoDeObra: [
      { nombre: "Cuadrilla de Operación (1 Operador + 1 Ayudante)", unidad: "jor", cantidad: 0.02, costoUnitario: 2000 },
      { nombre: "Ayudante general (limpieza)", unidad: "jor", cantidad: 0.04, costoUnitario: 700 }
    ],
    maquinaria: [
      { nombre: "Excavadora CAT 320 (incluye diésel)", unidad: "hr", cantidad: 0.15, costoUnitario: 850 },
      { nombre: "Herramienta Menor", unidad: "%mo", cantidad: 1, costoUnitario: 2.0 }
    ]
  },
  {
    id: "APU003",
    nombre: "Muro de Block de Concreto 15x20x40 cm",
    unidad: "m²",
    materiales: [
      { nombre: "Block de Concreto 15x20x40", unidad: "pza", cantidad: 12.5, costoUnitario: 14 },
      { nombre: "Mortero Cemento-Arena 1:5", unidad: "m³", cantidad: 0.015, costoUnitario: 1600 },
      { nombre: "Andamios (Renta)", unidad: "día", cantidad: 0.1, costoUnitario: 50 }
    ],
    manoDeObra: [
      { nombre: "Cuadrilla de Albañiles (1 Oficial + 1 Ayudante)", unidad: "jor", cantidad: 0.08, costoUnitario: 1400 }
    ],
    maquinaria: [
      { nombre: "Revolvedora de Concreto 1 saco", unidad: "hr", cantidad: 0.1, costoUnitario: 80 }
    ]
  }
];

export interface DespachoMaquina {
  id: string;
  maquinaId: string;
  proyectoId: string;
  fechaInicio: string;
  fechaFin: string;
}

export const despachosFlota: DespachoMaquina[] = [
  {
    id: "DSP001",
    maquinaId: "M001",
    proyectoId: "P001",
    fechaInicio: "2025-04-20",
    fechaFin: "2025-05-02"
  },
  {
    id: "DSP002",
    maquinaId: "M002",
    proyectoId: "P002",
    fechaInicio: "2025-04-25",
    fechaFin: "2025-04-29"
  },
  {
    id: "DSP004",
    maquinaId: "M004",
    proyectoId: "P001",
    fechaInicio: "2025-04-22",
    fechaFin: "2025-04-30"
  }
];

