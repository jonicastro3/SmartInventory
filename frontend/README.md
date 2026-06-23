# SmartInventory — Frontend

Aplicación de frontend para la Web API SmartInventory (.NET 9), construida con
**React + Vite + TailwindCSS**.

Actividad N°8 — Programación Aplicada II — *Frontend for Backend*.

> 🆘 **¿Es la primera vez que corrés esto y no tenés Node.js instalado?**
> Seguí primero **[INSTALACION.md](./INSTALACION.md)** — guía paso a paso
> para Windows/PowerShell con solución a los errores más comunes
> (`npm no se reconoce`, problemas con `&&`, CORS, etc.).

## ✨ Qué hace

- Consulta `GET /api/status/ping` al cargar y muestra una baliza de estado
  del sistema (online / sin conexión).
- Consulta `GET /api/products` y muestra el inventario en una tabla, con
  precios formateados en pesos argentinos y un indicador de nivel de stock
  (OK / MEDIO / BAJO).
- Buscador client-side por nombre o categoría.
- Resumen rápido: cantidad de SKUs, unidades totales, productos con stock
  bajo y categorías distintas.
- Manejo de estado de carga y de error (si la API no responde, muestra un
  aviso claro con botón de "Reintentar" en lugar de romper la pantalla).

## 🗂️ Estructura

```
frontend/
├── src/
│   ├── components/
│   │   ├── StatusBeacon.jsx    # Indicador de estado del sistema
│   │   ├── FilterBar.jsx       # Buscador por nombre/categoría
│   │   ├── ProductTable.jsx    # Tabla de inventario
│   │   └── ErrorBanner.jsx     # Aviso de error de conexión
│   ├── services/
│   │   └── api.js              # Único punto de acceso a la API (fetch centralizado)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
├── .env                         # VITE_API_URL=http://localhost:5076
└── package.json
```

## 🚀 Cómo correrlo

### 1. Requisito: la API debe estar corriendo

Desde la raíz del repo (carpeta del backend):

```bash
cd ..
dotnet run
```

Por defecto la API queda en `http://localhost:5076` (perfil `http` de
`launchSettings.json`).

### 2. Instalar dependencias del frontend

```bash
cd frontend
npm install
```

### 3. Configurar la URL de la API (si hace falta)

El archivo `.env` ya viene con:

```
VITE_API_URL=http://localhost:5076
```

Si tu API corre en otro puerto, editá ese valor (o copiá `.env.example`
a `.env.local` y ajustalo ahí).

### 4. Levantar el frontend

```bash
npm run dev
```

Vite va a levantar la app en `http://localhost:5173`.

### 5. Validar la integración

1. Abrí `http://localhost:5173` en el navegador.
2. La baliza del header debería decir **SISTEMA EN LÍNEA** (si la API está
   corriendo) — confirma que `GET /api/status/ping` respondió `"pong"`.
3. La tabla debería listar los 5 productos mockeados del backend.
4. Probá el buscador escribiendo "tecnología" o el nombre de un producto.
5. Para probar el manejo de errores: detené la API (`Ctrl+C` en la terminal
   del backend) y recargá el frontend. Debería aparecer el aviso de error
   con el botón "Reintentar".

## ⚠️ Importante: CORS

La API necesita permitir peticiones desde `http://localhost:5173`. Esto ya
está configurado en el `Program.cs` del backend (política de CORS
`FrontendCorsPolicy`). Si cambiás el puerto del frontend, actualizá también
los orígenes permitidos en el backend.

## 🧠 Decisiones de diseño

- **Servicio de API centralizado** (`src/services/api.js`): ningún
  componente llama a `fetch` directamente. Esto evita duplicar lógica de
  manejo de errores y facilita cambiar la URL base o agregar autenticación
  más adelante sin tocar los componentes.
- **URL configurable por variable de entorno**: `VITE_API_URL` se lee en
  build-time vía `import.meta.env`. Nunca está hardcodeada en el código.
- **Sin librerías de UI pesadas**: solo TailwindCSS, para mantener el
  bundle liviano y el control total del diseño.
- **Identidad visual propia**: en vez de un dashboard genérico, la estética
  se inspira en una ficha/planilla de depósito (tipografía condensada,
  números en monoespaciada, paleta industrial), acorde al dominio real de
  la aplicación (gestión de inventario).
