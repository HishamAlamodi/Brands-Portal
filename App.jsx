import { useState, useEffect, useRef } from "react";

const PASSWORD = "GCC2026";

const INITIAL_BRANDS = [
  {
    id: 1,
    name: "Yolk Brands (Pickl + BonBird)",
    category: "QSR / Burgers & Chicken",
    origin: "Dubai, UAE",
    founded: 2019,
    stage: "Hot Target",
    outlets: "~80",
    countries: 10,
    socialLinks: {
      instagram: "https://www.instagram.com/eatpickl",
      tiktok: "https://www.tiktok.com/@eatpickl",
    },
    followers: "180K+ combined",
    funding: "Private — Fajr Capital interest rumored; Americana discussions",
    notes: "Largest GCC homegrown QSR exporter. 50-store UK deal signed. Pipeline to 100+ intl restaurants in 18 months. 3 brands: Pickl, BonBird, Southpour.",
    news: [
      { date: "Feb 2026", headline: "Expanding into Iraq — 15 locations planned with Al Maysarah" },
      { date: "Oct 2025", headline: "Jordan entry announced — 8 outlets in Amman over 2 years" },
      { date: "Mar 2025", headline: "50-store UK franchise deal signed with City Restaurants Group" },
    ],
  },
  {
    id: 2,
    name: "Barn's Café",
    category: "Coffee Chain",
    origin: "Saudi Arabia",
    founded: 2001,
    stage: "Watching",
    outlets: "800+",
    countries: 3,
    socialLinks: {
      instagram: "https://www.instagram.com/barnscafe",
    },
    followers: "1M+",
    funding: "Private — no disclosed funding",
    notes: "Largest homegrown coffee chain in the Kingdom and #2 in broader Middle East after Dunkin'. International expansion underway.",
    news: [
      { date: "Nov 2024", headline: "800th outlet opened in Jeddah milestone" },
      { date: "Sep 2024", headline: "International expansion strategy announced" },
    ],
  },
  {
    id: 3,
    name: "Half Million",
    category: "Coffee Chain",
    origin: "Saudi Arabia",
    founded: 2018,
    stage: "Prospect",
    outlets: "59",
    countries: 2,
    socialLinks: {
      instagram: "https://www.instagram.com/halfmillioncafe",
      tiktok: "https://www.tiktok.com/@halfmillioncafe",
    },
    followers: "600K+",
    funding: "Private — reportedly bootstrapped from ~$130",
    notes: "Viral origin story. Social-media native brand. Oxford Street London flagship opened. Strong Gen Z appeal. Fastest-growing Saudi coffee brand per capita.",
    news: [
      { date: "2024", headline: "London Oxford Street flagship opened — first Western market entry" },
      { date: "2024", headline: "59 stores across 14 Saudi cities achieved" },
    ],
  },
  {
    id: 4,
    name: "Allo Beirut",
    category: "Lebanese Street Food",
    origin: "Dubai, UAE",
    founded: 2018,
    stage: "Watching",
    outlets: "20+",
    countries: 7,
    socialLinks: {
      instagram: "https://www.instagram.com/allobeirut",
    },
    followers: "250K+",
    funding: "Backed by Apparel Group (strategic franchise partner)",
    notes: "Backed by Apparel Group retail infrastructure. Target: 25–30 new stores over 5 years. Now in UAE, KSA, Bahrain, Qatar, Oman, UK, Australia.",
    news: [
      { date: "H2 2025", headline: "Qatar, Oman, UK, Australia openings completed" },
      { date: "H1 2025", headline: "Jeddah and Bahrain debut; Emirati menu section added in Dubai" },
    ],
  },
  {
    id: 5,
    name: "Salt",
    category: "QSR / Burgers",
    origin: "Dubai, UAE",
    founded: 2014,
    stage: "Watching",
    outlets: "~18",
    countries: 5,
    socialLinks: {
      instagram: "https://www.instagram.com/saltuae",
    },
    followers: "400K+",
    funding: "Private",
    notes: "Iconic Airstream origin. Wagyu beef positioning. Drop-culture menu. Present in Kuwait, Qatar, KSA, Japan. Bahrain opening imminent. Strong cult brand identity.",
    news: [
      { date: "2024", headline: "Bahrain opening confirmed" },
      { date: "2024", headline: "Salt Camp Japan continued operations" },
    ],
  },
  {
    id: 6,
    name: "Zaatar w Zeit (via Cravia)",
    category: "Lebanese Fast Casual",
    origin: "Lebanon (GCC op: Dubai)",
    founded: 1999,
    stage: "Watching",
    outlets: "76 global / 41 UAE+KSA",
    countries: 7,
    socialLinks: {
      instagram: "https://www.instagram.com/zaatarwzeit",
    },
    followers: "300K+",
    funding: "Cravia backed by Fajr Capital; Americana Restaurants in acquisition talks",
    notes: "25-year-old Lebanese institution. GCC operated by Cravia. Americana Restaurants in preliminary talks to acquire Cravia stake — could massively accelerate scale.",
    news: [
      { date: "Jun 2025", headline: "Americana Restaurants in talks to buy stake in Cravia" },
      { date: "Jul 2024", headline: "25th UAE store opened at Al Ghurair Centre Dubai" },
      { date: "Sep 2024", headline: "India franchise signed — Mumbai opening Q1 2025" },
    ],
  },
  {
    id: 7,
    name: "كبسة الهام (Kabsat Elham)",
    category: "Saudi Heritage Food",
    origin: "Jeddah, Saudi Arabia",
    founded: 2024,
    stage: "Emerging",
    outlets: "2",
    countries: 1,
    socialLinks: {
      instagram: "https://www.instagram.com/kabsat.elham",
      tiktok: "https://www.tiktok.com/@elham_life",
    },
    followers: "700K+ (founder @elham_liifee: 642K Instagram)",
    funding: "Bootstrapped — founder-owned",
    notes: "TikTok-to-restaurant origin. Founder Elham built cult following sharing kabsa recipes. Launched Jeddah flagship → now Riyadh on Al Takhasussi. Open 12pm–2am. Queues at every opening. Delivery via HungerStation across Jeddah districts.",
    news: [
      { date: "Apr 2026", headline: "Riyadh branch opened on Al Takhasussi Street — queues reported" },
      { date: "2025", headline: "Jeddah flagship becomes one of the most-visited restaurants in the city" },
    ],
  },
  {
    id: 8,
    name: "Kyan Café",
    category: "Coffee Chain",
    origin: "Saudi Arabia",
    founded: 2018,
    stage: "Watching",
    outlets: "270+",
    countries: 1,
    socialLinks: {
      instagram: "https://www.instagram.com/kyancafe",
    },
    followers: "500K+",
    funding: "Private",
    notes: "270+ outlets domestically — one of the fastest-growing Saudi coffee formats. Pre-export stage. Premium positioning. Strong urban Saudi consumer base.",
    news: [
      { date: "2025", headline: "Surpassed 270 locations across Saudi Arabia" },
    ],
  },
  {
    id: 9,
    name: "Operation: Falafel",
    category: "Middle Eastern Street Food",
    origin: "Dubai, UAE",
    founded: 2012,
    stage: "Watching",
    outlets: "~15",
    countries: 4,
    socialLinks: {
      instagram: "https://www.instagram.com/operationfalafel",
    },
    followers: "110K+",
    funding: "Part of AWJ Investments; Kitopi cloud kitchen partnership",
    notes: "Award-winning homegrown UAE brand. Locations in UAE, KSA, New York. Backed by AWJ Investments. Kitopi partnership for delivery scale. Best Casual Dining Experience award.",
    news: [
      { date: "2021", headline: "New York City flagship opened — first Western market entry" },
    ],
  },
  {
    id: 10,
    name: "Filli Café",
    category: "Beverages / Chai",
    origin: "Dubai, UAE",
    founded: 2005,
    stage: "Watching",
    outlets: "~30",
    countries: 6,
    socialLinks: {
      instagram: "https://www.instagram.com/fillicafe",
    },
    followers: "350K+",
    funding: "Private",
    notes: "Saffron chai cult brand. UAE → Qatar → UK, USA, India, Oman, Mauritius. Rare intercontinental reach for a GCC homegrown beverage brand. Founder story: son took over father's cafeteria and added saffron chai.",
    news: [
      { date: "2024", headline: "Active in 6 countries including UK and USA" },
    ],
  },
];

