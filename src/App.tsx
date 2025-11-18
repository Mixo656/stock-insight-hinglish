import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CragAnalysis from "./pages/CragAnalysis";
import SnowflakeAnalysis from "./pages/SnowflakeAnalysis";
import AnnualReportAI from "./pages/AnnualReportAI";
import PortfolioTracker from "./pages/PortfolioTracker";
import AdvancedScreener from "./pages/AdvancedScreener";
import SmartAlerts from "./pages/SmartAlerts";
import StockPrediction from "./pages/StockPrediction";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import StockSearch from "./pages/StockSearch";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/crag-analysis" element={<CragAnalysis />} />
          <Route path="/snowflake-analysis" element={<SnowflakeAnalysis />} />
          <Route path="/annual-report-ai" element={<AnnualReportAI />} />
          <Route path="/portfolio-tracker" element={<PortfolioTracker />} />
          <Route path="/advanced-screener" element={<AdvancedScreener />} />
          <Route path="/smart-alerts" element={<SmartAlerts />} />
          <Route path="/stock-prediction" element={<StockPrediction />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/stock-search" element={<StockSearch />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
