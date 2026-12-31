# Leonida Hub — Aplicación Angular para GTA VI

Guía no oficial de datos del juego, con una identidad visual original de estética tropical y nocturna. No es el videojuego ni un mod, y no modifica las partidas ni permite interactuar con ellas.

## Requisitos
- Windows 11 y PowerShell o terminal de VS Code.
- Node.js 24 LTS (o Node.js 22.12+ compatible con Angular 20.3).
- Conexión a Internet para npm, vice.city y gta6.gg.
- Una clave personal válida de https://vice.city/developers/.

## 1. Descomprimir y abrir
Descomprime el ZIP en Documentos, abre la carpeta leonida-hub en Visual Studio Code y abre su terminal. Comprueba:
```powershell
node --version
npm.cmd --version
```
Si no tienes Node, instálalo desde https://nodejs.org/ y reinicia VS Code.
Se usa npm.cmd para evitar problemas con políticas de scripts de PowerShell.

## 2. Instalar
Desde la carpeta que contiene package.json:
```powershell
npm.cmd install
```
El CLI local viene con las dependencias; no necesitas instalar Angular globalmente.

## 3. Configurar la API
```powershell
Copy-Item .env.example .env
notepad .env
```
Sustituye TU_CLAVE_NUEVA_AQUI por tu clave personal y guarda:
```dotenv
VICE_API_KEY=TU_CLAVE_NUEVA_AQUI
```
La clave que se compartió en el chat no está en este código ni en el ZIP. Por seguridad, revócala y genera una nueva en el portal de desarrolladores. El archivo .env se excluye mediante .gitignore. Nunca lo publiques ni lo envíes a nadie.

## 4. Iniciar
```powershell
npm.cmd start
```
Se abren el servidor Node (127.0.0.1:3100) y Angular (127.0.0.1:4200). Si no se abre una ventana automáticamente, visita http://localhost:4200. Para detener ambos, pulsa Ctrl+C en la terminal. Si modificas .env reinicia el proceso.

También puedes ejecutar las dos partes en dos terminales:
```powershell
npm.cmd run api
```
```powershell
npm.cmd run web
```

## 5. Qué se puede hacer
- Inicio con estadísticas reales proporcionadas por /status/ cuando el servicio está accesible.
- 26 catálogos: vehículos, armas, misiones y actividades, personajes, animales, lugares, ropa, objetos, radio, colecciones, fabricantes, coleccionables, regiones, tiendas y más.
- Búsquedas, paginación, filtros exactos y ordenación en los endpoints que los admiten.
- Fichas ampliadas cuando hay endpoint de detalle; listados y datos anidados en los demás.
- Favoritos, elementos completados y comparación de hasta tres vehículos.
- Mapa de Leaflet con teselas de vice.city y marcadores de gta6.gg; filtros por categoría, texto y coleccionables, visitados, y rutas editables por puntos. El recorrido mide distancia recta, no navegación real.
- Radio y podcasts: consulta de información y listas, no reproducción de canciones.
- Los favoritos, completados, comparación, visitas y ruta se guardan en localStorage del navegador. No hay cuentas ni sincronización en la nube.
- Incluye enlaces a las fuentes y estados de carga y error.

## 6. Verificar conexión
Con la app en ejecución:
```powershell
Invoke-RestMethod http://127.0.0.1:3100/api/vice/status
Invoke-RestMethod "http://127.0.0.1:3100/api/vice/vehicles?limit=1"
Invoke-RestMethod http://127.0.0.1:3100/api/map/open
```
No necesitas usar la clave en estos comandos: el backend la añade únicamente al proveedor vice.city.
Si hay 401, verifica que .env existe, que la clave es válida y que reiniciaste la app.
Si hay 429, espera según Retry-After del proveedor.
Si hay ENOTFOUND o 502, comprueba DNS, proxy corporativo, firewall y acceso a los sitios. No desactives protecciones del equipo.
Si hay EADDRINUSE, comprueba que las instancias anteriores no siguen abiertas. El backend usa 3100 y Angular 4200.
El mapa puede funcionar sobre una cuadrícula de coordenadas si no se puede cargar la base. El alineamiento de coordenadas de las dos fuentes y el formato real de marcadores deben verificarse con ambas APIs accesibles.

