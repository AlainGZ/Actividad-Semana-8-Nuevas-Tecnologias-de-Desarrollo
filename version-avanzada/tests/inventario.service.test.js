// version-avanzada/tests/inventario.service.test.js
import { ServicioInventario } from '../../core-domain/inventario.service.js';


class RepositorioProductoFalso {
  constructor(productos) {
    this.productos = new Map(productos.map((p) => [p.id, p]));
  }
  obtenerPorId(id) {
    return this.productos.get(id) || null;
  }
  actualizarStock(id, delta) {
    const p = this.productos.get(id);
    if (p) p.stock += delta;
  }
  listarTodos() {
    return Array.from(this.productos.values());
  }
}

describe('ServicioInventario', () => {
  test('valida stock suficiente correctamente', () => {
    const repo = new RepositorioProductoFalso([
      { id: 'p1', nombre: 'Test', stock: 10, stockMinimo: 2 },
    ]);
    const servicio = new ServicioInventario(repo);

    expect(
      servicio.validarStockSuficiente([{ productoId: 'p1', cantidad: 5 }])
    ).toBe(true);

    expect(
      servicio.validarStockSuficiente([{ productoId: 'p1', cantidad: 20 }])
    ).toBe(false);
  });

  test('descuenta stock al vender', () => {
    const repo = new RepositorioProductoFalso([
      { id: 'p1', nombre: 'Test', stock: 10, stockMinimo: 2 },
    ]);
    const servicio = new ServicioInventario(repo);

    servicio.descontarStock([{ productoId: 'p1', cantidad: 3 }]);
    expect(servicio.consultarStock('p1')).toBe(7);
  });

  test('lanza error si intenta descontar más de lo disponible', () => {
    const repo = new RepositorioProductoFalso([
      { id: 'p1', nombre: 'Test', stock: 2, stockMinimo: 1 },
    ]);
    const servicio = new ServicioInventario(repo);

    expect(() =>
      servicio.descontarStock([{ productoId: 'p1', cantidad: 5 }])
    ).toThrow('Stock insuficiente');
  });

  test('identifica productos con stock bajo', () => {
    const repo = new RepositorioProductoFalso([
      { id: 'p1', nombre: 'Bajo', stock: 1, stockMinimo: 5 },
      { id: 'p2', nombre: 'Normal', stock: 20, stockMinimo: 5 },
    ]);
    const servicio = new ServicioInventario(repo);

    const bajos = servicio.productosConStockBajo();
    expect(bajos).toHaveLength(1);
    expect(bajos[0].id).toBe('p1');
  });
});