import React, { useState, useEffect } from 'react';
import { APP_CONSTANTS, LOGIC_DB } from './constants';
import { UserInput, Recommendation } from './types';
import InputSection from './components/InputSection';
import ResultView from './components/ResultView';
import { Icon } from './components/Icon';

const App: React.FC = () => {
  const [step, setStep] = useState<'input' | 'analyzing' | 'result'>('input');
  
  const [userInput, setUserInput] = useState<UserInput>({
    concern: 'energy',
    diet: 'irregular',
    activity: 'sedentary',
  });

  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);

  const handleInputChange = (field: keyof UserInput, value: string) => {
    setUserInput(prev => ({ ...prev, [field]: value }));
  };

  const generateRecommendation = () => {
    setStep('analyzing');

    // Simulate AI processing time
    setTimeout(() => {
      const concernData = LOGIC_DB.concerns[userInput.concern];
      const dietData = LOGIC_DB.diets[userInput.diet];
      const activityData = LOGIC_DB.activities[userInput.activity];

      const result: Recommendation = {
        core: {
          name: concernData.title,
          description: concernData.desc,
          reason: concernData.reason,
        },
        dietary: userInput.diet !== 'balanced' ? {
          name: dietData.supplement,
          reason: dietData.reason,
        } : null,
        activity: {
          tip: activityData.tip,
          supplement: activityData.supplement,
        },
        tips: {
          timing: concernData.timing,
          synergy: concernData.synergy,
          caution: concernData.caution,
        },
        keyword: concernData.keyword,
      };

      setRecommendation(result);
      setStep('result');
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-[32px] shadow-2xl shadow-slate-200/50 overflow-hidden border border-white">
        
        {/* Header */}
        <div className="pt-10 pb-6 px-8 text-center bg-white relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl mb-5 shadow-sm">
            <Icon name="brain" size={32} />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-3 tracking-tight">
            {APP_CONSTANTS.TITLE}
          </h1>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-sm mx-auto">
            {APP_CONSTANTS.SUBTITLE}
          </p>
        </div>

        {/* Content Area */}
        <div className="px-6 md:px-10 pb-12 relative min-h-[400px]">
          
          {step === 'input' && (
            <InputSection 
              userInput={userInput} 
              onChange={handleInputChange} 
              onAnalyze={generateRecommendation} 
            />
          )}

          {step === 'analyzing' && (
            <div className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
               <div className="relative mb-8">
                 <div className="w-20 h-20 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                 <div className="absolute inset-0 flex items-center justify-center text-blue-600">
                   <Icon name="sparkles" size={24} />
                 </div>
               </div>
               <h3 className="text-xl font-bold text-slate-800 mb-2">AI가 분석 중입니다...</h3>
               <p className="text-slate-500 text-sm">라이프스타일 데이터와 영양학 DB를<br/>대조하여 최적의 조합을 찾고 있습니다.</p>
               
               <div className="mt-8 space-y-2 w-full max-w-xs">
                 <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-500 rounded-full animate-progress origin-left w-full"></div>
                 </div>
                 <div className="flex justify-between text-xs text-slate-400">
                   <span>Dietary</span>
                   <span>Lifestyle</span>
                   <span>Health</span>
                 </div>
               </div>
            </div>
          )}

          {step === 'result' && recommendation && (
            <ResultView 
              result={recommendation} 
              userInput={userInput}
              onReset={() => {
                setStep('input');
                setRecommendation(null);
              }} 
            />
          )}

        </div>
      </div>
      
      <style>{`
        @keyframes progress {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
        .animate-progress {
          animation: progress 1.5s ease-in-out;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;