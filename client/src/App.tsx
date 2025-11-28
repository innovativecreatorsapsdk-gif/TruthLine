import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import Home from "@/pages/Home";
import FactCheckPage from "@/pages/FactCheckPage";
import Trending from "@/pages/Trending";
import Sources from "@/pages/Sources";
import About from "@/pages/About";
import ScreenshotChecker from "@/pages/ScreenshotChecker";
import DeepFakeScanner from "@/pages/DeepFakeScanner";
import FactCheckDetail from "@/pages/FactCheckDetail";
import NotFound from "@/pages/not-found";
import { GlobalAnimatedBackground } from "@/components/GlobalAnimatedBackground";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/verify" component={FactCheckPage} />
      <Route path="/trending" component={Trending} />
      <Route path="/fact-check/:id" component={FactCheckDetail} />
      <Route path="/sources" component={Sources} />
      <Route path="/about" component={About} />
      <Route path="/screenshot" component={ScreenshotChecker} />
      <Route path="/deepfake" component={DeepFakeScanner} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <GlobalAnimatedBackground />
        <Navigation />
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
