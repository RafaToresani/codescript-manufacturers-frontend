# Codescript Manufacturers Frontend

Frontend de Angular para el módulo de fabricantes. Incluye componentes de PrimeNG y consumo de una API backend configurada vía `environment`.

## Requisitos

- Node.js 18+ (recomendado LTS)
- npm 9+ (incluido con Node)
- Angular CLI 20.x instalado globalmente

```bash
npm i -g @angular/cli
```

## Instalación

1) Instala las dependencias:

```bash
npm install
```

2) (Opcional) Verifica la versión de Angular CLI:

```bash
ng version
```

## Configuración del entorno

El frontend consume la API en la URL definida en `src/environment.ts`.

```1:3:src/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

- Ajusta `apiUrl` si tu backend corre en otro host/puerto.
- El servicio de fabricantes compone la ruta como `apiUrl + '/manufacturers'`.

## Ejecutar en desarrollo

Inicia el servidor de desarrollo y abre `http://localhost:4200/`:

```bash
npm start
# o
ng serve
```

El servidor recarga automáticamente al guardar cambios.

## Scripts disponibles

Desde `package.json`:

- `npm start`: inicia el servidor de desarrollo
- `npm run build`: compila el proyecto
- `npm run watch`: compila en modo watch (desarrollo)
- `npm test`: ejecuta pruebas unitarias (Karma/Jasmine)

## Generar código (scaffolding)

```bash
ng generate component nombre-componente
ng generate --help
```

## Compilación (build)

```bash
ng build
```

El artefacto se genera en `dist/`. Usa `--configuration production` para optimizaciones de producción (ya por defecto en `ng build` en entornos CI/CD).

## Solución de problemas

- Puerto 4200 ocupado: ejecuta `ng serve --port 4201`.
- Error de CORS o 404 en `/manufacturers`: confirma que el backend esté corriendo y que `apiUrl` apunte correctamente.
- Versiones CLI: si hay discrepancias, reinstala CLI global o usa `npx ng ...`.

## Recursos

- Documentación Angular CLI: `https://angular.dev/tools/cli`
