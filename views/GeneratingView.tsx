
import React from 'react';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useLocalization } from '../hooks/useLocalization';

const GeneratingView: React.FC = () => {
  const { t } = useLocalization();
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center justify-center min-h-[60vh]">
      <LoadingSpinner />
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mt-8">{t('generatingTitle')}</h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-xl">
        {t('generatingSubtitle')}
      </p>
    </div>
  );
};

export default GeneratingView;
