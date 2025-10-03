import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LandingPage from "@/components/LandingPage";
import Dashboard from "@/components/Dashboard";
import NutritionPage from "@/components/NutritionPage";
import ExercisePage from "@/components/ExercisePage";
import ProgressPage from "@/components/ProgressPage";
import ProfilePage from "@/components/ProfilePage";
import AuthPage from "@/components/AuthPage";
import AppLayout from "@/components/AppLayout";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/login">
        <AuthPage mode="login" />
      </Route>
      <Route path="/signup">
        <AuthPage mode="signup" />
      </Route>
      <Route path="/dashboard">
        <AppLayout>
          <Dashboard />
        </AppLayout>
      </Route>
      <Route path="/nutrition">
        <AppLayout>
          <NutritionPage />
        </AppLayout>
      </Route>
      <Route path="/exercise">
        <AppLayout>
          <ExercisePage />
        </AppLayout>
      </Route>
      <Route path="/progress">
        <AppLayout>
          <ProgressPage />
        </AppLayout>
      </Route>
      <Route path="/profile">
        <AppLayout>
          <ProfilePage />
        </AppLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
