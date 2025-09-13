import React from 'react';
import { CheckCircle, Mic, Clock, Play } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { SessionData } from '../page';

interface SessionReadyProps {
  sessionData: SessionData;
  onStartSession: () => void;
}

export function SessionReady({ sessionData, onStartSession }: SessionReadyProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-border p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-medium text-primary">AI Dosen Penguji - Simulasi Seminar Proposal</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full space-y-8">
          {/* Success Message */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <h2 className="text-xl">Dokumen Berhasil Diproses! Sesi Anda Telah Dibuat.</h2>
            <div className="w-full h-px bg-border"></div>
          </div>

          {/* Abstract Summary */}
          <Card className="p-6">
            <h3 className="font-medium mb-3">Ringkasan Abstrak Terdeteksi:</h3>
            <p className="text-muted-foreground italic">
              "{sessionData.abstract}"
            </p>
          </Card>

          {/* Preparation Checklist */}
          <div className="space-y-4">
            <h3 className="font-medium">PERSIAPAN SEBELUM MULAI:</h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="bg-blue-600 text-white rounded-full p-1 text-xs font-medium min-w-[20px] h-5 flex items-center justify-center">
                  1
                </div>
                <Mic className="w-4 h-4 text-blue-600" />
                <span className="text-blue-800">Pastikan mikrofon Anda aktif dan berfungsi.</span>
              </div>

              <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                <div className="bg-orange-600 text-white rounded-full p-1 text-xs font-medium min-w-[20px] h-5 flex items-center justify-center">
                  2
                </div>
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="text-orange-800">Anda memiliki waktu 30 menit setelah sesi dimulai.</span>
              </div>
            </div>
          </div>

          {/* Start Button */}
          <div className="text-center pt-4">
            <Button 
              onClick={onStartSession}
              size="lg"
              className="px-8 py-3"
            >
              <Play className="w-5 h-5 mr-2" />
              MULAI SESI SIMULASI
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}