import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import AppShell from './components/AppShell';
import UploadScreen from './components/UploadScreen';
import AnalysisScreen from './components/AnalysisScreen';
import FeedbackScreen from './components/FeedbackScreen';
import HistoryScreen from './components/HistoryScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import PaymentModal from './components/PaymentModal';

function App() {
  const [currentScreen, setCurrentScreen] = useState('upload');
  const [currentTest, setCurrentTest] = useState(null);
  const [testHistory, setTestHistory] = useState([]);
  const [feedbackCredits, setFeedbackCredits] = useState(3);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const handleTestComplete = (testData) => {
    const newTest = {
      id: Date.now(),
      ...testData,
      createdAt: new Date().toISOString(),
    };
    setCurrentTest(newTest);
    setTestHistory(prev => [newTest, ...prev]);
    setCurrentScreen('analysis');
  };

  const handleRequestFeedback = () => {
    if (feedbackCredits > 0) {
      setFeedbackCredits(prev => prev - 1);
      setCurrentScreen('feedback');
    } else {
      setShowPaymentModal(true);
    }
  };

  const handlePaymentSuccess = () => {
    setFeedbackCredits(prev => prev + 5);
    setShowPaymentModal(false);
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      <AppShell 
        currentScreen={currentScreen}
        onScreenChange={setCurrentScreen}
        feedbackCredits={feedbackCredits}
      >
        {currentScreen === 'upload' && (
          <UploadScreen onTestComplete={handleTestComplete} />
        )}
        {currentScreen === 'analysis' && currentTest && (
          <AnalysisScreen 
            test={currentTest}
            onRequestFeedback={handleRequestFeedback}
            onNewTest={() => setCurrentScreen('upload')}
          />
        )}
        {currentScreen === 'feedback' && (
          <FeedbackScreen 
            test={currentTest}
            onEarnCredits={(amount) => setFeedbackCredits(prev => prev + amount)}
          />
        )}
        {currentScreen === 'history' && (
          <HistoryScreen 
            tests={testHistory}
            onSelectTest={(test) => {
              setCurrentTest(test);
              setCurrentScreen('analysis');
            }}
          />
        )}
        {currentScreen === 'leaderboard' && (
          <LeaderboardScreen />
        )}
      </AppShell>

      {showPaymentModal && (
        <PaymentModal
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}

export default App;