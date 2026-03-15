// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   X, Calendar, MapPin, Briefcase, TrendingUp, AlertTriangle,
//   ChevronDown, ChevronUp, Award, BookOpen, BarChart2, Star, Users, Clock
// } from "lucide-react";

// const tabs = [
//   { id: "overview", label: "Overview", icon: BookOpen },
//   { id: "works", label: "Major Works", icon: Briefcase },
//   { id: "schemes", label: "Schemes & Yojnas", icon: Award },
//   { id: "elections", label: "Elections", icon: BarChart2 },
//   { id: "legacy", label: "Legacy & Impact", icon: Star },
// ];

// export default function PMDetail({ pm, onClose }) {
//   const [activeTab, setActiveTab] = useState("overview");
//   const [expandedWork, setExpandedWork] = useState(null);
//   const [expandedScheme, setExpandedScheme] = useState(null);

//   return (
//     <motion.div
//       className="modal-overlay"
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       onClick={onClose}
//     >
//       <motion.div
//         className="modal-content"
//         style={{ "--card-color": pm.color, "--card-accent": pm.accent }}
//         initial={{ opacity: 0, scale: 0.85, y: 50 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         exit={{ opacity: 0, scale: 0.85, y: 50 }}
//         transition={{ type: "spring", damping: 25, stiffness: 200 }}
//         onClick={e => e.stopPropagation()}
//       >
//         {/* Modal Header */}
//         <div className="modal-header" style={{ background: `linear-gradient(135deg, ${pm.color}, ${pm.accent})` }}>
//           <div className="modal-header-bg" />
//           <button className="modal-close" onClick={onClose}>
//             <X size={20} />
//           </button>

//           <div className="modal-hero">
//             <div className="modal-emoji">{pm.image}</div>
//             <div className="modal-hero-text">
//               <div className="modal-number">Prime Minister #{pm.id}</div>
//               <h2 className="modal-name">{pm.name}</h2>
//               <p className="modal-hindi">{pm.hindi}</p>
//               <div className="modal-party" style={{ borderColor: pm.partyColor }}>
//                 {pm.party}
//               </div>
//             </div>
//           </div>

//           <div className="modal-meta-row">
//             <div className="meta-chip">
//               <Calendar size={14} /> {pm.tenure}
//             </div>
//             <div className="meta-chip">
//               <Clock size={14} /> {pm.yearsServed} years served
//             </div>
//             <div className="meta-chip">
//               <MapPin size={14} /> {pm.constituency}
//             </div>
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="modal-tabs">
//           {tabs.map(tab => {
//             const Icon = tab.icon;
//             return (
//               <button
//                 key={tab.id}
//                 className={`modal-tab ${activeTab === tab.id ? "active" : ""}`}
//                 onClick={() => setActiveTab(tab.id)}
//               >
//                 <Icon size={15} />
//                 <span>{tab.label}</span>
//               </button>
//             );
//           })}
//         </div>

//         {/* Tab Content */}
//         <div className="modal-body">
//           <AnimatePresence mode="wait">
//             {activeTab === "overview" && (
//               <motion.div key="overview" className="tab-content" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
//                 <div className="info-grid">
//                   <div className="info-card">
//                     <h4>📅 Personal Details</h4>
//                     <div className="info-row"><strong>Born:</strong> {pm.born}</div>
//                     {pm.died && <div className="info-row"><strong>Died:</strong> {pm.died}</div>}
//                     <div className="info-row"><strong>Party:</strong> {pm.party}</div>
//                     <div className="info-row"><strong>Constituency:</strong> {pm.constituency}</div>
//                   </div>

//                   <div className="info-card">
//                     <h4>📊 Tenure at a Glance</h4>
//                     <div className="info-row"><strong>Period:</strong> {pm.tenure}</div>
//                     <div className="info-row"><strong>Years Served:</strong> {pm.yearsServed} years</div>
//                     <div className="info-row"><strong>Major Works:</strong> {pm.majorWorks.length} documented</div>
//                     <div className="info-row"><strong>Schemes Launched:</strong> {pm.schemes.length}</div>
//                   </div>
//                 </div>

//                 <div className="section-block">
//                   <h4 className="section-title"><TrendingUp size={18} /> Economic Impact</h4>
//                   <p className="section-text">{pm.economicImpact}</p>
//                 </div>
//               </motion.div>
//             )}

//             {activeTab === "works" && (
//               <motion.div key="works" className="tab-content" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
//                 <p className="tab-intro">
//                   Detailed account of {pm.name}'s major governance initiatives, policy decisions, and historical events during their tenure as Prime Minister of India.
//                 </p>
//                 {pm.majorWorks.map((work, i) => (
//                   <motion.div
//                     key={i}
//                     className="work-item"
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: i * 0.08 }}
//                   >
//                     <div className="work-header" onClick={() => setExpandedWork(expandedWork === i ? null : i)}>
//                       <div className="work-num">{i + 1}</div>
//                       <h4 className="work-title">{work.title}</h4>
//                       <button className="work-toggle">
//                         {expandedWork === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
//                       </button>
//                     </div>
//                     <AnimatePresence>
//                       {expandedWork === i && (
//                         <motion.div
//                           className="work-detail"
//                           initial={{ height: 0, opacity: 0 }}
//                           animate={{ height: "auto", opacity: 1 }}
//                           exit={{ height: 0, opacity: 0 }}
//                           transition={{ duration: 0.3 }}
//                         >
//                           <p>{work.detail}</p>
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </motion.div>
//                 ))}
//                 {pm.majorWorks.length === 0 && <p className="empty-state">Detailed records limited due to short tenure.</p>}
//               </motion.div>
//             )}

