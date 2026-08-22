// version-basica/app.js
import { ServicioVentas } from '../core-domain/ventas.service.js';
import { ServicioInventario } from '../core-domain/inventario.service.js';
import {
  RepositorioProductoMemoria,
  RepositorioVentaMemoria,
} from './repositorio-memoria.js';

const productosIniciales = [
  { id: 'p1', nombre: 'Arroz 1kg', precio: 4500, stock: 30, stockMinimo: 5 },
  { id: 'p2', nombre: 'Aceite 1L', precio: 8900, stock: 12, stockMinimo: 3 },
  { id: 'p3', nombre: 'Panela 500g', precio: 3200, stock: 4, stockMinimo: 5 },
];

const repoProducto = new RepositorioProductoMemoria(productosIniciales);
const repoVenta = new RepositorioVentaMemoria();
const servicioInventario = new ServicioInventario(repoProducto);
const servicioVentas = new ServicioVentas(repoVenta, servicioInventario);

let carrito = [];

function renderizarSelector() {
  const select = document.getElementById('selectorProducto');
  select.innerHTML = repoProducto
    .listarTodos()
    .map((p) => `<option value="${p.id}">${p.nombre} - $${p.precio}</option>`)
    .join('');
}

function renderizarStock() {
  const lista = document.getElementById('listaStock');
  lista.innerHTML = repoProducto
    .listarTodos()
    .map((p) => {
      const alerta = p.stock <= p.stockMinimo ? 'list-group-item-danger' : '';
      return `<li class="list-group-item ${alerta} d-flex justify-content-between">
                 ${p.nombre} <span>${p.stock} unid.</span>
               </li>`;
    })
    .join('');
}

function renderizarDetalle() {
  const tbody = document.getElementById('detalleVenta');
  tbody.innerHTML = carrito
    .map(
      (d) =>
        `<tr><td>${d.nombre}</td><td>${d.cantidad}</td><td>$${
          d.cantidad * d.precioUnitario
        }</td></tr>`
    )
    .join('');
  const total = carrito.reduce((a, d) => a + d.cantidad * d.precioUnitario, 0);
  document.getElementById('totalVenta').textContent = total;
}

document.getElementById('btnAgregar').addEventListener('click', () => {
  const productoId = document.getElementById('selectorProducto').value;
  const cantidad = parseInt(document.getElementById('cantidadInput').value, 10);
  const producto = repoProducto.obtenerPorId(productoId);

  carrito.push({
    productoId,
    nombre: producto.nombre,
    cantidad,
    precioUnitario: producto.precio,
  });
  renderizarDetalle();
});

document.getElementById('btnConfirmar').addEventListener('click', () => {
  const mensaje = document.getElementById('mensaje');
  try {
    servicioVentas.registrarVenta(carrito);
    carrito = [];
    renderizarDetalle();
    renderizarSelector();
    renderizarStock();
    mensaje.className = 'text-success mt-2';
    mensaje.textContent = 'Venta registrada con éxito.';
  } catch (error) {
    mensaje.className = 'text-danger mt-2';
    mensaje.textContent = error.message;
  }
});

renderizarSelector();
renderizarStock();