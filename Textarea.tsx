/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {WelcomeScreen} from './screens/WelcomeScreen';
import {AuthScreen} from './screens/AuthScreen';
import {PersonalizationScreen} from './screens/PersonalizationScreen';
import {GoalCreationScreen} from './screens/GoalCreationScreen';
import {GoalAnalysisScreen} from './screens/GoalAnalysisScreen';
import {DashboardScreen} from './screens/DashboardScreen';

export default function App() {
  const [screen, setScreen] = useState<'welcome' | 'auth' | 'personalization' | 'goals' | 'goal-analysis' | 'dashboard'>('welcome');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {screen === 'welcome' && <WelcomeScreen onNext={() => setScreen('auth')} />}
      {screen === 'auth' && <AuthScreen onNext={() => setScreen('personalization')} />}
      {screen === 'personalization' && <PersonalizationScreen onNext={() => setScreen('goals')} />}
      {screen === 'goals' && <GoalCreationScreen onNext={() => setScreen('goal-analysis')} />}
      {screen === 'goal-analysis' && <GoalAnalysisScreen onNext={() => setScreen('dashboard')} />}
      {screen === 'dashboard' && <DashboardScreen />}
    </div>
  );
}
