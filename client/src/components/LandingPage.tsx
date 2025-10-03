import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Scale, Utensils, TrendingUp, Activity, Calculator, Target } from "lucide-react";
import heroImage from "@assets/generated_images/Fitness_nutrition_hero_image_fdf52fce.png";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Activity className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">Ayuprofit</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" data-testid="button-login">Log In</Button>
              </Link>
              <Link href="/signup">
                <Button data-testid="button-signup">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Fitness and nutrition" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Track Your Nutrition.<br />Achieve Your Goals.
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Monitor your meals, log workouts, and get personalized recommendations to reach your fitness goals faster.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8" data-testid="button-hero-cta">
                Get Started Free
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20" data-testid="button-learn-more">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4">Everything You Need to Succeed</h2>
          <p className="text-xl text-muted-foreground text-center mb-16">Powerful features to help you reach your fitness goals</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-8 hover-elevate">
              <Utensils className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Nutrition Tracking</h3>
              <p className="text-muted-foreground">
                Log your meals and automatically get detailed macro breakdowns with our nutrition database integration.
              </p>
            </Card>

            <Card className="p-8 hover-elevate">
              <Activity className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Exercise Logging</h3>
              <p className="text-muted-foreground">
                Track your workouts with automatic calorie burn calculations based on your profile and activity.
              </p>
            </Card>

            <Card className="p-8 hover-elevate">
              <TrendingUp className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Progress Analytics</h3>
              <p className="text-muted-foreground">
                Visualize your journey with detailed charts and trends showing your progress over time.
              </p>
            </Card>

            <Card className="p-8 hover-elevate">
              <Calculator className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-semibold mb-3">BMI Calculator</h3>
              <p className="text-muted-foreground">
                Monitor your BMI and get health insights based on your height and weight measurements.
              </p>
            </Card>

            <Card className="p-8 hover-elevate">
              <Target className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Personalized Goals</h3>
              <p className="text-muted-foreground">
                Get customized daily calorie and macro recommendations based on your fitness objectives.
              </p>
            </Card>

            <Card className="p-8 hover-elevate">
              <Scale className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Weight Tracking</h3>
              <p className="text-muted-foreground">
                Log your weight regularly and see your progress toward your target weight with visual trends.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
              <h3 className="text-xl font-semibold mb-3">Create Your Profile</h3>
              <p className="text-muted-foreground">
                Set up your account with your basic information and fitness goals to get personalized recommendations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
              <h3 className="text-xl font-semibold mb-3">Log Your Activity</h3>
              <p className="text-muted-foreground">
                Track your meals and exercises daily. Our system automatically calculates your nutrition and calorie burn.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
              <h3 className="text-xl font-semibold mb-3">Monitor Progress</h3>
              <p className="text-muted-foreground">
                Watch your progress with detailed analytics and adjust your plan as you move toward your goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Fitness?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of users tracking their nutrition and achieving their fitness goals.
          </p>
          <Link href="/signup">
            <Button size="lg" className="text-lg px-8" data-testid="button-footer-cta">
              Start Your Journey Today
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-border py-12 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Activity className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold">Ayuprofit</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Ayuprofit. Track nutrition, achieve goals.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
