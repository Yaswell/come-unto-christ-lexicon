import { useEffect, useState, useMemo } from "react";
import "./App.css";
import { fetchTerms } from "./services/sheetService";

import SearchBar from "./components/SearchBar";
import LanguageSelector from "./components/LanguageSelector";
import ResultCard from "./components/ResultCard";

function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [lang, setLang] = useState("es");
  const [pinned, setPinned] = useState([]);

  // 🔥 NORMALIZAR TEXTO (quita acentos)
  const normalize = (text) =>
    text
      ?.toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  // 🔥 cargar datos
  useEffect(() => {
    fetchTerms().then(setData);
  }, []);

  // 🔥 cargar pinned desde localStorage
  useEffect(() => {
    const saved = localStorage.getItem("pinnedTerms");
    if (saved) setPinned(JSON.parse(saved));
  }, []);

  // 🔥 guardar pinned
  useEffect(() => {
    localStorage.setItem("pinnedTerms", JSON.stringify(pinned));
  }, [pinned]);

  // 🔥 filtro mejorado
  const filtered = useMemo(() => {
    if (!search.trim()) return [];

    const normalizedSearch = normalize(search);

    return data.filter((item) =>
      Object.values(item).some((val) =>
        normalize(val)?.includes(normalizedSearch),
      ),
    );
  }, [search, data]);

  // 📌 pin
  const handlePin = (item) => {
    const exists = pinned.find((p) => p.term_es === item.term_es);
    if (!exists) {
      setPinned((prev) => [...prev, item]);
    }
  };

  // 📌 click pinned
  const handlePinnedClick = (item) => {
    setSearch(item[`term_${lang}`]);
  };

  return (
    <div className="container">
      <h1>Come Unto Christ Lexicon</h1>
      <p className="subtitle">Interpreter Tool for the Restored Gospel</p>

      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />
        <p>En</p>
        <LanguageSelector lang={lang} setLang={setLang} />
      </div>

      {!search && (
        <p className="empty">Empieza a escribir para buscar términos...</p>
      )}

      <div className="layout">
        {/* RESULTADOS */}
        <div className="results">
          {search && filtered.length === 0 && (
            <div className="empty-with-action">
              <p className="empty">No se encontraron resultados</p>

              <a
                href="https://forms.gle/vzXXBpwA9AswB8jt6"
                target="_blank"
                rel="noopener noreferrer"
                className="suggest-btn"
              >
                ➕ Sugerir nuevo término o corrección
              </a>
            </div>
          )}

          {filtered.map((item, i) => (
            <ResultCard key={i} item={item} lang={lang} onPin={handlePin} />
          ))}
        </div>

        {/* SIDEBAR */}
        <div className="related">
          <h3>📌 Fijados</h3>

          {pinned.length === 0 && (
            <p className="empty">No hay términos fijados</p>
          )}

          {pinned.map((item, i) => (
            <div
              key={i}
              className="pinned-card"
              onClick={() => handlePinnedClick(item)}
            >
              {item[`term_${lang}`]}
            </div>
          ))}

          {/* 🔥 SUGERENCIAS */}
          <div className="suggest-box">
            <p>¿Falta algo?</p>

            <a
              href="https://forms.gle/vzXXBpwA9AswB8jt6"
              target="_blank"
              rel="noopener noreferrer"
              className="suggest-btn secondary"
            >
              Enviar sugerencia
            </a>
          </div>
        </div>
      </div>

      <footer className="footer">Powered by Featherstone Lab</footer>
    </div>
  );
}

export default App;