const STAGE_CONFIG = {
  "Hot Target": { color: "#e63946", bg: "#fff1f2" },
  "Prospect": { color: "#f4a261", bg: "#fff8f0" },
  "Watching": { color: "#2a9d8f", bg: "#f0faf8" },
  "Emerging": { color: "#7b2d8b", bg: "#f8f0fa" },
  "Pass": { color: "#aaa", bg: "#f5f5f5" },
};

const STAGES = Object.keys(STAGE_CONFIG);

const CATEGORIES = [
  "All", "QSR / Burgers & Chicken", "Coffee Chain", "Lebanese Street Food",
  "Saudi Heritage Food", "Middle Eastern Street Food", "Beverages / Chai", "Lebanese Fast Casual"
];

function LoginScreen({ onLogin }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);
  const [shake, setShake] = useState(false);

  const attempt = () => {
    if (pw === PASSWORD) { onLogin(); }
    else {
      setErr(true); setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "#0d0d0d", fontFamily: "'Georgia', serif"
    }}>
      <div style={{
        background: "#111", border: "1px solid #2a2a2a", borderRadius: 16,
        padding: "48px 40px", width: 360, textAlign: "center",
        animation: shake ? "shake 0.4s ease" : "none"
      }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: "#555", marginBottom: 12, textTransform: "uppercase" }}>GCC F&B Intelligence</div>
        <div style={{ fontSize: 26, color: "#f0ebe0", fontWeight: "normal", marginBottom: 6 }}>Deal Flow Portal</div>
        <div style={{ fontSize: 13, color: "#444", marginBottom: 36 }}>Private access only</div>
        <input
          type="password"
          placeholder="Enter password"
          value={pw}
          onChange={e => { setPw(e.target.value); setErr(false); }}
          onKeyDown={e => e.key === "Enter" && attempt()}
          style={{
            width: "100%", padding: "12px 16px", background: "#1a1a1a",
            border: err ? "1px solid #e63946" : "1px solid #2a2a2a",
            borderRadius: 8, color: "#f0ebe0", fontSize: 14,
            outline: "none", boxSizing: "border-box", fontFamily: "monospace",
            letterSpacing: 3
          }}
          autoFocus
        />
        {err && <div style={{ color: "#e63946", fontSize: 12, marginTop: 8 }}>Incorrect password</div>}
        <button onClick={attempt} style={{
          marginTop: 20, width: "100%", padding: "13px", background: "#c9b06a",
          border: "none", borderRadius: 8, color: "#0d0d0d", fontSize: 13,
          fontWeight: "bold", letterSpacing: 2, textTransform: "uppercase",
          cursor: "pointer", fontFamily: "'Georgia', serif"
        }}>Enter</button>
        <style>{`@keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-6px)} 40%,80%{transform:translateX(6px)} }`}</style>
      </div>
    </div>
  );
}

