import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function CharacterEpisodesPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [character, setCharacter] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const EPISODES_PER_PAGE = 8;

  useEffect(() => {
    setLoading(true);
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then(res => res.json())
      .then(async data => {
        setCharacter(data);

        const eps = await Promise.all(
          data.episode.map(url => fetch(url).then(r => r.json()))
        );

        setEpisodes(eps);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="episodes-loading">Cargando episodios…</div>;
  if (!character) return null;

  const totalPages = Math.ceil(episodes.length / EPISODES_PER_PAGE);
  const episodesToShow = episodes.slice(
    (page - 1) * EPISODES_PER_PAGE,
    page * EPISODES_PER_PAGE
  );

  return (
    <section className="episodes-page">
      {/* 🔙 Volver */}
      <button className="portal-btn back-btn" onClick={() => navigate(-1)}>
        🌀 Volver
      </button>

      {/* 🧑 Personaje */}
      <header className="episodes-header">
        <h2>{character.name}</h2>
        <span>{episodes.length} episodios</span>
      </header>

      {/* Grid de episodios */}
      <div className="episode-grid">
        {episodesToShow.map(ep => (
          <article key={ep.id} className="episode-card">
            <div className="episode-code">{ep.episode}</div>
            <h4>{ep.name}</h4>
            <small>{ep.air_date}</small>
          </article>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => setPage(p => Math.max(p - 1, 1))} disabled={page === 1}>
            ⬅ Anterior
          </button>

          <span>
            Página{" "}
            <input
              type="text"
              value={page}
              onChange={e => {
                const val = e.target.value.replace(/\D/, "");
                setPage(val ? Number(val) : 1);
              }}
              style={{
                width: "40px",
                textAlign: "center",
                borderRadius: "6px",
                border: "1px solid #00ff9c",
                background: "rgba(0, 20, 25, 0.9)",
                color: "#d9f5ee",
              }}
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

export default CharacterEpisodesPage;
