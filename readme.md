## Variables de Entorno

1. Crea un archivo para las variables de entorno llamado `.env`.

2. Dentro de `.env` especifica las variables de conexion, tal que asi:

```env
PORT=3001
DB_USER=postgres
DB_HOST=127.0.0.1
DB_DATABASE=services_and_products
DB_PASSWORD=123456
DB_PORT=5432
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

`CORS_ORIGINS` es opcional: es una lista de origenes separados por coma autorizados
para consumir la API (`*` permite cualquiera). Si se omite, se usan
`http://localhost:3000` y `http://localhost:5173`.

## Documentacion de la API

La API se documenta con JSDoc + OpenAPI 3 (`swagger-jsdoc`) y se sirve con
`swagger-ui-express`:

- UI interactiva: `http://localhost:<PORT>/api-docs`
- Especificacion JSON: `http://localhost:<PORT>/api-docs.json`

Las anotaciones `@openapi` viven en `src/routes/*.js` y los `schemas`/`responses`
reutilizables en `src/docs/schemas.js`.

## Versionado

Todos los recursos estan bajo `/api/v1` (por ejemplo `GET /api/v1/products`).
Al agregar cambios incompatibles se debe:

1. Crear una nueva version en `src/config/swagger.config.js` (`API_VERSION`).
2. Actualizar `DOC_VERSION` segun semver (`MAJOR.MINOR.PATCH`).
3. Montar los nuevos routers bajo el nuevo prefijo en `src/app.js`.

`DOC_VERSION` es la version del contrato documentado; `API_VERSION` es la
version expuesta en la URL.
