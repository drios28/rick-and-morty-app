import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import Card from "../components/Card";
import Modal from "../components/Modal";

function CharactersPage() {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pageInput, setPageInput] = useState("1"); // <--- NUEVO ESTADO PARA INPUT
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const isFirstLoad = useRef(true);
  const prevPage = useRef(page);
  const navigate = useNavigate();

  // sincronizar pageInput cuando page cambia por botones o búsqueda
  useEffect(() => {
    setPageInput(String(page));
  }, [page]);

  // -----------------------
  // Fetch characters
  // -----------------------
  useEffect(() => {
    const pageChanged = prevPage.current !== page;
    prevPage.current = page;

    const shouldShowLoader = isFirstLoad.current || pageChanged;
    if (shouldShowLoader) setLoading(true);

    const startTime = Date.now();
    const url = `https://rickandmortyapi.com/api/character?page=${page}&name=${search}&status=${status}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar personajes");
        return res.json();
      })
      .then((data) => {
        setCharacters(data.results || []);
        setTotalPages(data.info?.pages || 1);
      })
      .catch(() => {
        setCharacters([]);
        setTotalPages(1);
      })
      .finally(() => {
        isFirstLoad.current = false;
        if (shouldShowLoader) {
          const elapsed = Date.now() - startTime;
          const remaining = Math.max(300 - elapsed, 0);
          setTimeout(() => setLoading(false), remaining);
        }
      });
  }, [page, search, status]);

  // -----------------------
  // Prevent background scroll when modal is open
  // -----------------------
  useEffect(() => {
    document.body.style.overflow = selectedCharacter ? "hidden" : "auto";
  }, [selectedCharacter]);

  return (
    <>
      {loading && <Loader />}

      {/* CRT Overlay */}
      <div
        className="crt-overlay"
        style={{ display: selectedCharacter ? "block" : "none" }}
      />

      <div className="app">
        <h1 className="title">Rick and Morty</h1>

        {/* -------- Controls -------- */}
        <div className="controls">
          <input
            type="text"
            placeholder="Buscar personaje..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Todos</option>
            <option value="Alive">Vivo</option>
            <option value="Dead">Muerto</option>
            <option value="unknown">Desconocido</option>
          </select>
        </div>

        {/* -------- Grid de personajes -------- */}
        <div className="grid">
          {characters.map((c) => (
            <Card
              key={c.id}
              item={c}
              imageKey="image"
              titleKey="name"
              statusKey="status"
              extraContent={(c) => <p>Episodios: {c.episode.length}</p>}
              onClick={() => setSelectedCharacter(c)}
            />
          ))}
          {characters.length === 0 && !loading && (
            <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>
              No se encontraron personajes.
            </p>
          )}
        </div>

        {/* -------- Pagination -------- */}
        {totalPages > 1 && (
          <div className="pagination">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
            >
              ⬅ Anterior
            </button>

            <span>
              Página{" "}
              <input
                type="text"
                value={pageInput}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, ""); // solo dígitos
                  setPageInput(val);
                }}
                onBlur={() => {
                  let p = Number(pageInput);
                  if (!p || p < 1) p = 1;
                  else if (p > totalPages) p = totalPages;
                  setPage(p);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    let p = Number(pageInput);
                    if (!p || p < 1) p = 1;
                    else if (p > totalPages) p = totalPages;
                    setPage(p);
                  }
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

            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
            >
              Siguiente ➡
            </button>
          </div>
        )}
      </div>

      {/* -------- Modal -------- */}
      {selectedCharacter && (
        <Modal
          item={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
          renderBody={(c) => (
            <>
              <p>
                <strong>Estado:</strong> {c.status}
              </p>
              <p>
                <strong>Especie:</strong> {c.species}
              </p>
              <p>
                <strong>Tipo:</strong> {c.type || "Desconocido"}
              </p>
              <p>
                <strong>Origen:</strong> {c.origin.name}
              </p>
              <p>
                <strong>Última ubicación:</strong> {c.location.name}
              </p>
            </>
          )}
          renderFooter={(c, close) => (
            <button
              className="portal-btn"
              onClick={() => {
                close();
                navigate(`/character/${c.id}/episodes`);
              }}
            >
              Ver episodios
            </button>
          )}
        />
      )}
    </>
  );
}

export default CharactersPage;
