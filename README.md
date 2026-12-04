# Agencia de Viajes - Pruebas Unitarias, Linting y Pruebas E2E con Cypress

Aplicación web desarrollada en **React** para consultar destinos turísticos, vuelos y hoteles, con aseguramiento de calidad en el frontend mediante **ESLint**, **Jest**, **React Testing Library (RTL)**, **Mock Service Worker (MSW)** y **Cypress**.

## Estructura del Proyecto

- `src/components/`: `DestinationList.js`, `TravelDetail.js` y sus pruebas unitarias (`*.test.js`).
- `src/mocks/`: `browser.js` y `handlers.js` con mocks REST y GraphQL mediante MSW.
- `cypress/e2e/travel-agency.cy.js`: 4 pruebas End-to-End en navegador.
- `.eslintrc.json`: configuración de linting para `src` y `cypress`.
- `.gitignore`: exclusión de `node_modules/`, `coverage/`, builds y archivos temporales.
- `cypress.config.js`: configuración general del entorno de pruebas E2E de Cypress.
- `package.json`: dependencias del proyecto y scripts de ejecución (`start`, `test`, `lint`, `cypress:open`).

## Guía Paso a Paso de Ejecución y Pruebas

Para ejecutar el proyecto, validar el linting y correr todas las pruebas automatizadas, sigue estos 5 pasos en orden:

1. **Instalar dependencias:** ejecuta `npm install --legacy-peer-deps` en la terminal para descargar todos los paquetes necesarios de React, ESLint, Jest, MSW y Cypress.
2. **Verificar linting:** ejecuta `npm run lint` para analizar los archivos de `src` y `cypress` con ESLint y confirmar que no existan errores de sintaxis ni reglas incumplidas.
3. **Ejecutar pruebas unitarias y cobertura:** ejecuta `npm test -- --watchAll=false --coverage` para correr las 3 suites de Jest y React Testing Library y verificar el porcentaje de cobertura.
4. **Levantar la aplicación local:** ejecuta `npm start` para iniciar el servidor de desarrollo en `http://localhost:3000` con los mocks de MSW activos.
5. **Abrir y ejecutar Cypress:** en una segunda terminal, ejecuta `npm run cypress:open`, selecciona **E2E Testing** → **Chrome** y haz clic en `travel-agency.cy.js` para validar los 4 escenarios End-to-End.

## Resultados Obtenidos

- **Linting (`npm run lint`):** sin errores bloqueantes en `src` ni en `cypress`.
- **Pruebas unitarias (`Jest + RTL`):** 3 suites y 7 pruebas aprobadas, con **96.77 %** en *Statements*, **83.33 %** en *Branches*, **100 %** en *Functions* y **96.29 %** en *Lines* (superando el 60 % requerido).
- **Pruebas E2E (`Cypress`):** 4 escenarios aprobados en `cypress/e2e/travel-agency.cy.js`:
  1. Visualización del encabezado principal y el enlace de navegación `Inicio`.
  2. Carga y visualización del listado de destinos disponibles (`París` y `Tokio`).
  3. Navegación interactiva hacia el detalle de `París` y visualización de vuelos (`Air France`) y hoteles (`Hotel Eiffel Luxury`).
  4. Manejo de estado sin disponibilidad de vuelos y hoteles al consultar `Tokio`.

## Repositorio

https://github.com/Alejandro5736/pruebas-e2e-Alejandro-Venegas-pfy2202.git