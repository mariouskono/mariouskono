const certBaseUrl = "https://www.dicoding.com/certificates/";

export const certificates = [
  { title: "Belajar Matematika untuk Data Science", id: "L4PQ9Q34OPO1", date: "Mar 2026 - 2029" },
  { title: "Belajar Penerapan Data Science", id: "N9ZON5LQRXG5", date: "Mar 2026 - 2029" },
  { title: "Introduction to Financial Literacy", id: "EYX4QY415PDL", date: "Dec 2025 - 2028" },
  { title: "Belajar Fundamental Deep Learning", id: "", date: "Apr 2025 - 2028" },
  { title: "Belajar Fundamental Analisis Data", id: "07Z6JN8O2XQR", date: "Jan 2026 - 2029" },
  { title: "Belajar Machine Learning untuk Pemula", id: "81P25571NPOY", date: "Okt 2025 - 2028" },
  { title: "Memulai Pemrograman dengan Python", id: "4EXG3VRMDZRL", date: "Okt 2025 - 2028" },
  { title: "Belajar Dasar Structured Query Language (SQL)", id: "53XEKD3QKXRN", date: "Okt 2025 - 2028" },
  { title: "Belajar Dasar AI", id: "N9ZO2Y0V6PG5", date: "Okt 2025 - 2028" },
  { title: "Belajar Dasar Data Science", id: "72ZDKK79VPYW", date: "Okt 2025 - 2028" },
  { title: "Belajar Penggunaan Generative AI", id: "GRX53V84YZ0M", date: "Jun 2025 - 2028" },
  { title: "AI Praktis untuk Produktivitas", id: "JMZVE68YRPN9", date: "Jun 2025 - 2028" },
  { title: "Machine Learning Terapan", id: "72ZD5G3RLZYW", date: "Mei 2025 - 2028" },
  { title: "Belajar Fundamental Pemrosesan Data", id: "MEPJQ7N3WX3V", date: "Mei 2025 - 2028" },
  { title: "Belajar Pengembangan Machine Learning", id: "6RPNR2529X2M", date: "Apr 2025 - 2028" },
  { title: "Financial Literacy 101", id: "JLX196Q6NP72", date: "Apr 2025 - 2028" },
  { title: "Belajar Dasar Visualisasi Data", id: "QLZ9398L2Z5D", date: "Feb 2025 - 2028" },
  { title: "Belajar Dasar Git dengan GitHub", id: "RVZKW09DQZD5", date: "Feb 2025 - 2028" },
  { title: "Pengenalan ke Logika Pemrograman (Programming Logic 101)", id: "JLX19V0M5P72", date: "Feb 2025 - 2028" },
  { title: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software", id: "GRX53WN73Z0M", date: "Feb 2025 - 2028" },
  { 
    title: "Deep Learning Fundamentals", 
    id: "5319b4c5394c4c7a8ba9cdb973cb80cb", 
    date: "Nov 2025", 
    issuer: "Cognitive Class",
    url: "https://courses.cognitiveclass.ai/certificates/5319b4c5394c4c7a8ba9cdb973cb80cb" 
  }
].map((cert, index) => {
  const trimmedId = cert.id ? cert.id.trim() : "";
  const safeId = trimmedId
    || `cert-${index + 1}-${cert.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;
  const link = cert.url || (trimmedId ? `${certBaseUrl}${trimmedId}` : undefined);

  return {
    ...cert,
    id: safeId,
    issuer: cert.issuer || "Dicoding Indonesia",
    link,
  };
});
