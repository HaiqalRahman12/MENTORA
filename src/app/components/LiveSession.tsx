import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, HelpCircle, Square } from 'lucide-react';

import { SessionData } from '../page';

interface LiveSessionProps {
  sessionData: SessionData;
  onSessionEnd: () => void;
}

type SessionState = 'connecting' | 'listening_ai' | 'waiting_user' | 'user_speaking' | 'processing' | 'ending';

const mockQuestions = [
  "Selamat datang. Silakan mulai dengan memperkenalkan diri Anda dan menyampaikan judul penelitian Anda.",
  "Apa yang melatarbelakangi Anda untuk memilih topik penelitian ini?",
  "Bisakah Anda jelaskan rumusan masalah yang akan Anda teliti?",
  "Apa kebaruan atau kontribusi dari metode yang Anda gunakan?",
  "Bagaimana Anda akan mengukur keberhasilan penelitian ini?",
  "Apa kendala atau limitasi yang mungkin Anda hadapi dalam penelitian ini?",
  "Baik, waktu kita hampir habis. Sebagai penutup, terima kasih atas presentasi Anda."
];

export function LiveSession({ sessionData, onSessionEnd }: LiveSessionProps) {
  const [sessionState, setSessionState] = useState<SessionState>('connecting');
  const [transcript, setTranscript] = useState(sessionData.transcript);
  const [timeRemaining, setTimeRemaining] = useState(sessionData.timeRemaining);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Timer countdown
  useEffect(() => {
    if (sessionState === 'connecting' || sessionState === 'ending') return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setSessionState('ending');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [sessionState]);

  // Initialize session
  useEffect(() => {
    setTimeout(() => {
      setSessionState('listening_ai');
      addMessage('dosen', mockQuestions[0]);
      
      setTimeout(() => {
        setSessionState('waiting_user');
      }, 3000);
    }, 2000);
  }, []);

  // Auto-scroll transcript
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [transcript]);

  const addMessage = (speaker: 'dosen' | 'user', text: string) => {
    const newMessage = {
      id: `msg_${Date.now()}`,
      speaker,
      text,
      timestamp: new Date()
    };
    setTranscript(prev => [...prev, newMessage]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleMicToggle = () => {
    if (sessionState !== 'waiting_user' && sessionState !== 'user_speaking') return;

    if (!isRecording) {
      setIsRecording(true);
      setSessionState('user_speaking');
      
      // Simulate user speaking for 3-5 seconds
      setTimeout(() => {
        setIsRecording(false);
        setSessionState('processing');
        
        // Add user response
        const userResponses = [
          "Baik, terima kasih. Nama saya adalah mahasiswa semester akhir, dan judul penelitian saya adalah 'Analisis Pengaruh AI terhadap Efisiensi Pembelajaran'.",
          "Saya tertarik dengan topik ini karena melihat perkembangan AI yang sangat pesat dalam dunia pendidikan, namun masih banyak tantangan dalam implementasinya.",
          "Rumusan masalah saya adalah bagaimana mengoptimalkan penggunaan AI untuk meningkatkan efisiensi pembelajaran di perguruan tinggi Indonesia.",
          "Metode saya menggunakan pendekatan mixed-method dengan survey dan wawancara mendalam, yang merupakan kombinasi baru dalam konteks AI pendidikan.",
          "Keberhasilan akan diukur melalui tingkat engagement mahasiswa, peningkatan nilai akademik, dan feedback dari dosen.",
          "Kendala utama mungkin adalah akses teknologi yang terbatas dan resistensi dari beberapa stakeholder pendidikan.",
          "Terima kasih banyak atas kesempatan ini. Saya berharap mendapat masukan untuk pengembangan penelitian selanjutnya."
        ];
        
        setTimeout(() => {
          addMessage('user', userResponses[currentQuestionIndex] || "Terima kasih atas pertanyaannya.");
          
          // AI responds with next question
          setTimeout(() => {
            if (currentQuestionIndex < mockQuestions.length - 1) {
              setSessionState('listening_ai');
              const nextIndex = currentQuestionIndex + 1;
              setCurrentQuestionIndex(nextIndex);
              addMessage('dosen', mockQuestions[nextIndex]);
              
              setTimeout(() => {
                if (nextIndex === mockQuestions.length - 1) {
                  setSessionState('ending');
                  setTimeout(onSessionEnd, 3000);
                } else {
                  setSessionState('waiting_user');
                }
              }, 3000);
            } else {
              setSessionState('ending');
              setTimeout(onSessionEnd, 3000);
            }
          }, 1500);
        }, 1000);
      }, Math.random() * 2000 + 3000); // 3-5 seconds
    }
  };

  const getStatusText = () => {
    switch (sessionState) {
      case 'connecting':
        return 'Menyambungkan ke Ruang Simulasi...';
      case 'listening_ai':
        return 'Dosen sedang berbicara... ♫';
      case 'waiting_user':
        return 'Giliran Anda. Tekan untuk berbicara.';
      case 'user_speaking':
        return 'Mendengarkan...';
      case 'processing':
        return 'Memproses...';
      case 'ending':
        return 'Sesi Selesai';
    }
  };

  const getMicButtonVariant = () => {
    if (sessionState === 'user_speaking') return 'destructive';
    if (sessionState === 'waiting_user') return 'default';
    return 'secondary';
  };

  if (sessionState === 'connecting') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p>Menyambungkan ke Ruang Simulasi...</p>
          <p className="text-sm text-muted-foreground">Memvalidasi ID Sesi Anda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span>Terhubung</span>
            </div>
            <div className="text-sm">
              Sisa Waktu: <span className="font-mono font-medium">{formatTime(timeRemaining)}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button >
              <HelpCircle className="w-4 h-4 mr-1" />
              Bantuan
            </button>
            <button  onClick={onSessionEnd}>
              <Square className="w-4 h-4 mr-1" />
              Selesaikan Sesi
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Left Panel - Controls & Status */}
        <div className="w-80 border-r border-border bg-muted/30 p-6">
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-3">STATUS SAAT INI:</h3>
              <div className="flex items-center gap-2">
                {sessionState === 'listening_ai' && <Volume2 className="w-4 h-4 text-primary animate-pulse" />}
                <span className="text-sm">{getStatusText()}</span>
              </div>
            </div>

            <div className="p-4">
              <div className="text-center space-y-4">
                <button
                 
                >
                  {isRecording ? (
                    <MicOff className="w-6 h-6" />
                  ) : (
                    <Mic className="w-6 h-6" />
                  )}
                </button>
                
                <div className="text-xs text-muted-foreground">
                  {sessionState === 'waiting_user' && 'Klik untuk berbicara'}
                  {sessionState === 'user_speaking' && 'Sedang merekam...'}
                  {sessionState === 'listening_ai' && 'Mikrofon dinonaktifkan'}
                  {sessionState === 'processing' && 'Memproses...'}
                  {sessionState === 'ending' && 'Sesi berakhir'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Transcript */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-border">
            <h3 className="font-medium">TRANSKRIP PERCAKAPAN</h3>
          </div>
          
          <div className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {transcript.map((message) => (
                <div key={message.id} className="space-y-2">
                  <div className={`flex ${message.speaker === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-lg ${
                      message.speaker === 'dosen' 
                        ? 'bg-blue-100 text-blue-900' 
                        : 'bg-green-100 text-green-900'
                    }`}>
                      <div className="font-medium text-xs mb-1">
                        [{message.speaker === 'dosen' ? 'Dosen' : 'Anda'}]:
                      </div>
                      <div className="text-sm">{message.text}</div>
                    </div>
                  </div>
                </div>
              ))}
              
              {sessionState === 'listening_ai' && (
                <div className="flex justify-start">
                  <div className="bg-blue-100 text-blue-900 p-3 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
              
              {sessionState === 'processing' && (
                <div className="flex justify-end">
                  <div className="bg-green-100 text-green-900 p-3 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}