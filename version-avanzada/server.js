// version-avanzada/server.js
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import { ServicioInventario } from '../core-domain/inventario.service.js';
import { ServicioVentas } from '../core-domain/ventas.service.js';
import { ServicioReportes } from '../core-domain/reportes.service.js';
import {
  RepositorioProductoMemoria,
  RepositorioVentaMemoria,
} from './infra/repositorio-memoria.js';
import { crearApiRouter } from './routes/api.routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const productosIniciales = [
  { id: 'p1', nombre: 'Arroz 1kg', precio: 4500, stock: 30, stockMinimo: 5 },
  { id: 'p2', nombre: 'Aceite 1L', precio: 8900, stock: 12, stockMinimo: 3 },
  { id: 'p3', nombre: 'Panela 500g', precio: 3200, stock: 4, stockMinimo: 5 },
];


const repoProducto = new RepositorioProductoMemoria(productosIniciales);
const repoVenta = new RepositorioVentaMemoria();
const servicioInventario = new ServicioInventario(repoProducto);
const servicioVentas = new ServicioVentas(repoVenta, servicioInventario);
const servicioReportes = new ServicioReportes(repoVenta);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(
  '/api',
  crearApiRouter({ servicioInventario, servicioVentas, servicioReportes, repoProducto })
);

const PUERTO = process.env.PORT || 3000;
app.listen(PUERTO, () => {
  console.log(`Versión avanzada escuchando en http://localhost:${PUERTO}`);
});