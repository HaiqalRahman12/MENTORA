import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, Check, Play } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { SessionData } from '../page';

interface SessionSetupProps {
  sessionData: SessionData;
  onBeginSimulation: () => void;
}

type SessionMode = 'demo' | 'simulasi';

export function SessionSetup({ sessionData, onBeginSimulation }: SessionSetupProps) {
  const [selectedMode, setSelectedMode] = useState<SessionMode>('simulasi');
  const [isListening, setIsListening] = useState(false);
  const [micTestPassed, setMicTestPassed] = useState(false);
  const [micLevel, setMicLevel] = useState(0); // State ini tidak lagi digunakan untuk fungsionalitas, tapi dipertahankan jika ingin ditambahkan visualisasi lain.
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState<any>(null);
  const [browserSupport, setBrowserSupport] = useState(true);

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window)) {
      setBrowserSupport(false);
      return;
    }

    const SpeechRecognition = window.webkitSpeechRecognition;
    const rec = new SpeechRecognition();

    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'id-ID';

    rec.onresult = (event: SpeechRecognitionEvent) => {
      let interimTranscript = '';
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const trans = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += trans + ' ';
        } else {
          interimTranscript += trans;
        }
      }
      const fullTranscript = finalTranscript + interimTranscript;
      setTranscript(fullTranscript);
      if (fullTranscript.length > 0) {
        setMicTestPassed(true);
      }
    };

    rec.onend = () => {
      setIsListening(false);
    };

    rec.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      setTranscript('Terjadi kesalahan. Coba lagi.');
    };
    
    setRecognition(rec);

    return () => {
      if (rec) {
        rec.stop();
      }
    };
  }, []);

  const handleStartListening = () => {
    if (recognition && !isListening) {
      try {
        setTranscript('Silakan berbicara...');
        setMicTestPassed(false);
        recognition.start();
        setIsListening(true);
      } catch (e) {
        console.error('Error starting recognition:', e);
        setTranscript('Tidak dapat memulai pengenalan suara.');
        setIsListening(false);
      }
    }
  };

  const handleStopListening = () => {
    if (recognition && isListening) {
      recognition.stop();
      setIsListening(false);
    }
  };

  const renderMicTestStatus = () => {
    if (!browserSupport) {
      return (
        <p className="text-red-500 text-sm">
          Maaf, browser Anda tidak mendukung Web Speech API. Silakan gunakan Google Chrome.
        </p>
      );
    }

    if (isListening) {
      return (
        <div className="flex items-center gap-3">
          <Volume2 className="w-5 h-5 text-blue-600 animate-pulse" />
          <span className="text-sm text-muted-foreground">Mendengarkan...</span>
        </div>
      );
    }

    if (micTestPassed) {
      return (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-green-600">
            <Check className="w-5 h-5" />
            <span className="font-medium">Tes Selesai.</span>
          </div>
        </div>
      );
    }
    
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-border p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-medium text-primary">AI Dosen Penguji</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-xl">Anda Akan Memulai Sesi Simulasi</h2>
            <div className="w-full h-px bg-border"></div>
          </div>

          {/* Setup Steps */}
          <div className="space-y-8">
            {/* Step 1: Mode Selection */}
            <Card className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full p-1 text-xs font-medium min-w-[20px] h-5 flex items-center justify-center">
                    1
                  </div>
                  <h3 className="font-medium">Pilih Mode Sesi:</h3>
                </div>
                
                <div className="pl-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="mode"
                          value="demo"
                          checked={selectedMode === 'demo'}
                          onChange={(e) => setSelectedMode(e.target.value as SessionMode)}
                          className="w-4 h-4 text-primary"
                        />
                        <span>Demo</span>
                      </label>
                      
                      <span className="text-muted-foreground">——————</span>
                      
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="mode"
                          value="simulasi"
                          checked={selectedMode === 'simulasi'}
                          onChange={(e) => setSelectedMode(e.target.value as SessionMode)}
                          className="w-4 h-4 text-primary"
                        />
                        <span>Simulasi</span>
                      </label>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    Mode Simulasi akan menggunakan AI generatif
                  </p>
                </div>
              </div>
            </Card>

            {/* Step 2: Microphone Test */}
            <Card className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full p-1 text-xs font-medium min-w-[20px] h-5 flex items-center justify-center">
                    2
                  </div>
                  <h3 className="font-medium">Cek Mikrofon Anda:</h3>
                </div>
                
                <div className="pl-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="flex gap-2">
                    <Button
                      onClick={handleStartListening}
                      variant="outline"
                      disabled={isListening || !browserSupport}
                      className="min-w-[120px]"
                    >
                      <Mic className="w-4 h-4 mr-2" />
                      Mulai Tes
                    </Button>
                    <Button
                      onClick={handleStopListening}
                      variant="outline"
                      disabled={!isListening || !browserSupport}
                      className="min-w-[120px]"
                    >
                      <MicOff className="w-4 h-4 mr-2" />
                      Berhenti
                    </Button>
                  </div>
                  
                  <div className="flex-1">
                    {renderMicTestStatus()}
                  </div>
                </div>

                {/* Tampilan teks hasil transkripsi dalam div */}
                <div className="pl-8 pt-4">
                  <div className="bg-gray-100 p-4 rounded-md border border-gray-300 min-h-[50px] flex items-center">
                    <p className="text-gray-700 italic text-sm">
                      {transcript || "Hasil transkripsi akan muncul di sini."}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Step 3: Ready Check */}
            <Card className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full p-1 text-xs font-medium min-w-[20px] h-5 flex items-center justify-center">
                    3
                  </div>
                  <h3 className="font-medium">Apakah Anda Siap?</h3>
                </div>
                
                <div className="pl-8">
                  <p className="text-sm text-muted-foreground mb-6">
                    Sesi akan dimulai setelah Anda menekan tombol di bawah. Ambil napas dalam-dalam!
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Start Button */}
          <div className="text-center pt-4">
            <Button 
              onClick={onBeginSimulation}
              size="lg"
              className="px-8 py-3"
              disabled={!micTestPassed}
            >
              <Play className="w-5 h-5 mr-2" />
              MULAI SESI SIMULASI
            </Button>
            
            {!micTestPassed && (
              <p className="text-xs text-muted-foreground mt-2">
                Selesaikan tes mikrofon terlebih dahulu
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}