import express from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize GoogleGenAI if key is provided
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      hasApiKey: !!apiKey,
      app: 'iLearn by iMel Corp.',
      time: new Date().toISOString(),
    });
  });

  // AI Learning Assistant Chat / Advisor endpoint
  app.post('/api/ai/chat', async (req, res) => {
    try {
      const { message, userContext, history } = req.body;

      if (!ai) {
        return res.json({
          source: 'local_fallback',
          reply: generateLocalFallbackResponse(message, userContext),
        });
      }

      const systemInstruction = `Anda adalah "iLearn AI Assistant" untuk iMel Corp. (Tagline: "Learn Today, Lead Tomorrow").
Peran Anda: Membantu karyawan dan manajemen dalam pengembangan kompetensi, rekomendasi materi pembelajaran, dan perencanaan Individual Development Plan (IDP).
Konteks Pengguna Saat Ini:
- Nama: ${userContext?.name || 'Karyawan'}
- Role: ${userContext?.role || 'Employee'}
- Divisi: ${userContext?.division || 'General'}
- Jabatan: ${userContext?.title || 'Staff'}
- Total Jam Belajar: ${userContext?.totalHours || 0} jam
- Materi Selesai: ${userContext?.completedCoursesCount || 0} materi

Ketentuan Penting:
1. Rekomendasi materi HANYA boleh merujuk ke katalog resmi iLearn:
   Kategori Hard Skills:
   - AI & Big Data: 'Pengenalan Artificial Intelligence', 'Generative AI untuk Produktivitas Kerja', 'Dasar-Dasar Machine Learning', 'Big Data dan Business Intelligence', 'Responsible AI di Lingkungan Kerja'
   - Cybersecurity: 'Kesadaran Keamanan Siber', 'Perlindungan Data dan Privasi', 'Mengenali Phishing dan Social Engineering', 'Dasar-Dasar Information Security'
   - Internet of Things: 'Pengenalan Internet of Things', 'Connected Devices dan Smart Systems', 'Penerapan IoT dalam Bisnis', 'Dasar-Dasar Keamanan IoT'
   - Data Analytics: 'Pengenalan Data Analytics', 'Interpretasi dan Visualisasi Data', 'Excel untuk Analisis Data', 'Data-Driven Decision Making', 'Business Intelligence Fundamentals'
   Kategori Soft Skills:
   - Time Management: 'Effective Time Management', 'Prioritas dan Produktivitas Kerja', 'Mengelola Berbagai Tugas', 'Goal Setting dan Execution'
   - Communication Skills: 'Komunikasi Efektif di Tempat Kerja', 'Presentation Skills', 'Active Listening', 'Kolaborasi Lintas Divisi', 'Komunikasi Profesional'
   - Lobbying & Negotiation: 'Dasar-Dasar Negosiasi', 'Persuasive Communication', 'Stakeholder Management', 'Conflict Resolution', 'Business Negotiation Strategies'
2. JANGAN mengarang judul materi fiktif yang tidak ada di katalog.
3. Berikan saran yang santun, profesional, aplikatif, dan ringkas dalam Bahasa Indonesia.
4. Ingatkan bahwa rekomendasi AI bersifat saran pertimbangan, keputusan akhir tetap pada karyawan dan HR.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `${message}`,
        config: {
          systemInstruction,
        },
      });

      return res.json({
        source: 'gemini_api',
        reply: response.text || 'Maaf, saya tidak dapat memproses jawaban saat ini.',
      });
    } catch (error: any) {
      console.error('Gemini API error:', error);
      // Fallback gracefully so the UI is never broken
      return res.json({
        source: 'local_fallback',
        reply: generateLocalFallbackResponse(req.body.message, req.body.userContext),
        errorNote: 'Gemini API unavailable; using intelligent catalog-grounded response.',
      });
    }
  });

  // AI IDP (Individual Development Plan) Generator endpoint
  app.post('/api/ai/idp', async (req, res) => {
    try {
      const { userContext, targetRole, focusCompetencies } = req.body;

      if (!ai) {
        return res.json({
          source: 'local_fallback',
          idp: generateLocalFallbackIDP(userContext, targetRole, focusCompetencies),
        });
      }

      const prompt = `Buatlah Individual Development Plan (IDP) profesional untuk:
Nama: ${userContext?.name}
Divisi: ${userContext?.division}
Jabatan Saat Ini: ${userContext?.title}
Target Peran/Aspirasi: ${targetRole || 'Peningkatan Kompetensi 2030'}
Fokus Kompetensi yang Diminati: ${(focusCompetencies || []).join(', ')}

Format keluaran JSON yang valid dengan skema berikut:
{
  "goal": "Tujuan pengembangan 3-6 bulan ke depan",
  "targetCompetencies": ["Kompetensi 1", "Kompetensi 2"],
  "recommendedCourses": [
    { "title": "Nama Materi (Harus dari katalog iLearn)", "competency": "Kompetensi", "reason": "Alasan rekomendasi", "timelineWeek": "Minggu ke-X" }
  ],
  "expectedOutcomes": ["Hasil terukur 1", "Hasil terukur 2"],
  "actionPlanSteps": ["Langkah tindakan 1", "Langkah tindakan 2"]
}
Pastikan HANYA menggunakan judul materi resmi dari katalog iLearn. Kembalikan HANYA JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          systemInstruction: 'Anda adalah Corporate Learning & Competency Architect untuk iMel Corp. Hasilkan JSON rencana IDP yang realistis dan terstruktur.',
        },
      });

      let parsed = null;
      try {
        parsed = JSON.parse(response.text || '{}');
      } catch (e) {
        parsed = generateLocalFallbackIDP(userContext, targetRole, focusCompetencies);
      }

      return res.json({
        source: 'gemini_api',
        idp: parsed,
      });
    } catch (error: any) {
      console.error('Error generating IDP:', error);
      return res.json({
        source: 'local_fallback',
        idp: generateLocalFallbackIDP(req.body.userContext, req.body.targetRole, req.body.focusCompetencies),
      });
    }
  });

  // Local fallback response generator if Gemini API key is missing or offline
  function generateLocalFallbackResponse(query: string, user: any) {
    const q = (query || '').toLowerCase();
    const userName = user?.name || 'Rekan iMel';
    const div = user?.division || 'Umum';

    if (q.includes('2030') || q.includes('industri') || q.includes('tren')) {
      return `Halo ${userName}! Untuk menghadapi kebutuhan industri tahun 2030, iMel Corp menekankan kombinasi Hard Skills & Soft Skills:
1. **AI & Big Data:** Pelajari *"Generative AI untuk Produktivitas Kerja"* dan *"Responsible AI di Lingkungan Kerja"*.
2. **Data-Driven Decision Making:** Selesaikan *"Data-Driven Decision Making"* dan *"Interpretasi dan Visualisasi Data"*.
3. **Soft Skills Kritis:** Kuasai *"Kolaborasi Lintas Divisi"* dan *"Business Negotiation Strategies"* untuk sinergi tim di era otomatisasi.

Anda dapat langsung mengambil kursus-kursus tersebut di menu **Katalog Pembelajaran**!`;
    }

    if (q.includes('marketing') || div.toLowerCase().includes('marketing')) {
      return `Untuk penguatan divisi Marketing, berikut jalur materi terkurasi:
- **Hard Skill:** *"Interpretasi dan Visualisasi Data"* (Data Analytics) dan *"Generative AI untuk Produktivitas Kerja"* untuk pembuatan kampanye cerdas.
- **Soft Skill:** *"Persuasive Communication"* dan *"Stakeholder Management"* (Lobbying & Negotiation) untuk memenangkan pasar dan memperkuat retensi klien.`;
    }

    if (q.includes('data') || q.includes('analytics') || q.includes('analisis')) {
      return `Rekomendasi jalur pembelajaran Data Analytics dari tingkat pemula hingga aplikatif:
1. Langkah 1 (Dasar): *"Pengenalan Data Analytics"* & *"Excel untuk Analisis Data"*.
2. Langkah 2 (Visualisasi): *"Interpretasi dan Visualisasi Data"*.
3. Langkah 3 (Strategis): *"Data-Driven Decision Making"* & *"Business Intelligence Fundamentals"*.
Semua materi tersedia di katalog iLearn dan dapat diselesaikan dalam estimasi 2–4 jam belajar.`;
    }

    if (q.includes('target') || q.includes('bulan') || q.includes('rencana')) {
      return `Halo ${userName}, target bulanan standar Anda adalah **4 materi selesai** dan **8 jam pembelajaran**.
Saran jadwal:
- Minggu 1: Ambil 1 materi Hard Skill (misal: *"Responsible AI di Lingkungan Kerja"*, ~2 jam).
- Minggu 2: Ambil 1 materi Soft Skill (misal: *"Effective Time Management"*, ~2 jam).
- Minggu 3: Ambil 1 materi pendukung divisi (misal: *"Data-Driven Decision Making"*, ~2 jam).
- Minggu 4: Ambil materi kolaboratif (*"Kolaborasi Lintas Divisi"*, ~2 jam) dan selesaikan kuis untuk meraih badge **Monthly Learner**!`;
    }

    return `Halo ${userName} (${div})! Saya siap mendampingi perjalanan belajar Anda di portal iLearn.
Anda dapat meminta:
- Rekomendasi materi terkurasi sesuai divisi & level Anda.
- Panduan kompetensi industri 2030.
- Penyusunan Individual Development Plan (IDP) 3 bulanan.
- Strategi mencapai target bulanan dan badge achievement.
Silakan ajukan pertanyaan atau klik tombol topik cepat di atas!`;
  }

  function generateLocalFallbackIDP(user: any, targetRole: string, competencies: string[]) {
    const roleTarget = targetRole || 'Senior Specialist & Team Leader';
    const division = user?.division || 'Divisi';

    return {
      goal: `Akselerasi kompetensi untuk peran ${roleTarget} di ${division} dengan penguasaan AI produktivitas dan kepemimpinan adaptif menuju visi 2030.`,
      targetCompetencies: competencies && competencies.length > 0 ? competencies : ['AI & Big Data', 'Data Analytics', 'Communication Skills'],
      recommendedCourses: [
        {
          title: 'Generative AI untuk Produktivitas Kerja',
          competency: 'AI & Big Data',
          reason: 'Meningkatkan efisiensi kerja harian hingga 40% dengan pemanfaatan tools AI korporat.',
          timelineWeek: 'Minggu ke-1 & 2',
        },
        {
          title: 'Data-Driven Decision Making',
          competency: 'Data Analytics',
          reason: 'Membangun kemampuan analisis berbasis data terukur untuk justifikasi strategi divisi.',
          timelineWeek: 'Minggu ke-3 & 4',
        },
        {
          title: 'Kolaborasi Lintas Divisi',
          competency: 'Communication Skills',
          reason: 'Memperkuat sinergi antardivisi dan penyelesaian hambatan birokrasi internal.',
          timelineWeek: 'Minggu ke-5 & 6',
        },
        {
          title: 'Stakeholder Management',
          competency: 'Lobbying & Negotiation',
          reason: 'Menyelaraskan ekspektasi manajemen, tim, dan klien dalam proyek strategis.',
          timelineWeek: 'Minggu ke-7 & 8',
        },
      ],
      expectedOutcomes: [
        'Mencapai 100% target pembelajaran bulanan secara konsisten selama 2 bulan berturut-turut.',
        'Menerapkan minimal 2 automasi/alur kerja AI teruji pada tugas divisi.',
        'Memperoleh badge Monthly Learner dan Skill Explorer.',
      ],
      actionPlanSteps: [
        'Alokasikan 2 jam setiap hari Selasa dan Kamis pukul 16.00-17.00 WIB untuk modul iLearn.',
        'Diskusikan hasil pembelajaran materi bulanan dalam 1-on-1 meeting bersama Manager.',
        'Terapkan mini studi kasus pada proyek divisi saat ini.',
      ],
    };
  }

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[iLearn Server] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