//             {activeTab === "schemes" && (
//               <motion.div key="schemes" className="tab-content" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
//                 <p className="tab-intro">
//                   Government schemes, yojanas, and welfare programs launched during {pm.name}'s tenure. These programs directly impacted millions of Indian citizens.
//                 </p>
//                 {pm.schemes.map((scheme, i) => (
//                   <motion.div
//                     key={i}
//                     className="scheme-item"
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: i * 0.1 }}
//                   >
//                     <div className="scheme-header" onClick={() => setExpandedScheme(expandedScheme === i ? null : i)}>
//                       <div className="scheme-year">{scheme.year}</div>
//                       <h4 className="scheme-name">{scheme.name}</h4>
//                       <button className="work-toggle">
//                         {expandedScheme === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
//                       </button>
//                     </div>
//                     <AnimatePresence>
//                       {expandedScheme === i && (
//                         <motion.div
//                           className="work-detail"
//                           initial={{ height: 0, opacity: 0 }}
//                           animate={{ height: "auto", opacity: 1 }}
//                           exit={{ height: 0, opacity: 0 }}
//                           transition={{ duration: 0.3 }}
//                         >
//                           <p>{scheme.detail}</p>
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </motion.div>
//                 ))}
//                 {pm.schemes.length === 0 && (
//                   <div className="empty-state">
//                     <Award size={32} opacity={0.3} />
//                     <p>No major schemes documented for this tenure due to its brevity.</p>
//                   </div>
//                 )}
//               </motion.div>
//             )}

//             {activeTab === "elections" && (
//               <motion.div key="elections" className="tab-content" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
//                 <div className="section-block">
//                   <h4 className="section-title"><AlertTriangle size={18} /> Why Government Lost / Ended</h4>
//                   <p className="section-text loss-text">{pm.whyLost}</p>
//                 </div>

//                 <h4 className="section-title" style={{ marginTop: "1.5rem" }}><BarChart2 size={18} /> Election Results</h4>
//                 {pm.electionResults.map((election, i) => (
//                   <motion.div
//                     key={i}
//                     className={`election-row ${election.result.toLowerCase().includes("won") || election.result.toLowerCase().includes("win") ? "win" : election.result.toLowerCase().includes("lost") ? "loss" : "neutral"}`}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: i * 0.1 }}
//                   >
//                     <div className="election-year">{election.year}</div>
//                     <div className="election-details">
//                       <div className="election-seats">
//                         <strong>{election.seatsWon}</strong>
//                         {election.totalSeats !== "N/A" && <span> / {election.totalSeats} seats</span>}
//                       </div>
//                       {election.voteShare !== "N/A" && (
//                         <div className="election-vote">Vote Share: {election.voteShare}</div>
//                       )}
//                     </div>
//                     <div className={`election-result-badge ${election.result.toLowerCase().includes("won") || election.result.toLowerCase().includes("win") ? "win" : election.result.toLowerCase().includes("lost") ? "loss" : "neutral"}`}>
//                       {election.result.split(" — ")[0]}
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             )}

//             {activeTab === "legacy" && (
//               <motion.div key="legacy" className="tab-content" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
//                 <div className="legacy-card">
//                   <div className="legacy-icon">⭐</div>
//                   <h4>Historical Legacy</h4>
//                   <p>{pm.legacy}</p>
//                 </div>

//                 <div className="section-block">
//                   <h4 className="section-title"><TrendingUp size={18} /> Economic & Social Impact</h4>
//                   <p className="section-text">{pm.economicImpact}</p>
//                 </div>

//                 <div className="works-summary">
//                   <h4 className="section-title">Key Contributions Summary</h4>
//                   <div className="works-chips">
//                     {pm.majorWorks.map((w, i) => (
//                       <span key={i} className="work-chip">{w.title}</span>
//                     ))}
//                   </div>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }



import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Calendar, MapPin, Briefcase, TrendingUp, AlertTriangle,
  ChevronDown, ChevronUp, Award, BookOpen, BarChart2, Star,
  Clock, Globe, Shield, Landmark, Quote, Feather, GitBranch,
  User, GraduationCap, Heart, Zap, Target, BookMarked, FlaskConical
} from "lucide-react";

