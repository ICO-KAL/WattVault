# React + Vite

## Inicio

Configura `PORT` en el archivo `.env` con un puerto entre 1 y 65535.
Ejecuta `npm run dev` desde la carpeta `react` y abre
`http://localhost:<PORT>`. Express inicia el frontend y expone la ruta
`/api/status` para comprobar la comunicación. Las futuras rutas de la base
de datos se pueden agregar en `src/app.js` antes del marcador de rutas no
encontradas; todavía no hay una conexión a la base de datos.

Para servir la versión compilada, ejecuta `npm run build`, establece
`NODE_ENV=production` y ejecuta `npm start`.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
