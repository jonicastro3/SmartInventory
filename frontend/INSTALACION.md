# Cómo poner en marcha el frontend (guía paso a paso para Windows)

Esta guía soluciona los errores que viste en PowerShell:

```
El token '&&' no es un separador de instrucciones válido en esta versión.
npm : El término 'npm' no se reconoce como nombre de un cmdlet...
```

El segundo error es el importante: significa que **Node.js no está instalado**
en tu PC (npm viene incluido con Node, si falta uno falta el otro).

Seguí los pasos en orden. No te saltes ninguno.

---

## Paso 1 — Instalar Node.js

1. Abrí el navegador y entrá a **https://nodejs.org**
2. Descargá la versión **LTS** (el botón grande, recomendado para la mayoría).
3. Ejecutá el instalador (`.msi`) que se descargó.
4. Hacé clic en "Next" en todas las pantallas, dejando las opciones por
   defecto. Es importante que la opción **"Add to PATH"** quede marcada
   (lo está por defecto).
5. Terminá la instalación y reiniciá la PC si el instalador lo pide
   (a veces no es necesario, pero ante la duda reiniciá).

## Paso 2 — Cerrar y volver a abrir la terminal

Esto es clave: si ya tenías PowerShell abierto desde antes de instalar
Node, **no va a reconocer el nuevo PATH** hasta que cierres esa ventana
y abras una nueva.

1. Cerrá completamente todas las ventanas de PowerShell / terminal que
   tengas abiertas.
2. Abrí una **nueva** ventana de PowerShell.

## Paso 3 — Verificar que Node y npm se instalaron bien

En la nueva terminal, ejecutá:

```powershell
node --version
```

Debería responder algo como:

```
v22.x.x
```

Después ejecutá:

```powershell
npm --version
```

Debería responder algo como:

```
10.x.x
```

> ⚠️ Si cualquiera de los dos te sigue dando "no se reconoce como
> cmdlet...", el PATH no se actualizó. Solución: reiniciá la PC
> directamente (no solo la terminal) y volvé a probar este paso.

## Paso 4 — Ubicarte en la carpeta del frontend

```powershell
cd 'E:\Desktop\SmartInventory\frontend'
```

(Ajustá la ruta si tu carpeta está en otro lado.)

## Paso 5 — Instalar las dependencias del proyecto

```powershell
npm install
```

Esto puede tardar 1-2 minutos. Vas a ver muchas líneas de texto y al
final algo como `added 150 packages in 30s`. Es normal ver warnings en
amarillo, no son un problema. Si ves **errores en rojo**, copiámelos y
los revisamos.

Esto crea una carpeta `node_modules` dentro de `frontend/` — es pesada
y normal que así sea, no se sube a git (ya está en el `.gitignore`).

## Paso 6 — Levantar el frontend

```powershell
npm run dev
```

Deberías ver algo como:

```
  VITE v5.x.x  ready in 400 ms

  ➜  Local:   http://localhost:5173/
```

Dejá esta terminal abierta (el servidor sigue corriendo ahí). Abrí
`http://localhost:5173` en el navegador.

> 💡 Nota sobre `&&`: en PowerShell antiguo (5.1, el que viene por
> defecto en Windows) no se puede encadenar comandos con `&&` como en
> bash/Linux. Por eso separamos `npm install` y `npm run dev` en dos
> pasos. Si tenés PowerShell 7+ instalado, ahí sí funciona `&&`, o
> podés usar `;` como separador en su lugar.

## Paso 7 — Levantar también el backend (la API)

El frontend necesita la API corriendo para mostrar datos reales. Abrí
**otra** terminal nueva (dejá la del frontend corriendo) y parate en la
raíz del repo:

```powershell
cd 'E:\Desktop\SmartInventory'
dotnet run
```

Deberías ver algo como:

```
Now listening on: http://localhost:5076
```

## Paso 8 — Validar que todo funciona junto

Con las dos terminales corriendo (backend en `:5076` y frontend en
`:5173`), volvé a `http://localhost:5173` en el navegador y recargá la
página (F5).

Deberías ver:

- El header con la baliza diciendo **"SISTEMA EN LÍNEA"** (verde,
  pulsante) — confirma que el frontend pudo llamar a
  `GET /api/status/ping`.
- La tabla con los 5 productos mockeados (Notebook, Mouse, Silla,
  Monitor, Escritorio).
- El buscador funcionando si escribís, por ejemplo, "tecnología".

---

## 🛠️ Solución de problemas comunes

### "npm no se reconoce" después de instalar Node
- Reiniciá la PC (no alcanza con reiniciar solo la terminal).
- Verificá que Node se instaló: buscá "Node.js" en el menú de inicio de
  Windows, debería aparecer.

### La baliza dice "SIN CONEXIÓN" en rojo
- Significa que el frontend no pudo conectarse a la API. Revisá:
  1. ¿La terminal del backend (`dotnet run`) sigue abierta y sin errores?
  2. ¿La API está escuchando en el puerto `5076`? Mirá la línea
     `Now listening on: http://localhost:5076` en esa terminal.
  3. Si tu API quedó en otro puerto, editá el archivo
     `frontend/.env` y cambiá `VITE_API_URL` a la URL correcta, después
     reiniciá `npm run dev` (Ctrl+C y volver a correrlo).

### Error de CORS en la consola del navegador (F12)
- Si el navegador muestra algo como "blocked by CORS policy", verificá
  que el `Program.cs` del backend tenga la política de CORS configurada
  para `http://localhost:5173` (ya viene así en este repo) y que no
  hayas cambiado el puerto del frontend sin actualizarla ahí también.

### `npm install` tira errores en rojo
- Copiá el error completo y pasámelo, lo resolvemos puntualmente. Lo
  más común suele ser problemas de permisos o de versión de Node muy
  vieja (verificá con `node --version` que sea 18 o superior).

### Quiero parar los servidores
- En cada terminal, presioná `Ctrl + C`.
