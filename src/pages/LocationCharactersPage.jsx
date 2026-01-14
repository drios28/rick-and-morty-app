import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Card from "../components/Card";
import Loader from "../components/Loader";

export default function LocationCharactersPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [location, setLocation] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  // Paginación
  const [page, setPage] = useState(1);
  const charactersPerPage = 12;
  const totalPages = Math.ceil(characters.length / charactersPerPage);

  useEffect(() => {
    setLoading(true);
    fetch(`https://rickandmortyapi.com/api/location/${id}`)
      .then(res => res.json())
      .then(async data => {
        setLocation(data);

        if (data.residents?.length) {
          const chars = await Promise.all(
            data.residents.map(url => fetch(url).then(r => r.json()))
          );
          setCharacters(chars);
        } else {
          setCharacters([]);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;  
  if (!location) return null;

  // Calcular los personajes visibles según la página
  const startIndex = (page - 1) * charactersPerPage;
  const endIndex = startIndex + charactersPerPage;
  const charactersToShow = characters.slice(startIndex, endIndex);

  return (
    <section className="episodes-page">
      {/* 🔙 Volver */}
      <button className="portal-btn back-btn" onClick={() => navigate(-1)}>
        🌀 Volver
      </button>

      {/* 🏠 Info de la ubicación */}
      <header className="episodes-header">
        <h2>{location.name}</h2>
        <span>{characters.length} personajes</span>
        <p>Tipo: {location.type || "Desconocido"} | Dimensión: {location.dimension || "Desconocida"}</p>
      </header>

      {/* 👥 Grid de personajes */}
      <div className="episode-grid">
        {charactersToShow.map(c => (
          <Card
            key={c.id}
            item={c}
            titleKey="name"
            subtitleKey="status"
            imageKey="image"
            extraContent={(c) => <p>{c.species}</p>}
          />
        ))}
      </div>

      {/* -------- Pagination -------- */}
      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => setPage(p => Math.max(p - 1, 1))} disabled={page === 1}>
            ⬅ Anterior
          </button>

          <span>
            Página{" "}
            <input
              type="number"
              value={page}
              min={1}
              max={totalPages}
              onChange={(e) => {
                let val = parseInt(e.target.value);
                if (!isNaN(val)) setPage(Math.min(Math.max(val, 1), totalPages));
              }}
              style={{ width: "40px", textAlign: "center" }}
            />{" "}
            de {totalPages}
          </span>

          <button onClick={() => setPage(p => Math.min(p + 1, totalPages))} disabled={page === totalPages}>
            Siguiente ➡
          </button>
        </div>
      )}
    </section>
  );
}
