import { useState, useEffect } from "react";

function Pagination({ page, totalPages, setPage }) {
  const [pageInput, setPageInput] = useState(page.toString());

  // Actualiza el input cuando cambia la página desde los botones
  useEffect(() => {
    setPageInput(page.toString());
  }, [page]);

  const confirmPage = () => {
    let p = Number(pageInput);
    if (!p || p < 1) p = 1;
    else if (p > totalPages) p = totalPages;
    setPage(p);
  };

  return (
    <div className="pagination">
      <button
        onClick={() => setPage(p => Math.max(p - 1, 1))}
        disabled={page === 1}
      >
        ⬅ Anterior
      </button>

      <input
        type="text"
        value={pageInput}
        onChange={(e) => {
          // Solo permitir dígitos o vacío
          const val = e.target.value;
          if (/^\d*$/.test(val)) setPageInput(val);
        }}
        onBlur={confirmPage}
        onKeyDown={(e) => {
          if (e.key === "Enter") confirmPage();
        }}
        style={{
          width: "40px",
          textAlign: "center",
          borderRadius: "6px",
          border: "1px solid #00ff9c",
          background: "rgba(0, 20, 25, 0.9)",
          color: "#d9f5ee",
        }}
      />

      <span>de {totalPages}</span>

      <button
        onClick={() => setPage(p => Math.min(p + 1, totalPages))}
        disabled={page === totalPages}
      >
        Siguiente ➡
      </button>
    </div>
  );
}

export default Pagination;
