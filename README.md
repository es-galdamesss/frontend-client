# Sismos Chile — Frontend

Aplicación web desarrollada con React 19 y Vite para consultar los últimos sismos publicados por la API pública de Gael Cloud. El frontend consume exclusivamente el BFF propio mediante `GET /api/sismos`; nunca llama directamente a la API externa.

## Integrantes

| Nombre | Rol USM | Correo |
|---|---|---|
| Esteban Galdames | 202329804-2 | egaldames@usm.cl |
| Fernando Neira | 202329829-8 | fneirab@usm.cl |

## Tecnologías

- React 19 + Vite
- Material UI, Emotion y Roboto
- Bootstrap Grid & Utilities
- React Router
- Dayjs

## Requisitos

- Node.js 22.12 o superior
- pnpm
- El BFF debe estar ejecutándose en `http://localhost:3000`

## Ejecución de ambos proyectos

El proyecto se compone de dos repositorios independientes: `bff-service` y `frontend-client`. Clónalos en una misma carpeta contenedora para que queden como carpetas hermanas. Primero se levanta el BFF y luego el frontend.

### 1. BFF

```bash
cd bff-service
pnpm install
pnpm start:dev
```

El BFF queda disponible en:

```text
http://localhost:3000
```

Endpoint principal:

```text
GET http://localhost:3000/api/sismos
```

### 2. Frontend

En otra terminal:

```bash
cd frontend-client
pnpm install
pnpm dev
```

La aplicación queda disponible en:

```text
http://localhost:5173
```

El archivo `vite.config.js` redirige las peticiones `/api` hacia `http://localhost:3000`, por lo que ambos proyectos deben estar ejecutándose.

## Rutas

| Ruta | Vista |
|---|---|
| `/` | Inicio: descripción del proyecto, API utilizada, función del BFF e integrantes. |
| `/implementacion` | Tabla de sismos, resumen, clasificación, recarga, carga y errores. |

## Comunicación con el BFF

El servicio `src/services/bffClient.js` realiza la petición:

```text
GET /api/sismos
```

Respuesta esperada:

```json
{
  "data": [],
  "fallback": false
}
```

- `fallback: false`: consulta exitosa. `data` puede venir vacío si no hay sismos.
- `fallback: true`: la API externa no respondió o respondió con un formato inesperado. La vista muestra un aviso.
- El frontend aborta la consulta después de 8 segundos si el BFF no responde y muestra un aviso de timeout.

## Scripts

```bash
pnpm dev       # servidor de desarrollo
pnpm build     # compilación para producción
pnpm preview   # previsualización del build
```

## API externa

Los datos provienen de:

```text
https://api.gael.cloud/general/public/sismos
```

Esta API se consulta únicamente desde el BFF.
