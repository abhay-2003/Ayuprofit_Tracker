import MetricCard from '../MetricCard';
import { Flame, Activity, Target, Scale } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="p-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6 bg-background">
      <MetricCard
        title="Calories Consumed"
        value={1850}
        unit="kcal"
        icon={Flame}
        trend={{ value: 5, label: "vs. yesterday" }}
      />
      <MetricCard
        title="Calories Burned"
        value={420}
        unit="kcal"
        icon={Activity}
        trend={{ value: -3, label: "vs. yesterday" }}
      />
      <MetricCard
        title="Net Balance"
        value={1430}
        unit="kcal"
        icon={Target}
      />
      <MetricCard
        title="Current Weight"
        value={75.2}
        unit="kg"
        icon={Scale}
        trend={{ value: 2, label: "vs. last week" }}
      />
    </div>
  );
}
