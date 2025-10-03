import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Utensils, Activity as ActivityIcon } from "lucide-react";
import MetricCard from "./MetricCard";
import MacroProgress from "./MacroProgress";
import CalorieProgress from "./CalorieProgress";
import { Flame, Activity, Target, Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const [showAddMeal, setShowAddMeal] = useState(false);
  const [showAddExercise, setShowAddExercise] = useState(false);

  const mockMacros = {
    protein: { current: 85, target: 150 },
    carbs: { current: 180, target: 250 },
    fats: { current: 45, target: 70 }
  };

  const mockMeals = [
    { id: 1, name: "Oatmeal with Berries", type: "Breakfast", calories: 350, time: "8:30 AM" },
    { id: 2, name: "Grilled Chicken Salad", type: "Lunch", calories: 450, time: "12:45 PM" },
    { id: 3, name: "Protein Shake", type: "Snack", calories: 200, time: "3:00 PM" },
    { id: 4, name: "Salmon with Rice", type: "Dinner", calories: 650, time: "7:15 PM" }
  ];

  const mockExercises = [
    { id: 1, name: "Morning Run", duration: "30 min", calories: 280, time: "6:30 AM" },
    { id: 2, name: "Weight Training", duration: "45 min", calories: 320, time: "5:00 PM" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Track your daily nutrition and fitness progress</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Calories Consumed"
            value={1850}
            unit="kcal"
            icon={Flame}
            trend={{ value: 5, label: "vs. yesterday" }}
          />
          <MetricCard
            title="Calories Burned"
            value={600}
            unit="kcal"
            icon={Activity}
            trend={{ value: 12, label: "vs. yesterday" }}
          />
          <MetricCard
            title="Net Balance"
            value={1250}
            unit="kcal"
            icon={Target}
          />
          <MetricCard
            title="Current Weight"
            value={75.2}
            unit="kg"
            icon={Scale}
            trend={{ value: -1, label: "vs. last week" }}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <CalorieProgress
            consumed={1850}
            burned={600}
            goal={2000}
          />
          <MacroProgress data={mockMacros} />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Utensils className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Today's Meals</h3>
              </div>
              <Button 
                size="sm" 
                onClick={() => {
                  console.log('Add meal clicked');
                  setShowAddMeal(!showAddMeal);
                }}
                data-testid="button-add-meal"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Meal
              </Button>
            </div>
            {showAddMeal && (
              <div className="mb-4 p-4 border border-primary rounded-lg bg-primary/5">
                <p className="text-sm text-muted-foreground">Add meal form would appear here</p>
              </div>
            )}
            <div className="space-y-3">
              {mockMeals.map((meal) => (
                <div 
                  key={meal.id} 
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover-elevate"
                  data-testid={`meal-item-${meal.id}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{meal.name}</span>
                      <Badge variant="secondary" className="text-xs">{meal.type}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{meal.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-semibold text-primary">{meal.calories}</p>
                    <p className="text-xs text-muted-foreground">kcal</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <ActivityIcon className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Today's Exercises</h3>
              </div>
              <Button 
                size="sm" 
                onClick={() => {
                  console.log('Add exercise clicked');
                  setShowAddExercise(!showAddExercise);
                }}
                data-testid="button-add-exercise"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Exercise
              </Button>
            </div>
            {showAddExercise && (
              <div className="mb-4 p-4 border border-primary rounded-lg bg-primary/5">
                <p className="text-sm text-muted-foreground">Add exercise form would appear here</p>
              </div>
            )}
            <div className="space-y-3">
              {mockExercises.map((exercise) => (
                <div 
                  key={exercise.id} 
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover-elevate"
                  data-testid={`exercise-item-${exercise.id}`}
                >
                  <div className="flex-1">
                    <p className="font-medium mb-1">{exercise.name}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-muted-foreground">{exercise.time}</p>
                      <span className="text-xs text-muted-foreground">•</span>
                      <p className="text-xs text-muted-foreground">{exercise.duration}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-semibold text-chart-2">{exercise.calories}</p>
                    <p className="text-xs text-muted-foreground">kcal</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Tips</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <p className="text-sm font-medium mb-1">Stay Hydrated</p>
              <p className="text-xs text-muted-foreground">Drink 8 glasses of water daily</p>
            </div>
            <div className="p-4 rounded-lg bg-chart-2/5 border border-chart-2/20">
              <p className="text-sm font-medium mb-1">Protein Power</p>
              <p className="text-xs text-muted-foreground">You're 65g away from your protein goal</p>
            </div>
            <div className="p-4 rounded-lg bg-chart-3/5 border border-chart-3/20">
              <p className="text-sm font-medium mb-1">Keep Moving</p>
              <p className="text-xs text-muted-foreground">Great job on your workout today!</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
