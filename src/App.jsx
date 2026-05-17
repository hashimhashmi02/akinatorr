import { useState, useCallback, useEffect } from 'react';
import { startGame, submitAnswer, goBack, continueGame, endSession } from './api';
import ParticleCanvas from './components/ParticleCanvas';
import Toast from './components/Toast';
import WelcomeScreen from './screens/WelcomeScreen';
import LoadingScreen from './screens/LoadingScreen';
import QuestionScreen from './screens/QuestionScreen';
import ThinkingScreen from './screens/ThinkingScreen';
import GuessScreen from './screens/GuessScreen';
import VictoryScreen from './screens/VictoryScreen';
import DefeatScreen from './screens/DefeatScreen';

// ── Stats helpers ────────────────────────────────────────────────
function loadStats() {
  try {
    const raw = localStorage.getItem('akinator_stats');
    return raw ? JSON.parse(raw) : { totalGames: 0, wins: 0 };
  } catch {
    return { totalGames: 0, wins: 0 };
  }
}

function saveStats(stats) {
  localStorage.setItem('akinator_stats', JSON.stringify(stats));
}

// ── App ──────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [sessionId, setSessionId] = useState(null);
  const [question, setQuestion] = useState('');
  const [answers, setAnswers] = useState([]);
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [guess, setGuess] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(loadStats);

  // Auto-dismiss errors
  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(null), 4000);
    return () => clearTimeout(t);
  }, [error]);

  // ── Start Game ─────────────────────────────────────────────────
  const handleStart = useCallback(async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    setScreen('loading');

    try {
      if (sessionId) endSession(sessionId);

      const data = await startGame('en', true);
      setSessionId(data.sessionId);
      setQuestion(data.question);
      setAnswers(data.answers);
      setStep(data.step);
      setProgress(data.progress);

      setTimeout(() => {
        setScreen('question');
        setIsProcessing(false);
      }, 800);
    } catch (err) {
      setError(err.message || 'Failed to start game.');
      setScreen('welcome');
      setIsProcessing(false);
    }
  }, [isProcessing, sessionId]);

  // ── Answer ─────────────────────────────────────────────────────
  const handleAnswer = useCallback(async (answerId) => {
    if (isProcessing || !sessionId) return;
    setIsProcessing(true);

    try {
      const data = await submitAnswer(sessionId, answerId);

      if (data.type === 'guess') {
        setScreen('thinking');
        setTimeout(() => {
          setGuess(data.guess);
          setStep(data.step);
          setProgress(data.progress);
          setScreen('guess');
          setIsProcessing(false);
        }, 2000);
      } else {
        setQuestion(data.question);
        setAnswers(data.answers);
        setStep(data.step);
        setProgress(data.progress);
        setIsProcessing(false);
      }
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      setIsProcessing(false);
    }
  }, [isProcessing, sessionId]);

  // ── Back ───────────────────────────────────────────────────────
  const handleBack = useCallback(async () => {
    if (isProcessing || !sessionId || step <= 0) return;
    setIsProcessing(true);

    try {
      const data = await goBack(sessionId);
      setQuestion(data.question);
      setAnswers(data.answers);
      setStep(data.step);
      setProgress(data.progress);
      setIsProcessing(false);
    } catch (err) {
      setError(err.message || 'Could not go back.');
      setIsProcessing(false);
    }
  }, [isProcessing, sessionId, step]);

  // ── Guess Yes ──────────────────────────────────────────────────
  const handleGuessYes = useCallback(() => {
    const newStats = { totalGames: stats.totalGames + 1, wins: stats.wins + 1 };
    saveStats(newStats);
    setStats(newStats);
    setScreen('victory');
    if (sessionId) endSession(sessionId);
    setSessionId(null);
  }, [stats, sessionId]);

  // ── Guess No ───────────────────────────────────────────────────
  const handleGuessNo = useCallback(async () => {
    if (isProcessing || !sessionId) return;
    setIsProcessing(true);
    setScreen('loading');

    try {
      const data = await continueGame(sessionId);

      if (data.type === 'guess') {
        setTimeout(() => {
          setGuess(data.guess);
          setScreen('guess');
          setIsProcessing(false);
        }, 1000);
      } else if (data.type === 'defeat') {
        const newStats = { totalGames: stats.totalGames + 1, wins: stats.wins };
        saveStats(newStats);
        setStats(newStats);
        setTimeout(() => {
          setScreen('defeat');
          setIsProcessing(false);
        }, 800);
        if (sessionId) endSession(sessionId);
        setSessionId(null);
      } else if (data.type === 'question') {
        // Guess was wrong — continue() excluded it and returned a new question
        setQuestion(data.question);
        setAnswers(data.answers);
        setStep(data.step);
        setProgress(data.progress);
        setTimeout(() => {
          setScreen('question');
          setIsProcessing(false);
        }, 500);
      }
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      setScreen('guess');
      setIsProcessing(false);
    }
  }, [isProcessing, sessionId, stats]);

  // ── Play Again ─────────────────────────────────────────────────
  const handlePlayAgain = useCallback(() => {
    setScreen('welcome');
    setGuess(null);
    setQuestion('');
    setStep(0);
    setProgress(0);
  }, []);

  // ── Render ─────────────────────────────────────────────────────
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <ParticleCanvas />

      <div className="relative z-10 w-full h-full">
        {screen === 'welcome' && (
          <WelcomeScreen onPlay={handleStart} stats={stats} />
        )}
        {screen === 'loading' && <LoadingScreen />}
        {screen === 'question' && (
          <QuestionScreen
            question={question}
            step={step}
            progress={progress}
            isProcessing={isProcessing}
            onAnswer={handleAnswer}
            onBack={handleBack}
            canGoBack={step > 0}
          />
        )}
        {screen === 'thinking' && <ThinkingScreen />}
        {screen === 'guess' && (
          <GuessScreen
            guess={guess}
            onYes={handleGuessYes}
            onNo={handleGuessNo}
          />
        )}
        {screen === 'victory' && (
          <VictoryScreen
            guess={guess}
            step={step}
            stats={stats}
            onPlayAgain={handlePlayAgain}
          />
        )}
        {screen === 'defeat' && (
          <DefeatScreen onPlayAgain={handlePlayAgain} />
        )}
      </div>

      <Toast message={error} onDismiss={() => setError(null)} />
    </div>
  );
}
