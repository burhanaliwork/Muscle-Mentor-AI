import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider } from "@/context/AppContext";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";

import { AppLayout } from "@/components/layout/AppLayout";
import LandingPage from "@/pages/LandingPage";
import OnboardingPage from "@/pages/OnboardingPage";
import DashboardPage from "@/pages/DashboardPage";

// Mock pages for remaining routes
const WorkoutPage = () => <div className="p-8 text-center text-primary">Workout Page (Coming Soon)</div>;
const ChatPage = () => <div className="p-8 text-center text-primary">Chat Page (Coming Soon)</div>;
const CheckInPage = () => <div className="p-8 text-center text-primary">Check-in Page (Coming Soon)</div>;

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/onboarding" component={OnboardingPage} />
      <Route path="/dashboard">
        <AppLayout><DashboardPage /></AppLayout>
      </Route>
      <Route path="/workout">
        <AppLayout><WorkoutPage /></AppLayout>
      </Route>
      <Route path="/chat">
        <AppLayout><ChatPage /></AppLayout>
      </Route>
      <Route path="/checkin">
        <AppLayout><CheckInPage /></AppLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
