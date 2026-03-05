import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { AppProvider } from "@/lib/store";
import AppLayout from "@/components/layout/AppLayout";
import AppOpenAd from "@/components/layout/AppOpenAd";
import DailyReminder from "@/components/layout/DailyReminder";
import Dashboard from "@/pages/dashboard";
import ThisThatPuzzle from "@/pages/puzzle-this-that";
import ChronologyPuzzle from "@/pages/puzzle-chronology";
import Vocabulary from "@/pages/vocabulary";
import Profile from "@/pages/profile";

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Dashboard}/>
        <Route path="/puzzle/this-that" component={ThisThatPuzzle}/>
        <Route path="/puzzle/chronology" component={ChronologyPuzzle}/>
        <Route path="/vocab" component={Vocabulary}/>
        <Route path="/profile" component={Profile}/>
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <TooltipProvider>
          <AppOpenAd />
          <DailyReminder />
          <Toaster />
          <Router />
        </TooltipProvider>
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;