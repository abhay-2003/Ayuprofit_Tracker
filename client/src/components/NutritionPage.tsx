import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import MacroProgress from "./MacroProgress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function NutritionPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const mockMacros = {
    protein: { current: 85, target: 150 },
    carbs: { current: 180, target: 250 },
    fats: { current: 45, target: 70 }
  };

  const mockFoodsByMeal = {
    breakfast: [
      { id: 1, name: "Oatmeal", quantity: "1 cup", protein: 6, carbs: 27, fats: 3, calories: 150 },
      { id: 2, name: "Banana", quantity: "1 medium", protein: 1, carbs: 27, fats: 0, calories: 105 },
      { id: 3, name: "Almond Butter", quantity: "2 tbsp", protein: 7, carbs: 6, fats: 18, calories: 196 }
    ],
    lunch: [
      { id: 4, name: "Grilled Chicken Breast", quantity: "150g", protein: 47, carbs: 0, fats: 3, calories: 247 },
      { id: 5, name: "Brown Rice", quantity: "1 cup", protein: 5, carbs: 45, fats: 2, calories: 216 },
      { id: 6, name: "Mixed Vegetables", quantity: "1 cup", protein: 3, carbs: 12, fats: 0, calories: 60 }
    ],
    dinner: [
      { id: 7, name: "Salmon Fillet", quantity: "200g", protein: 40, carbs: 0, fats: 24, calories: 412 },
      { id: 8, name: "Sweet Potato", quantity: "1 medium", protein: 2, carbs: 24, fats: 0, calories: 103 },
      { id: 9, name: "Broccoli", quantity: "1 cup", protein: 3, carbs: 6, fats: 0, calories: 31 }
    ],
    snacks: [
      { id: 10, name: "Greek Yogurt", quantity: "1 cup", protein: 20, carbs: 9, fats: 5, calories: 150 },
      { id: 11, name: "Apple", quantity: "1 medium", protein: 0, carbs: 25, fats: 0, calories: 95 }
    ]
  };

  const handleDeleteFood = (id: number) => {
    console.log('Delete food:', id);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold">Nutrition Tracking</h1>
          <p className="text-muted-foreground">Log your meals and track your daily macros</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search for food..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    data-testid="input-food-search"
                  />
                </div>
                <Button 
                  onClick={() => {
                    console.log('Add food manually clicked');
                    setShowAddForm(!showAddForm);
                  }}
                  data-testid="button-add-food-manual"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Food
                </Button>
              </div>

              {showAddForm && (
                <Card className="p-4 mb-6 border-primary bg-primary/5">
                  <h4 className="font-semibold mb-4">Add Food Manually</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <Label htmlFor="food-name">Food Name</Label>
                      <Input id="food-name" placeholder="e.g., Chicken Breast" data-testid="input-food-name" />
                    </div>
                    <div>
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input id="quantity" placeholder="e.g., 150g" data-testid="input-quantity" />
                    </div>
                    <div>
                      <Label htmlFor="meal-type">Meal Type</Label>
                      <Select>
                        <SelectTrigger id="meal-type" data-testid="select-meal-type">
                          <SelectValue placeholder="Select meal" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="breakfast">Breakfast</SelectItem>
                          <SelectItem value="lunch">Lunch</SelectItem>
                          <SelectItem value="dinner">Dinner</SelectItem>
                          <SelectItem value="snacks">Snacks</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-2 flex gap-2">
                      <Button size="sm" data-testid="button-save-food">Save</Button>
                      <Button size="sm" variant="outline" onClick={() => setShowAddForm(false)} data-testid="button-cancel-food">Cancel</Button>
                    </div>
                  </div>
                </Card>
              )}

              <Tabs defaultValue="breakfast">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="breakfast" data-testid="tab-breakfast">Breakfast</TabsTrigger>
                  <TabsTrigger value="lunch" data-testid="tab-lunch">Lunch</TabsTrigger>
                  <TabsTrigger value="dinner" data-testid="tab-dinner">Dinner</TabsTrigger>
                  <TabsTrigger value="snacks" data-testid="tab-snacks">Snacks</TabsTrigger>
                </TabsList>

                {Object.entries(mockFoodsByMeal).map(([meal, foods]) => (
                  <TabsContent key={meal} value={meal} className="space-y-3 mt-6">
                    {foods.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No foods logged for {meal} yet</p>
                    ) : (
                      foods.map((food) => (
                        <Card key={food.id} className="p-4 hover-elevate" data-testid={`food-item-${food.id}`}>
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold">{food.name}</h4>
                                <Badge variant="outline" className="text-xs">{food.quantity}</Badge>
                              </div>
                              <div className="grid grid-cols-4 gap-4 text-sm">
                                <div>
                                  <p className="text-muted-foreground text-xs">Calories</p>
                                  <p className="font-mono font-semibold">{food.calories}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground text-xs">Protein</p>
                                  <p className="font-mono font-semibold text-chart-2">{food.protein}g</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground text-xs">Carbs</p>
                                  <p className="font-mono font-semibold text-chart-3">{food.carbs}g</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground text-xs">Fats</p>
                                  <p className="font-mono font-semibold text-chart-4">{food.fats}g</p>
                                </div>
                              </div>
                            </div>
                            <Button 
                              size="icon" 
                              variant="ghost"
                              onClick={() => handleDeleteFood(food.id)}
                              data-testid={`button-delete-food-${food.id}`}
                            >
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </Card>
                      ))
                    )}
                  </TabsContent>
                ))}
              </Tabs>
            </Card>
          </div>

          <div className="space-y-6">
            <MacroProgress data={mockMacros} />
            
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Daily Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Calories</span>
                  <span className="font-mono font-semibold text-lg" data-testid="text-total-calories">1,850</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Protein</span>
                  <span className="font-mono font-semibold" data-testid="text-total-protein">85g</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Carbs</span>
                  <span className="font-mono font-semibold" data-testid="text-total-carbs">180g</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Fats</span>
                  <span className="font-mono font-semibold" data-testid="text-total-fats">45g</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
