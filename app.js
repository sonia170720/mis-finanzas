
"use strict";

// Configuración general de Mis Finanzas
const finanzas = {
    cuentas: [],
    movimientos: [],
    presupuestos: [],
    ahorros: [],
    productos: [],
    ventas: [],
    deudas: []
};

// Formato de pesos colombianos
function moneda(valor) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(valor);
}

// Calcular el 4x1000
function calcular4x1000(valor) {
    return valor * 0.004;
}

// Calcular ingresos
function totalIngresos() {
    return finanzas.movimientos
        .filter(m => m.tipo === "ingreso")
        .reduce((total, m) => total + m.valor, 0);
}

// Calcular gastos
function totalGastos() {
    return finanzas.movimientos
        .filter(m => m.tipo === "gasto")
        .reduce((total, m) => total + m.valor, 0);
}

// Calcular saldo de una cuenta
function saldoCuenta(cuenta) {
    return finanzas.movimientos.reduce((saldo, m) => {
        if (m.cuenta === cuenta.id) {
            if (m.tipo === "ingreso") saldo += m.valor;
            if (m.tipo === "gasto") saldo -= m.valor;
            if (m.tipo === "transferencia") saldo -= m.valor;
        }
        if (m.tipo === "transferencia" &&
            m.destino === cuenta.id) {
            saldo += m.valor;
        }
        return saldo;
    }, cuenta.saldoInicial);
}

// Calcular balance general
function balanceDisponible() {
    return finanzas.cuentas.reduce(
        (total, cuenta) => total + saldoCuenta(cuenta), 0
    );
}

// Calcular presupuesto restante
function presupuestoRestante(presupuesto) {
    const gastos = finanzas.movimientos
        .filter(m =>
            m.tipo === "gasto" &&
            m.categoria === presupuesto.categoria &&
            m.fecha.slice(0, 7) === presupuesto.mes
        )
        .reduce((total, m) => total + m.valor, 0);

    return presupuesto.monto - gastos;
}

// Calcular progreso de ahorro
function progresoAhorro(ahorro) {
    if (ahorro.meta <= 0) return 0;
    return (ahorro.acumulado / ahorro.meta) * 100;
}

// Calcular ganancias de una venta
function gananciaVenta(venta) {
    return venta.ingreso - venta.costo - venta.gastos;
}

// Calcular ganancias totales
function gananciasTotales() {
    return finanzas.ventas.reduce(
        (total, venta) => total + gananciaVenta(venta), 0
    );
}

// Calcular inventario disponible
function inventarioDisponible(producto) {
    const vendidos = finanzas.ventas
        .filter(v => v.producto === producto.id)
        .reduce((total, v) => total + v.cantidad, 0);

    return producto.cantidadInicial - vendidos;
}

// Calcular deuda pendiente
function deudaPendiente(deuda) {
    return deuda.monto - deuda.pagado;
}

console.log("Mis Finanzas: funciones básicas cargadas.");
