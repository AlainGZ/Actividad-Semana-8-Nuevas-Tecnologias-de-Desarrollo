// version-avanzada/infra/repositorio-memoria.js
export class RepositorioProductoMemoria {
    constructor(productosIniciales = []) {
      this.productos = new Map(productosIniciales.map((p) => [p.id, p]));
    }
  
    obtenerPorId(id) {
      return this.productos.get(id) || null;
    }
  
    actualizarStock(id, cantidadDelta) {
      const producto = this.productos.get(id);
      if (producto) {
        producto.stock += cantidadDelta;
      }
    }
  
    listarTodos() {
      return Array.from(this.productos.values());
    }
  }
  
  export class RepositorioVentaMemoria {
    constructor() {
      this.ventas = [];
    }
  
    guardar(venta) {
      this.ventas.push(venta);
      return venta;
    }
  
    listarPorRango(desde, hasta) {
      return this.ventas.filter((v) => v.fecha >= desde && v.fecha <= hasta);
    }
  }