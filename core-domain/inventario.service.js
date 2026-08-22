// core-domain/inventario.service.js
import { cumpleContrato } from './repositorio.interface.js';

export class ServicioInventario {
  constructor(repositorioProducto) {
    cumpleContrato(repositorioProducto, 'RepositorioProducto');
    this.repositorioProducto = repositorioProducto;
  }

  consultarStock(productoId) {
    const producto = this.repositorioProducto.obtenerPorId(productoId);
    if (!producto) {
      throw new Error(`Producto ${productoId} no existe`);
    }
    return producto.stock;
  }

  validarStockSuficiente(detalles) {
    return detalles.every((detalle) => {
      const stockDisponible = this.consultarStock(detalle.productoId);
      return stockDisponible >= detalle.cantidad;
    });
  }

  descontarStock(detalles) {
    if (!this.validarStockSuficiente(detalles)) {
      throw new Error('Stock insuficiente para completar la operación');
    }
    detalles.forEach((detalle) => {
      this.repositorioProducto.actualizarStock(
        detalle.productoId,
        -detalle.cantidad
      );
    });
  }

  productosConStockBajo() {
    return this.repositorioProducto
      .listarTodos()
      .filter((p) => p.stock <= p.stockMinimo);
  }
}