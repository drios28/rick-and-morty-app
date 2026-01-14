import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Modal from "../components/Modal";
import Loader from "../components/Loader";

export default function EpisodesPage() {
  const [episodes, setEpisodes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // -------------------------
  // Fetch episodes con loader mínimo 300ms
  // -------------------------
  useEffect(() => {
    setLoading(true);
    const startTime = Date.now();

    fetch(`https://rickandmortyapi.com/api/episode?page=${page}`)
      .then(res => res.json())
      .then(data => {
        setEpisodes(data.results || []);
        setTotalPages(data.info?.pages || 1);
      })
      .catch(() => {
        setEpisodes([]);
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

      <h1 className="title">Episodios</h1>

      <div className="episode-grid">
        {episodes.map(ep => (
          <Card
            key={ep.id}
            item={ep}
            titleKey="name"
            subtitleKey="episode"
            onClick={() => setSelected(ep)}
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
          renderBody={(ep) => (
            <>
              <p><strong>Air Date:</strong> {ep.air_date}</p>
              <p><strong>Episode Code:</strong> {ep.episode}</p>
              <p><strong>Personajes:</strong> {ep.characters.length}</p>
            </>
          )}
          renderFooter={(ep, close) => (
            <button
              className="portal-btn"
              onClick={() => {
                close();
                navigate(`/episode/${ep.id}/characters`);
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
