import { motion } from "framer-motion";
import { Calendar, Clock, ChevronRight, Award } from "lucide-react";

export default function PMCard({ pm, index, onClick }) {
  const isLongTenure = pm.yearsServed >= 5;

  return (
    <motion.div
      className="pm-card"
      style={{ "--card-color": pm.color, "--card-accent": pm.accent }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
    >
      <div className="card-top">
        <div className="card-number">#{pm.id}</div>
        <div className="pm-emoji">{pm.image}</div>
        <div className={`tenure-badge ${isLongTenure ? "long" : "short"}`}>
          <Clock size={12} /> {pm.yearsServed}y
        </div>
      </div>

      <div className="card-body">
        <h3 className="pm-name">{pm.name}</h3>
        <p className="pm-name-hindi">{pm.hindi}</p>

        <div className="party-tag" style={{ backgroundColor: pm.partyColor + "22", color: pm.partyColor, borderColor: pm.partyColor + "44" }}>
          {pm.party.split(" / ")[0]}
        </div>

        <div className="tenure-row">
          <Calendar size={14} />
          <span>{pm.tenure}</span>
        </div>

        <p className="card-preview">
          {pm.legacy.slice(0, 110)}...
        </p>

        <div className="card-stats">
          <div className="mini-stat">
            <span className="mini-num">{pm.majorWorks.length}</span>
            <span className="mini-label">Major Works</span>
          </div>
          <div className="mini-stat">
            <span className="mini-num">{pm.schemes.length}</span>
            <span className="mini-label">Schemes</span>
          </div>
          <div className="mini-stat">
            <span className="mini-num">{pm.electionResults.length}</span>
            <span className="mini-label">Elections</span>
          </div>
        </div>
      </div>

      <div className="card-footer">
        <span>Explore Full History</span>
        <ChevronRight size={16} />
      </div>

      <div className="card-glow" />
    </motion.div>
  );
}