function BrandModal({ brand, onClose, onSave }) {
  const [form, setForm] = useState({ ...brand });
  const [newHeadline, setNewHeadline] = useState("");
  const [newDate, setNewDate] = useState("");

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setLink = (k, v) => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, [k]: v } }));

  const addNews = () => {
    if (!newHeadline.trim()) return;
    setForm(f => ({ ...f, news: [{ date: newDate || "2026", headline: newHeadline }, ...f.news] }));
    setNewHeadline(""); setNewDate("");
  };

  const removeNews = (i) => setForm(f => ({ ...f, news: f.news.filter((_, idx) => idx !== i) }));

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#fff", borderRadius: 16, width: "100%", maxWidth: 680,
        maxHeight: "90vh", overflowY: "auto", padding: 36,
        fontFamily: "'Georgia', serif"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <div>
            <input value={form.name} onChange={e => set("name", e.target.value)}
              style={{ fontSize: 22, fontWeight: "normal", border: "none", borderBottom: "2px solid #e8e0d0", outline: "none", width: "100%", fontFamily: "'Georgia', serif", paddingBottom: 4, background: "transparent" }} />
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#aaa", lineHeight: 1 }}>×</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
          {[["origin","Origin / City"],["founded","Founded"],["outlets","Outlets"],["countries","Countries"],["followers","Followers"],["funding","Funding / Investors"]].map(([k,label]) => (
            <div key={k}>
              <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
              <input value={form[k]} onChange={e => set(k, e.target.value)}
                style={{ width: "100%", padding: "8px 10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 13, boxSizing: "border-box", fontFamily: "'Georgia', serif", background: "#faf8f4" }} />
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 4 }}>Category</div>
          <input value={form.category} onChange={e => set("category", e.target.value)}
            style={{ width: "100%", padding: "8px 10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 13, boxSizing: "border-box", fontFamily: "'Georgia', serif", background: "#faf8f4" }} />
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 4 }}>Stage</div>
          <select value={form.stage} onChange={e => set("stage", e.target.value)}
            style={{ width: "100%", padding: "8px 10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 13, fontFamily: "'Georgia', serif", background: "#faf8f4" }}>
            {STAGES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 8 }}>Social Links</div>
          {["instagram","tiktok","twitter","website"].map(k => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <div style={{ width: 70, fontSize: 11, color: "#888", textTransform: "capitalize" }}>{k}</div>
              <input value={form.socialLinks?.[k] || ""} onChange={e => setLink(k, e.target.value)}
                style={{ flex: 1, padding: "7px 10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 12, fontFamily: "monospace", background: "#faf8f4" }} />
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 4 }}>Notes</div>
          <textarea value={form.notes} onChange={e => set("notes", e.target.value)} rows={3}
            style={{ width: "100%", padding: "10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 13, boxSizing: "border-box", resize: "vertical", fontFamily: "'Georgia', serif", background: "#faf8f4" }} />
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 10 }}>News & Updates</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <input placeholder="Date (e.g. May 2026)" value={newDate} onChange={e => setNewDate(e.target.value)}
              style={{ width: 130, padding: "8px 10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 12, fontFamily: "'Georgia', serif", background: "#faf8f4" }} />
            <input placeholder="Headline..." value={newHeadline} onChange={e => setNewHeadline(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addNews()}
              style={{ flex: 1, padding: "8px 10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 12, fontFamily: "'Georgia', serif", background: "#faf8f4" }} />
            <button onClick={addNews} style={{ padding: "8px 14px", background: "#c9b06a", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 18, color: "#fff", lineHeight: 1 }}>+</button>
          </div>
          {form.news.map((n, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "8px 0", borderBottom: "1px solid #f0ece4" }}>
              <span style={{ fontSize: 11, color: "#c9b06a", minWidth: 80, paddingTop: 1 }}>{n.date}</span>
              <span style={{ flex: 1, fontSize: 13, color: "#444" }}>{n.headline}</span>
              <button onClick={() => removeNews(i)} style={{ background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: 16 }}>×</button>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "10px 24px", background: "none", border: "1px solid #ddd", borderRadius: 8, cursor: "pointer", fontFamily: "'Georgia', serif", fontSize: 13 }}>Cancel</button>
          <button onClick={() => { onSave(form); onClose(); }} style={{ padding: "10px 28px", background: "#1a1a1a", border: "none", borderRadius: 8, color: "#c9b06a", cursor: "pointer", fontFamily: "'Georgia', serif", fontSize: 13, letterSpacing: 1 }}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}

function AddBrandModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: "", category: "QSR / Burgers & Chicken", origin: "", founded: "",
    stage: "Watching", outlets: "", countries: "", followers: "", funding: "",
    notes: "", socialLinks: {}, news: []
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setLink = (k, v) => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, [k]: v } }));

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 620, maxHeight: "90vh", overflowY: "auto", padding: 36, fontFamily: "'Georgia', serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 20, color: "#1a1a1a" }}>Add New Brand</div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#aaa" }}>×</button>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 4 }}>Brand Name *</div>
          <input value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. My F&B Concept"
            style={{ width: "100%", padding: "10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 14, boxSizing: "border-box", fontFamily: "'Georgia', serif", background: "#faf8f4" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
          {[["origin","Origin / City"],["founded","Founded Year"],["outlets","Est. Outlets"],["countries","Countries"],["followers","Followers"],["funding","Funding Info"]].map(([k,label]) => (
            <div key={k}>
              <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
              <input value={form[k]} onChange={e => set(k, e.target.value)}
                style={{ width: "100%", padding: "8px 10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 13, boxSizing: "border-box", fontFamily: "'Georgia', serif", background: "#faf8f4" }} />
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 4 }}>Category</div>
            <input value={form.category} onChange={e => set("category", e.target.value)}
              style={{ width: "100%", padding: "8px 10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 13, boxSizing: "border-box", fontFamily: "'Georgia', serif", background: "#faf8f4" }} />
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 4 }}>Stage</div>
            <select value={form.stage} onChange={e => set("stage", e.target.value)}
              style={{ width: "100%", padding: "9px 10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 13, fontFamily: "'Georgia', serif", background: "#faf8f4" }}>
              {STAGES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 8 }}>Social Links</div>
          {["instagram","tiktok","website"].map(k => (
            <div key={k} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center" }}>
              <div style={{ width: 70, fontSize: 11, color: "#888", textTransform: "capitalize" }}>{k}</div>
              <input value={form.socialLinks?.[k] || ""} onChange={e => setLink(k, e.target.value)} placeholder={`https://...`}
                style={{ flex: 1, padding: "7px 10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 12, fontFamily: "monospace", background: "#faf8f4" }} />
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", textTransform: "uppercase", marginBottom: 4 }}>Notes</div>
          <textarea value={form.notes} onChange={e => set("notes", e.target.value)} rows={3} placeholder="Key observations, why you're tracking this brand..."
            style={{ width: "100%", padding: "10px", border: "1px solid #e0d8cc", borderRadius: 6, fontSize: 13, boxSizing: "border-box", resize: "vertical", fontFamily: "'Georgia', serif", background: "#faf8f4" }} />
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "10px 24px", background: "none", border: "1px solid #ddd", borderRadius: 8, cursor: "pointer", fontFamily: "'Georgia', serif", fontSize: 13 }}>Cancel</button>
          <button onClick={() => { if (!form.name.trim()) return; onAdd({ ...form, id: Date.now(), news: [] }); onClose(); }}
            style={{ padding: "10px 28px", background: "#1a1a1a", border: "none", borderRadius: 8, color: "#c9b06a", cursor: "pointer", fontFamily: "'Georgia', serif", fontSize: 13, letterSpacing: 1 }}>
            Add Brand
          </button>
        </div>
      </div>
    </div>
  );
}

function BrandCard({ brand, onClick, onDelete }) {
  const sc = STAGE_CONFIG[brand.stage] || STAGE_CONFIG["Watching"];
  const links = Object.entries(brand.socialLinks || {}).filter(([, v]) => v);

  return (
    <div onClick={onClick} style={{
      background: "#fff", border: "1px solid #ede8e0", borderRadius: 14,
      padding: "22px 24px", cursor: "pointer", position: "relative",
      transition: "all 0.18s ease", fontFamily: "'Georgia', serif",
      borderTop: `3px solid ${sc.color}`,
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.09)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
    >
      <button onClick={e => { e.stopPropagation(); if (confirm(`Remove ${brand.name}?`)) onDelete(brand.id); }}
        style={{ position: "absolute", top: 14, right: 14, background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: 16, lineHeight: 1, padding: 4 }}>×</button>

      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 14 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, color: "#1a1a1a", lineHeight: 1.3, marginBottom: 4, paddingRight: 20 }}>{brand.name}</div>
          <div style={{ fontSize: 11, color: "#999", letterSpacing: 0.5 }}>{brand.category}</div>
        </div>
      </div>

      <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: sc.bg, padding: "4px 10px", borderRadius: 20, marginBottom: 14 }}>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: sc.color }} />
        <span style={{ fontSize: 11, color: sc.color, fontWeight: "bold", letterSpacing: 0.5 }}>{brand.stage}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px", marginBottom: 14 }}>
        {[
          ["📍", brand.origin],
          ["📅", brand.founded ? `Est. ${brand.founded}` : "—"],
          ["🏪", `${brand.outlets} outlets`],
          ["🌍", `${brand.countries} ${brand.countries == 1 ? "country" : "countries"}`],
        ].map(([icon, val], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ fontSize: 11 }}>{icon}</span>
            <span style={{ fontSize: 12, color: "#666" }}>{val}</span>
          </div>
        ))}
      </div>

      {brand.followers && (
        <div style={{ fontSize: 12, color: "#888", marginBottom: 12 }}>
          <span style={{ fontSize: 11 }}>👥</span> {brand.followers}
        </div>
      )}

      {links.length > 0 && (
        <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
          {links.map(([platform, url]) => (
            <a key={platform} href={url} target="_blank" rel="noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                fontSize: 10, color: "#888", textDecoration: "none", letterSpacing: 1,
                textTransform: "uppercase", border: "1px solid #e8e0d0", padding: "3px 9px",
                borderRadius: 20, background: "#faf8f4",
                transition: "all 0.15s"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#1a1a1a"; e.currentTarget.style.color = "#c9b06a"; e.currentTarget.style.borderColor = "#1a1a1a"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#faf8f4"; e.currentTarget.style.color = "#888"; e.currentTarget.style.borderColor = "#e8e0d0"; }}
            >
              {platform}
            </a>
          ))}
        </div>
      )}

      {brand.news && brand.news.length > 0 && (
        <div style={{ borderTop: "1px solid #f0ece4", paddingTop: 10, marginTop: 4 }}>
          <div style={{ fontSize: 10, letterSpacing: 1.5, color: "#bbb", textTransform: "uppercase", marginBottom: 6 }}>Latest</div>
          <div style={{ fontSize: 12, color: "#555", lineHeight: 1.5 }}>
            <span style={{ color: "#c9b06a", fontSize: 11 }}>{brand.news[0].date} — </span>
            {brand.news[0].headline}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [brands, setBrands] = useState(INITIAL_BRANDS);
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [filterStage, setFilterStage] = useState("All");
  const [filterCat, setFilterCat] = useState("All");
  const [search, setSearch] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const r = await window.storage.get("gcc_brands");
        if (r && r.value) setBrands(JSON.parse(r.value));
      } catch (e) { /* first load */ }
      setLoaded(true);
    }
    load();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    window.storage.set("gcc_brands", JSON.stringify(brands)).catch(() => {});
  }, [brands, loaded]);

  const saveBrand = (updated) => setBrands(bs => bs.map(b => b.id === updated.id ? updated : b));
  const addBrand = (b) => setBrands(bs => [b, ...bs]);
  const deleteBrand = (id) => setBrands(bs => bs.filter(b => b.id !== id));

  const filtered = brands.filter(b => {
    if (filterStage !== "All" && b.stage !== filterStage) return false;
    if (filterCat !== "All" && b.category !== filterCat) return false;
    if (search && !b.name.toLowerCase().includes(search.toLowerCase()) && !b.origin.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stageCounts = STAGES.reduce((acc, s) => ({ ...acc, [s]: brands.filter(b => b.stage === s).length }), {});

  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;

  return (
    <div style={{ minHeight: "100vh", background: "#f5f1ea", fontFamily: "'Georgia', serif" }}>
      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #d0c8bc; border-radius: 3px; }
        input::placeholder, textarea::placeholder { color: #bbb; }
      `}</style>

      {/* Header */}
      <div style={{ background: "#1a1a1a", padding: "0 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <div style={{ fontSize: 16, color: "#f0ebe0", letterSpacing: 1 }}>GCC F&B</div>
            <div style={{ fontSize: 10, color: "#c9b06a", letterSpacing: 3, textTransform: "uppercase" }}>Deal Flow Intelligence</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ fontSize: 12, color: "#666" }}>{brands.length} brands tracked</div>
            <button onClick={() => setAdding(true)} style={{
              padding: "8px 20px", background: "#c9b06a", border: "none", borderRadius: 20,
              color: "#1a1a1a", fontSize: 12, fontWeight: "bold", letterSpacing: 1.5,
              textTransform: "uppercase", cursor: "pointer", fontFamily: "'Georgia', serif"
            }}>+ Add Brand</button>
          </div>
        </div>
      </div>

      {/* Stage summary bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #ede8e0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px", display: "flex", gap: 0, overflowX: "auto" }}>
          {["All", ...STAGES].map(s => {
            const count = s === "All" ? brands.length : stageCounts[s] || 0;
            const active = filterStage === s;
            const cfg = STAGE_CONFIG[s];
            return (
              <button key={s} onClick={() => setFilterStage(s)} style={{
                padding: "16px 20px", background: "none", border: "none", cursor: "pointer",
                borderBottom: active ? `3px solid ${cfg ? cfg.color : "#1a1a1a"}` : "3px solid transparent",
                display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
                fontFamily: "'Georgia', serif"
              }}>
                <span style={{ fontSize: 13, color: active ? (cfg ? cfg.color : "#1a1a1a") : "#888" }}>{s}</span>
                <span style={{
                  fontSize: 11, background: active ? (cfg ? cfg.bg : "#f0ece4") : "#f5f1ea",
                  color: active ? (cfg ? cfg.color : "#1a1a1a") : "#999",
                  padding: "2px 8px", borderRadius: 10, fontWeight: "bold"
                }}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters & search */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 40px 0" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search brands..."
            style={{ padding: "9px 16px", border: "1px solid #ddd", borderRadius: 24, fontSize: 13, outline: "none", width: 220, background: "#fff", fontFamily: "'Georgia', serif" }} />
          <select value={filterCat} onChange={e => setFilterCat(e.target.value)}
            style={{ padding: "9px 16px", border: "1px solid #ddd", borderRadius: 24, fontSize: 13, outline: "none", background: "#fff", fontFamily: "'Georgia', serif", cursor: "pointer" }}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <div style={{ marginLeft: "auto", fontSize: 12, color: "#aaa" }}>
            Showing {filtered.length} of {brands.length}
          </div>
        </div>
      </div>

      {/* Cards grid */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 40px 60px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#bbb", fontSize: 15 }}>No brands match your filters</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {filtered.map(b => (
              <BrandCard key={b.id} brand={b} onClick={() => setEditing(b)} onDelete={deleteBrand} />
            ))}
          </div>
        )}
      </div>

      {editing && <BrandModal brand={editing} onClose={() => setEditing(null)} onSave={saveBrand} />}
      {adding && <AddBrandModal onClose={() => setAdding(false)} onAdd={addBrand} />}
    </div>
  );
}
