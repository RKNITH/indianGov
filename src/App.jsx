import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { primeMinistersData } from "./data/pmData";
import PMCard from "./components/PMCard";
import PMDetail from "./components/PMDetail";
import Header from "./components/Header";
import "./App.css";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPM, setSelectedPM] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = primeMinistersData.filter(pm => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      pm.name.toLowerCase().includes(q) ||
      pm.hindi.includes(q) ||
      pm.party.toLowerCase().includes(q) ||
      pm.tenure.includes(q) ||
      pm.majorWorks.some(w => w.title.toLowerCase().includes(q) || w.detail.toLowerCase().includes(q)) ||
      pm.schemes.some(s => s.name.toLowerCase().includes(q) || s.detail.toLowerCase().includes(q)) ||
      pm.legacy.toLowerCase().includes(q);

    const partyGroup = pm.party.includes("Congress") ? "Congress" :
      (pm.party.includes("BJP") || pm.party.includes("Janata")) ? "BJP/Others" : "BJP/Others";
    const matchFilter = activeFilter === "All" ||
      (activeFilter === "Congress" && pm.party.includes("Congress")) ||
      (activeFilter === "BJP/NDA" && (pm.party.includes("BJP") || pm.party.includes("Janata")));

    return matchSearch && matchFilter;
  });

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <motion.div
          className="search-section"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="search-container">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search by name, party, scheme, work, year..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button className="clear-btn" onClick={() => setSearchQuery("")}>
                <X size={16} />
              </button>
            )}
          </div>

          <div className="filter-pills">
            {["All", "Congress", "BJP/NDA"].map(p => (
              <motion.button
                key={p}
                className={`filter-pill ${activeFilter === p ? "active" : ""}`}
                onClick={() => setActiveFilter(p)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {p}
              </motion.button>
            ))}
          </div>

          {searchQuery && (
            <motion.p className="results-count" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              Found <strong>{filtered.length}</strong> result{filtered.length !== 1 ? "s" : ""} for "<em>{searchQuery}</em>"
            </motion.p>
          )}
        </motion.div>

        <motion.div
          className="stats-bar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[
            { num: "14", label: "Prime Ministers" },
            { num: "77+", label: "Years of Democracy" },
            { num: "50+", label: "Major Schemes" },
            { num: "18", label: "General Elections" },
          ].map((s, i) => (
            <div key={i} className="stat-item">
              <span className="stat-num">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>

        <div className="pm-grid">
          <AnimatePresence>
            {filtered.map((pm, index) => (
              <PMCard key={pm.id} pm={pm} index={index} onClick={() => setSelectedPM(pm)} />
            ))}
          </AnimatePresence>
          {filtered.length === 0 && (
            <motion.div className="no-results" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Search size={48} opacity={0.3} />
              <p>No Prime Ministers found matching your search.</p>
            </motion.div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {selectedPM && <PMDetail pm={selectedPM} onClose={() => setSelectedPM(null)} />}
      </AnimatePresence>

      <footer className="footer">
        <p>🇮🇳 India's Democratic Journey — 1947 to Present</p>
        <p className="footer-sub">A comprehensive history of India's leadership, governance, and national development.</p>
      </footer>
    </div>
  );
}
