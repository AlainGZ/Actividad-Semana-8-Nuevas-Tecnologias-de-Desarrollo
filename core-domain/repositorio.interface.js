// core-domain/repositorio.interface.js

/**
 * @interface RepositorioProducto
 * @method obtenerPorId(id: string): Producto|null
 * @method actualizarStock(id: string, cantidadDelta: number): void
 * @method listarTodos(): Producto[]
 */

/**
 * @interface RepositorioVenta
 * @method guardar(venta: Venta): Venta
 * @method listarPorRango(desde: Date, hasta: Date): Venta[]
 */

export const CONTRATOS = Object.freeze({
    RepositorioProducto: ['obtenerPorId', 'actualizarStock', 'listarTodos'],
    RepositorioVenta: ['guardar', 'listarPorRango'],
  });
  
  /**
   * Verifica en tiempo de ejecución que un objeto cumple un contrato.
   * Se usa en los servicios para fallar rápido si se inyecta una
   * implementación incompleta (defensa adicional del principio D).
   */
  export function cumpleContrato(objeto, nombreContrato) {
    const metodosRequeridos = CONTRATOS[nombreContrato];
    const faltantes = metodosRequeridos.filter(
      (metodo) => typeof objeto[metodo] !== 'function'
    );
    if (faltantes.length > 0) {
      throw new Error(
        `El objeto no implementa ${nombreContrato}. Faltan: ${faltantes.join(', ')}`
      );
    }
    return true;
  }