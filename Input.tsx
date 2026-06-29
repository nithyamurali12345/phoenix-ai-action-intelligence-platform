import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Input} from '../components/Input';
import {Select} from '../components/Select';
import {Textarea} from '../components/Textarea';

export function GoalCreationScreen({onNext}: {onNext: () => void}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <Card className="max-w-lg w-full text-left border-amber-500/30">
        <h2 className="text-3xl font-bold text-white mb-2">Create Your Goal</h2>
        <p className="text-slate-400 mb-8">Define your vision and let Phoenix AI guide you.</p>
        <div className="flex flex-col gap-6">
          <Input label="Goal" placeholder="What do you want to achieve?" />
          <Input label="Deadline" type="date" />
          <Select label="Priority" options={["Low", "Medium", "High"]} />
          <Textarea label="Optional Context" placeholder="Add any details to help us better assist you." />
          
          <Button onClick={onNext} className="w-full mt-4 bg-gradient-to-r from-blue-600 to-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            Analyze Goal with AI
          </Button>
        </div>
      </Card>
    </div>
  );
}
