# SmartInventory (Programación Aplicada II)

API de Gestión de Inventario Inteligente — Web API en .NET 9 con controladores
(Actividad N°7) + frontend en React/Vite/Tailwind que la consume (Actividad N°8).

> 📌 Este repo cubre dos actividades:
> - **Actividad N°7** — backend (esta carpeta raíz).
> - **Actividad N°8** — frontend (`/frontend`), ver su propio
>   [README](./frontend/README.md) para instrucciones detalladas y el
>   prompt usado para generarlo.

## 📋 Qué incluye este entregable

- Proyecto Web API completo (.NET 9, con controladores).
- `StatusController` con endpoint `GET /api/status/ping` → responde `"pong"`.
- Modelo `Product`.
- `IProductService` + `InMemoryProductService` con datos mockeados, inyectado como **Singleton**.
- `ProductsController` con endpoint `GET /api/products` que devuelve todos los productos.
- Colección de **Bruno** (`/bruno`) con las dos requests ya armadas para probar los endpoints.
- `.gitignore` listo para subir a GitHub sin `bin/` ni `obj/`.

## 🗂️ Estructura final

```
SmartInventory/
│
├── Controllers/
│   ├── StatusController.cs
│   └── ProductsController.cs
│
├── Models/
│   └── Product.cs
│
├── Services/
│   ├── IProductService.cs
│   └── InMemoryProductService.cs
│
├── Properties/
│   └── launchSettings.json
│
├── bruno/
│   └── SmartInventory/
│       ├── bruno.json
│       ├── Ping.bru
│       └── Get All Products.bru
│
├── appsettings.json
├── appsettings.Development.json
├── Program.cs
├── SmartInventory.csproj
└── .gitignore
```

> Nota: la consigna menciona `ProductsController.cs` (plural) en la estructura del proyecto y
> `ProductController` (singular) en el texto de la tarea. Se usó **ProductsController** (plural),
> que es la convención estándar REST en .NET y coincide con el diagrama de carpetas del PDF.

---

## 🚀 Paso a paso para entregar la actividad

### 1. Crear el repositorio en GitHub y clonarlo

1. Entrá a GitHub → **New repository**.
2. Nombre sugerido: `SmartInventory` (o `Actividad7-InventarioInteligente`).
3. Marcá "Add a README" o dejalo vacío, como prefieras.
4. Cloná el repo en tu máquina:

```bash
git clone https://github.com/TU_USUARIO/SmartInventory.git
cd SmartInventory
```

### 2. Crear el proyecto Web API dentro del repo

Si querés generarlo desde cero con el CLI de .NET (en vez de usar los archivos que te dejo armados):

```bash
dotnet new webapi -controllers -n SmartInventory
cd SmartInventory
```

> El flag `-controllers` es clave: sin él, .NET 9 genera el proyecto con **Minimal APIs**, y la
> consigna pide explícitamente trabajar **con controladores**.

### 3. Copiar los archivos de este entregable

Copiá todos los archivos que te generé (`Controllers/`, `Models/`, `Services/`, `Program.cs`, etc.)
dentro de la carpeta del proyecto, reemplazando lo que generó el `dotnet new`.

**Eliminá** (si existen, porque el `dotnet new webapi -controllers` los crea por defecto):
- `Controllers/WeatherForecastController.cs`
- `WeatherForecast.cs`

### 4. Restaurar paquetes y compilar

```bash
dotnet restore
dotnet build
```

### 5. Ejecutar la API

```bash
dotnet run
```

Vas a ver algo como:

```
Now listening on: http://localhost:5076
```

Con Swagger habilitado, podés abrir `http://localhost:5076/swagger` para ver y probar los
endpoints desde el navegador directamente.

### 6. Probar los endpoints

**Endpoint Ping:**
```
GET http://localhost:5076/api/status/ping
```
Respuesta esperada:
```
"pong"
```

**Endpoint Products:**
```
GET http://localhost:5076/api/products
```
Respuesta esperada (ejemplo):
```json
[
  { "id": 1, "name": "Notebook Lenovo ThinkPad", "category": "Tecnología", "stock": 15, "price": 850000 },
  { "id": 2, "name": "Mouse Logitech M170", "category": "Tecnología", "stock": 80, "price": 9500 },
  ...
]
```

### 7. Probar con Bruno o Postman

**Opción A — Bruno (recomendado, es gratis y open source):**
1. Descargá Bruno: https://www.usebruno.com/
2. Abrí Bruno → "Open Collection" → seleccioná la carpeta `bruno/SmartInventory` de este repo.
3. Vas a ver las dos requests ya armadas: `Ping` y `Get All Products`. Solo dale "Send".

**Opción B — Postman:**
1. Creá una nueva Collection llamada `SmartInventory`.
2. Agregá una request `GET` a `http://localhost:5076/api/status/ping`.
3. Agregá otra request `GET` a `http://localhost:5076/api/products`.
4. Ejecutalas y verificá las respuestas.
5. Exportá la colección (`...` → Export) y subila al repo si te lo piden como evidencia.

