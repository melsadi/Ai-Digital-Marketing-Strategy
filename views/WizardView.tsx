
import React, { useState } from 'react';
import { WizardData } from '../types';
import Button from '../components/common/Button';
import { useLocalization } from '../hooks/useLocalization';

interface WizardViewProps {
  onSubmit: (data: WizardData) => void;
  initialData: WizardData | null;
  error: string | null;
}

const ProgressBar: React.FC<{ current: number; total: number }> = ({ current, total }) => {
  const percentage = ((current + 1) / total) * 100;
  return (
    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 mb-8">
      <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${percentage}%`, transition: 'width 0.3s ease-in-out' }}></div>
    </div>
  );
};

const WizardView: React.FC<WizardViewProps> = ({ onSubmit, initialData, error }) => {
  const { t } = useLocalization();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(initialData || {
    url: '',
    location: '',
    industry: '',
    goal: 'sales',
    budget: 500,
    competitors: [],
    customerProfile: '',
  });

  const totalSteps = 4;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: name === 'budget' ? parseInt(value, 10) : value }));
  };
  
  const handleCompetitorsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setData(prev => ({...prev, competitors: e.target.value.split('\n')}));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps - 1));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 0));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(data);
  };
  
  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div>
            <h2 className="text-2xl font-bold mb-1">{t('step1Title')}</h2>
            <p className="text-slate-500 mb-6">{t('step1Label')}</p>
            <input type="url" name="url" value={data.url} onChange={handleChange} placeholder={t('step1Placeholder')} required className="w-full p-3 border rounded-md bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"/>
          </div>
        );
      case 1:
        return (
          <div>
            <h2 className="text-2xl font-bold mb-4">{t('step2Title')}</h2>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">{t('step2LocationLabel')}</label>
                    <input type="text" name="location" value={data.location} onChange={handleChange} placeholder={t('step2LocationPlaceholder')} required className="w-full p-3 border rounded-md bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"/>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">{t('step2IndustryLabel')}</label>
                    <input type="text" name="industry" value={data.industry} onChange={handleChange} placeholder={t('step2IndustryPlaceholder')} required className="w-full p-3 border rounded-md bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"/>
                </div>
            </div>
          </div>
        );
      case 2:
        return (
            <div>
                <h2 className="text-2xl font-bold mb-4">{t('step3Title')}</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">{t('step3GoalLabel')}</label>
                        <select name="goal" value={data.goal} onChange={handleChange} className="w-full p-3 border rounded-md bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                            <option value="visits">{t('goalVisits')}</option>
                            <option value="sales">{t('goalSales')}</option>
                            <option value="leads">{t('goalLeads')}</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">{t('step3BudgetLabel')}</label>
                        <input type="number" name="budget" value={data.budget} onChange={handleChange} min="0" step="100" required className="w-full p-3 border rounded-md bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"/>
                    </div>
                </div>
            </div>
        );
      case 3:
        return (
            <div>
                <h2 className="text-2xl font-bold mb-4">{t('step4Title')}</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">{t('step4CompetitorsLabel')}</label>
                        <textarea name="competitors" value={data.competitors.join('\n')} onChange={handleCompetitorsChange} rows={3} placeholder={t('step4CompetitorsPlaceholder')} className="w-full p-3 border rounded-md bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">{t('step4CustomerLabel')}</label>
                        <textarea name="customerProfile" value={data.customerProfile} onChange={handleChange} rows={3} placeholder={t('step4CustomerPlaceholder')} required className="w-full p-3 border rounded-md bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"></textarea>
                    </div>
                </div>
            </div>
        );
      default: return null;
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
        <ProgressBar current={step} total={totalSteps} />
        <form onSubmit={handleSubmit}>
          {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">{error}</div>}
          <div className="min-h-[250px]">{renderStep()}</div>
          <div className="flex justify-between items-center mt-8">
            <Button type="button" variant="secondary" onClick={prevStep} disabled={step === 0}>{t('back')}</Button>
            {step < totalSteps - 1 ? (
              <Button type="button" onClick={nextStep}>{t('next')}</Button>
            ) : (
              <Button type="submit">{t('generate')}</Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default WizardView;
