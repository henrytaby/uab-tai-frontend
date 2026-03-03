# Frontend Dashboard Moderno - Taller Internet UAB

Un proyecto "Enterprise" Angular estructurado 100% sobre **Standalone Components**, el nuevo formato interactivo de **Signals**, **TailwindCSS** para acabados Premium y conectado en tiempo real al backend de FastAPI (Día 2).

## Características Arquitectónicas
1. **Clean Architecture:** Separación entre la magia del negocio (`core/`) y lo visual (`features/`).
2. **Sistema de Ruteo Protegido:** Uso de `canActivate` Funcional (Nuevo en Angular).
3. **Interceptor JWT Global:** Inyecta automáticamente el token de seguridad almacenado en tu `localStorage` hacia el Header `Authorization` al hablar con FastAPI.

## Pasos para Arrancar (Desarrollo Local)

Asegúrate de tener instalado **Node.js (versión 18 o superior)**.

### 1. Instalar Dependencias
Entra por consola a esta misma carpeta (`Dia_3_Frontend_Angular/proyecto_base/`) e instala las librerías base (Angular CLI local, TypeScript, TailwindCSS):

```bash
npm install
```

### 2. Verificar que FastAPI esté encendido
Este tablero extrae e inyecta tareas interactuando con la API que creaste el Día 2. 
Abre OTRA consola, ve a tu proyecto del Día 2 y enciéndelo:
```bash
# Recuerda activar tu entorno venv primero
uvicorn main:app --reload
```

### 3. Levantar Angular
Con el backend vivo en un puerto, regresamos a la consola de nuestro Angular y escribimos:

```bash
npm start
```
*También puedes utilizar `ng serve` si tienes Angular CLI instalado de forma global en tu máquina.*

Angular empezará a compilar con **esbuild** y TailwindCSS. Al cabo de unos segundos podrás abrir en tu navegador:

👉 [http://localhost:4200](http://localhost:4200)

*(Si no ves nada estilizado, asegúrate de refrescar la página)*
