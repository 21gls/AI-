import React from 'react';
import { UserInput, HealthConcern, DietType, ActivityLevel } from '../types';
import { Icon } from './Icon';

interface InputSectionProps {
  userInput: UserInput;
  onChange: (field: keyof UserInput, value: string) => void;
  onAnalyze: () => void;
}

const InputSection: React.FC<InputSectionProps> = ({ userInput, onChange, onAnalyze }) => {
  
  const concerns: { value: HealthConcern; label: string; icon: string }[] = [
    { value: 'energy', label: '만성 피로 & 무기력', icon: 'energy' },
    { value: 'vision', label: '눈 건조 & 침침함', icon: 'vision' },
    { value: 'gut', label: '소화불량 & 장 건강', icon: 'gut' },
    { value: 'stress', label: '스트레스 & 수면장애', icon: 'stress' },
    { value: 'skin', label: '피부 탄력 & 노화', icon: 'skin' },
    { value: 'immunity', label: '잦은 감기 & 면역 저하', icon: 'immunity' },
    { value: 'bone', label: '관절 통증 & 뼈 건강', icon: 'bone' },
  ];

  const diets: { value: DietType; label: string }[] = [
    { value: 'instant', label: '인스턴트/배달 위주' },
    { value: 'meat', label: '고기/육류 위주' },
    { value: 'veggie', label: '채식/과일 위주' },
    { value: 'irregular', label: '불규칙한 식사/결식' },
    { value: 'balanced', label: '균형 잡힌 일반식' },
  ];

  const activities: { value: ActivityLevel; label: string }[] = [
    { value: 'sedentary', label: '거의 없음 (좌식 생활)' },
    { value: 'light', label: '가벼운 운동 (주 1-2회)' },
    { value: 'heavy', label: '고강도 운동 (주 3회 이상)' },
  ];

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Q1. Health Concern */}
      <section>
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">Q1</span>
          현재 가장 해결하고 싶은 건강 고민은?
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {concerns.map((item) => (
            <button
              key={item.value}
              onClick={() => onChange('concern', item.value)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-2 text-center h-32
                ${userInput.concern === item.value 
                  ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-md transform scale-[1.02]' 
                  : 'border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:bg-gray-50'
                }`}
            >
              <div className={userInput.concern === item.value ? 'text-blue-600' : 'text-gray-400'}>
                <Icon name={item.icon} size={28} />
              </div>
              <span className="text-sm font-semibold">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Q2. Diet */}
      <section>
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">Q2</span>
          평소 식습관은 어떠신가요?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {diets.map((item) => (
            <button
              key={item.value}
              onClick={() => onChange('diet', item.value)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 text-left px-5
                ${userInput.diet === item.value 
                  ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' 
                  : 'border-gray-200 bg-white text-gray-600 hover:border-blue-300'
                }`}
            >
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Q3. Activity */}
      <section>
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">Q3</span>
          평소 활동량은 어느 정도인가요?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {activities.map((item) => (
            <button
              key={item.value}
              onClick={() => onChange('activity', item.value)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 text-left px-5
                ${userInput.activity === item.value 
                  ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' 
                  : 'border-gray-200 bg-white text-gray-600 hover:border-blue-300'
                }`}
            >
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="pt-6">
        <button
          onClick={onAnalyze}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white text-lg font-bold py-5 rounded-2xl shadow-xl shadow-blue-200 transition-all transform hover:-translate-y-1 active:scale-[0.98]"
        >
          AI 맞춤 분석 결과 보기
        </button>
      </div>
    </div>
  );
};

export default InputSection;