/* ─── Tab Definitions ─────────────────────────────────────────
   Mapping the 25 headings into 7 rich, logical tabs:

   TAB 1 — "Profile"        → #1 Basic Info + #2 Early Life + #3 Entry to Politics + #4 Ideology + #21 Awards + #22 Books
   TAB 2 — "Road to Power"  → #5 Road to PM + #6 Cabinet & Govt + #16 Leadership Style
   TAB 3 — "Policies"       → #7 Domestic Policies (all sub-sections) + #9 Infrastructure
   TAB 4 — "Schemes"        → #8 Major Schemes (name / year / objective / impact)
   TAB 5 — "World Stage"    → #10 Foreign Policy + #11 Defence & Security
   TAB 6 — "Elections"      → #12 Major Events + #14 Criticism + #15 Elections + #18 End of Tenure
   TAB 7 — "Legacy"         → #13 Achievements + #17 Impact + #19 Post-PM Life + #20 Legacy + #23 Quotes + #24 Timeline + #25 Comparison
─────────────────────────────────────────────────────────────── */

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "power", label: "Road to Power", icon: Target },
  { id: "policies", label: "Policies", icon: Briefcase },
  { id: "schemes", label: "Schemes", icon: Award },
  { id: "world", label: "World Stage", icon: Globe },
  { id: "elections", label: "Elections", icon: BarChart2 },
  { id: "legacy", label: "Legacy", icon: Star },
];

/* ─── Reusable Sub-Components ──────────────────────────────── */

function SectionBlock({ icon: Icon, title, children, accent }) {
  return (
    <div className="d-section-block">
      <div className="d-section-title">
        {Icon && <Icon size={15} />}
        <span>{title}</span>
      </div>
      <div className="d-section-body">{children}</div>
    </div>
  );
}

function InfoRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="d-info-row">
      <span className="d-info-label">{label}</span>
      <span className="d-info-value">{value}</span>
    </div>
  );
}

