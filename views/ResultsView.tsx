import React, { useState } from 'react';
import { MarketingResult, Strategy } from '../types';
import { useLocalization } from '../hooks/useLocalization';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

// Utility functions for exporting
const exportToMarkdown = (result: MarketingResult, t: (key: string) => string) => {
  let markdown = `# ${t('resultsTitle')}\n\n`;

  // Strategy
  markdown += `## ${t('strategy')}\n\n`;
  (Object.values(result.strategy) as Array<Strategy[keyof Strategy]>).forEach((section: any) => {
    markdown += `### ${section.title}\n\n`;
    if (section.summary) markdown += `${section.summary}\n\n`;
    if (section.overview) markdown += `**Overview:** ${section.overview}\n`;
    if (section.vision) markdown += `**Vision:** ${section.vision}\n`;
    if (section.mission) markdown += `**Mission:** ${section.mission}\n`;
    if (section.kpis && Array.isArray(section.kpis) && typeof section.kpis[0] === 'string') markdown += `**KPIs:** ${section.kpis.join(', ')}\n\n`;
    if (section.competitorBenchmarking) section.competitorBenchmarking.forEach((c: any) => markdown += `**${c.name}**: \n- Strengths: ${c.strengths}\n- Weaknesses: ${c.weaknesses}\n- Content: ${c.contentStrategy}\n`);
    if (section.competitiveAdvantages) markdown += `\n**Advantages:** ${section.competitiveAdvantages.join(', ')}\n\n`;
    if (section.personas) section.personas.forEach((p: any) => markdown += `**Persona: ${p.name}**\n- Demographics: ${p.demographics}\n- Psychographics: ${p.psychographics}\n- Needs: ${p.needs}\n\n`);
    if (section.customerJourney) markdown += `**Journey:**\n- Awareness: ${section.customerJourney.awareness}\n- Consideration: ${section.customerJourney.consideration}\n- Purchase: ${section.customerJourney.purchase}\n- Loyalty: ${section.customerJourney.loyalty}\n\n`;
    if (section.usp) markdown += `**USP:** ${section.usp}\n`;
    if (section.brandVocabulary) markdown += `**Vocabulary:** ${section.brandVocabulary.join(', ')}\n`;
    if (section.keywords) markdown += `**Keywords:** ${section.keywords.join(', ')}\n`;
    if (section.toneOfVoice) markdown += `**Tone:** ${section.toneOfVoice}\n`;
    if (section.representativeSentences) markdown += `**Examples:**\n${section.representativeSentences.map((s: string) => `- "${s}"`).join('\n')}\n\n`;
    if (section.recommendations) markdown += `**Recommendations:**\n${section.recommendations.map((r: string) => `- ${r}`).join('\n')}\n\n`;
    if (section.channels) section.channels.forEach((c: any) => markdown += `**${c.name}**: ${c.description}\n`);
    if (section.strategies) markdown += `**Strategies:**\n${section.strategies.map((s: string) => `- ${s}`).join('\n')}\n\n`;
    if (section.programs) markdown += `**Programs:**\n${section.programs.map((p: string) => `- ${p}`).join('\n')}\n\n`;
    if (section.kpis && Array.isArray(section.kpis) && typeof section.kpis[0] === 'object') section.kpis.forEach((k: any) => markdown += `- **${k.metric}**: ${k.description}\n`);
    if (section.tools) markdown += `\n**Tools:** ${section.tools.join(', ')}\n\n`;
  });

  // Plan
  markdown += `\n## ${t('plan')}\n\n`;
  result.plan.forEach(task => {
    markdown += `### ${t('week')} ${task.week}: ${task.taskTitle} (${task.channel})\n`;
    markdown += `${task.taskDescription}\n`;
    if (task.creativeSuggestions?.length > 0) markdown += `**Creative Suggestions:**\n${task.creativeSuggestions.map(s => `- ${s}`).join('\n')}\n\n`;
  });

  // Creative
  markdown += `\n## ${t('adCreative')}\n\n`;
  markdown += `### Ad Sets\n\n`;
  result.creative.adSets.forEach(ad => {
    markdown += `**Headline:** ${ad.headline}\n`;
    markdown += `**Description:** ${ad.description}\n`;
    markdown += `**Image Concept:** ${ad.imageConcept}\n\n`;
  });
  markdown += `### Emails\n\n`;
  result.creative.emails.forEach(email => {
    markdown += `**Purpose:** ${email.purpose}\n`;
    markdown += `**Subject:** ${email.subject}\n`;
    markdown += `**Body:**\n${email.body}\n\n`;
  });

  const blob = new Blob([markdown], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'marketing-strategy.md';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

// Main Component
const ResultsView: React.FC<{ result: MarketingResult }> = ({ result }) => {
  const [activeTab, setActiveTab] = useState<'strategy' | 'plan' | 'creative'>('strategy');
  const { t } = useLocalization();

  const handlePrint = () => {
    window.print();
  };

  const StrategySection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <Card className="mb-6">
      <h3 className="text-xl font-bold text-indigo-700 dark:text-indigo-400 mb-3">{title}</h3>
      <div className="prose prose-slate dark:prose-invert max-w-none">{children}</div>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12" id="export-content">
       <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #export-content, #export-content * {
            visibility: visible;
          }
          #export-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .no-print {
            display: none !important;
          }
          .printable-section {
            display: block !important;
          }
          /* Tailwind's 'sticky' class breaks print layout */
          .sticky {
            position: static !important;
          }
        }
      `}</style>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 no-print">
        <h1 className="text-3xl font-bold">{t('resultsTitle')}</h1>
        <div className="flex gap-2">
            <Button variant="secondary" onClick={handlePrint}>{t('exportPDF')}</Button>
            <Button variant="outline" onClick={() => exportToMarkdown(result, t)}>{t('exportMarkdown')}</Button>
        </div>
      </div>

      <div className="mb-8 no-print">
        <div className="border-b border-slate-200 dark:border-slate-700">
          <nav className="-mb-px flex space-x-4 rtl:space-x-reverse" aria-label="Tabs">
            <button onClick={() => setActiveTab('strategy')} className={`${activeTab === 'strategy' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>{t('strategy')}</button>
            <button onClick={() => setActiveTab('plan')} className={`${activeTab === 'plan' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>{t('plan')}</button>
            <button onClick={() => setActiveTab('creative')} className={`${activeTab === 'creative' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>{t('adCreative')}</button>
          </nav>
        </div>
      </div>
      
      <div>
        {/* Strategy Content */}
        <div className={`printable-section ${activeTab === 'strategy' ? 'block' : 'hidden'}`}>
          <h2 className="text-2xl font-bold mb-4 hidden print:block">{t('strategy')}</h2>
          {Object.values(result.strategy).map((section: any, index) => (
            <StrategySection key={index} title={section.title}>
              {section.summary && <p>{section.summary}</p>}
              {section.overview && <p>{section.overview}</p>}
              {section.vision && <p><strong>Vision:</strong> {section.vision}</p>}
              {section.mission && <p><strong>Mission:</strong> {section.mission}</p>}
              {section.kpis && Array.isArray(section.kpis) && typeof section.kpis[0] === 'string' && <div><strong>KPIs:</strong> <ul className="list-disc ps-5">{(section.kpis as string[]).map(k=><li key={k}>{k}</li>)}</ul></div>}
              {section.competitorBenchmarking && section.competitorBenchmarking.map((c: any) => <div key={c.name} className="mt-2"><p><strong>{c.name}</strong></p><ul><li>Strengths: {c.strengths}</li><li>Weaknesses: {c.weaknesses}</li><li>Content Strategy: {c.contentStrategy}</li></ul></div>)}
              {section.competitiveAdvantages && <div className="mt-2"><strong>Competitive Advantages:</strong> <ul className="list-disc ps-5">{section.competitiveAdvantages.map((a: string) => <li key={a}>{a}</li>)}</ul></div>}
              {section.personas && section.personas.map((p: any) => <div key={p.name} className="mt-2"><p><strong>Persona: {p.name}</strong></p><ul><li>Demographics: {p.demographics}</li><li>Psychographics: {p.psychographics}</li><li>Needs: {p.needs}</li></ul></div>)}
              {section.customerJourney && <div className="mt-2"><p><strong>Customer Journey:</strong></p><ul><li>Awareness: {section.customerJourney.awareness}</li><li>Consideration: {section.customerJourney.consideration}</li><li>Purchase: {section.customerJourney.purchase}</li><li>Loyalty: {section.customerJourney.loyalty}</li></ul></div>}
              {section.usp && <p><strong>Unique Selling Proposition:</strong> {section.usp}</p>}
              {section.brandVocabulary && <p><strong>Brand Vocabulary:</strong> {section.brandVocabulary.join(', ')}</p>}
              {section.keywords && <p><strong>Keywords:</strong> {section.keywords.join(', ')}</p>}
              {section.toneOfVoice && <p><strong>Tone of Voice:</strong> {section.toneOfVoice}</p>}
              {section.representativeSentences && <div className="mt-2"><strong>Representative Sentences:</strong><ul className="list-disc ps-5">{section.representativeSentences.map((s: string) => <li key={s}>"{s}"</li>)}</ul></div>}
              {section.recommendations && <ul className="list-disc ps-5">{section.recommendations.map((r: string) => <li key={r}>{r}</li>)}</ul>}
              {section.channels && section.channels.map((c: any) => <div key={c.name} className="mt-2"><p><strong>{c.name}:</strong> {c.description}</p></div>)}
              {section.strategies && <ul className="list-disc ps-5">{section.strategies.map((s: string) => <li key={s}>{s}</li>)}</ul>}
              {section.programs && <ul className="list-disc ps-5">{section.programs.map((p: string) => <li key={p}>{p}</li>)}</ul>}
              {section.kpis && Array.isArray(section.kpis) && typeof section.kpis[0] === 'object' && <ul className="list-disc ps-5">{section.kpis.map((k: any) => <li key={k.metric}><strong>{k.metric}:</strong> {k.description}</li>)}</ul>}
              {section.tools && <p className="mt-2"><strong>Tools:</strong> {section.tools.join(', ')}</p>}
            </StrategySection>
          ))}
        </div>

        {/* Plan Content */}
        <div className={`printable-section ${activeTab === 'plan' ? 'block' : 'hidden'}`}>
          <h2 className="text-2xl font-bold mb-4 hidden print:block">{t('plan')}</h2>
          <div className="space-y-6">
            {Array.from({ length: 12 }, (_, i) => i + 1).map(weekNum => {
              const weekTasks = result.plan.filter(task => task.week === weekNum);
              if (weekTasks.length === 0) return null;
              return (
                <div key={weekNum}>
                  <h3 className="text-lg font-semibold mb-3 sticky top-16 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-sm py-2">{t('week')} {weekNum}</h3>
                  <div className="space-y-4">
                    {weekTasks.map((task, taskIndex) => (
                      <Card key={taskIndex}>
                        <h4 className="font-bold text-indigo-700 dark:text-indigo-400">{task.taskTitle}</h4>
                        <span className="text-xs font-semibold uppercase text-slate-500">{task.channel}</span>
                        <p className="mt-2 text-sm">{task.taskDescription}</p>
                        {task.creativeSuggestions && task.creativeSuggestions.length > 0 && (
                          <div className="mt-3">
                            <h5 className="text-sm font-semibold">Creative Suggestions:</h5>
                            <ul className="list-disc ps-5 mt-1 text-sm text-slate-600 dark:text-slate-400">
                              {task.creativeSuggestions.map((s, sIndex) => <li key={sIndex}>{s}</li>)}
                            </ul>
                          </div>
                        )}
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ad Creative Content */}
        <div className={`printable-section ${activeTab === 'creative' ? 'block' : 'hidden'}`}>
          <h2 className="text-2xl font-bold mb-4 hidden print:block">{t('adCreative')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                  <h3 className="text-xl font-bold mb-4">Ad Sets</h3>
                  <div className="space-y-4">
                      {result.creative.adSets.map((ad, index) => (
                          <Card key={index}>
                              <p><strong>Headline:</strong> {ad.headline}</p>
                              <p><strong>Description:</strong> {ad.description}</p>
                              <p><strong>Image Concept:</strong> {ad.imageConcept}</p>
                          </Card>
                      ))}
                  </div>
              </div>
              <div>
                  <h3 className="text-xl font-bold mb-4">Email Campaigns</h3>
                  <div className="space-y-4">
                      {result.creative.emails.map((email, index) => (
                          <Card key={index}>
                              <p><strong>Purpose:</strong> {email.purpose}</p>
                              <p><strong>Subject:</strong> {email.subject}</p>
                              <p className="whitespace-pre-wrap mt-2 border-t pt-2"><strong>Body:</strong><br/>{email.body}</p>
                          </Card>
                      ))}
                  </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsView;