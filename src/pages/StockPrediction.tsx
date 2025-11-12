import { useState } from "react";
import { ArrowLeft, TrendingUp, Calendar, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface PredictionData {
  date: string;
  actual?: number;
  predicted: number;
  confidence: {
    low: number;
    high: number;
  };
}

interface AnalysisResult {
  symbol: string;
  currentPrice: number;
  predictions: PredictionData[];
  trend: string;
  confidence: string;
  reasoning: string;
  recommendation: string;
}

const StockPrediction = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [timeframe, setTimeframe] = useState("30");
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const handlePredict = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Error",
        description: "Please enter a stock symbol",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("stock-prediction", {
        body: { 
          symbol: searchQuery.toUpperCase(),
          days: parseInt(timeframe)
        },
      });

      if (error) throw error;

      if (data.error) {
        toast({
          title: "Error",
          description: data.error,
          variant: "destructive",
        });
        return;
      }

      setAnalysis(data);
      toast({
        title: "Analysis Complete",
        description: `Generated predictions for ${searchQuery.toUpperCase()}`,
      });
    } catch (error) {
      console.error("Prediction error:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate predictions",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <div className="max-w-6xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl flex items-center gap-2">
                <TrendingUp className="h-8 w-8 text-primary" />
                AI Stock Prediction
              </CardTitle>
              <CardDescription>
                Advanced AI-powered stock price predictions using historical data analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <Input
                  placeholder="Enter stock symbol (e.g., AAPL, TCS.NS)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handlePredict()}
                  className="flex-1"
                />
                <Select value={timeframe} onValueChange={setTimeframe}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Timeframe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">7 Days</SelectItem>
                    <SelectItem value="14">14 Days</SelectItem>
                    <SelectItem value="30">30 Days</SelectItem>
                    <SelectItem value="60">60 Days</SelectItem>
                    <SelectItem value="90">90 Days</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  onClick={handlePredict}
                  disabled={isLoading}
                  className="md:w-auto"
                >
                  {isLoading ? "Analyzing..." : "Predict"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {analysis && (
            <>
              <div className="grid md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-primary" />
                      Current Price
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${analysis.currentPrice.toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground mt-1">{analysis.symbol}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-primary" />
                      Trend
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold capitalize">{analysis.trend}</div>
                    <p className="text-xs text-muted-foreground mt-1">Predicted Direction</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      Confidence
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold capitalize">{analysis.confidence}</div>
                    <p className="text-xs text-muted-foreground mt-1">Model Confidence</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Price Prediction Chart</CardTitle>
                  <CardDescription>
                    Predicted prices with confidence intervals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={analysis.predictions}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="date" 
                        tick={{ fontSize: 12 }}
                      />
                      <YAxis 
                        tick={{ fontSize: 12 }}
                        domain={['auto', 'auto']}
                      />
                      <Tooltip />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="confidence.high" 
                        stroke="#82ca9d" 
                        strokeDasharray="5 5"
                        name="High Confidence"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="predicted" 
                        stroke="#8884d8" 
                        strokeWidth={2}
                        name="Predicted Price"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="confidence.low" 
                        stroke="#ffc658" 
                        strokeDasharray="5 5"
                        name="Low Confidence"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Reasoning</h4>
                    <p className="text-muted-foreground">{analysis.reasoning}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Recommendation</h4>
                    <p className="text-muted-foreground">{analysis.recommendation}</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong>Disclaimer:</strong> These predictions are generated by AI and should not be considered financial advice. 
                      Always do your own research and consult with a financial advisor before making investment decisions.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StockPrediction;