function AccordionItem({ number, title, detail, badge, badgeColor, isOpen, onToggle, accent }) {
  return (
    <div className={`d-accordion ${isOpen ? "open" : ""}`}>
      <button className="d-accordion-header" onClick={onToggle}>
        {number !== undefined && (
          <span className="d-accordion-num">{number + 1}</span>
        )}
        {badge && (
          <span className="d-accordion-badge" style={{ background: badgeColor + "22", color: badgeColor, borderColor: badgeColor + "44" }}>
            {badge}
          </span>
        )}
        <span className="d-accordion-title">{title}</span>
        <span className="d-accordion-icon">
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="d-accordion-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
          >
            <p>{detail}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function QuoteCard({ quote, context }) {
  return (
    <div className="d-quote-card">
      <Quote size={20} className="d-quote-icon" />
      <p className="d-quote-text">"{quote}"</p>
      {context && <span className="d-quote-context">— {context}</span>}
    </div>
  );
}

function TimelineItem({ year, event, detail }) {
  return (
    <div className="d-timeline-item">
      <div className="d-timeline-dot" />
      <div className="d-timeline-content">
        <span className="d-timeline-year">{year}</span>
        <strong className="d-timeline-event">{event}</strong>
        {detail && <p className="d-timeline-detail">{detail}</p>}
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon, text }) {
  return (
    <div className="d-empty">
      {Icon && <Icon size={36} opacity={0.25} />}
      <p>{text || "Information not available for this tenure."}</p>
    </div>
  );
}

/* ─── Main Component ────────────────────────────────────────── */

export default function PMDetail({ pm, onClose }) {
  const [activeTab, setActiveTab] = useState("profile");
  const [openAccordion, setOpenAccordion] = useState({});

  const toggle = (ns, i) =>
    setOpenAccordion(prev => ({ ...prev, [ns]: prev[ns] === i ? null : i }));

  const d = pm.detail || {};   // all extended detail lives under pm.detail
  const accentStyle = { "--pm-accent": pm.accent || "#FF9933" };

  return (
    <motion.div
      className="d-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="d-modal"
        style={accentStyle}
        initial={{ opacity: 0, scale: 0.88, y: 60 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 60 }}
        transition={{ type: "spring", damping: 26, stiffness: 210 }}
        onClick={e => e.stopPropagation()}
      >

        {/* ── Hero Header ── */}
        <div
          className="d-header"
          style={{ background: `linear-gradient(135deg, ${pm.color} 0%, ${pm.accent} 100%)` }}
        >
          <div className="d-header-noise" />
          <button className="d-close" onClick={onClose}><X size={18} /></button>

          <div className="d-hero">
            <div className="d-hero-emoji">{pm.image}</div>
            <div className="d-hero-info">
              <p className="d-hero-number">Prime Minister #{pm.id} of India</p>
              <h2 className="d-hero-name">{pm.name}</h2>
              <p className="d-hero-hindi">{pm.hindi}</p>
              <span className="d-hero-party">{pm.party}</span>
            </div>
          </div>

          <div className="d-hero-chips">
            <span className="d-chip"><Calendar size={12} />{pm.tenure}</span>
            <span className="d-chip"><Clock size={12} />{pm.yearsServed} yrs in office</span>
            <span className="d-chip"><MapPin size={12} />{pm.constituency}</span>
            {pm.born && <span className="d-chip"><User size={12} />{pm.born.split(",")[0]}</span>}
          </div>
        </div>

        {/* ── Tab Bar ── */}
        <div className="d-tabbar">
          {TABS.map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                className={`d-tab ${activeTab === t.id ? "active" : ""}`}
                onClick={() => setActiveTab(t.id)}
              >
                <Icon size={14} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* ── Tab Body ── */}
        <div className="d-body">
          <AnimatePresence mode="wait">

            {/* ════════════════════════════════════════
                TAB 1 — PROFILE
                Covers: Basic Info · Early Life · Entry into Politics
                        · Ideology · Awards · Books Written
            ════════════════════════════════════════ */}
            {activeTab === "profile" && (
              <motion.div key="profile" className="d-tab-content"
                initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>

                {/* 1 — Basic Information */}
                <SectionBlock icon={User} title="Basic Information">
                  <div className="d-info-grid">
                    <div className="d-info-col">
                      <InfoRow label="Full Name" value={pm.name} />
                      <InfoRow label="Hindi Name" value={pm.hindi} />
                      <InfoRow label="Born" value={pm.born} />
                      <InfoRow label="Died" value={pm.died} />
                      <InfoRow label="Age at PM Oath" value={d.ageAtPM} />
                      <InfoRow label="Family Background" value={d.familyBackground} />
                    </div>
                    <div className="d-info-col">
                      <InfoRow label="Political Party" value={pm.party} />
                      <InfoRow label="Constituency" value={pm.constituency} />
                      <InfoRow label="Tenure" value={pm.tenure} />
                      <InfoRow label="Years Served" value={`${pm.yearsServed} years`} />
                      <InfoRow label="Profession Before" value={d.professionBefore} />
                      <InfoRow label="Key Influences" value={d.keyInfluences} />
                    </div>
                  </div>
                </SectionBlock>

                {/* 2 — Early Life & Education */}
                <SectionBlock icon={GraduationCap} title="Early Life & Education">
                  {d.earlyLife ? (
                    <>
                      <p className="d-prose">{d.earlyLife}</p>
                      {d.education && (
                        <div style={{ marginTop: "0.9rem" }}>
                          <p className="d-sub-label">Education</p>
                          <p className="d-prose">{d.education}</p>
                        </div>
                      )}
                      {d.earlyCareer && (
                        <div style={{ marginTop: "0.9rem" }}>
                          <p className="d-sub-label">Early Career</p>
                          <p className="d-prose">{d.earlyCareer}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <EmptyState icon={GraduationCap} text="Early life details will be added with the next update." />
                  )}
                </SectionBlock>

                {/* 3 — Entry into Politics */}
                <SectionBlock icon={GitBranch} title="Entry into Politics">
                  {d.entryIntoPolitics ? (
                    <>
                      <p className="d-prose">{d.entryIntoPolitics}</p>
                      {d.riseInParty && (
                        <div style={{ marginTop: "0.9rem" }}>
                          <p className="d-sub-label">Rise in Party</p>
                          <p className="d-prose">{d.riseInParty}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <EmptyState icon={GitBranch} />
                  )}
                </SectionBlock>

                {/* 4 — Political Ideology */}
                <SectionBlock icon={BookMarked} title="Political Ideology">
                  {d.ideology ? (
                    <div className="d-ideology-grid">
                      {d.ideology.economic && (
                        <div className="d-ideology-chip">
                          <span className="d-ideology-label">Economic</span>
                          <p>{d.ideology.economic}</p>
                        </div>
                      )}
                      {d.ideology.social && (
                        <div className="d-ideology-chip">
                          <span className="d-ideology-label">Social</span>
                          <p>{d.ideology.social}</p>
                        </div>
                      )}
                      {d.ideology.foreign && (
                        <div className="d-ideology-chip">
                          <span className="d-ideology-label">Foreign Policy</span>
                          <p>{d.ideology.foreign}</p>
                        </div>
                      )}
                      {d.ideology.governance && (
                        <div className="d-ideology-chip">
                          <span className="d-ideology-label">Governance</span>
                          <p>{d.ideology.governance}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <EmptyState icon={BookMarked} />
                  )}
                </SectionBlock>

                {/* 21 — Awards & Honors */}
                {d.awards && d.awards.length > 0 && (
                  <SectionBlock icon={Award} title="Awards & Honours">
                    <div className="d-awards-list">
                      {d.awards.map((a, i) => (
                        <div key={i} className="d-award-item">
                          <span className="d-award-icon">🏅</span>
                          <div>
                            <strong>{a.name}</strong>
                            {a.year && <span className="d-award-year">{a.year}</span>}
                            {a.detail && <p className="d-award-detail">{a.detail}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </SectionBlock>
                )}

                {/* 22 — Books Written */}
                {d.books && d.books.length > 0 && (
                  <SectionBlock icon={Feather} title="Books Written & Famous Speeches">
                    <div className="d-books-list">
                      {d.books.map((b, i) => (
                        <div key={i} className="d-book-item">
                          <span className="d-book-icon">📖</span>
                          <div>
                            <strong>{b.title}</strong>
                            {b.year && <span className="d-award-year">{b.year}</span>}
                            {b.detail && <p className="d-award-detail">{b.detail}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </SectionBlock>
                )}

              </motion.div>
            )}

            {/* ════════════════════════════════════════
                TAB 2 — ROAD TO POWER
                Covers: #5 Road to PM · #6 Cabinet · #16 Leadership Style
            ════════════════════════════════════════ */}
            {activeTab === "power" && (
              <motion.div key="power" className="d-tab-content"
                initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>

                {/* 5 — Road to PM */}
                <SectionBlock icon={Target} title="Road to Becoming Prime Minister">
                  {d.roadToPM ? (
                    <>
                      {d.roadToPM.politicalSituation && (
                        <div className="d-road-block">
                          <p className="d-sub-label">Political Situation of the Country</p>
                          <p className="d-prose">{d.roadToPM.politicalSituation}</p>
                        </div>
                      )}
                      {d.roadToPM.partyLeadership && (
                        <div className="d-road-block">
                          <p className="d-sub-label">Party Leadership Role</p>
                          <p className="d-prose">{d.roadToPM.partyLeadership}</p>
                        </div>
                      )}
                      {d.roadToPM.electionOrAppointment && (
                        <div className="d-road-block">
                          <p className="d-sub-label">Election or Appointment</p>
                          <p className="d-prose">{d.roadToPM.electionOrAppointment}</p>
                        </div>
                      )}
                      {d.roadToPM.alliances && (
                        <div className="d-road-block">
                          <p className="d-sub-label">Political Alliances</p>
                          <p className="d-prose">{d.roadToPM.alliances}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <EmptyState icon={Target} />
                  )}
                </SectionBlock>

                {/* 6 — Cabinet & Government */}
                <SectionBlock icon={Landmark} title="Cabinet & Government Structure">
                  {d.cabinet ? (
                    <>
                      {d.cabinet.keyMinisters && d.cabinet.keyMinisters.length > 0 && (
                        <>
                          <p className="d-sub-label">Key Cabinet Ministers</p>
                          <div className="d-cabinet-grid">
                            {d.cabinet.keyMinisters.map((m, i) => (
                              <div key={i} className="d-cabinet-card">
                                <strong>{m.name}</strong>
                                <span>{m.portfolio}</span>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                      {d.cabinet.coalitionPartners && (
                        <div style={{ marginTop: "1rem" }}>
                          <p className="d-sub-label">Coalition Partners</p>
                          <p className="d-prose">{d.cabinet.coalitionPartners}</p>
                        </div>
                      )}
                      {d.cabinet.keyAdvisors && (
                        <div style={{ marginTop: "0.9rem" }}>
                          <p className="d-sub-label">Key Advisors & Technocrats</p>
                          <p className="d-prose">{d.cabinet.keyAdvisors}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <EmptyState icon={Landmark} />
                  )}
                </SectionBlock>

                {/* 16 — Leadership Style */}
                <SectionBlock icon={Zap} title="Leadership Style">
                  {d.leadershipStyle ? (
                    <div className="d-ideology-grid">
                      {d.leadershipStyle.decisionMaking && (
                        <div className="d-ideology-chip">
                          <span className="d-ideology-label">Decision Making</span>
                          <p>{d.leadershipStyle.decisionMaking}</p>
                        </div>
                      )}
                      {d.leadershipStyle.communication && (
                        <div className="d-ideology-chip">
                          <span className="d-ideology-label">Communication Style</span>
                          <p>{d.leadershipStyle.communication}</p>
                        </div>
                      )}
                      {d.leadershipStyle.governance && (
                        <div className="d-ideology-chip">
                          <span className="d-ideology-label">Governance Approach</span>
                          <p>{d.leadershipStyle.governance}</p>
                        </div>
                      )}
                      {d.leadershipStyle.personality && (
                        <div className="d-ideology-chip">
                          <span className="d-ideology-label">Personality</span>
                          <p>{d.leadershipStyle.personality}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <EmptyState icon={Zap} />
                  )}
                </SectionBlock>

              </motion.div>
            )}

            {/* ════════════════════════════════════════
                TAB 3 — POLICIES
                Covers: #7 Domestic Policies (all sub-sections) + #9 Infrastructure
            ════════════════════════════════════════ */}
            {activeTab === "policies" && (
              <motion.div key="policies" className="d-tab-content"
                initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>

                <p className="d-tab-intro">
                  A comprehensive account of all domestic governance policies implemented by {pm.name} covering economy, agriculture, education, health, social welfare, and infrastructure development.
                </p>

                {/* Economic Policies */}
                {d.policies?.economic && (
                  <SectionBlock icon={TrendingUp} title="Economic Policies">
                    <p className="d-prose">{d.policies.economic}</p>
                  </SectionBlock>
                )}

                {/* Agricultural Policies */}
                {d.policies?.agriculture && (
                  <SectionBlock icon={Heart} title="Agricultural Policies">
                    <p className="d-prose">{d.policies.agriculture}</p>
                  </SectionBlock>
                )}

                {/* Education Policies */}
                {d.policies?.education && (
                  <SectionBlock icon={GraduationCap} title="Education Policies">
                    <p className="d-prose">{d.policies.education}</p>
                  </SectionBlock>
                )}

                {/* Health Policies */}
                {d.policies?.health && (
                  <SectionBlock icon={FlaskConical} title="Health Policies">
                    <p className="d-prose">{d.policies.health}</p>
                  </SectionBlock>
                )}

                {/* Social Welfare */}
                {d.policies?.socialWelfare && (
                  <SectionBlock icon={User} title="Social Welfare Policies">
                    <p className="d-prose">{d.policies.socialWelfare}</p>
                  </SectionBlock>
                )}

                {/* 9 — Infrastructure */}
                {d.infrastructure && (
                  <SectionBlock icon={Landmark} title="Infrastructure Development">
                    {d.infrastructure.roads && (
                      <div className="d-infra-item">
                        <span className="d-infra-label">🛣️ Roads & Highways</span>
                        <p>{d.infrastructure.roads}</p>
                      </div>
                    )}
                    {d.infrastructure.railways && (
                      <div className="d-infra-item">
                        <span className="d-infra-label">🚂 Railways</span>
                        <p>{d.infrastructure.railways}</p>
                      </div>
                    )}
                    {d.infrastructure.energy && (
                      <div className="d-infra-item">
                        <span className="d-infra-label">⚡ Energy & Power</span>
                        <p>{d.infrastructure.energy}</p>
                      </div>
                    )}
                    {d.infrastructure.urban && (
                      <div className="d-infra-item">
                        <span className="d-infra-label">🏙️ Urban Development</span>
                        <p>{d.infrastructure.urban}</p>
                      </div>
                    )}
                    {d.infrastructure.rural && (
                      <div className="d-infra-item">
                        <span className="d-infra-label">🌾 Rural Development</span>
                        <p>{d.infrastructure.rural}</p>
                      </div>
                    )}
                    {d.infrastructure.digital && (
                      <div className="d-infra-item">
                        <span className="d-infra-label">💻 Digital & Telecom</span>
                        <p>{d.infrastructure.digital}</p>
                      </div>
                    )}
                  </SectionBlock>
                )}

                {/* Major Works accordion as policy supplement */}
                {pm.majorWorks && pm.majorWorks.length > 0 && (
                  <SectionBlock icon={Briefcase} title="Key Policy Decisions in Detail">
                    {pm.majorWorks.map((work, i) => (
                      <AccordionItem
                        key={i} number={i} title={work.title} detail={work.detail}
                        isOpen={openAccordion["policies_works"] === i}
                        onToggle={() => toggle("policies_works", i)}
                      />
                    ))}
                  </SectionBlock>
                )}

              </motion.div>
            )}

            {/* ════════════════════════════════════════
                TAB 4 — SCHEMES
                Covers: #8 Major Government Schemes (name / year / objective / impact)
            ════════════════════════════════════════ */}
            {activeTab === "schemes" && (
              <motion.div key="schemes" className="d-tab-content"
                initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>

                <p className="d-tab-intro">
                  Every government scheme, yojana, and welfare program launched during {pm.name}'s tenure — with launch year, objectives, and measurable impact on the Indian public.
                </p>

                {pm.schemes && pm.schemes.length > 0 ? (
                  pm.schemes.map((s, i) => (
                    <motion.div
                      key={i}
                      className="d-scheme-card"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                    >
                      <div
                        className="d-scheme-header"
                        onClick={() => toggle("schemes", i)}
                      >
                        <div className="d-scheme-meta">
                          <span className="d-scheme-year">{s.year}</span>
                          {s.category && (
                            <span className="d-scheme-cat">{s.category}</span>
                          )}
                        </div>
                        <h4 className="d-scheme-name">{s.name}</h4>
                        <span className="d-accordion-icon">
                          {openAccordion["schemes"] === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </span>
                      </div>

                      <AnimatePresence>
                        {openAccordion["schemes"] === i && (
                          <motion.div
                            className="d-scheme-body"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28 }}
                          >
                            <p className="d-prose">{s.detail}</p>
                            {s.beneficiaries && (
                              <div className="d-scheme-stat-row">
                                <div className="d-scheme-stat">
                                  <span className="d-ss-label">Beneficiaries</span>
                                  <span className="d-ss-val">{s.beneficiaries}</span>
                                </div>
                                {s.budget && (
                                  <div className="d-scheme-stat">
                                    <span className="d-ss-label">Budget</span>
                                    <span className="d-ss-val">{s.budget}</span>
                                  </div>
                                )}
                                {s.impact && (
                                  <div className="d-scheme-stat">
                                    <span className="d-ss-label">Key Impact</span>
                                    <span className="d-ss-val">{s.impact}</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))
                ) : (
                  <EmptyState icon={Award} text="No major schemes documented for this brief tenure." />
                )}

              </motion.div>
            )}

            {/* ════════════════════════════════════════
                TAB 5 — WORLD STAGE
                Covers: #10 Foreign Policy + #11 Defence & Security
            ════════════════════════════════════════ */}
            {activeTab === "world" && (
              <motion.div key="world" className="d-tab-content"
                initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>

                {/* 10 — Foreign Policy */}
                <SectionBlock icon={Globe} title="Foreign Policy Overview">
                  {d.foreignPolicy?.overview ? (
                    <p className="d-prose">{d.foreignPolicy.overview}</p>
                  ) : (
                    <EmptyState icon={Globe} />
                  )}
                </SectionBlock>

                {/* Relations with countries */}
                {d.foreignPolicy?.relations && Object.keys(d.foreignPolicy.relations).length > 0 && (
                  <SectionBlock icon={Globe} title="Bilateral Relations">
                    {Object.entries(d.foreignPolicy.relations).map(([country, desc], i) => (
                      <AccordionItem
                        key={i}
                        badge={country}
                        badgeColor={pm.accent}
                        title={`India–${country} Relations`}
                        detail={desc}
                        isOpen={openAccordion["fp_rel"] === i}
                        onToggle={() => toggle("fp_rel", i)}
                      />
                    ))}
                  </SectionBlock>
                )}

                {/* Diplomatic Achievements */}
                {d.foreignPolicy?.diplomaticAchievements && (
                  <SectionBlock icon={Award} title="Major Diplomatic Achievements">
                    <p className="d-prose">{d.foreignPolicy.diplomaticAchievements}</p>
                  </SectionBlock>
                )}

                {/* UN & International */}
                {d.foreignPolicy?.internationalOrgs && (
                  <SectionBlock icon={Globe} title="United Nations & International Bodies">
                    <p className="d-prose">{d.foreignPolicy.internationalOrgs}</p>
                  </SectionBlock>
                )}

                {/* 11 — Defence & Security */}
                <SectionBlock icon={Shield} title="Defence & National Security">
                  {d.defence ? (
                    <>
                      {d.defence.overview && <p className="d-prose">{d.defence.overview}</p>}
                      {d.defence.warsConflicts && (
                        <div style={{ marginTop: "0.9rem" }}>
                          <p className="d-sub-label">Wars & Major Conflicts</p>
                          <p className="d-prose">{d.defence.warsConflicts}</p>
                        </div>
                      )}
                      {d.defence.militaryReforms && (
                        <div style={{ marginTop: "0.9rem" }}>
                          <p className="d-sub-label">Military Reforms</p>
                          <p className="d-prose">{d.defence.militaryReforms}</p>
                        </div>
                      )}
                      {d.defence.nuclear && (
                        <div style={{ marginTop: "0.9rem" }}>
                          <p className="d-sub-label">Nuclear & Strategic Programme</p>
                          <p className="d-prose">{d.defence.nuclear}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <EmptyState icon={Shield} text="Detailed defence records will be added in the next update." />
                  )}
                </SectionBlock>

              </motion.div>
            )}

            {/* ════════════════════════════════════════
                TAB 6 — ELECTIONS
                Covers: #12 Major Events · #14 Criticism · #15 Elections · #18 End of Tenure
            ════════════════════════════════════════ */}
            {activeTab === "elections" && (
              <motion.div key="elections" className="d-tab-content"
                initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>

                {/* 15 — Election Results */}
                <SectionBlock icon={BarChart2} title="General Election Results">
                  {pm.electionResults && pm.electionResults.map((e, i) => {
                    const isWin = e.result.toLowerCase().includes("won") || e.result.toLowerCase().includes("win");
                    const isLoss = e.result.toLowerCase().includes("lost");
                    return (
                      <motion.div
                        key={i}
                        className={`d-election-row ${isWin ? "win" : isLoss ? "loss" : "neutral"}`}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.09 }}
                      >
                        <div className="d-election-year">{e.year}</div>
                        <div className="d-election-mid">
                          <div className="d-election-seats">
                            <strong>{e.seatsWon}</strong>
                            {e.totalSeats !== "N/A" && <span> / {e.totalSeats} seats</span>}
                          </div>
                          {e.voteShare !== "N/A" && (
                            <span className="d-election-vote">Vote share: {e.voteShare}</span>
                          )}
                          {e.context && <p className="d-election-context">{e.context}</p>}
                        </div>
                        <span className={`d-election-badge ${isWin ? "win" : isLoss ? "loss" : "neutral"}`}>
                          {e.result.split(" — ")[0]}
                        </span>
                      </motion.div>
                    );
                  })}
                </SectionBlock>

                {/* Why Lost / End of Tenure */}
                <SectionBlock icon={AlertTriangle} title="Why Government Lost Power / End of Tenure">
                  <p className="d-prose d-prose-alert">{pm.whyLost}</p>
                </SectionBlock>

                {/* 18 — End of Tenure */}
                {d.endOfTenure && (
                  <SectionBlock icon={Calendar} title="End of Tenure Details">
                    <p className="d-prose">{d.endOfTenure}</p>
                  </SectionBlock>
                )}

                {/* 12 — Major Historical Events */}
                {d.majorEvents && d.majorEvents.length > 0 && (
                  <SectionBlock icon={BookOpen} title="Major Historical Events During Tenure">
                    {d.majorEvents.map((ev, i) => (
                      <AccordionItem
                        key={i} number={i} title={ev.title} detail={ev.detail}
                        badge={ev.year} badgeColor="#94a3b8"
                        isOpen={openAccordion["events"] === i}
                        onToggle={() => toggle("events", i)}
                      />
                    ))}
                  </SectionBlock>
                )}

                {/* 14 — Criticism & Controversies */}
                {d.criticisms && d.criticisms.length > 0 && (
                  <SectionBlock icon={AlertTriangle} title="Criticism & Controversies">
                    <p className="d-sub-label" style={{ marginBottom: "0.6rem" }}>
                      A balanced account of policy failures, political controversies, and public criticism.
                    </p>
                    {d.criticisms.map((c, i) => (
                      <AccordionItem
                        key={i} number={i} title={c.title} detail={c.detail}
                        isOpen={openAccordion["criticisms"] === i}
                        onToggle={() => toggle("criticisms", i)}
                      />
                    ))}
                  </SectionBlock>
                )}

              </motion.div>
            )}

            {/* ════════════════════════════════════════
                TAB 7 — LEGACY
                Covers: #13 Achievements · #17 Impact · #19 Post-PM Life
                        · #20 Legacy · #23 Famous Quotes · #24 Timeline
                        · #25 Comparison with other PMs
            ════════════════════════════════════════ */}
            {activeTab === "legacy" && (
              <motion.div key="legacy" className="d-tab-content"
                initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>

                {/* 20 — Legacy */}
                <div className="d-legacy-hero">
                  <span className="d-legacy-star">⭐</span>
                  <h3>Historical Legacy</h3>
                  <p>{pm.legacy}</p>
                </div>

                {/* 13 — Major Achievements */}
                <SectionBlock icon={Award} title="Major Achievements">
                  {d.achievements ? (
                    <div className="d-achieve-grid">
                      {d.achievements.economic && (
                        <div className="d-achieve-card">
                          <span className="d-achieve-icon">📈</span>
                          <h5>Economic</h5>
                          <p>{d.achievements.economic}</p>
                        </div>
                      )}
                      {d.achievements.technological && (
                        <div className="d-achieve-card">
                          <span className="d-achieve-icon">🔬</span>
                          <h5>Technological</h5>
                          <p>{d.achievements.technological}</p>
                        </div>
                      )}
                      {d.achievements.diplomatic && (
                        <div className="d-achieve-card">
                          <span className="d-achieve-icon">🌐</span>
                          <h5>Diplomatic</h5>
                          <p>{d.achievements.diplomatic}</p>
                        </div>
                      )}
                      {d.achievements.social && (
                        <div className="d-achieve-card">
                          <span className="d-achieve-icon">🤝</span>
                          <h5>Social</h5>
                          <p>{d.achievements.social}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="d-works-chips">
                      {pm.majorWorks.map((w, i) => (
                        <span key={i} className="d-work-chip">{w.title}</span>
                      ))}
                    </div>
                  )}
                </SectionBlock>

                {/* 17 — Impact */}
                {d.impact && (
                  <SectionBlock icon={TrendingUp} title="Impact on India">
                    {d.impact.shortTerm && (
                      <div className="d-impact-row">
                        <span className="d-impact-label">Short-term Impact</span>
                        <p>{d.impact.shortTerm}</p>
                      </div>
                    )}
                    {d.impact.longTerm && (
                      <div className="d-impact-row">
                        <span className="d-impact-label">Long-term Impact</span>
                        <p>{d.impact.longTerm}</p>
                      </div>
                    )}
                    {d.impact.globalReputation && (
                      <div className="d-impact-row">
                        <span className="d-impact-label">Global Reputation</span>
                        <p>{d.impact.globalReputation}</p>
                      </div>
                    )}
                    {!d.impact.shortTerm && pm.economicImpact && (
                      <p className="d-prose">{pm.economicImpact}</p>
                    )}
                  </SectionBlock>
                )}
                {!d.impact && pm.economicImpact && (
                  <SectionBlock icon={TrendingUp} title="Economic & Social Impact">
                    <p className="d-prose">{pm.economicImpact}</p>
                  </SectionBlock>
                )}

                {/* 19 — Life After PM */}
                {d.lifeAfterPM && (
                  <SectionBlock icon={User} title="Life After Prime Ministership">
                    <p className="d-prose">{d.lifeAfterPM}</p>
                  </SectionBlock>
                )}

                {/* 25 — Comparison */}
                {d.comparison && (
                  <SectionBlock icon={GitBranch} title="Comparison with Other Prime Ministers">
                    <p className="d-prose">{d.comparison}</p>
                  </SectionBlock>
                )}

                {/* 23 — Famous Quotes */}
                {d.quotes && d.quotes.length > 0 && (
                  <SectionBlock icon={Quote} title="Famous Quotes">
                    {d.quotes.map((q, i) => (
                      <QuoteCard key={i} quote={q.quote} context={q.context} />
                    ))}
                  </SectionBlock>
                )}

                {/* 24 — Timeline */}
                {d.timeline && d.timeline.length > 0 && (
                  <SectionBlock icon={Calendar} title="Year-by-Year Timeline">
                    <div className="d-timeline">
                      {d.timeline.map((t, i) => (
                        <TimelineItem key={i} year={t.year} event={t.event} detail={t.detail} />
                      ))}
                    </div>
                  </SectionBlock>
                )}

              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}