### 8. Subir todo a GitHub

```bash
git add .
git commit -m "Actividad 7: Web API .NET 9 con controladores, endpoint Ping y GET de productos"
git push origin main
```

---

## 🧠 Decisiones de diseño (para que puedas explicarlo si te preguntan)

- **`IProductService`**: se usa una interfaz aunque la consigna no lo exige explícitamente,
  porque es la forma correcta de inyectar dependencias en .NET (permite cambiar la
  implementación más adelante, por ejemplo a una conectada a base de datos, sin tocar el
  controlador).
- **Singleton**: el servicio se registra con `AddSingleton`, por lo que **una sola instancia**
  de `InMemoryProductService` (y su lista de productos en memoria) vive durante toda la
  ejecución de la app. Si después agregás un endpoint para crear/editar productos, todos los
  clientes verían los mismos cambios porque comparten la misma instancia.
- **`[ApiController]` + `[Route("api/[controller]")]`**: convención estándar de Web API en
  .NET; genera rutas `api/status` y `api/products` automáticamente a partir del nombre del
  controlador.
- **Swagger**: agregado para facilitar la prueba visual de los endpoints, aunque la consigna
  pide probarlos con Bruno/Postman (ambas cosas pueden coexistir).

---

## Actividad N°8 — Frontend for Backend

### Prompt utilizado para generar el frontend

Este fue el prompt iterado y entregado a la IA para generar la aplicación de frontend
(ver `/frontend` para el resultado):

```
Quiero que generes una aplicación frontend en React (con Vite) y TailwindCSS 
que consuma una Web API REST llamada "SmartInventory", desarrollada en .NET 9 
con controladores.

CONTEXTO DE LA API:
- Es un sistema de gestión de inventario inteligente.
- Corre en http://localhost:5076 (perfil http) en modo desarrollo.
- Tiene dos controladores actualmente:
  1. StatusController:
     - GET /api/status/ping → devuelve el string "pong". Sirve para 
       verificar que la API está activa (health check).
  2. ProductsController:
     - GET /api/products → devuelve un array JSON de productos con esta forma:
       {
         "id": number,
         "name": string,
         "category": string,
         "stock": number,
         "price": number
       }
- Los datos están mockeados en memoria (no hay base de datos todavía), 
  servidos por un servicio Singleton, por lo que persisten mientras la 
  API esté corriendo pero se reinician si se reinicia el servidor.
- La API tiene Swagger habilitado en /swagger para verificar el contrato 
  de los endpoints.
- No hay autenticación todavía (no hay que mandar tokens ni headers de auth).
- CORS: la API puede necesitar habilitar CORS para aceptar peticiones 
  desde el frontend (ej. desde http://localhost:5173 si usamos Vite).

QUÉ NECESITO QUE HAGA EL FRONTEND:
1. Una pantalla principal que muestre un indicador de "estado del sistema" 
   (online/offline) consultando GET /api/status/ping al cargar la app.
2. Una tabla o grid de productos que consuma GET /api/products y muestre: 
   nombre, categoría, stock y precio (formateado en pesos argentinos).
3. Un buscador/filtro por nombre o categoría (puede ser client-side, 
   filtrando el array ya traído).
4. Manejo de estados de carga (loading) y error (si la API no responde, 
   mostrar un mensaje claro en lugar de romper la pantalla).
5. Diseño limpio, responsive, usando TailwindCSS, con una paleta simple 
   (no hace falta nada elaborado, prioridad a que se vea prolijo y 
   funcional).

RESTRICCIONES TÉCNICAS:
- Usar React 18+ con Vite como bundler.
- Usar fetch o axios para las llamadas HTTP, centralizadas en un archivo 
  de servicio (ej. src/services/api.js), no llamadas sueltas en los 
  componentes.
- La URL base de la API debe ser configurable por variable de entorno 
  (ej. VITE_API_URL), no hardcodeada en el código.
- Estructura de carpetas clara: components/, services/, pages/ (o similar).
- No usar librerías de UI pesadas (Material UI, Ant Design, etc.), 
  solo TailwindCSS para no sobrecargar el proyecto.
- El código debe quedar listo para correr con "npm install" y "npm run dev".

Por favor generá el código completo del proyecto, archivo por archivo, 
listo para copiar y ejecutar.
```

### Cómo correr todo (backend + frontend)

**Terminal 1 — Backend:**
```bash
cd SmartInventory
dotnet run
```
Queda escuchando en `http://localhost:5076`.

**Terminal 2 — Frontend:**
```bash
cd SmartInventory/frontend
npm install
npm run dev
```
Queda escuchando en `http://localhost:5173`.

Abrí `http://localhost:5173` en el navegador: deberías ver la baliza de
estado en verde ("SISTEMA EN LÍNEA") y la tabla con los 5 productos
mockeados. Ver `frontend/README.md` para más detalle de validación e
integración.

### Subir todo a GitHub

```bash
git add .
git commit -m "Actividad 8: frontend React+Vite+Tailwind consumiendo la API SmartInventory"
git push origin main
```
