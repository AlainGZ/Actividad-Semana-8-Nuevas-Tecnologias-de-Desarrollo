# Sistema de Gestión para Miscelánea — Diseño de Código Multiplataforma

Proyecto académico que implementa dos versiones de un mismo sistema de gestión
para una miscelánea (punto de venta e inventario), construidas sobre un único
núcleo de dominio compartido, aplicando principios SOLID y DRY.

## Estructura del repositorio

Actividad-Semana-8-Nuevas-Tecnologias-de-Desarrollo/
├── core-domain/ # Núcleo de dominio compartido (lógica de negocio)
├── version-basica/ # Versión cliente puro (HTML/CSS/JS + Bootstrap)
└── version-avanzada/ # Versión con API Node/Express, frontend y pruebas


## Arquitectura

El sistema aplica una arquitectura en capas con núcleo de dominio aislado,
inspirada en el patrón de puertos y adaptadores:

- **core-domain/**: entidades y servicios de aplicación (`ServicioInventario`,
  `ServicioVentas`, `ServicioReportes`), sin dependencia de ninguna interfaz
  ni framework.
- **version-basica/**: interfaz de punto de venta, cliente puro, sin servidor.
- **version-avanzada/**: API REST con Express que expone el mismo núcleo,
  frontend de consulta remota y pruebas unitarias con Jest.

Ambas versiones consumen exactamente el mismo `core-domain/`, sin duplicar
lógica de validación de stock ni de cálculo de ventas (principio DRY).

## Tecnologías

- HTML5, CSS3
- JavaScript ES6 (módulos nativos, sin build step en la versión básica)
- Node.js + Express (API REST en la versión avanzada)
- Jest (pruebas unitarias del núcleo de dominio)
- Git / GitHub (control de versiones y flujo colaborativo)

## Cómo ejecutar

### Versión básica

Abrir `version-basica/index.html` con la extensión Live Server de VS Code.

### Versión avanzada

```bash
cd version-avanzada
npm install
npm run start
```

Disponible en `http://localhost:3000`.

### Pruebas unitarias

```bash
cd version-avanzada
npm test
```

## Autor

Alain Gómez Zapata — Nuevas Tecnologías de Desarrollo, Corporación Universitaria
Minuto de Dios - UNIMINUTO
