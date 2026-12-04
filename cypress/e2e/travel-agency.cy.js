/* eslint-disable no-undef */

describe('Agencia de Viajes - Pruebas E2E con Cypress', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  // Prueba E2E 1: Visualización del encabezado principal y navegación inicial
  it('muestra el encabezado principal y el enlace de inicio', () => {
    cy.contains(/agencia de viajes/i).should('be.visible');
    cy.get('nav').contains(/inicio/i).should('be.visible');
  });

  // Prueba E2E 2: Carga y visualización del listado de destinos disponibles
  it('carga y muestra los destinos disponibles en la vista principal', () => {
    cy.contains(/destinos disponibles/i).should('be.visible');
    cy.contains(/parís/i).should('be.visible');
    cy.contains(/tokio/i).should('be.visible');
  });

  // Prueba E2E 3: Navegación al detalle de un destino y visualización de vuelos y hoteles
  it('permite navegar a un destino y visualizar vuelos y hoteles', () => {
    cy.contains(/parís/i).click();
    cy.url().should('include', '/destination/paris');
    cy.contains(/opciones de viaje para:\s*paris/i).should('be.visible');
    cy.contains(/air france/i).should('be.visible');
    cy.contains(/hotel eiffel luxury/i).should('be.visible');
  });

  // Prueba E2E 4: Manejo de destino sin disponibilidad de vuelos y hoteles
  it('muestra mensajes de sin disponibilidad cuando el destino no tiene vuelos ni hoteles', () => {
    cy.visit('http://localhost:3000/destination/tokio');
    cy.contains(/opciones de viaje para:\s*tokio/i).should('be.visible');
    cy.contains(/no hay vuelos disponibles/i).should('be.visible');
    cy.contains(/no hay hoteles disponibles/i).should('be.visible');
  });
});