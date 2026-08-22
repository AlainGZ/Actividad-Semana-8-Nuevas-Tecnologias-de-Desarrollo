// core-domain/ventas.service.js
import { cumpleContrato } from './repositorio.interface.js';

export class ServicioVentas {
  constructor(repositorioVenta, servicioInventario) {
    cumpleContrato(repositorioVenta, 'RepositorioVenta');
    this.repositorioVenta = repositorioVenta;
    this.servicioInventario = servicioInventario;
  }

  registrarVenta(detalles) {
    if (!detalles || detalles.length === 0) {
      throw new Error('La venta debe contener al menos un producto');
    }

    if (!this.servicioInventario.validarStockSuficiente(detalles)) {
      throw new Error('No hay stock suficiente para uno o más productos');
    }

    const total = detalles.reduce(
      (acumulado, d) => acumulado + d.cantidad * d.precioUnitario,
      0
    );

    const venta = {
      id: this._generarId(),
      fecha: new Date(),
      detalles,
      total,
    };

    this.servicioInventario.descontarStock(detalles);
    return this.repositorioVenta.guardar(venta);
  }

  _generarId() {
    return (
      Date.now().toString(36) + Math.random().toString(36).substring(2, 8)
    );
  }
}