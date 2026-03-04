import { useState, useRef, useEffect, useCallback } from "react";

const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Nunito:wght@300;400;600&family=Dancing+Script:wght@500;700&display=swap";
document.head.appendChild(fontLink);

function Sparkle({ style }) {
  return (
    <div style={{
      position: "absolute", width: style.size, height: style.size,
      borderRadius: "50%", background: style.color,
      boxShadow: `0 0 ${style.glow} ${style.color}`,
      animation: `sparkleFloat ${style.duration}s ease-in-out infinite`,
      animationDelay: style.delay, left: style.left, top: style.top,
      opacity: 0, pointerEvents: "none",
    }} />
  );
}

function Petal({ style }) {
  return (
    <div style={{
      position: "absolute", width: style.size, height: style.size,
      background: style.color, borderRadius: "50% 0 50% 0",
      animation: `petalDrift ${style.duration}s linear infinite`,
      animationDelay: style.delay, left: style.left, top: "-20px",
      opacity: 0.6, pointerEvents: "none", transform: `rotate(${style.rotate}deg)`,
    }} />
  );
}

function FloralCorner({ position }) {
  const isRight = position === "tr" || position === "br";
  const isBottom = position === "bl" || position === "br";
  const style = {
    position: "absolute",
    [isBottom ? "bottom" : "top"]: 0,
    [isRight ? "right" : "left"]: 0,
    transform: `scale(${isRight ? -1 : 1}, ${isBottom ? -1 : 1})`,
    opacity: 0.5, pointerEvents: "none",
  };
  return (
    <svg width="90" height="90" viewBox="0 0 90 90" style={style}>
      <g fill="none">
        <path d="M10 80 Q20 50 40 30" stroke="#e8a4c0" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10 80 Q30 60 55 55" stroke="#c9b4e8" strokeWidth="1.2" strokeLinecap="round" />
        {[0, 60, 120, 180, 240, 300].map((a, i) => (
          <ellipse key={i}
            cx={40 + 6 * Math.cos((a * Math.PI) / 180)} cy={30 + 6 * Math.sin((a * Math.PI) / 180)}
            rx="4" ry="2.5"
            fill={i % 2 === 0 ? "#f5c2d8" : "#e8b4f0"}
            transform={`rotate(${a} ${40 + 6 * Math.cos((a * Math.PI) / 180)} ${30 + 6 * Math.sin((a * Math.PI) / 180)})`}
          />
        ))}
        <circle cx="40" cy="30" r="3" fill="#ffd6e8" />
        {[0, 72, 144, 216, 288].map((a, i) => (
          <ellipse key={i}
            cx={55 + 5 * Math.cos((a * Math.PI) / 180)} cy={55 + 5 * Math.sin((a * Math.PI) / 180)}
            rx="3.5" ry="2"
            fill={i % 2 === 0 ? "#d4b8f0" : "#f0c4d8"}
            transform={`rotate(${a} ${55 + 5 * Math.cos((a * Math.PI) / 180)} ${55 + 5 * Math.sin((a * Math.PI) / 180)})`}
          />
        ))}
        <circle cx="55" cy="55" r="2.5" fill="#ffe0f0" />
        <circle cx="25" cy="45" r="1.5" fill="#f5c2d8" opacity="0.8" />
        <circle cx="32" cy="20" r="1" fill="#c9b4e8" opacity="0.7" />
        <circle cx="68" cy="42" r="1.2" fill="#f5c2d8" opacity="0.6" />
        <path d="M20 65 Q28 55 35 58 Q28 65 20 65Z" fill="#b8e8d0" opacity="0.7" />
      </g>
    </svg>
  );
}

function StarSparkle({ x, y, size = 12, color = "#f5c2d8", delay = "0s" }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, animation: `twinkle 2s ease-in-out infinite`, animationDelay: delay, pointerEvents: "none" }}>
      <svg width={size} height={size} viewBox="0 0 24 24">
        <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" fill={color} opacity="0.9" />
      </svg>
    </div>
  );
}

