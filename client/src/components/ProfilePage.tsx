import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Save } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    age: 28,
    gender: "male",
    height: 175,
    weight: 75.2,
    activityLevel: "moderate",
    fitnessGoal: "weight_loss"
  });

  const handleSave = () => {
    console.log('Save profile:', profile);
    setIsEditing(false);
  };

  const activityLevels = {
    sedentary: "Sedentary (little or no exercise)",
    light: "Lightly Active (1-3 days/week)",
    moderate: "Moderately Active (3-5 days/week)",
    very: "Very Active (6-7 days/week)",
    extra: "Extra Active (twice per day)"
  };

  const fitnessGoals = {
    weight_loss: "Weight Loss",
    maintenance: "Maintenance",
    muscle_gain: "Muscle Gain"
  };

  const calculateBMR = () => {
    if (profile.gender === 'male') {
      return Math.round(88.362 + (13.397 * profile.weight) + (4.799 * profile.height) - (5.677 * profile.age));
    } else {
      return Math.round(447.593 + (9.247 * profile.weight) + (3.098 * profile.height) - (4.330 * profile.age));
    }
  };

  const calculateTDEE = () => {
    const bmr = calculateBMR();
    const multipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      very: 1.725,
      extra: 1.9
    };
    return Math.round(bmr * multipliers[profile.activityLevel as keyof typeof multipliers]);
  };

  const getRecommendedCalories = () => {
    const tdee = calculateTDEE();
    if (profile.fitnessGoal === 'weight_loss') return tdee - 500;
    if (profile.fitnessGoal === 'muscle_gain') return tdee + 300;
    return tdee;
  };

  const getRecommendedMacros = () => {
    const calories = getRecommendedCalories();
    if (profile.fitnessGoal === 'weight_loss') {
      return {
        protein: Math.round((calories * 0.30) / 4),
        carbs: Math.round((calories * 0.40) / 4),
        fats: Math.round((calories * 0.30) / 9)
      };
    } else if (profile.fitnessGoal === 'muscle_gain') {
      return {
        protein: Math.round((calories * 0.30) / 4),
        carbs: Math.round((calories * 0.45) / 4),
        fats: Math.round((calories * 0.25) / 9)
      };
    }
    return {
      protein: Math.round((calories * 0.25) / 4),
      carbs: Math.round((calories * 0.45) / 4),
      fats: Math.round((calories * 0.30) / 9)
    };
  };

  const bmr = calculateBMR();
  const tdee = calculateTDEE();
  const recommendedCalories = getRecommendedCalories();
  const recommendedMacros = getRecommendedMacros();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold">Profile</h1>
          <p className="text-muted-foreground">Manage your personal information and fitness goals</p>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">{profile.name}</h2>
                <p className="text-sm text-muted-foreground">{profile.email}</p>
              </div>
            </div>
            <Button 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              data-testid="button-edit-profile"
            >
              {isEditing ? (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              ) : (
                'Edit Profile'
              )}
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                disabled={!isEditing}
                data-testid="input-name"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                disabled={!isEditing}
                data-testid="input-email"
              />
            </div>
            <div>
              <Label htmlFor="age">Age</Label>
              <Input 
                id="age" 
                type="number"
                value={profile.age}
                onChange={(e) => setProfile({...profile, age: parseInt(e.target.value)})}
                disabled={!isEditing}
                data-testid="input-age"
              />
            </div>
            <div>
              <Label htmlFor="gender">Gender</Label>
              <Select 
                value={profile.gender}
                onValueChange={(value) => setProfile({...profile, gender: value})}
                disabled={!isEditing}
              >
                <SelectTrigger id="gender" data-testid="select-gender">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="height">Height (cm)</Label>
              <Input 
                id="height" 
                type="number"
                value={profile.height}
                onChange={(e) => setProfile({...profile, height: parseInt(e.target.value)})}
                disabled={!isEditing}
                data-testid="input-height"
              />
            </div>
            <div>
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input 
                id="weight" 
                type="number"
                step="0.1"
                value={profile.weight}
                onChange={(e) => setProfile({...profile, weight: parseFloat(e.target.value)})}
                disabled={!isEditing}
                data-testid="input-weight"
              />
            </div>
            <div>
              <Label htmlFor="activity-level">Activity Level</Label>
              <Select 
                value={profile.activityLevel}
                onValueChange={(value) => setProfile({...profile, activityLevel: value})}
                disabled={!isEditing}
              >
                <SelectTrigger id="activity-level" data-testid="select-activity-level">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(activityLevels).map(([key, label]) => (
                    <SelectItem key={key} value={key}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="fitness-goal">Fitness Goal</Label>
              <Select 
                value={profile.fitnessGoal}
                onValueChange={(value) => setProfile({...profile, fitnessGoal: value})}
                disabled={!isEditing}
              >
                <SelectTrigger id="fitness-goal" data-testid="select-fitness-goal">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(fitnessGoals).map(([key, label]) => (
                    <SelectItem key={key} value={key}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6">Your Health Metrics</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-lg bg-primary/5 border border-primary/20">
              <p className="text-sm text-muted-foreground mb-2">Basal Metabolic Rate</p>
              <p className="text-3xl font-mono font-semibold text-primary mb-1" data-testid="text-bmr">{bmr}</p>
              <p className="text-xs text-muted-foreground">kcal/day at rest</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-chart-2/5 border border-chart-2/20">
              <p className="text-sm text-muted-foreground mb-2">Total Daily Energy</p>
              <p className="text-3xl font-mono font-semibold text-chart-2 mb-1" data-testid="text-tdee">{tdee}</p>
              <p className="text-xs text-muted-foreground">kcal/day with activity</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-chart-1/5 border border-chart-1/20">
              <p className="text-sm text-muted-foreground mb-2">BMI</p>
              <p className="text-3xl font-mono font-semibold text-chart-1 mb-1" data-testid="text-profile-bmi">
                {(profile.weight / ((profile.height / 100) ** 2)).toFixed(1)}
              </p>
              <Badge variant="secondary">Normal</Badge>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6">Personalized Recommendations</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Based on your profile and {fitnessGoals[profile.fitnessGoal as keyof typeof fitnessGoals]} goal
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 rounded-lg bg-muted/30 border border-border">
              <h4 className="font-semibold mb-4">Daily Calorie Target</h4>
              <p className="text-4xl font-mono font-semibold text-primary mb-2" data-testid="text-recommended-calories">
                {recommendedCalories}
              </p>
              <p className="text-sm text-muted-foreground">kcal per day</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 border border-border">
              <h4 className="font-semibold mb-4">Daily Macro Targets</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Protein</span>
                  <span className="font-mono font-semibold text-chart-2" data-testid="text-recommended-protein">
                    {recommendedMacros.protein}g
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Carbs</span>
                  <span className="font-mono font-semibold text-chart-3" data-testid="text-recommended-carbs">
                    {recommendedMacros.carbs}g
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Fats</span>
                  <span className="font-mono font-semibold text-chart-4" data-testid="text-recommended-fats">
                    {recommendedMacros.fats}g
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
