'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Definisi tipe data untuk objek percakapan
interface ChatMessage {
  sender: 'dosen' | 'user';
  text: string;
}

export default function Session() {
  const [conversation, setConversation] = useState<ChatMessage[]>([]);
  const [isMicActive, setIsMicActive] = useState<boolean>(false);
  const [dosenIsSpeaking, setDosenIsSpeaking] = useState<boolean>(false);
  const [remainingTime, setRemainingTime] = useState<number>(1800); // 30 menit dalam detik

  const router = useRouter();

  useEffect(() => {
    // Simulasi dosen memulai percakapan saat halaman dimuat
    const initialGreeting: ChatMessage = { sender: 'dosen', text: 'Selamat datang. Silakan mulai presentasi Anda.' };
    setDosenIsSpeaking(true);
    setConversation([initialGreeting]);
    const timerId = setTimeout(() => setDosenIsSpeaking(false), 2000);
    return () => clearTimeout(timerId);
  }, []);

  useEffect(() => {
    // Timer
    if (remainingTime > 0) {
      const timerId = setInterval(() => {
        setRemainingTime(prevTime => prevTime - 1);
      }, 1000);
      return () => clearInterval(timerId);
    } else {
      handleEndSession();
    }
  }, [remainingTime]);

  const handleMicClick = () => {
    if (isMicActive) {
      setIsMicActive(false);
      const userText = "Baik, penelitian saya adalah tentang pengaruh platform digital terhadap efektivitas pembelajaran.";
      setConversation(prev => [...prev, { sender: 'user', text: userText }]);
      setTimeout(() => {
        setDosenIsSpeaking(true);
        const dosenResponse: ChatMessage = { sender: 'dosen', text: 'Menarik. Apa kebaruan dari metode yang Anda gunakan?' };
        setConversation(prev => [...prev, dosenResponse]);
        setTimeout(() => setDosenIsSpeaking(false), 3000);
      }, 1000);
    } else {
      setIsMicActive(true);
    }
  };

  const handleEndSession = () => {
    // Navigasi ke halaman laporan
    router.push('/report');
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-200 font-sans">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-800 text-center">AI Dosen Penguji</h1>
        <p className="text-lg text-gray-600 text-center mt-2">Simulasi Seminar Proposal</p>
      </div>
      <div className="flex flex-col h-[80vh] w-full max-w-5xl bg-gray-100 rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-gray-800 text-white shadow-md">
          <div className="flex items-center">
            <span className="text-green-400 text-3xl mr-2">●</span>
            <span className="font-semibold">Terhubung</span>
          </div>
          <div className="text-lg font-bold">Sisa Waktu: {formatTime(remainingTime)}</div>
          <button onClick={handleEndSession} className="bg-red-500 px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-600 transition-colors">Selesaikan Sesi</button>
        </div>

        {/* Konten Utama */}
        <div className="flex flex-1 overflow-hidden">
          {/* Panel Kiri */}
          <div className="w-1/3 bg-white p-6 flex flex-col items-center border-r border-gray-200">
            <h3 className="font-bold text-lg mb-4">KONTROL & STATUS</h3>
            <div className={`p-4 rounded-xl text-center w-full transition-colors ${dosenIsSpeaking ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'}`}>
              <p className="font-semibold">STATUS SAAT INI:</p>
              <p className="mt-2 text-sm">{dosenIsSpeaking ? '> Dosen sedang berbicara... ♫' : 'Giliran Anda. Tekan untuk berbicara.'}</p>
            </div>
            <button
              onClick={handleMicClick}
              className={`w-28 h-28 mt-8 rounded-full flex items-center justify-center transition-all shadow-md
                ${isMicActive ? 'bg-red-500 text-white animate-pulse' : 'bg-green-500 text-white'}`}
              disabled={dosenIsSpeaking}
            >
              {isMicActive ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-square"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mic"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
              )}
            </button>
          </div>
          {/* Panel Kanan - Transkrip Percakapan */}
          <div className="flex-1 p-6 flex flex-col bg-gray-50 overflow-y-auto">
            <h3 className="font-bold text-lg mb-4 text-center">TRANSKRIP PERCAKAPAN</h3>
            <div className="space-y-4 flex-1 overflow-y-auto">
              {conversation.map((chat, index) => (
                <div key={index} className={`flex ${chat.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-xl max-w-lg shadow-sm
                    ${chat.sender === 'dosen' ? 'bg-white text-gray-800 border' : 'bg-blue-500 text-white'}`}
                  >
                    <span className="font-semibold text-sm mr-2">{chat.sender === 'dosen' ? '[Dosen]:' : '[Anda]:'}</span>
                    {chat.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
