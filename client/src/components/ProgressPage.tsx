import { Card } from "@/components/ui/card";
import { TrendingDown, Scale, Target, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

export default function ProgressPage() {
  const weightData = [
    { date: "Jan 1", weight: 78.5 },
    { date: "Jan 8", weight: 77.8 },
    { date: "Jan 15", weight: 77.2 },
    { date: "Jan 22", weight: 76.5 },
    { date: "Jan 29", weight: 76.0 },
    { date: "Feb 5", weight: 75.5 },
    { date: "Feb 12", weight: 75.2 },
  ];

  const calorieBalanceData = [
    { day: "Mon", consumed: 2100, burned: 550, net: 1550 },
    { day: "Tue", consumed: 1900, burned: 420, net: 1480 },
    { day: "Wed", consumed: 2200, burned: 680, net: 1520 },
    { day: "Thu", consumed: 1850, burned: 380, net: 1470 },
    { day: "Fri", consumed: 2000, burned: 520, net: 1480 },
    { day: "Sat", consumed: 2300, burned: 720, net: 1580 },
    { day: "Sun", consumed: 1950, burned: 450, net: 1500 },
  ];

  const currentWeight = 75.2;
  const startWeight = 78.5;
  const targetWeight = 72.0;
  const weightLost = startWeight - currentWeight;
  const remainingWeight = currentWeight - targetWeight;
  const progressPercentage = ((weightLost / (startWeight - targetWeight)) * 100).toFixed(1);

  const calculateBMI = (weight: number, heightInMeters: number = 1.75) => {
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const bmi = calculateBMI(currentWeight);
  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { text: "Underweight", color: "text-chart-3" };
    if (bmi < 25) return { text: "Normal", color: "text-chart-1" };
    if (bmi < 30) return { text: "Overweight", color: "text-chart-3" };
    return { text: "Obese", color: "text-destructive" };
  };

  const bmiCategory = getBMICategory(parseFloat(bmi));

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold">Progress & Analytics</h1>
          <p className="text-muted-foreground">Track your fitness journey and visualize your achievements</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <Scale className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-medium text-muted-foreground">Current Weight</h3>
            </div>
            <p className="text-3xl font-mono font-semibold mb-1" data-testid="text-current-weight">{currentWeight} kg</p>
            <div className="flex items-center gap-1 text-sm text-chart-1">
              <TrendingDown className="w-4 h-4" />
              <span>{weightLost.toFixed(1)} kg lost</span>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-medium text-muted-foreground">Goal Progress</h3>
            </div>
            <p className="text-3xl font-mono font-semibold mb-1" data-testid="text-progress-percentage">{progressPercentage}%</p>
            <p className="text-sm text-muted-foreground">{remainingWeight.toFixed(1)} kg to goal</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-medium text-muted-foreground">BMI</h3>
            </div>
            <p className="text-3xl font-mono font-semibold mb-1" data-testid="text-bmi">{bmi}</p>
            <Badge variant="secondary" className={bmiCategory.color}>
              {bmiCategory.text}
            </Badge>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-medium text-muted-foreground">Avg Daily Deficit</h3>
            </div>
            <p className="text-3xl font-mono font-semibold mb-1" data-testid="text-avg-deficit">-350</p>
            <p className="text-sm text-muted-foreground">kcal per day</p>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-6">Weight Progress</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weightData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="date" 
                    stroke="hsl(var(--muted-foreground))"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    domain={[70, 80]}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px',
                      color: 'hsl(var(--foreground))'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="hsl(var(--chart-1))" 
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--chart-1))', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xs text-muted-foreground">Start</p>
                <p className="font-mono font-semibold">{startWeight} kg</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Current</p>
                <p className="font-mono font-semibold text-primary">{currentWeight} kg</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Goal</p>
                <p className="font-mono font-semibold">{targetWeight} kg</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-6">Weekly Calorie Balance</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={calorieBalanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="day" 
                    stroke="hsl(var(--muted-foreground))"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px',
                      color: 'hsl(var(--foreground))'
                    }}
                  />
                  <Bar dataKey="consumed" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="burned" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-chart-1" />
                <span className="text-sm text-muted-foreground">Consumed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-chart-2" />
                <span className="text-sm text-muted-foreground">Burned</span>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">BMI Calculator</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-4">
                Your BMI is calculated based on your height and weight. A BMI between 18.5 and 24.9 is considered healthy.
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                  <span className="text-sm">Underweight</span>
                  <span className="text-sm font-mono">&lt; 18.5</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-chart-1/10 border border-chart-1/20">
                  <span className="text-sm font-medium">Normal weight</span>
                  <span className="text-sm font-mono">18.5 - 24.9</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                  <span className="text-sm">Overweight</span>
                  <span className="text-sm font-mono">25 - 29.9</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                  <span className="text-sm">Obese</span>
                  <span className="text-sm font-mono">&ge; 30</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Your Current BMI</p>
                <p className="text-6xl font-mono font-bold text-primary mb-2">{bmi}</p>
                <Badge variant="secondary" className={`${bmiCategory.color} text-base px-4 py-1`}>
                  {bmiCategory.text}
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
