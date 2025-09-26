
import React, { useState, useCallback } from 'react';
import { AppView, WizardData, MarketingResult } from './types';
import { useLocalization, LocalizationProvider } from './hooks/useLocalization';
import Header from './components/layout/Header';
import LandingView from './views/LandingView';
import WizardView from './views/WizardView';
import GeneratingView from './views/GeneratingView';
import ResultsView from './views/ResultsView';
import { generateMarketingStrategy } from './services/geminiService';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [wizardData, setWizardData] = useState<WizardData | null>(null);
  const [marketingResult, setMarketingResult] = useState<MarketingResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { language } = useLocalization();

  const handleStart = () => {
    setCurrentView(AppView.WIZARD);
  };

  const handleWizardSubmit = useCallback(async (data: WizardData) => {
    setWizardData(data);
    setCurrentView(AppView.GENERATING);
    setError(null);
    try {
      const result = await generateMarketingStrategy(data, language);
      setMarketingResult(result);
      setCurrentView(AppView.RESULTS);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      // Fallback to wizard to allow user to retry
      setCurrentView(AppView.WIZARD); 
    }
  }, [language]);

  const renderView = () => {
    switch (currentView) {
      case AppView.WIZARD:
        return <WizardView onSubmit={handleWizardSubmit} initialData={wizardData} error={error} />;
      case AppView.GENERATING:
        return <GeneratingView />;
      case AppView.RESULTS:
        return marketingResult ? <ResultsView result={marketingResult} /> : <GeneratingView />;
      case AppView.LANDING:
      default:
        return <LandingView onStart={handleStart} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Header />
      <main>
        {renderView()}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LocalizationProvider>
      <AppContent />
    </LocalizationProvider>
  );
};


export default App;
