import { useState, useEffect, useCallback } from "react";

// ─── Countdown Hook ───
function useCountdown(targetDate: Date) {
  const calcTime = useCallback(() => {
    const now = new Date().getTime();
    const diff = targetDate.getTime() - now;
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }, [targetDate]);

  const [time, setTime] = useState(calcTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(calcTime()), 1000);
    return () => clearInterval(timer);
  }, [calcTime]);

  return time;
}

// ─── Floating Particles ───
function FloatingParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 6 + 2,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.3 + 0.1,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: `rgba(139, 92, 246, ${p.opacity})`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Countdown Card ───
function CountdownCard({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="glass-card rounded-2xl w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center mb-2 sm:mb-3 transition-transform hover:scale-110">
        <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-[Space_Grotesk]">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-xs sm:text-sm text-blue-200/80 font-medium uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
}

// ─── Tool types ───
type ToolCategory = "all" | "organize" | "convert-to-pdf" | "convert-from-pdf" | "edit" | "security";

interface Tool {
  name: string;
  desc: string;
  icon: string;
  color: string;
  bgColor: string;
  category: ToolCategory[];
}

const tools: Tool[] = [
  // ── Organize / Düzenle ──
  {
    name: "PDF Birleştir",
    desc: "Birden fazla PDF dosyasını tek bir dosyada birleştirin.",
    icon: "merge",
    color: "#f59e0b",
    bgColor: "rgba(245,158,11,0.12)",
    category: ["organize"],
  },
  {
    name: "PDF Böl",
    desc: "Büyük PDF dosyalarını sayfa aralıklarına göre bölün.",
    icon: "split",
    color: "#f59e0b",
    bgColor: "rgba(245,158,11,0.12)",
    category: ["organize"],
  },
  {
    name: "PDF Sıkıştır",
    desc: "Kaliteyi koruyarak PDF dosya boyutunu küçültün.",
    icon: "compress",
    color: "#ef4444",
    bgColor: "rgba(239,68,68,0.12)",
    category: ["organize"],
  },
  {
    name: "PDF Döndür",
    desc: "PDF sayfalarını istediğiniz yöne döndürün.",
    icon: "rotate",
    color: "#f59e0b",
    bgColor: "rgba(245,158,11,0.12)",
    category: ["organize"],
  },
  {
    name: "Sayfa Sil",
    desc: "PDF dosyasından istemediğiniz sayfaları kaldırın.",
    icon: "delete-pages",
    color: "#ef4444",
    bgColor: "rgba(239,68,68,0.12)",
    category: ["organize"],
  },
  {
    name: "PDF Sayfaları Düzenle",
    desc: "PDF sayfalarını yeniden sıralayın, ekleyin veya çıkarın.",
    icon: "organize",
    color: "#3b82f6",
    bgColor: "rgba(59,130,246,0.12)",
    category: ["organize"],
  },
  {
    name: "PDF Onar",
    desc: "Hasarlı veya bozuk PDF dosyalarını onarın.",
    icon: "repair",
    color: "#8b5cf6",
    bgColor: "rgba(139,92,246,0.12)",
    category: ["organize"],
  },
  {
    name: "Sayfa Numarası Ekle",
    desc: "PDF sayfalarına otomatik sayfa numarası ekleyin.",
    icon: "page-number",
    color: "#6366f1",
    bgColor: "rgba(99,102,241,0.12)",
    category: ["organize", "edit"],
  },

  // ── PDF'ye Dönüştür ──
  {
    name: "Word → PDF",
    desc: "DOC ve DOCX dosyalarını hızlıca PDF'e dönüştürün.",
    icon: "word",
    color: "#2563eb",
    bgColor: "rgba(37,99,235,0.12)",
    category: ["convert-to-pdf"],
  },
  {
    name: "Excel → PDF",
    desc: "Excel tablolarınızı PDF formatına dönüştürün.",
    icon: "excel",
    color: "#16a34a",
    bgColor: "rgba(22,163,74,0.12)",
    category: ["convert-to-pdf"],
  },
  {
    name: "PowerPoint → PDF",
    desc: "PPT ve PPTX sunumlarınızı PDF'e çevirin.",
    icon: "ppt",
    color: "#ea580c",
    bgColor: "rgba(234,88,12,0.12)",
    category: ["convert-to-pdf"],
  },
  {
    name: "JPG → PDF",
    desc: "JPG görsellerinizi PDF dosyasına dönüştürün.",
    icon: "jpg",
    color: "#16a34a",
    bgColor: "rgba(22,163,74,0.12)",
    category: ["convert-to-pdf"],
  },
  {
    name: "HTML → PDF",
    desc: "Web sayfalarını URL ile PDF'e dönüştürün.",
    icon: "html",
    color: "#e11d48",
    bgColor: "rgba(225,29,72,0.12)",
    category: ["convert-to-pdf"],
  },

  // ── PDF'den Dönüştür ──
  {
    name: "PDF → Word",
    desc: "PDF dosyalarını düzenlenebilir Word belgelerine çevirin.",
    icon: "word",
    color: "#2563eb",
    bgColor: "rgba(37,99,235,0.12)",
    category: ["convert-from-pdf"],
  },
  {
    name: "PDF → Excel",
    desc: "PDF tablolarından verileri Excel'e aktarın.",
    icon: "excel",
    color: "#16a34a",
    bgColor: "rgba(22,163,74,0.12)",
    category: ["convert-from-pdf"],
  },
  {
    name: "PDF → PowerPoint",
    desc: "PDF dosyalarını düzenlenebilir sunumlara dönüştürün.",
    icon: "ppt",
    color: "#ea580c",
    bgColor: "rgba(234,88,12,0.12)",
    category: ["convert-from-pdf"],
  },
  {
    name: "PDF → JPG",
    desc: "PDF sayfalarını yüksek kalitede görsellere çevirin.",
    icon: "jpg",
    color: "#16a34a",
    bgColor: "rgba(22,163,74,0.12)",
    category: ["convert-from-pdf"],
  },

  // ── Düzenleme ──
  {
    name: "PDF Düzenle",
    desc: "PDF'lere metin, görsel, şekil ve bağlantı ekleyin.",
    icon: "edit",
    color: "#8b5cf6",
    bgColor: "rgba(139,92,246,0.12)",
    category: ["edit"],
  },
  {
    name: "PDF İmzala",
    desc: "PDF belgelerinize dijital imza ekleyin.",
    icon: "sign",
    color: "#0ea5e9",
    bgColor: "rgba(14,165,233,0.12)",
    category: ["edit"],
  },
  {
    name: "Filigran Ekle",
    desc: "PDF sayfalarına metin veya görsel filigranı ekleyin.",
    icon: "watermark",
    color: "#0284c7",
    bgColor: "rgba(2,132,199,0.12)",
    category: ["edit"],
  },
  {
    name: "PDF OCR",
    desc: "Taranmış belgelerden metin tanıma ile aranabilir PDF oluşturun.",
    icon: "ocr",
    color: "#7c3aed",
    bgColor: "rgba(124,58,237,0.12)",
    category: ["edit"],
  },
  {
    name: "PDF Okuyucu",
    desc: "PDF dosyalarınızı doğrudan tarayıcıda okuyun.",
    icon: "reader",
    color: "#6366f1",
    bgColor: "rgba(99,102,241,0.12)",
    category: ["edit"],
  },
  {
    name: "PDF Form Doldur",
    desc: "PDF formlarını kolayca doldurun ve kaydedin.",
    icon: "form",
    color: "#0891b2",
    bgColor: "rgba(8,145,178,0.12)",
    category: ["edit"],
  },
  {
    name: "PDF Karşılaştır",
    desc: "İki PDF dosyasını karşılaştırıp farkları bulun.",
    icon: "compare",
    color: "#7c3aed",
    bgColor: "rgba(124,58,237,0.12)",
    category: ["edit"],
  },

  // ── Güvenlik ──
  {
    name: "PDF Kilitle",
    desc: "PDF dosyalarınıza şifre koruması ekleyin.",
    icon: "lock",
    color: "#f59e0b",
    bgColor: "rgba(245,158,11,0.12)",
    category: ["security"],
  },
  {
    name: "PDF Kilit Aç",
    desc: "Şifreli PDF dosyalarının kilidini açın.",
    icon: "unlock",
    color: "#22c55e",
    bgColor: "rgba(34,197,94,0.12)",
    category: ["security"],
  },
  {
    name: "PDF Redakte",
    desc: "Hassas bilgileri kalıcı olarak sansürleyin.",
    icon: "redact",
    color: "#dc2626",
    bgColor: "rgba(220,38,38,0.12)",
    category: ["security"],
  },
  {
    name: "PDF Düzleştir",
    desc: "Etkileşimli alanları kalıcı hale getirin.",
    icon: "flatten",
    color: "#0d9488",
    bgColor: "rgba(13,148,136,0.12)",
    category: ["security"],
  },
];

const categories: { key: ToolCategory; label: string }[] = [
  { key: "all", label: "Tüm Araçlar" },
  { key: "organize", label: "Düzenle" },
  { key: "convert-to-pdf", label: "PDF'ye Dönüştür" },
  { key: "convert-from-pdf", label: "PDF'den Dönüştür" },
  { key: "edit", label: "PDF Düzenle" },
  { key: "security", label: "Güvenlik" },
];

// ─── Tool Icon SVGs ───
function ToolIcon({ icon, color }: { icon: string; color: string }) {
  const props = { width: 28, height: 28, stroke: color, fill: "none", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  switch (icon) {
    case "merge":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
          <path d="M16 3l4 3-4 3" strokeWidth="2.5" />
        </svg>
      );
    case "split":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M16 3h5v5M8 3H3v5M3 16v5h5M16 21h5v-5" />
          <line x1="3" y1="3" x2="10" y2="10" />
          <line x1="21" y1="3" x2="14" y2="10" />
          <line x1="3" y1="21" x2="10" y2="14" />
          <line x1="21" y1="21" x2="14" y2="14" />
        </svg>
      );
    case "compress":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M12 3v6m0 6v6M9 6l3-3 3 3M9 18l3 3 3-3" />
          <rect x="4" y="9" width="16" height="6" rx="1" />
        </svg>
      );
    case "rotate":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M1 4v6h6" />
          <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
        </svg>
      );
    case "delete-pages":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="9" y1="13" x2="15" y2="13" />
        </svg>
      );
    case "organize":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case "repair":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case "page-number":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <text x="12" y="17" textAnchor="middle" fill={color} stroke="none" fontSize="7" fontWeight="bold" fontFamily="sans-serif">
            #
          </text>
        </svg>
      );
    case "word":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <text x="12" y="17" textAnchor="middle" fill={color} stroke="none" fontSize="6" fontWeight="bold" fontFamily="sans-serif">
            W
          </text>
        </svg>
      );
    case "excel":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <text x="12" y="17" textAnchor="middle" fill={color} stroke="none" fontSize="6" fontWeight="bold" fontFamily="sans-serif">
            X
          </text>
        </svg>
      );
    case "ppt":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <text x="12" y="17" textAnchor="middle" fill={color} stroke="none" fontSize="6" fontWeight="bold" fontFamily="sans-serif">
            P
          </text>
        </svg>
      );
    case "jpg":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" fill={color} stroke="none" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      );
    case "html":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      );
    case "edit":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      );
    case "sign":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M20 19.5c0 .5-.5 1.5-2 1.5s-2.5-2-4-2-2.5 1.5-4 1.5-2-1-2-1" />
          <path d="M2 12l5.5-5.5a2.12 2.12 0 0 1 3 3L6 14l-4 1 1-4z" />
          <path d="M18 8l-3-3" />
        </svg>
      );
    case "watermark":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      );
    case "ocr":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <circle cx="12" cy="14" r="3" />
          <line x1="12" y1="11" x2="12" y2="11.01" />
        </svg>
      );
    case "reader":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      );
    case "form":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    case "compare":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <rect x="2" y="3" width="8" height="18" rx="1" />
          <rect x="14" y="3" width="8" height="18" rx="1" />
          <line x1="12" y1="7" x2="12" y2="17" strokeDasharray="2 2" />
        </svg>
      );
    case "lock":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case "unlock":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 9.9-1" />
        </svg>
      );
    case "redact":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <line x1="1" y1="1" x2="23" y2="23" strokeWidth="2.5" />
        </svg>
      );
    case "flatten":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    default:
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
      );
  }
}

