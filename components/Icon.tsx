import React from 'react';
import { 
  Zap, Eye, Activity, Brain, Sparkles, Shield, Bone,
  Utensils, AlertCircle, Dumbbell, Coffee, Sun, Moon,
  CheckCircle2, AlertTriangle, Info
} from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, className = "", size = 24 }) => {
  const icons: Record<string, React.ReactNode> = {
    energy: <Zap size={size} className={className} />,
    vision: <Eye size={size} className={className} />,
    gut: <Activity size={size} className={className} />,
    stress: <Brain size={size} className={className} />,
    skin: <Sparkles size={size} className={className} />,
    immunity: <Shield size={size} className={className} />,
    bone: <Bone size={size} className={className} />,
    instant: <Utensils size={size} className={className} />,
    meat: <Utensils size={size} className={className} />,
    veggie: <Utensils size={size} className={className} />,
    irregular: <AlertCircle size={size} className={className} />,
    balanced: <CheckCircle2 size={size} className={className} />,
    sedentary: <Coffee size={size} className={className} />,
    light: <Sun size={size} className={className} />,
    heavy: <Dumbbell size={size} className={className} />,
    moon: <Moon size={size} className={className} />,
    warning: <AlertTriangle size={size} className={className} />,
    info: <Info size={size} className={className} />
  };

  return <>{icons[name] || <Info size={size} className={className} />}</>;
};