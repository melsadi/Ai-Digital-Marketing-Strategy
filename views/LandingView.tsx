
import React from 'react';
import Button from '../components/common/Button';
import { useLocalization } from '../hooks/useLocalization';

interface LandingViewProps {
  onStart: () => void;
}

const LandingView: React.FC<LandingViewProps> = ({ onStart }) => {
  const { t } = useLocalization();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
      <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white leading-tight max-w-4xl">
        {t('landingTitle')}
      </h1>
      <p className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl">
        {t('landingSubtitle')}
      </p>
      <div className="mt-10">
        <Button onClick={onStart} className="px-10 py-4 text-lg">
           {t('startNow')}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
        </Button>
      </div>
    </div>
  );
};

export default LandingView;
