import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import DataIngestion from "@/pages/DataIngestion";
import Products from "@/pages/Products";
import Calculator from "@/pages/Calculator";
import Forecast from "@/pages/Forecast";
import Buyers from "@/pages/Buyers";
import Assistant from "@/pages/Assistant";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/ingest" component={DataIngestion} />
      <Route path="/products" component={Products} />
      <Route path="/calculator" component={Calculator} />
      <Route path="/forecast" component={Forecast} />
      <Route path="/buyers" component={Buyers} />
      <Route path="/assistant" component={Assistant} />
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