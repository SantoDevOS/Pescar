// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: Belleza Integral
// =========================================================================

// 1. DICCIONARIO DE DATOS Y CONFIGURACIÓN INICIAL
const NOMBRE_NEGOCIO = "Belleza Integral";
const IVA_PORCENTAJE = 0.21;

// Datos de la solicitud de reserva actual
let nombreCliente = "Valentina Sosa";
let servicioSeleccionado = "Limpieza facial profunda";
let precioBaseServicio = 20000;
let cuposDisponiblesDia = 3;
let agendaAbierta = true;
let esClienteVIP = false;
let codigoCuponIngresado = "";
let turnoConfirmado = false;

/**
 * Ejecuta el motor de decisión de turnos y facturación de Belleza Integral
 * @param {string} escenarioTitulo - Nombre del caso de prueba a evaluar
 */
function procesarReservaTurno(escenarioTitulo) {
  console.log(`\n====================================================`);
  console.log(`${escenarioTitulo}`);
  console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO.toUpperCase()}`);
  console.log(`Procesando solicitud de reserva para: ${nombreCliente}`);
  console.log(`====================================================\n`);

  // 2. REGLA DE NEGOCIO 1: EVALUACIÓN DE DISPONIBILIDAD DE AGENDA (&&)
  turnoConfirmado = false;

  if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
    turnoConfirmado = true;
    cuposDisponiblesDia--; // Reducimos un cupo por la reserva tomada
    console.log(
      `[ÉXITO] Reserva pre-autorizada. Cupos restantes para el día: ${cuposDisponiblesDia}`
    );
  } else {
    console.log(
      `[RECHAZADO] No es posible reservar. Cupos agotados o agenda cerrada.`
    );
  }

  // 3. REGLA DE NEGOCIO 2: CÁLCULO DE DESCUENTOS Y TARIFA FINAL (||)
  if (turnoConfirmado === true) {
    let porcentajeDescuento = 0;

    // Evaluación con Operador Lógico OR (||)
    if (esClienteVIP === true || codigoCuponIngresado === "PROMO20") {
      porcentajeDescuento = 0.2;
      console.log(
        `[BENEFICIO] Se aplicó un 20% de descuento por categoría VIP o Cupón Válido.`
      );
    } else {
      console.log(`[TARIFA ESTÁNDAR] No se registran descuentos aplicables.`);
    }

    // Cálculos matemáticos
    const montoDescuento = precioBaseServicio * porcentajeDescuento;
    const precioConDescuento = precioBaseServicio - montoDescuento;
    const montoIVA = precioConDescuento * IVA_PORCENTAJE;
    const precioFinalTotal = precioConDescuento + montoIVA;

    // Muestra de resultados procesados con Template Literals
    console.log(`\n----------------------------------------------------`);
    console.log(`RESUMEN DE FACTURACIÓN DE TURNO - ${NOMBRE_NEGOCIO}:`);
    console.log(`- Cliente: ${nombreCliente}`);
    console.log(`- Servicio: ${servicioSeleccionado}`);
    console.log(`- Estado de reserva: Confirmada (${turnoConfirmado})`);
    console.log(`- Precio Base: $${precioBaseServicio.toFixed(2)}`);
    console.log(`- Descuento Aplicado: -$${montoDescuento.toFixed(2)}`);
    console.log(`- IVA (21%): +$${montoIVA.toFixed(2)}`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal.toFixed(2)}`);
    console.log(`----------------------------------------------------`);
  } else {
    console.log(`\nProceso finalizado sin emisión de cobro.`);
  }
}

// =========================================================================
// 4. VERIFICACIÓN CON MÚLTIPLES ESCENARIOS DE PRUEBA
// =========================================================================

// Escenario A: Cliente Estándar con Cupo
nombreCliente = "Lucía Fernández";
servicioSeleccionado = "Manicuría tradicional";
precioBaseServicio = 12000;
cuposDisponiblesDia = 2;
agendaAbierta = true;
esClienteVIP = false;
codigoCuponIngresado = "";
procesarReservaTurno("ESCENARIO A: CLIENTE ESTÁNDAR CON CUPO");

// Escenario B: Cliente VIP con Descuento
nombreCliente = "Camila Herrera";
servicioSeleccionado = "Limpieza facial profunda";
precioBaseServicio = 20000;
cuposDisponiblesDia = 5;
agendaAbierta = true;
esClienteVIP = true;
codigoCuponIngresado = "PROMO20";
procesarReservaTurno("ESCENARIO B: CLIENTE VIP CON DESCUENTO");

// Escenario C: Sin Disponibilidad
nombreCliente = "Martina Gómez";
servicioSeleccionado = "Perfilado de cejas";
precioBaseServicio = 8000;
cuposDisponiblesDia = 0;
agendaAbierta = true;
esClienteVIP = false;
codigoCuponIngresado = "";
procesarReservaTurno("ESCENARIO C: SIN DISPONIBILIDAD");