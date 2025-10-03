import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface MacroData {
  protein: { current: number; target: number };
  carbs: { current: number; target: number };
  fats: { current: number; target: number };
}

interface MacroProgressProps {
  data: MacroData;
  className?: string;
}

export default function MacroProgress({ data, className }: MacroProgressProps) {
  const calculatePercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const macros = [
    { 
      name: 'Protein', 
      current: data.protein.current, 
      target: data.protein.target, 
      color: 'bg-chart-2',
      textColor: 'text-chart-2'
    },
    { 
      name: 'Carbs', 
      current: data.carbs.current, 
      target: data.carbs.target, 
      color: 'bg-chart-3',
      textColor: 'text-chart-3'
    },
    { 
      name: 'Fats', 
      current: data.fats.current, 
      target: data.fats.target, 
      color: 'bg-chart-4',
      textColor: 'text-chart-4'
    },
  ];

  return (
    <Card className={`p-6 ${className || ''}`} data-testid="card-macro-progress">
      <h3 className="text-lg font-semibold mb-6">Daily Macros</h3>
      <div className="space-y-6">
        {macros.map((macro) => {
          const percentage = calculatePercentage(macro.current, macro.target);
          return (
            <div key={macro.name}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">{macro.name}</span>
                <span className="text-sm font-mono text-muted-foreground" data-testid={`text-macro-${macro.name.toLowerCase()}`}>
                  {macro.current}g / {macro.target}g
                </span>
              </div>
              <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full ${macro.color} transition-all duration-500`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className={`text-xs font-medium ${macro.textColor}`}>
                  {percentage.toFixed(0)}%
                </span>
                <span className="text-xs text-muted-foreground">
                  {macro.target - macro.current > 0 ? `${(macro.target - macro.current).toFixed(0)}g remaining` : 'Goal reached!'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