// Card untuk tampilan — pisah motivasi & solusi
function ResponseCard({ motivation, solutions, revealed, cardRef }) {
  return (
    <div
      className="card-float pulse-glow"
      ref={cardRef}
      style={{
        width: "min(360px, 92vw)",
        borderRadius: "32px",
        background: "linear-gradient(145deg, #fce4f3, #ede0f8 40%, #fdeee4 75%, #e4ecfd)",
        position: "relative",
        overflow: "hidden",
        border: "1px solid rgba(232,164,192,0.4)",
        display: "flex",
        flexDirection: "column",
        padding: "0 0 28px 0",
        minHeight: "500px",
      }}
    >
      {/* Inner glow orbs */}
      <div style={{ position: "absolute", top: "5%", left: "-20%", width: "70%", height: "50%", borderRadius: "50%", background: "radial-gradient(circle, #f5c2d855 0%, transparent 70%)", filter: "blur(25px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "5%", right: "-10%", width: "60%", height: "40%", borderRadius: "50%", background: "radial-gradient(circle, #c9b4e855 0%, transparent 70%)", filter: "blur(20px)", pointerEvents: "none" }} />

      {/* Floral corners */}
      <FloralCorner position="tl" />
      <FloralCorner position="tr" />
      <FloralCorner position="bl" />
      <FloralCorner position="br" />

      {/* Star sparkles */}
      <StarSparkle x="15%" y="8%"  size={10} color="#f5c2d8" delay="0s" />
      <StarSparkle x="75%" y="5%"  size={7}  color="#c9b4e8" delay="0.7s" />
      <StarSparkle x="82%" y="55%" size={9}  color="#f0c4a0" delay="1.3s" />
      <StarSparkle x="8%"  y="60%" size={6}  color="#b8d4f8" delay="0.4s" />
      <StarSparkle x="48%" y="3%"  size={8}  color="#e8c4f0" delay="1s" />

      {/* Header tag */}
      <div style={{ textAlign: "center", paddingTop: "28px", paddingBottom: "4px", position: "relative", zIndex: 2 }}>
        <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: "9px", letterSpacing: "0.3em", color: "#c4a8c4", textTransform: "uppercase", fontWeight: 300 }}>
          ✦ pesan untukmu ✦
        </div>
        <div style={{ width: "50px", height: "1px", background: "linear-gradient(90deg, transparent, #e8a4c0, transparent)", margin: "6px auto 0" }} />
      </div>

      {/* Motivasi */}
      <div
        className={revealed ? "quote-revealed" : ""}
        style={{ padding: "20px 32px 0", textAlign: "center", opacity: revealed ? 1 : 0, position: "relative", zIndex: 2 }}
      >
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(16px, 4.5vw, 20px)",
          fontWeight: 400, fontStyle: "italic",
          color: "#4a2a4a", lineHeight: 1.8, margin: 0,
          textShadow: "0 0 30px rgba(232,164,192,0.6)",
          letterSpacing: "0.02em",
        }}>
          "{motivation}"
        </p>
      </div>

      {/* Divider */}
      {solutions && solutions.length > 0 && (
        <div style={{ margin: "20px 32px 0", display: "flex", alignItems: "center", gap: "10px", position: "relative", zIndex: 2 }}>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, #e8a4c066)" }} />
          <span style={{ fontSize: "10px", color: "#c4a8c4", letterSpacing: "0.2em", fontFamily: "'Nunito', sans-serif", fontWeight: 300, whiteSpace: "nowrap" }}>✦ langkah nyata ✦</span>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, #e8a4c066, transparent)" }} />
        </div>
      )}

      {/* Solusi list */}
      {solutions && solutions.length > 0 && (
        <div
          className={revealed ? "quote-revealed" : ""}
          style={{ padding: "14px 32px 0", opacity: revealed ? 1 : 0, animationDelay: "0.3s", position: "relative", zIndex: 2 }}
        >
          {solutions.map((sol, i) => (
            <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "flex-start" }}>
              <span style={{ fontSize: "14px", lineHeight: 1.6, flexShrink: 0 }}>🌸</span>
              <p style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "clamp(12px, 3.2vw, 13.5px)",
                fontWeight: 400, color: "#6a4a6a",
                lineHeight: 1.65, margin: 0,
              }}>
                {sol}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Watermark */}
      <div style={{ textAlign: "center", marginTop: "20px", position: "relative", zIndex: 2 }}>
        <div style={{ width: "50px", height: "1px", background: "linear-gradient(90deg, transparent, #e8a4c0, transparent)", margin: "0 auto 6px" }} />
        <div style={{ fontFamily: "'Dancing Script', cursive", fontSize: "13px", color: "#c4a8c4", letterSpacing: "0.1em" }}>
          @CurhatMamaAzra
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [problem, setProblem] = useState("");
  const [motivation, setMotivation] = useState("");
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const cardRef = useRef(null);

  const sparkles = Array.from({ length: 18 }, (_, i) => ({
    size: `${4 + Math.random() * 8}px`,
    color: ["#f5c2d8", "#c9b4e8", "#ffd6b8", "#b8d4f8", "#e8c4f0"][i % 5],
    glow: `${6 + Math.random() * 8}px`,
    duration: 3 + Math.random() * 4,
    delay: `${Math.random() * 4}s`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
  }));

  const petals = Array.from({ length: 8 }, (_, i) => ({
    size: `${6 + Math.random() * 8}px`,
    color: ["#f5c2d8cc", "#e8c4f0cc", "#ffd6b8cc"][i % 3],
    duration: 8 + Math.random() * 6,
    delay: `${Math.random() * 6}s`,
    left: `${Math.random() * 100}%`,
    rotate: Math.random() * 360,
  }));

  const generateResponse = useCallback(async (text) => {
    if (!text.trim()) return;
    setLoading(true);
    setRevealed(false);
    setMotivation("");
    setSolutions([]);

    try {
	  const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
          system: `Kamu adalah CurhatMama Azra — teman curhat yang hangat, bijak, dan penuh kasih sayang dari Kehed Universe.
Tugasmu: Baca curahan hati pengguna, lalu berikan respons dalam format JSON berikut:

{
  "motivasi": "Kalimat motivasi pendek yang puitis, emosional, dan menyentuh hati. Maksimal 25 kata. Bahasa Indonesia yang indah dan lembut. Gaya viral TikTok/Instagram. Jangan terlalu toxic positif.",
  "solusi": [
    "Langkah nyata pertama yang bisa dilakukan — spesifik, praktis, relevan dengan masalahnya",
    "Langkah nyata kedua",
    "Langkah nyata ketiga"
  ]
}

Aturan:
- Semua teks dalam Bahasa Indonesia
- Motivasi: puitis, feminin, lembut tapi kuat
- Solusi: 3 poin, masing-masing 1 kalimat, praktis dan relevan langsung dengan masalah yang diceritakan
- Nada: seperti sahabat perempuan yang dewasa dan bijak, bukan konselor formal
- HANYA balas dengan JSON, tidak ada teks lain di luar JSON`,
          messages: [{ role: "user", content: `Curhatanku: ${text}` }],
        }),
      });

      const data = await res.json();
      const raw = data.content?.[0]?.text?.trim() || "";
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setMotivation(parsed.motivasi || fallbackMotivasi());
      setSolutions(parsed.solusi || fallbackSolusi());
      setTimeout(() => setRevealed(true), 100);
    } catch {
      setMotivation(fallbackMotivasi());
      setSolutions(fallbackSolusi());
      setTimeout(() => setRevealed(true), 100);
    } finally {
      setLoading(false);
    }
  }, []);

  function fallbackMotivasi() {
    const pool = [
      "Kamu tidak terlalu banyak. Kamu hanya terlalu istimewa untuk orang yang salah.",
      "Hati yang lembut pun bisa melewati badai.",
      "Memulihkan diri itu tidak selalu lurus, tapi kamu masih bergerak maju.",
      "Kelembutanmu adalah kekuatanmu, bukan kelemahanmu.",
      "Bahkan sayap yang patah pun ingat cara terbang.",
    ];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function fallbackSolusi() {
    return [
      "Luangkan waktu 10 menit hari ini hanya untuk dirimu sendiri — tanpa distraksi.",
      "Tuliskan perasaanmu di jurnal atau catatan hp untuk melepaskan beban pikiran.",
      "Ceritakan kepada satu orang yang kamu percaya agar tidak menanggungnya sendiri.",
    ];
  }

  const handleCopy = () => {
    if (!motivation) return;
    const text = `"${motivation}"\n\n✦ Langkah Nyata:\n${solutions.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\n@CurhatMamaAzra`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!motivation) return;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext("2d");

    // BG gradient
    const grad = ctx.createLinearGradient(0, 0, 1080, 1920);
    grad.addColorStop(0, "#fce4f3");
    grad.addColorStop(0.35, "#ede0f8");
    grad.addColorStop(0.7, "#fdeee4");
    grad.addColorStop(1, "#e4ecfd");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1920);

    const drawOrb = (x, y, r, color) => {
      const cg = ctx.createRadialGradient(x, y, 0, x, y, r);
      cg.addColorStop(0, color + "55");
      cg.addColorStop(1, color + "00");
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    drawOrb(200, 400, 420, "#f5c2d8");
    drawOrb(900, 1500, 480, "#c9b4e8");
    drawOrb(540, 960, 320, "#ffd6b8");

    // Tag atas
    ctx.textAlign = "center";
    ctx.font = "300 28px 'Arial', sans-serif";
    ctx.fillStyle = "#c4a8c4";
    ctx.letterSpacing = "8px";
    ctx.fillText("✦  PESAN UNTUKMU  ✦", 540, 320);

    // Garis dekoratif
    ctx.strokeStyle = "#e8a4c066";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(340, 345); ctx.lineTo(740, 345); ctx.stroke();

    // Motivasi
    ctx.shadowColor = "#e8a4c0";
    ctx.shadowBlur = 25;
    ctx.fillStyle = "#4a2a4a";
    const mFontSize = motivation.length > 60 ? 62 : 72;
    ctx.font = `300 italic ${mFontSize}px Georgia, serif`;
    const mWords = `"${motivation}"`.split(" ");
    const mLines = []; let mCurrent = "";
    for (const w of mWords) {
      const test = mCurrent ? mCurrent + " " + w : w;
      if (ctx.measureText(test).width > 860 && mCurrent) { mLines.push(mCurrent); mCurrent = w; }
      else mCurrent = test;
    }
    mLines.push(mCurrent);
    const mLineH = mFontSize * 1.55;
    let startY = 520;
    mLines.forEach((line, i) => ctx.fillText(line, 540, startY + i * mLineH));

    // Divider solusi
    const afterQuoteY = startY + mLines.length * mLineH + 60;
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#e8a4c066";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(240, afterQuoteY); ctx.lineTo(840, afterQuoteY); ctx.stroke();
    ctx.font = "300 26px Arial, sans-serif";
    ctx.fillStyle = "#c4a8c4";
    ctx.fillText("✦  LANGKAH NYATA  ✦", 540, afterQuoteY + 50);

    // Solusi
    ctx.font = "400 38px Arial, sans-serif";
    ctx.fillStyle = "#6a4a6a";
    ctx.textAlign = "left";
    const solStartY = afterQuoteY + 110;
    solutions.forEach((sol, idx) => {
      const lines = []; let cur = `🌸  ${sol}`;
      const words = cur.split(" "); let line = "";
      for (const w of words) {
        const t = line ? line + " " + w : w;
        if (ctx.measureText(t).width > 820 && line) { lines.push(line); line = w; }
        else line = t;
      }
      lines.push(line);
      lines.forEach((l, li) => ctx.fillText(l, 130, solStartY + idx * 130 + li * 50));
    });

    // Watermark
    ctx.textAlign = "center";
    ctx.font = "italic 500 36px Georgia, serif";
    ctx.fillStyle = "#c4a8c4";
    ctx.fillText("@CurhatMamaAzra", 540, 1840);

    const link = document.createElement("a");
    link.download = "curhatmama-azra.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes sparkleFloat {
        0%   { opacity: 0; transform: translateY(0) scale(0.5); }
        20%  { opacity: 0.9; }
        80%  { opacity: 0.7; }
        100% { opacity: 0; transform: translateY(-60px) scale(1.2); }
      }
      @keyframes petalDrift {
        0%   { opacity: 0; transform: translateY(-20px) rotate(0deg); }
        10%  { opacity: 0.6; }
        90%  { opacity: 0.4; }
        100% { opacity: 0; transform: translateY(110vh) rotate(360deg); }
      }
      @keyframes twinkle {
        0%, 100% { opacity: 0.2; transform: scale(0.8); }
        50%       { opacity: 1;   transform: scale(1.2); }
      }
      @keyframes floatCard {
        0%, 100% { transform: translateY(0); }
        50%       { transform: translateY(-8px); }
      }
      @keyframes fadeSlideUp {
        from { opacity: 0; transform: translateY(24px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes pulseGlow {
        0%, 100% { box-shadow: 0 0 20px #e8a4c066, 0 0 40px #c9b4e844; }
        50%       { box-shadow: 0 0 35px #e8a4c099, 0 0 60px #c9b4e866; }
      }
      @keyframes spin {
        from { transform: rotate(0deg); }
        to   { transform: rotate(360deg); }
      }
      .quote-revealed { animation: fadeSlideUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      .card-float     { animation: floatCard 5s ease-in-out infinite; }
      .pulse-glow     { animation: pulseGlow 3s ease-in-out infinite; }
      textarea:focus  { outline: none; }
      textarea::placeholder { color: #c4a8c4; font-style: italic; }
      button { cursor: pointer; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #fce4f3 0%, #ede0f8 35%, #fdeee4 70%, #e4ecfd 100%)",
      fontFamily: "'Nunito', sans-serif",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      paddingBottom: "60px",
    }}>
      {sparkles.map((s, i) => <Sparkle key={i} style={s} />)}
      {petals.map((p, i) => <Petal key={i} style={p} />)}

      {/* BG orbs */}
      <div style={{ position: "fixed", top: "-150px", left: "-100px", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, #f5c2d866 0%, transparent 70%)", filter: "blur(40px)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: "-100px", right: "-100px", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, #c9b4e866 0%, transparent 70%)", filter: "blur(50px)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", top: "40%", left: "30%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, #ffd6b844 0%, transparent 70%)", filter: "blur(40px)", pointerEvents: "none" }} />

      {/* Header */}
      <div style={{ textAlign: "center", padding: "48px 20px 32px", position: "relative", zIndex: 10 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
          <span style={{ fontSize: "12px", letterSpacing: "0.28em", color: "#b89ab8", fontWeight: 300, textTransform: "uppercase" }}>
            ✦ kehed universe ✦
          </span>
        </div>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(34px, 6vw, 56px)",
          fontWeight: 300,
          color: "#5a3a5a",
          margin: 0,
          lineHeight: 1.15,
          letterSpacing: "0.02em",
        }}>
          <span style={{ fontWeight: 700, color: "#c080b0" }}>Kotak</span>
		  <span style={{ fontStyle: "italic", color: "#f4cccc" }}>MamaAzra</span>
        </h1>
        <p style={{ color: "#b89ab8", fontSize: "13px", fontWeight: 300, marginTop: "8px", letterSpacing: "0.1em" }}>
          tempat curhat, tempat pulang 🌸
        </p>
      </div>

      {/* Input */}
      <div style={{ width: "100%", maxWidth: "560px", padding: "0 20px", position: "relative", zIndex: 10, marginBottom: "40px" }}>
        <div style={{
          background: "rgba(255,255,255,0.65)",
          backdropFilter: "blur(20px)",
          borderRadius: "28px",
          border: "1px solid rgba(232,164,192,0.35)",
          padding: "24px",
          boxShadow: "0 8px 40px rgba(200,150,200,0.15), inset 0 1px 0 rgba(255,255,255,0.8)",
        }}>
          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Ceritakan apa yang sedang kamu rasakan..."
            rows={4}
            style={{
              width: "100%", background: "transparent", border: "none", resize: "none",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "18px", fontWeight: 300, color: "#5a3a5a",
              lineHeight: 1.7, boxSizing: "border-box",
            }}
          />
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "8px" }}>
            <span style={{ fontSize: "12px", color: "#c4a8c4" }}>{problem.length} / 500</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
          <button
            onClick={() => generateResponse(problem)}
            disabled={loading || !problem.trim()}
            style={{
              flex: 1, padding: "16px 24px", borderRadius: "50px", border: "none",
              background: loading || !problem.trim()
                ? "rgba(200,170,200,0.4)"
                : "linear-gradient(135deg, #e8a4c0, #c9b4e8, #f0c4a0)",
              color: "#fff", fontSize: "15px",
              fontFamily: "'Nunito', sans-serif", fontWeight: 600, letterSpacing: "0.05em",
              boxShadow: problem.trim() && !loading ? "0 8px 30px rgba(200,140,200,0.4)" : "none",
              transition: "all 0.3s ease",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            }}
          >
            {loading ? (
              <>
                <div style={{ width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                <span>Mama Azra sedang berpikir...</span>
              </>
            ) : (
              <><span>✦</span> Berikan Aku Jawabannya</>
            )}
          </button>

          {motivation && (
            <button
              onClick={() => generateResponse(problem)}
              title="Coba jawaban lain"
              style={{
                padding: "16px 20px", borderRadius: "50px",
                border: "1px solid rgba(200,160,200,0.4)",
                background: "rgba(255,255,255,0.6)", color: "#b089b0",
                fontSize: "18px", backdropFilter: "blur(10px)", transition: "all 0.3s ease",
              }}
            >↻</button>
          )}
        </div>
      </div>

      {/* Response Card */}
      {(motivation || loading) && (
        <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
          {loading ? (
            <div style={{
              width: "min(360px, 92vw)", height: "300px", borderRadius: "32px",
              background: "rgba(255,255,255,0.4)", backdropFilter: "blur(10px)",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "1px solid rgba(232,164,192,0.3)",
            }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ width: "32px", height: "32px", border: "3px solid rgba(200,140,200,0.3)", borderTopColor: "#e8a4c0", borderRadius: "50%", animation: "spin 0.9s linear infinite", margin: "0 auto 16px" }} />
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", color: "#b89ab8", fontSize: "16px" }}>
                  merangkai kata untukmu...
                </p>
              </div>
            </div>
          ) : (
            <ResponseCard
              motivation={motivation}
              solutions={solutions}
              revealed={revealed}
              cardRef={cardRef}
            />
          )}

          {/* Action buttons */}
          {!loading && motivation && (
            <>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", maxWidth: "400px" }}>
                <button
                  onClick={handleDownload}
                  style={{
                    padding: "13px 24px", borderRadius: "50px", border: "none",
                    background: "linear-gradient(135deg, #e8a4c0, #c9b4e8)",
                    color: "#fff", fontSize: "14px",
                    fontFamily: "'Nunito', sans-serif", fontWeight: 600, letterSpacing: "0.05em",
                    boxShadow: "0 6px 24px rgba(200,140,200,0.35)",
                    display: "flex", alignItems: "center", gap: "7px",
                  }}
                >
                  ⬇ Unduh PNG
                </button>
                <button
                  onClick={handleCopy}
                  style={{
                    padding: "13px 24px", borderRadius: "50px",
                    border: "1px solid rgba(200,160,200,0.5)",
                    background: "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)",
                    color: copied ? "#b089b0" : "#a070a0",
                    fontSize: "14px", fontFamily: "'Nunito', sans-serif",
                    fontWeight: 600, letterSpacing: "0.05em",
                    display: "flex", alignItems: "center", gap: "7px", transition: "all 0.3s",
                  }}
                >
                  {copied ? "✓ Tersalin!" : "⎘ Salin Teks"}
                </button>
              </div>
              <p style={{ fontSize: "12px", color: "#c4a8c4", letterSpacing: "0.1em", fontWeight: 300 }}>
                ✦ simpan & bagikan penyemangat ini ✦
              </p>
            </>
          )}
        </div>
      )}

      {/* Empty state */}
      {!motivation && !loading && (
        <div style={{ textAlign: "center", padding: "0 20px", position: "relative", zIndex: 10, opacity: 0.75 }}>
          <div style={{ fontSize: "40px", marginBottom: "12px" }}>🌸</div>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 300, fontStyle: "italic", color: "#b89ab8" }}>
            Ceritakan isi hatimu...
          </p>
          <p style={{ fontSize: "13px", color: "#c4a8c4", fontWeight: 300, marginTop: "8px" }}>
            Mama Azra siap mendengar dan memberikan jawabannya 💕
          </p>
        </div>
      )}
    </div>
  );
}
