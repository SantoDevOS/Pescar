# Proyecto Integrador - Módulo 2: Motor de Datos y Decisiones
**Emprendimiento:** Belleza Integral  
**Rubro:** Estética, belleza y cuidado personal  

---

## 1. Diccionario de Datos del Sistema

A continuación se detallan las variables y constantes declaradas en el motor de turnos, adaptadas del Módulo 1 a JavaScript respetando la convención `camelCase` (y `UPPER_SNAKE_CASE` para constantes) junto con sus respectivos tipos de datos:

| N.º | Identificador | Declaración | Tipo de Dato | Descripción / Propósito |
| :--- | :--- | :---: | :---: | :--- |
| **1** | `NOMBRE_NEGOCIO` | `const` | `String` | Almacena el nombre comercial del emprendimiento (`"Belleza Integral"`). |
| **2** | `IVA_PORCENTAJE` | `const` | `Number` | Define el porcentaje de IVA aplicable (`0.21`, equivalente al 21%). |
| **3** | `nombreCliente` | `let` | `String` | Almacena el nombre y apellido del cliente que solicita un turno. |
| **4** | `servicioSeleccionado` | `let` | `String` | Identifica el tratamiento de belleza elegido del catálogo (`"Manicuría tradicional"`, `"Limpieza facial profunda"`, `"Perfilado de cejas"`, `"Lifting de pestañas"`). |
| **5** | `precioBaseServicio` | `let` | `Number` | Monto numérico original correspondiente al servicio seleccionado. |
| **6** | `cuposDisponiblesDia` | `let` | `Number` | Cantidad de lugares disponibles en la agenda para la fecha solicitada. |
| **7** | `agendaAbierta` | `let` | `Boolean` | Indica si la agenda del establecimiento está habilitada (`true`) o bloqueada (`false`). |
| **8** | `esClienteVIP` | `let` | `Boolean` | Indica si el cliente posee categoría preferencial (`true` o `false`). |
| **9** | `codigoCuponIngresado` | `let` | `String` | Código promocional ingresado por el cliente (por ejemplo, `"PROMO20"` o cadena vacía `""`). |
| **10** | `turnoConfirmado` | `let` | `Boolean` | Indica si la reserva fue confirmada (`true`) o quedó rechazada/pendiente (`false`). |

---

## 2. Definición de Reglas de Negocio en Lenguaje Humano

### Regla 1: Autorización de Reserva y Control de Agenda
> **"SI** los cupos disponibles en el día son mayores a cero (`cuposDisponiblesDia > 0`) **Y** la agenda del negocio no está bloqueada (`agendaAbierta === true`), **ENTONCES** la reserva se autoriza (`turnoConfirmado = true`) y se descuenta un cupo de la disponibilidad diaria (`cuposDisponiblesDia--`). **SINO**, la reserva se rechaza por falta de disponibilidad o agenda cerrada."

### Regla 2: Cálculo de Tarifas y Descuentos Comprobados
> **"SI** la reserva está autorizada (`turnoConfirmado === true`) **Y** (el cliente es VIP `esClienteVIP === true` **O** el código de cupón ingresado es igual a `'PROMO20'`), **ENTONCES** se aplica un 20% de descuento sobre el precio base del servicio, se suma el 21% de IVA sobre el monto con descuento y se muestra el resumen de facturación. **SINO**, el precio se mantiene sin descuento (`0%`) y se calcula el 21% de IVA sobre el precio base."

---

## 3. Verificación con Múltiples Escenarios de Prueba

El archivo `motor_turnos.js` ejecuta automáticamente tres escenarios con los servicios y precios definidos en el Módulo 1:

1. **Escenario A (Cliente Estándar con Cupo):** `esClienteVIP = false`, `codigoCuponIngresado = ""`, `cuposDisponiblesDia = 2` (*Manicuría tradicional* - `$12.000`). Autoriza el turno, descuenta 1 cupo y cobra tarifa estándar + IVA (`$14.520.00`).
2. **Escenario B (Cliente VIP con Descuento):** `esClienteVIP = true`, `codigoCuponIngresado = "PROMO20"`, `cuposDisponiblesDia = 5` (*Limpieza facial profunda* - `$20.000`). Autoriza el turno, aplica 20% de descuento (`-$4.000.00`) + IVA (`$19.360.00`).
3. **Escenario C (Sin Disponibilidad):** `cuposDisponiblesDia = 0` (*Perfilado de cejas* - `$8.000`). Rechaza la reserva y finaliza sin emitir cobro.