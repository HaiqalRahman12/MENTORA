"use client";

import React, { useState } from "react";
import { FileUpload } from "./components/FileUpload";
import { ProcessingScreen } from "./components/ProcessingScreen";
import { SessionReady } from "./components/SessionReady";
import { SessionSetup } from "./components/SessionSetup";
import { LiveSession } from "./components/LiveSession";
import { EvaluationScreen } from "./components/EvaluationScreen";

export type AppPhase = "upload" | "processing" | "ready" | "setup" | "session" | "evaluation";

export interface SessionData {
  fileName: string;
  abstract: string;
  sessionId: string;
  transcript: Array<{
    id: string;
    speaker: "dosen" | "user";
    text: string;
    timestamp: Date;
  }>;
  timeRemaining: number;
}

export default function Page() {
  const [currentPhase, setCurrentPhase] = useState<AppPhase>("upload");
  const [sessionData, setSessionData] = useState<SessionData | null>(null);

  const handleFileUploaded = (fileName: string) => {
    setCurrentPhase("processing");

    // Simulasi delay processing
    setTimeout(() => {
      const mockSessionData: SessionData = {
        fileName,
        abstract:
          "Penelitian ini bertujuan untuk menganalisis pengaruh teknologi artificial intelligence terhadap efisiensi pembelajaran dalam konteks pendidikan tinggi Indonesia...",
        sessionId: `session_${Date.now()}`,
        transcript: [],
        timeRemaining: 30 * 60, // 30 menit dalam detik
      };
      setSessionData(mockSessionData);
      setCurrentPhase("ready");
    }, 4000);
  };

  const handleStartSession = () => {
    setCurrentPhase("setup");
  };

  const handleBeginSimulation = () => {
    setCurrentPhase("session");
  };

  const handleSessionEnd = () => {
    setCurrentPhase("evaluation");
  };

  const handleNewSession = () => {
    setCurrentPhase("upload");
    setSessionData(null);
  };

  const renderCurrentPhase = () => {
    switch (currentPhase) {
      case "upload":
        return <FileUpload onFileUploaded={handleFileUploaded} />;
      case "processing":
        return <ProcessingScreen />;
      case "ready":
        return <SessionReady sessionData={sessionData!} onStartSession={handleStartSession} />;
      case "setup":
        return <SessionSetup sessionData={sessionData!} onBeginSimulation={handleBeginSimulation} />;
      case "session":
        return <LiveSession sessionData={sessionData!} onSessionEnd={handleSessionEnd} />;
      case "evaluation":
        return <EvaluationScreen onNewSession={handleNewSession} />;
      default:
        return <FileUpload onFileUploaded={handleFileUploaded} />;
    }
  };

  return <div className="min-h-screen bg-background">{renderCurrentPhase()}</div>;
}
