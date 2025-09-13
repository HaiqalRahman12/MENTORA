'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

// Definisi tipe data untuk data laporan
interface ReportDetail {
  name: string;
  score: number;
}

interface MockReport {
  score: number;
  feedback: string;
  details: ReportDetail[];
}

export default function Report() {
  const router = useRouter();

  // Data tiruan untuk laporan
  const mockReport: MockReport = {
    score: 85.3,
    feedback: "Performa Anda sangat baik. Anda menunjukkan penguasaan materi yang kuat, namun perlu meningkatkan kejelasan dalam menjelaskan metodologi penelitian.",
    details: [
      { name: "Relevansi", score: 90 },
      { name: "Kejelasan", score: 82 },
      { name: "Penguasaan", score: 84 },
    ],
  };

  const handleNewSession = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-200 font-sans">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-800 text-center">AI Dosen Penguji</h1>
        <p className="text-lg text-gray-600 text-center mt-2">Simulasi Seminar Proposal</p>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center p-8 bg-white rounded-xl shadow-lg w-full max-w-3xl"
      >
        <h1 className="text-3xl font-bold mb-6">Laporan Evaluasi Sesi Anda</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-8">
          <div className="bg-gray-100 p-6 rounded-xl text-center shadow-inner">
            <h2 className="text-xl font-semibold text-gray-700">SKOR AKHIR</h2>
            <p className="text-6xl font-extrabold text-blue-600 mt-4">{mockReport.score}</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-inner">
            <h2 className="text-xl font-semibold text-gray-700 mb-2">UMPAN BALIK DARI AI PENILAI:</h2>
            <p className="italic text-gray-600">"{mockReport.feedback}"</p>
          </div>
        </div>
        <div className="w-full mb-8">
          <h2 className="text-2xl font-bold mb-4">RINCIAN PENILAIAN:</h2>
          {mockReport.details.map((item, index) => (
            <div key={index} className="flex items-center justify-between gap-4 py-2 border-b last:border-0 border-gray-200">
              <span className="font-medium text-gray-700 w-1/4">{item.name}:</span>
              <span className="font-semibold text-gray-900 w-1/4 text-right">{item.score}/100</span>
              <div className="w-2/4 bg-gray-200 rounded-full h-4 relative">
                <div
                  className="bg-blue-500 h-4 rounded-full"
                  style={{ width: `${item.score}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-4 mt-4 w-full">
          <button className="bg-green-500 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-transform hover:scale-105">
            Unduh Laporan
          </button>
          <button
            onClick={handleNewSession}
            className="bg-blue-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-transform hover:scale-105"
          >
            Coba Sesi Baru (Upload Lagi)
          </button>
        </div>
      </motion.div>
    </div>
  );
}
