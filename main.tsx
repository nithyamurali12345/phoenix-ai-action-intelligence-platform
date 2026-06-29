import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Input} from '../components/Input';
import {Select} from '../components/Select';

export function PersonalizationScreen({onNext}: {onNext: () => void}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
      <Card className="max-w-lg w-full text-left">
        <h2 className="text-3xl font-bold text-white mb-2">Personalization</h2>
        <p className="text-slate-400 mb-8">Tailor your Phoenix AI experience.</p>
        <div className="flex flex-col gap-6">
          <Select label="User Type" options={["Student", "Professional", "Entrepreneur", "Individual"]} />
          <Select label="Coaching Style" options={["Gentle", "Balanced", "Strict"]} />
          <Input label="Preferred Work Hours" placeholder="e.g., 9 AM - 5 PM" />
          <Select label="Motivation Style" options={["Intrinsic", "Extrinsic", "Social"]} />
          <Button onClick={onNext} className="w-full mt-4">Continue</Button>
        </div>
      </Card>
    </div>
  );
}
