import "./Loader.css";

export default function Loader() {
  return (
    <div className="loader-overlay">
      <div className="ship-container">
        <img
          src="/ship.png"
          alt="Rick Ship"
          className="ship"
        />
        <p className="loading-text">Cargando multiverso...</p>
      </div>
    </div>
  );
}
