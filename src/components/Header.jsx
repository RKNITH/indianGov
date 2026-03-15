import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="header">
      <div className="header-bg">
        <div className="header-pattern" />
        <div className="tricolor-stripe orange" />
        <div className="tricolor-stripe white" />
        <div className="tricolor-stripe green" />
      </div>

      <div className="header-content">
        <motion.div
          className="header-emblem"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.1 }}
        >
          🇮🇳
        </motion.div>

        <motion.div
          className="header-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1 className="header-title">
            <span className="title-line-1">भारत सरकार</span>
            <span className="title-line-2">Government of India</span>
          </h1>
          <p className="header-subtitle">
            A Complete Chronicle of India's Prime Ministers, Their Governance, Policies, Schemes & Legacy — 1947 to Present
          </p>
        </motion.div>

        <motion.div
          className="header-years"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className="year-badge">1947</span>
          <span className="year-connector">━━━━━━━━━━━━</span>
          <span className="year-badge">2024</span>
        </motion.div>
      </div>
    </header>
  );
}
