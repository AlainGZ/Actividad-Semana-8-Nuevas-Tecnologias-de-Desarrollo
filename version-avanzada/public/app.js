// version-avanzada/public/app.js


const API_BASE = '/api';

async function cargarStockBajo() {
  const respuesta = await fetch(`${API_BASE}/productos/stock-bajo`);
  const productos = await respuesta.json();

  const lista = document.getElementById('listaStockBajo');
  lista.innerHTML = productos.length
    ? productos
        .map(
          (p) =>
            `<li class="list-group-item d-flex justify-content-between">
               ${p.nombre} <span class="badge bg-danger">Stock: ${p.stock}</span>
             </li>`
        )
        .join('')
    : '<li class="list-group-item text-success">Sin alertas de stock</li>';
}

document.getElementById('btnGenerarReporte').addEventListener('click', async () => {
  const desde = document.getElementById('fechaDesde').value;
  const hasta = document.getElementById('fechaHasta').value;

  const respuesta = await fetch(
    `${API_BASE}/reportes/ventas?desde=${desde}&hasta=${hasta}`
  );
  const reporte = await respuesta.json();

  document.getElementById('resultadoReporte').innerHTML = `
    <p><strong>Total vendido:</strong> $${reporte.totalVendido}</p>
    <p><strong>Transacciones:</strong> ${reporte.cantidadTransacciones}</p>
  `;
});

cargarStockBajo();