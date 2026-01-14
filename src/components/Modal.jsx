import { useState, useRef, useEffect } from "react";

function Modal({
  item,
  onClose,
  titleKey = "name",
  title,
  renderBody,
  renderFooter,
  playSound = true,
}) {
  const [closing, setClosing] = useState(false);
  const portalSound = useRef(null);

  useEffect(() => {
    if (playSound) {
      portalSound.current = new Audio("/src/assets/sounds/portal.wav");
      portalSound.current.volume = 0.3;
    }
  }, [playSound]);

  if (!item) return null;

  const playPortalSound = () => {
    if (!playSound || !portalSound.current) return;
    const sound = portalSound.current;
    sound.pause();
    sound.currentTime = 0;
    sound.play().catch(() => {});
  };

  const handleClose = () => {
    if (closing) return;
    setClosing(true);
    playPortalSound();
    setTimeout(() => onClose(), 520);
  };

  return (
    <div
      className={`modal-backdrop ${closing ? "closing" : ""}`}
      onClick={handleClose}
    >
      <div
        className={`modal-hud ${closing ? "closing" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`modal-content ${closing ? "closing" : ""}`}>
          <button className="modal-close" onClick={handleClose}>
            ✕
          </button>

          {/* HEADER */}
          <div className="modal-header">
            <h2>{title || item[titleKey]}</h2>
          </div>

          {/* BODY */}
          <div className="modal-body">
            {renderBody ? renderBody(item) : <p>No hay información</p>}
          </div>

          {/* FOOTER */}
          <div className="modal-footer">
            {renderFooter ? renderFooter(item, handleClose) : null}
          </div>
        </div>

        <div className="portal-core" />
      </div>
    </div>
  );
}

export default Modal;
