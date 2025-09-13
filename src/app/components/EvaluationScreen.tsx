"use client";

import { Trophy, RotateCcw, Download } from "lucide-react";

interface EvaluationScreenProps {
  onNewSession: () => void;
}

export function EvaluationScreen({ onNewSession }: EvaluationScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 py-8">
      {/* Card */}
      <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-md">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-full bg-yellow-100">
            <Trophy className="w-12 h-12 text-yellow-500" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-2">
          Sesi Selesai 🎉
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Simulasi ujian skripsi sudah berakhir. Berikut adalah evaluasi Anda.
        </p>

        {/* Mock evaluation content */}
        <div className="space-y-4 mb-6">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">
              Pemahaman Materi
            </h3>
            <Progress value={85} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">
              Kemampuan Menjawab
            </h3>
            <Progress value={72} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">
              Penguasaan Waktu
            </h3>
            <Progress value={90} />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onNewSession}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Mulai Sesi Baru
          </button>
          <button
            onClick={() => alert("Download laporan (belum diimplementasi)")}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <Download className="w-4 h-4" />
            Unduh Laporan
          </button>
        </div>
      </div>
    </div>
  );
}

/* Progress Bar Component */
function Progress({ value }: { value: number }) {
  return (
    <div className="w-full h-2 rounded-full bg-gray-200">
      <div
        className="h-2 rounded-full bg-blue-600 transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
