import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ExercisePage() {
  const [showAddForm, setShowAddForm] = useState(false);

  const mockExercises = [
    { 
      id: 1, 
      name: "Running", 
      duration: 30, 
      intensity: "Moderate", 
      caloriesBurned: 280,
      time: "6:30 AM"
    },
    { 
      id: 2, 
      name: "Weight Training", 
      duration: 45, 
      intensity: "High", 
      caloriesBurned: 320,
      time: "5:00 PM"
    },
    { 
      id: 3, 
      name: "Cycling", 
      duration: 40, 
      intensity: "Moderate", 
      caloriesBurned: 240,
      time: "7:00 AM"
    }
  ];

  const activityTypes = [
    "Running", "Walking", "Cycling", "Swimming", "Weight Training",
    "Yoga", "Pilates", "HIIT", "CrossFit", "Boxing", "Dancing", "Basketball", "Football"
  ];

  const totalCaloriesBurned = mockExercises.reduce((sum, ex) => sum + ex.caloriesBurned, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold">Exercise Tracking</h1>
          <p className="text-muted-foreground">Log your workouts and track calories burned</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Today's Activities</h3>
                <Button 
                  onClick={() => {
                    console.log('Add exercise clicked');
                    setShowAddForm(!showAddForm);
                  }}
                  data-testid="button-add-exercise"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Log Exercise
                </Button>
              </div>

              {showAddForm && (
                <Card className="p-4 mb-6 border-primary bg-primary/5">
                  <h4 className="font-semibold mb-4">Log New Exercise</h4>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="activity-type">Activity Type</Label>
                      <Select>
                        <SelectTrigger id="activity-type" data-testid="select-activity-type">
                          <SelectValue placeholder="Select activity" />
                        </SelectTrigger>
                        <SelectContent>
                          {activityTypes.map((activity) => (
                            <SelectItem key={activity} value={activity.toLowerCase()}>
                              {activity}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="duration">Duration (minutes)</Label>
                        <Input 
                          id="duration" 
                          type="number" 
                          placeholder="30" 
                          data-testid="input-duration"
                        />
                      </div>
                      <div>
                        <Label htmlFor="intensity">Intensity</Label>
                        <Select>
                          <SelectTrigger id="intensity" data-testid="select-intensity">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="moderate">Moderate</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" data-testid="button-save-exercise">Save Exercise</Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => setShowAddForm(false)}
                        data-testid="button-cancel-exercise"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </Card>
              )}

              <div className="space-y-3">
                {mockExercises.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No exercises logged today</p>
                ) : (
                  mockExercises.map((exercise) => (
                    <Card key={exercise.id} className="p-4 hover-elevate" data-testid={`exercise-item-${exercise.id}`}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold">{exercise.name}</h4>
                            <Badge 
                              variant={exercise.intensity === 'High' ? 'default' : 'secondary'}
                              className="text-xs"
                            >
                              {exercise.intensity}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                            <span>{exercise.time}</span>
                            <span>•</span>
                            <span>{exercise.duration} minutes</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4 text-chart-2" />
                            <span className="font-mono font-semibold text-chart-2">
                              {exercise.caloriesBurned} kcal burned
                            </span>
                          </div>
                        </div>
                        <Button 
                          size="icon" 
                          variant="ghost"
                          onClick={() => console.log('Delete exercise:', exercise.id)}
                          data-testid={`button-delete-exercise-${exercise.id}`}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Today's Summary</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Calories Burned</p>
                  <p className="text-4xl font-mono font-semibold text-chart-2" data-testid="text-total-burned">
                    {totalCaloriesBurned}
                  </p>
                  <p className="text-sm text-muted-foreground">kcal</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-1">Total Duration</p>
                  <p className="text-2xl font-mono font-semibold" data-testid="text-total-duration">
                    {mockExercises.reduce((sum, ex) => sum + ex.duration, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">minutes</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-1">Activities Logged</p>
                  <p className="text-2xl font-mono font-semibold" data-testid="text-activity-count">
                    {mockExercises.length}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Add</h3>
              <div className="space-y-2">
                {["Running", "Walking", "Cycling", "Weight Training"].map((activity) => (
                  <Button
                    key={activity}
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => console.log('Quick add:', activity)}
                    data-testid={`button-quick-add-${activity.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    {activity}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
