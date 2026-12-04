import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function DestinationList() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/destinations')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Error en la respuesta');
        }
        return res.json();
      })
      .then((data) => {
        setDestinations(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando destinos turísticos...</p>;
  if (error) return <p>Error al cargar destinos</p>;

  return (
    <section>
      <h2>Destinos Disponibles</h2>
      <ul>
        {destinations.map((dest) => (
          <li key={dest.id}>
            <Link to={`/destination/${dest.id}`}>
              {dest.name} ({dest.country})
            </Link>
            <p>{dest.popularActivity}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default DestinationList;