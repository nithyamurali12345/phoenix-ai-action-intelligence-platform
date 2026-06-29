import {Card} from '../components/Card';
import {CircularProgress} from '../components/CircularProgress';
import {LayoutDashboard, Target, Brain, CloudSun, Sparkles, CheckCircle2, Zap, BarChart3, Settings, Bot} from 'lucide-react';

export function DashboardScreen() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 pb-24">
      <div className="max-w-7xl mx-auto">
        {/* Top Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 bg-slate-900 p-6 rounded-2xl border border-blue-500/10">
          <div>
            <h1 className="text-3xl font-bold text-white">Welcome back, Phoenix.</h1>
            <p className="text-slate-400 mt-1">Current Goal: Launch Action Intelligence Platform</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400">Phoenix Score</span>
            <CircularProgress score={85} />
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4"><Target className="text-blue-500" /> <h3 className="text-xl font-semibold">Today's Mission</h3></div>
            <p className="text-slate-300">Complete AI analysis module integration.</p>
          </Card>

          <Card className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4"><Zap className="text-amber-500" /> <h3 className="text-xl font-semibold">Personalized Action Plan</h3></div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-blue-500" /> Review code structure</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-blue-500" /> Fix CSS issues</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-blue-500" /> Update dependencies</li>
            </ul>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-4"><Sparkles className="text-blue-500" /> <h3 className="text-xl font-semibold">Future Guidance</h3></div>
            <p className="text-slate-300">Focus on UX refinement tomorrow.</p>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-4"><CloudSun className="text-amber-500" /> <h3 className="text-xl font-semibold">Emotional Weather</h3></div>
            <p className="text-slate-300">Focused</p>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-4"><Brain className="text-blue-500" /> <h3 className="text-xl font-semibold">Adaptive Coaching</h3></div>
            <p className="text-slate-300">You are doing great, keep up the momentum!</p>
          </Card>

          <Card className="lg:col-span-2">
             <div className="flex items-center gap-3 mb-4"><BarChart3 className="text-amber-500" /> <h3 className="text-xl font-semibold">Verified Progress</h3></div>
             <div className="w-full bg-slate-950 h-4 rounded-full overflow-hidden border border-slate-700">
               <div className="w-2/3 h-full bg-gradient-to-r from-blue-500 to-blue-700"></div>
             </div>
             <p className="text-slate-400 mt-2 text-sm">66% Completed</p>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-4"><Bot className="text-blue-500" /> <h3 className="text-xl font-semibold">Next Best Action</h3></div>
            <p className="text-slate-300">Start the user personalization flow.</p>
          </Card>
        </div>
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full bg-slate-900 border-t border-slate-700 p-4 flex justify-around">
        {[ {icon: LayoutDashboard, label: 'Dashboard'}, {icon: Target, label: 'Goals'}, {icon: Brain, label: 'Coach'}, {icon: BarChart3, label: 'Progress'}, {icon: Settings, label: 'Settings'}].map(item => (
          <button key={item.label} className="flex flex-col items-center gap-1 text-slate-400 hover:text-blue-400 transition-colors">
            <item.icon size={24} />
            <span className="text-xs">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
