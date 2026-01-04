import React from 'react';
import { Recommendation, UserInput } from '../types';
import { Icon } from './Icon';

interface ResultViewProps {
  result: Recommendation;
  userInput: UserInput;
  onReset: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ result, userInput, onReset }) => {
  const handleShare = async () => {
    const text = `[AI 맞춤 영양 분석]\n\n추천: ${result.core.name}\n이유: ${result.core.reason}\n\n팁: ${result.activity.tip}`;
    try {
      await navigator.clipboard.writeText(text);
      alert('분석 결과가 복사되었습니다!');
    } catch (err) {
      alert('복사에 실패했습니다.');
    }
  };

  const shopLink = `https://search.shopping.naver.com/search/all?query=${encodeURIComponent(result.keyword)}`;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Result Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2 text-blue-100 text-sm font-semibold uppercase tracking-wider">
            <Icon name="sparkles" size={16} />
            AI Personalized Analysis
          </div>
          <h2 className="text-3xl font-extrabold mb-4 leading-tight">
            {userInput.concern === 'immunity' || userInput.concern === 'gut' ? '' : '가장 필요한 솔루션:'} <br/>
            <span className="text-yellow-300">{result.core.name}</span>
          </h2>
          <p className="text-blue-50 text-lg leading-relaxed opacity-90 mb-6">
            {result.core.description}
          </p>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
             <div className="flex items-start gap-3">
               <Icon name="info" className="text-blue-200 mt-1 shrink-0" size={20} />
               <p className="text-sm font-medium text-white/90">
                 {result.core.reason}
               </p>
             </div>
          </div>
        </div>
      </div>

      {/* Detail Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Diet Check */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg shadow-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
              <Icon name="veggie" size={20} />
            </div>
            <h4 className="font-bold text-gray-800">식단 분석 솔루션</h4>
          </div>
          {result.dietary ? (
            <div>
              <p className="text-green-700 font-bold mb-1">{result.dietary.name}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{result.dietary.reason}</p>
            </div>
          ) : (
            <p className="text-sm text-gray-500">현재 식단은 훌륭합니다. 기본 유지에 집중하세요.</p>
          )}
        </div>

        {/* Activity Check */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg shadow-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
              <Icon name={userInput.activity === 'sedentary' ? 'sedentary' : userInput.activity === 'heavy' ? 'heavy' : 'light'} size={20} />
            </div>
            <h4 className="font-bold text-gray-800">라이프스타일 코칭</h4>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-2">{result.activity.tip}</p>
          {result.activity.supplement && (
            <p className="text-sm font-bold text-orange-600 flex items-center gap-2">
              <Icon name="sparkles" size={14} /> 추천 추가: {result.activity.supplement}
            </p>
          )}
        </div>
      </div>

      {/* Practical Tips */}
      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
        <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Icon name="check-circle" size={20} className="text-slate-600" />
          섭취 골든 타임 & 가이드
        </h4>
        <div className="space-y-3">
          <div className="flex gap-4 items-start">
            <span className="text-xs font-bold text-slate-500 uppercase w-16 pt-1">Timing</span>
            <p className="text-sm text-slate-700 flex-1 font-medium">{result.tips.timing}</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-xs font-bold text-blue-500 uppercase w-16 pt-1">Synergy</span>
            <p className="text-sm text-slate-700 flex-1">{result.tips.synergy}</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-xs font-bold text-red-500 uppercase w-16 pt-1">Caution</span>
            <p className="text-sm text-slate-700 flex-1">{result.tips.caution}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <a 
          href={shopLink}
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-yellow-950 text-center py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
        >
          <Icon name="search" size={20} className="text-yellow-900" /> {/* Note: Icon name mapped implicitly if not defined, handled fallback */}
          최저가 검색하기
        </a>
        <button 
          onClick={handleShare}
          className="flex-1 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 py-4 rounded-xl font-bold transition-colors shadow-sm"
        >
          결과 공유하기
        </button>
      </div>

      <button 
        onClick={onReset}
        className="w-full text-center text-gray-400 text-sm hover:text-gray-600 py-2 underline"
      >
        처음으로 돌아가기
      </button>

      <p className="text-[11px] text-gray-400 text-center leading-tight mt-4">
        * 본 결과는 일반적인 영양 정보를 바탕으로 한 시뮬레이션입니다.<br/>
        질병의 치료 목적이 아니며, 기저질환자는 반드시 의사와 상담하십시오.
      </p>
    </div>
  );
};

export default ResultView;