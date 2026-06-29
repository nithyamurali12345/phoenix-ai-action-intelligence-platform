import {Button} from '../components/Button';
import {Card} from '../components/Card';

export function WelcomeScreen({onNext}: {onNext: () => void}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
      <Card className="max-w-md w-full flex flex-col items-center">
        <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight">PHOENIX <span className="text-blue-500">AI</span></h1>
        <p className="text-slate-400 mb-8 text-lg italic">Transform Intentions Into Actions Before Deadlines Are Missed</p>
        <Button onClick={onNext}>Get Started</Button>
      </Card>
    </div>
  );
}