## 7. Compilación y pruebas
```powershell
npm.cmd test
npm.cmd run build
npm.cmd run api
```
La compilación genera dist/leonida-hub/browser. Tras compilar, el servidor local puede servir el frontend y la API desde http://127.0.0.1:3100. Para el uso público hay que añadir autenticación, HTTPS, límites propios y una configuración segura de despliegue. No expongas directamente el backend local con tu clave.

## Arquitectura
```
leonida-hub/
  src/
    app.ts + app.html       Shell, catálogo, fichas y progreso
    api.ts                 Adaptador de datos y utilidades
    map.ts + map.html      Leaflet, marcadores, ruta
    styles.css             Identidad visual responsive
  server/
    index.mjs              Proxy HTTP, caché temporal, servidor local
    routes.mjs             Rutas permitidas y autenticación por proveedor
    routes.test.mjs        Pruebas automáticas de rutas
  scripts/dev.mjs          Arranque conjunto
  proxy.conf.json          Proxy de Angular en desarrollo
  .env.example             Plantilla de configuración
```

## Fuentes
- https://vice.city/developers/ — API v1, Bearer, paginación, requisitos de atribución.
- https://vice.city/api/v1/openapi.json — especificación OpenAPI.
- https://gta6.gg/apis/ — índice, marcadores y licencia CC BY 4.0 (datos GTAVIMap de Jean Ropke).
- https://angular.dev/reference/versions — compatibilidad Angular/Node.
Los nombres de juego y marcas corresponden a sus respectivos titulares. La aplicación no copia la interfaz oficial ni incorpora contenido de juego de forma estática; muestra los datos suministrados por los proveedores en tiempo de ejecución.

## Estado de validación
Se han ejecutado las pruebas de rutas del backend y comprobado la sintaxis de sus scripts. La red del entorno de creación no resolvió npm ni los dominios de las APIs (ENOTFOUND), de modo que no se pudo instalar Angular, compilar el frontend ni validar la clave, las teselas, los campos reales o la UI en navegador. Ejecuta los pasos 2, 4 y 6 para completar esa validación. No se afirma que la integración haya sido probada en directo.

## Última actualización: español e imágenes
- El proyecto completo incorpora las mejoras de traducción y diseño, no es un parche.
- Hay 16 fotografías de ambientación originales dentro de `src/assets/illustrations`, portada fotográfica y portadas para las 26 categorías. Las fichas, favoritos, mapa y comparador tienen alternativas ilustrativas cuando no hay una imagen válida de la API. Las alternativas están identificadas como ilustraciones, no capturas del juego.
- Diccionario integrado para campos y categorías habituales en español, sin barras bajas visibles. Para activar la traducción de descripciones y valores dinámicos, abre la aplicación con Chrome actualizado (138 o posterior en escritorio) y pulsa **Activar traducción automática**. Si requiere descargar el modelo, espera unos instantes. No necesita otra clave. Si el navegador no dispone del traductor, los términos del diccionario se localizan pero otros pueden permanecer en inglés.
- Se preservan nombres propios, enlaces e identificadores originales necesarios para las APIs.
- Se corrigió el error de sintaxis en el filtro de mapa. Se verificaron la sintaxis TypeScript sin decoradores Angular, las 16 fotografías, la cobertura de 26 categorías y las pruebas de lógica de traducción e imágenes con simulaciones. Falta validar la compilación Angular completa, el modelo real de traducción y la conexión a las APIs en VS Code.
- Si ya tienes una instalación, conserva tu archivo `.env` y no lo compartas. Puedes descomprimir este proyecto en una carpeta nueva, copiar tu `.env` privado y ejecutar `npm.cmd install` seguido de `npm.cmd start`.