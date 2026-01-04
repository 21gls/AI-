export type HealthConcern = 'energy' | 'vision' | 'gut' | 'stress' | 'skin' | 'immunity' | 'bone';
export type DietType = 'instant' | 'meat' | 'veggie' | 'irregular' | 'balanced';
export type ActivityLevel = 'sedentary' | 'light' | 'heavy';

export interface UserInput {
  concern: HealthConcern;
  diet: DietType;
  activity: ActivityLevel;
}

export interface Recommendation {
  core: {
    name: string;
    description: string;
    reason: string;
  };
  dietary: {
    name: string;
    reason: string;
  } | null;
  activity: {
    tip: string;
    supplement?: string;
  };
  tips: {
    timing: string;
    synergy: string; // Food to eat with
    caution: string; // What to avoid
  };
  keyword: string;
}

export interface LogicDatabase {
  concerns: Record<HealthConcern, {
    title: string;
    desc: string;
    reason: string;
    keyword: string;
    timing: string;
    synergy: string;
    caution: string;
  }>;
  diets: Record<DietType, {
    supplement: string;
    reason: string;
  }>;
  activities: Record<ActivityLevel, {
    tip: string;
    supplement?: string;
  }>;
}