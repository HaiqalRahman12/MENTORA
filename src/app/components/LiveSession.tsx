import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, HelpCircle, Square } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
//import { ScrollArea } from './ui/scroll-area';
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
            <Button variant="outline" size="sm">
              <HelpCircle className="w-4 h-4 mr-1" />
              Bantuan
            </Button>
            <Button variant="outline" size="sm" onClick={onSessionEnd}>
              <Square className="w-4 h-4 mr-1" />
              Selesaikan Sesi
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Animated Orb Section */}
        <div className="flex-1 flex items-center justify-center bg-gradient-to-b from-blue-50 to-white">
          <div className="relative">
            {/* Main Orb */}
            <div className={`relative w-32 h-32 rounded-full bg-blue-500 shadow-lg transition-all duration-300 ${
              sessionState === 'listening_ai' || sessionState === 'user_speaking' 
                ? 'animate-pulse scale-110' 
                : 'scale-100'
            }`}>
              {/* Inner glow effect */}
              <div className={`absolute inset-2 rounded-full bg-blue-400 transition-all duration-500 ${
                sessionState === 'listening_ai' || sessionState === 'user_speaking'
                  ? 'opacity-80 scale-110' 
                  : 'opacity-60'
              }`}></div>
              
              {/* Center dot */}
              <div className="absolute inset-1/2 w-4 h-4 -ml-2 -mt-2 rounded-full bg-white opacity-90"></div>
              
              {/* Ripple effects */}
              {(sessionState === 'listening_ai' || sessionState === 'user_speaking') && (
                <div className="absolute -inset-4">
                  <div className="w-full h-full rounded-full border-2 border-blue-300 animate-ping opacity-30"></div>
                </div>
              )}
              
              {(sessionState === 'listening_ai' || sessionState === 'user_speaking') && (
                <div className="absolute -inset-8">
                  <div className="w-full h-full rounded-full border border-blue-200 animate-ping opacity-20" style={{animationDelay: '0.3s'}}></div>
                </div>
              )}
            </div>
            
            {/* Status text below orb */}
            <div className="text-center mt-6">
              <p className="text-sm text-muted-foreground">{getStatusText()}</p>
            </div>
          </div>
        </div>

        {/* Speak Button */}
        <div className="p-6 border-t border-border bg-white">
          <div className="flex justify-center">
            <Button
              onClick={handleMicToggle}
              variant={getMicButtonVariant()}
              size="lg"
              className="w-20 h-20 rounded-full"
              //disabled={sessionState === 'connecting' || sessionState === 'listening_ai' || sessionState === 'processing' || sessionState === 'ending'}
            >
              {isRecording ? (
                <MicOff className="w-8 h-8" />
              ) : (
                <Mic className="w-8 h-8" />
              )}
            </Button>
          </div>
          <div className="text-center mt-2">
            <p className="text-xs text-muted-foreground">
              {sessionState === 'waiting_user' && 'Tekan untuk berbicara'}
              {sessionState === 'user_speaking' && 'Sedang merekam...'}
              {sessionState === 'listening_ai' && 'AI sedang berbicara'}
              {sessionState === 'processing' && 'Memproses...'}
              {sessionState === 'ending' && 'Sesi berakhir'}
            </p>
          </div>
        </div>

        {/* Transcript Section */}
        <div className="border-t border-border bg-gray-50">
          <div className="h-64" ref={scrollAreaRef}>
            <div className="p-4 space-y-3">
              {transcript.map((message) => (
                <div key={message.id} className="flex items-start gap-3">
                  <div className="text-xl">
                    {message.speaker === 'user' ? '👩' : '🤖'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">
                        {message.speaker === 'user' ? 'Mahasiswa:' : 'Mentora:'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      "{message.text}"
                    </p>
                  </div>
                </div>
              ))}
              
              {/* Typing indicators */}
              {sessionState === 'listening_ai' && (
                <div className="flex items-start gap-3">
                  <div className="text-xl">🤖</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">Mentora:</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
              
              {sessionState === 'processing' && (
                <div className="flex items-start gap-3">
                  <div className="text-xl">👩</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">Mahasiswa:</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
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