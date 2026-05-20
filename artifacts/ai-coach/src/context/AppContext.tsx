import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  name?: string;
  age?: number;
  height?: number;
  weight?: number;
  goal?: string;
  trainingDays?: number;
  level?: string;
  trainingStyle?: string;
}

interface AppContextType {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  isOnboarded: boolean;
  completeOnboarding: () => void;
  recentWorkouts: any[];
  addWorkout: (workout: any) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('ironmind_profile');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    return localStorage.getItem('ironmind_onboarded') === 'true';
  });

  const [recentWorkouts, setRecentWorkouts] = useState<any[]>(() => {
    const saved = localStorage.getItem('ironmind_workouts');
    if (saved) return JSON.parse(saved);
    import('../data/mockData').then(m => setRecentWorkouts(m.MOCK_RECENT_WORKOUTS));
    return [];
  });

  useEffect(() => {
    if (profile) {
      localStorage.setItem('ironmind_profile', JSON.stringify(profile));
    }
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('ironmind_onboarded', isOnboarded.toString());
  }, [isOnboarded]);

  useEffect(() => {
    if (recentWorkouts.length > 0) {
      localStorage.setItem('ironmind_workouts', JSON.stringify(recentWorkouts));
    }
  }, [recentWorkouts]);

  const setProfile = (newProfile: UserProfile) => {
    setProfileState(newProfile);
  };

  const completeOnboarding = () => {
    setIsOnboarded(true);
  };

  const addWorkout = (workout: any) => {
    setRecentWorkouts(prev => [workout, ...prev]);
  };

  return (
    <AppContext.Provider value={{ profile, setProfile, isOnboarded, completeOnboarding, recentWorkouts, addWorkout }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
