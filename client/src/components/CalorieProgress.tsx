import { Card } from "@/components/ui/card";
import { Flame } from "lucide-react";

interface CalorieProgressProps {
  consumed: number;
  burned: number;
  goal: number;
  className?: string;
}

export default function CalorieProgress({ consumed, burned, goal, className }: CalorieProgressProps) {
  const netCalories = consumed - burned;
  const percentage = Math.min((netCalories / goal) * 100, 100);
  const remaining = Math.max(goal - netCalories, 0);

  return (
    <Card className={`p-6 ${className || ''}`} data-testid="card-calorie-progress">
      <div className="flex items-center gap-2 mb-6">
        <Flame className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">Daily Calorie Goal</h3>
      </div>
      
      <div className="space-y-4">
        <div className="relative h-8 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-chart-1 transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-semibold text-foreground mix-blend-difference">
              {netCalories} / {goal} kcal
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-2">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Consumed</p>
            <p className="text-lg font-mono font-semibold text-chart-1" data-testid="text-calories-consumed">
              {consumed}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Burned</p>
            <p className="text-lg font-mono font-semibold text-chart-2" data-testid="text-calories-burned">
              {burned}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Remaining</p>
            <p className="text-lg font-mono font-semibold text-primary" data-testid="text-calories-remaining">
              {remaining}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