// ─── Feature Card ───
function ToolCard({ tool }: { tool: Tool }) {
  return (
    <div className="group glass-card rounded-2xl p-5 sm:p-6 hover:bg-white/10 transition-all duration-300 hover:scale-[1.04] hover:-translate-y-1 cursor-pointer">
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: tool.bgColor }}
      >
        <ToolIcon icon={tool.icon} color={tool.color} />
      </div>
      <h3 className="text-[15px] font-semibold text-white mb-1.5 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-purple-300 transition-all">
        {tool.name}
      </h3>
      <p className="text-blue-200/50 text-[13px] leading-relaxed">{tool.desc}</p>
    </div>
  );
}

// ─── Main App ───
export default function App() {
  const launchDate = new Date("2025-09-01T00:00:00");
  const countdown = useCountdown(launchDate);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [activeCategory, setActiveCategory] = useState<ToolCategory>("all");

  const filteredTools =
    activeCategory === "all"
      ? tools
      : tools.filter((t) => t.category.includes(activeCategory));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setEmailError("Lütfen e-posta adresinizi girin.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Geçerli bir e-posta adresi girin.");
      return;
    }
    setEmailError("");
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#0f1642] to-[#0a0e27] text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] animate-pulse-glow" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-[200px]" />
      <FloatingParticles />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="w-full px-6 sm:px-10 py-6 animate-slide-down">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <span className="text-xl sm:text-2xl font-bold font-[Space_Grotesk] tracking-tight">
                PDF<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">ore</span>
              </span>
            </div>
            <div className="glass-card rounded-full px-4 py-2 text-xs sm:text-sm text-blue-200/80">
              🚀 Yakında Hizmetinizdeyiz
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="flex items-center justify-center px-4 sm:px-6 pt-10 pb-16 sm:pt-16 sm:pb-24">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 glass-card rounded-full px-5 py-2.5 mb-8 opacity-0 animate-slide-up delay-100">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-blue-200/90">Geliştirme Aşamasında</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-6 opacity-0 animate-slide-up delay-200 font-[Space_Grotesk]">
              PDF İşlemleriniz İçin{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                Güçlü Araçlar
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-blue-200/70 max-w-2xl mx-auto mb-12 leading-relaxed opacity-0 animate-slide-up delay-300">
              PDF dosyalarınızı birleştirin, bölün, dönüştürün ve düzenleyin.
              Hızlı, güvenli ve tamamen ücretsiz — <strong className="text-white/90">pdfore.com</strong> ile tanışmaya hazır olun.
            </p>

            {/* Countdown */}
            <div className="flex justify-center gap-3 sm:gap-5 md:gap-8 mb-14 opacity-0 animate-slide-up delay-400">
              <CountdownCard value={countdown.days} label="Gün" />
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white/30 self-start mt-5 sm:mt-6 md:mt-7 animate-count-pulse">:</div>
              <CountdownCard value={countdown.hours} label="Saat" />
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white/30 self-start mt-5 sm:mt-6 md:mt-7 animate-count-pulse" style={{ animationDelay: "0.5s" }}>:</div>
              <CountdownCard value={countdown.minutes} label="Dakika" />
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white/30 self-start mt-5 sm:mt-6 md:mt-7 animate-count-pulse" style={{ animationDelay: "1s" }}>:</div>
              <CountdownCard value={countdown.seconds} label="Saniye" />
            </div>

            {/* Email Form */}
            <div className="opacity-0 animate-slide-up delay-500 max-w-lg mx-auto">
              {!submitted ? (
                <form onSubmit={handleSubmit}>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <input
                        type="email"
                        placeholder="E-posta adresinizi girin"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setEmailError("");
                        }}
                        className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-blue-200/40 focus:outline-none focus:border-blue-400/50 focus:bg-white/10 transition-all text-sm sm:text-base"
                      />
                      {emailError && (
                        <p className="text-red-400 text-xs mt-2 text-left pl-2">{emailError}</p>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold text-sm sm:text-base hover:from-blue-600 hover:to-purple-700 transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 whitespace-nowrap cursor-pointer"
                    >
                      Beni Haberdar Et
                    </button>
                  </div>
                  <p className="text-blue-200/40 text-xs mt-3">
                    Spam göndermiyoruz. Sadece lansman günü haberdar edeceğiz.
                  </p>
                </form>
              ) : (
                <div className="glass-card rounded-2xl p-8 animate-slide-up">
                  <div className="text-4xl mb-3">🎉</div>
                  <h3 className="text-xl font-semibold mb-2">Teşekkürler!</h3>
                  <p className="text-blue-200/70 text-sm">
                    <strong className="text-white">{email}</strong> adresine lansman haberini göndereceğiz.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ─── Tools Section ─── */}
        <section className="px-4 sm:px-6 pb-20">
          <div className="max-w-7xl mx-auto">
            {/* Section Title */}
            <div className="text-center mb-10">
              <p className="text-blue-200/50 text-sm uppercase tracking-widest mb-3">
                Neler Sunacağız?
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold font-[Space_Grotesk]">
                Tüm PDF Araçlarınız{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  Tek Yerde
                </span>
              </h2>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeCategory === cat.key
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/20"
                      : "glass-card text-blue-200/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Tool Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.name} tool={tool} />
              ))}
            </div>

            {/* Coming soon note */}
            <div className="text-center mt-10">
              <div className="inline-flex items-center gap-2 glass-card rounded-full px-6 py-3">
                <span className="text-xl">⚡</span>
                <span className="text-sm text-blue-200/70">
                  Toplam <strong className="text-white">{tools.length}</strong> güçlü araç ile lansmana hazırlanıyoruz
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Why Us Section ─── */}
        <section className="px-4 sm:px-6 pb-20">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
                <div className="text-4xl mb-4">🔒</div>
                <h3 className="text-lg font-semibold mb-2">%100 Güvenli</h3>
                <p className="text-blue-200/50 text-sm leading-relaxed">
                  Dosyalarınız şifrelenerek işlenir ve otomatik olarak silinir. Gizliliğiniz bizim önceliğimiz.
                </p>
              </div>
              <div className="glass-card rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-lg font-semibold mb-2">Hızlı İşlem</h3>
                <p className="text-blue-200/50 text-sm leading-relaxed">
                  Güçlü sunucularımız sayesinde dosyalarınız saniyeler içinde işlenir. Beklemeye son!
                </p>
              </div>
              <div className="glass-card rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
                <div className="text-4xl mb-4">🎁</div>
                <h3 className="text-lg font-semibold mb-2">Ücretsiz</h3>
                <p className="text-blue-200/50 text-sm leading-relaxed">
                  Temel araçlarımız tamamen ücretsiz. Kayıt olmadan hemen kullanmaya başlayın.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-8 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-blue-200/30 text-sm">
              © 2025 PDFore. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-blue-200/30 hover:text-blue-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="text-blue-200/30 hover:text-pink-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="mailto:info@pdfore.com" className="text-blue-200/30 hover:text-emerald-400 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
