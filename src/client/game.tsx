import "./index.css";
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

import Home from "./pages/Home";
import PhaserGame from "./phaser/PhaserGame";

import ReasonModal from "./components/ReasonModal";
import AnalysisScreen from "./components/AnalysisScreen";
import ResultScreen from "./components/ResultScreen";
import LetterScreen from "./components/LetterScreen";

import { onChoice } from "./utils/events";

type Character = "child" | "pregnant" | "beggar";

function App() {
  const [started, setStarted] = useState(false);

  const [selectedCharacter, setSelectedCharacter] =
    useState<Character | null>(null);

  const [showReason, setShowReason] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  useEffect(() => {
    const unsubscribe = onChoice((character) => {
      setSelectedCharacter(character);

      setTimeout(() => {
        setShowReason(true);
      }, 700);
    });

    return unsubscribe;
  }, []);

  function handleReasonSubmit(reason: string) {
    console.log(reason);

    setShowReason(false);
    setShowAnalysis(true);

    setTimeout(() => {
      setShowAnalysis(false);
      setShowResult(true);
    }, 2500);
  }

  if (!started) {
    return <Home onPlay={() => setStarted(true)} />;
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#18181b] via-[#262626] to-[#44403c] flex items-center justify-center">
        <PhaserGame />
      </div>

      <ReasonModal
        open={showReason}
        character={selectedCharacter ?? ""}
        onSubmit={handleReasonSubmit}
      />

      <AnalysisScreen open={showAnalysis} />

      <ResultScreen
        open={showResult}
        onContinue={() => {
          setShowResult(false);
          setShowLetter(true);
        }}
      />

      <LetterScreen open={showLetter} />
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);