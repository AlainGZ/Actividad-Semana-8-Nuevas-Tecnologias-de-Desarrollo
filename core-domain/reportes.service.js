// core-domain/reportes.service.js
export class ServicioReportes {
    constructor(repositorioVenta) {
      this.repositorioVenta = repositorioVenta;
    }
  
    generarReporteVentas(desde, hasta) {
      const ventas = this.repositorioVenta.listarPorRango(desde, hasta);
      const totalVendido = ventas.reduce((acc, v) => acc + v.total, 0);
  
      return {
        periodo: { desde, hasta },
        totalVendido,
        cantidadTransacciones: ventas.length,
        ventas,
      };
    }
  }