// version-avanzada/routes/api.routes.js
import { Router } from 'express';


export function crearApiRouter({ servicioInventario, servicioVentas, servicioReportes, repoProducto }) {
  const router = Router();

  router.get('/productos', (req, res) => {
    res.json(repoProducto.listarTodos());
  });

  router.get('/productos/stock-bajo', (req, res) => {
    res.json(servicioInventario.productosConStockBajo());
  });

  router.post('/ventas', (req, res) => {
    try {
      const venta = servicioVentas.registrarVenta(req.body.detalles);
      res.status(201).json(venta);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  router.get('/reportes/ventas', (req, res) => {
    const desde = new Date(req.query.desde);
    const hasta = new Date(req.query.hasta);
    res.json(servicioReportes.generarReporteVentas(desde, hasta));
  });

  return router;
}