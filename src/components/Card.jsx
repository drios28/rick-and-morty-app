// components/Card.jsx
function Card({ item, onClick, imageKey, titleKey, subtitleKey, extraContent, statusKey }) {
  return (
    <div className="card" onClick={onClick}>
      {imageKey && <img src={item[imageKey]} alt={item[titleKey]} />}
      <div className="card-content">
        <h3>{item[titleKey]}</h3>
        {subtitleKey && <p className="subtitle">{item[subtitleKey]}</p>}
        {statusKey && (
          <p className={`status ${item[statusKey].toLowerCase()}`}>{item[statusKey]}</p>
        )}
        {extraContent && <div className="extra">{extraContent(item)}</div>}
      </div>
    </div>
  );
}

export default Card;
