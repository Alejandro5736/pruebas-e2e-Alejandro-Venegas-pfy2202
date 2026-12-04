import { http, graphql, HttpResponse } from 'msw';

export const handlers = [
  // Mock REST para el listado de destinos
  http.get('/api/destinations', () => {
    return HttpResponse.json([
      {
        id: 'paris',
        name: 'París',
        country: 'Francia',
        popularActivity: 'Visitar la Torre Eiffel y museos',
      },
      {
        id: 'tokio',
        name: 'Tokio',
        country: 'Japón',
        popularActivity: 'Explorar templos y gastronomía local',
      },
    ]);
  }),

  // Mock GraphQL para el detalle de vuelos y hoteles por destino
  graphql.query('GetTravelDetails', ({ variables }) => {
    const { destinationId } = variables;

    if (destinationId === 'paris') {
      return HttpResponse.json({
        data: {
          travelDetails: {
            flights: [
              {
                id: 'f1',
                airline: 'Air France',
                date: '2026-06-10',
                price: 750000,
              },
            ],
            hotels: [
              {
                id: 'h1',
                name: 'Hotel Eiffel Luxury',
                availableRooms: 5,
                pricePerNight: 120000,
              },
            ],
          },
        },
      });
    }

    return HttpResponse.json({
      data: {
        travelDetails: {
          flights: [],
          hotels: [],
        },
      },
    });
  }),
];