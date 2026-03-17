export default function ResultCard({ item, lang, onPin }) {
  const term = item[`term_${lang}`];

  return (
    <div className="card">
      <div className="card-header">
        <h3>{term}</h3>
        <button className="pin-btn" onClick={() => onPin(item)}>
          📌
        </button>
      </div>

      <p className="translation">
        {item.term_es} | {item.term_en} | {item.term_fr}
      </p>

      <p>
        <strong>{item.categoria}</strong>
      </p>

      <p>{item.descripcion}</p>

      <p className="example">{item[`ejemplo_${lang}`]}</p>
    </div>
  );
}
