import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Modal from "../components/Modal";
import Loader from "../components/Loader";

export default function LocationsPage() {
  const [locations, setLocations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // -------------------------
  // Fetch locations con loader mínimo 300ms
  // -------------------------
  useEffect(() => {
    setLoading(true);
    const startTime = Date.now();

    fetch(`https://rickandmortyapi.com/api/location?page=${page}`)
      .then(res => res.json())
      .then(data => {
        setLocations(data.results || []);
        setTotalPages(data.info?.pages || 1);
      })
      .catch(() => {
        setLocations([]);
        setTotalPages(1);
      })
      .finally(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(300 - elapsed, 0);
        setTimeout(() => setLoading(false), remaining);
      });
  }, [page]);

  return (
    <div className="p-4">
      {loading && <Loader />}

      <h1 className="title">Locaciones</h1>

      <div className="episode-grid">
        {locations.map(loc => (
          <Card
            key={loc.id}
            item={loc}
            titleKey="name"
            subtitleKey="type"
            onClick={() => setSelected(loc)}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button onClick={() => setPage(p => Math.max(p - 1, 1))} disabled={page === 1}>
          ⬅ Anterior
        </button>

        <input
          type="number"
          min={1}
          max={totalPages}
          value={page}
          onChange={e => {
            const val = Number(e.target.value);
            if (!isNaN(val)) setPage(Math.min(Math.max(val, 1), totalPages));
          }}
        />

        <span>de {totalPages}</span>

        <button onClick={() => setPage(p => Math.min(p + 1, totalPages))} disabled={page === totalPages}>
          Siguiente ➡
        </button>
      </div>

      {/* Modal */}
      {selected && (
        <Modal
          item={selected}
          onClose={() => setSelected(null)}
          title={selected.name}
          renderBody={(loc) => (
            <>
              <p><strong>Type:</strong> {loc.type}</p>
              <p><strong>Dimension:</strong> {loc.dimension}</p>
              <p><strong>Residents:</strong> {loc.residents.length}</p>
            </>
          )}
          renderFooter={(loc, close) => (
            <button
              className="portal-btn"
              onClick={() => {
                close();
                navigate(`/location/${loc.id}/characters`);
              }}
            >
              Ver personajes
            </button>
          )}
        />
      )}
    </div>
  );
}
