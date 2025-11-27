import { ArrowLeft, Search, TrendingUp, Shield, IndianRupee, Activity, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer } from "recharts";

const SnowflakeAnalysis = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStock, setSelectedStock] = useState("RELIANCE");

  // Sample data - in production, this would come from API
  const snowflakeData = [
    {
      metric: "Value",
      stock: 85,
      nifty: 70,
      fullMark: 100,
    },
    {
      metric: "Growth",
      stock: 78,
      nifty: 65,
      fullMark: 100,
    },
    {
      metric: "Quality",
      stock: 92,
      nifty: 75,
      fullMark: 100,
    },
    {
      metric: "Safety",
      stock: 88,
      nifty: 80,
      fullMark: 100,
    },
    {
      metric: "Income",
      stock: 75,
      nifty: 68,
      fullMark: 100,
    },
  ];

  const metricDetails = [
    {
      name: "Value",
      score: 85,
      icon: IndianRupee,
      description: "P/E ratio, P/B ratio, Dividend Yield",
      color: "text-blue-500",
    },
    {
      name: "Growth",
      score: 78,
      icon: TrendingUp,
      description: "Revenue growth, Earnings growth, ROE trend",
      color: "text-green-500",
    },
    {
      name: "Quality",
      score: 92,
      icon: Target,
      description: "ROE, ROCE, Profit margins",
      color: "text-purple-500",
    },
    {
      name: "Safety",
      score: 88,
      icon: Shield,
      description: "Debt-to-Equity, Interest coverage",
      color: "text-orange-500",
    },
    {
      name: "Income",
      score: 75,
      icon: Activity,
      description: "Dividend yield, Payout ratio, Consistency",
      color: "text-pink-500",
    },
  ];

  const overallScore = Math.round(
    metricDetails.reduce((acc, m) => acc + m.score, 0) / metricDetails.length
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Link to="/dashboard">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="space-y-6">
          {/* Header with Search */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold">Visual Snowflake Analysis</h1>
              <p className="text-muted-foreground mt-1">
                5-petal analysis comparing {selectedStock} vs Nifty 50 benchmark
              </p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search stocks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Overall Score Card */}
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Overall Snowflake Score</h3>
                  <div className="flex items-baseline gap-3">
                    <span className="text-5xl font-bold text-primary">{overallScore}</span>
                    <span className="text-2xl text-muted-foreground">/ 100</span>
                  </div>
                  <Badge className="mt-3" variant="secondary">
                    Outperforming Nifty 50
                  </Badge>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">vs Nifty 50</p>
                  <p className="text-3xl font-bold text-green-500">+{overallScore - 72}</p>
                  <p className="text-xs text-muted-foreground">points ahead</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Radar Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Snowflake Comparison Chart</CardTitle>
              <CardDescription>
                Visual comparison of {selectedStock} metrics against Nifty 50 benchmark
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={snowflakeData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis 
                    dataKey="metric" 
                    tick={{ fill: 'hsl(var(--foreground))' }}
                  />
                  <PolarRadiusAxis 
                    angle={90} 
                    domain={[0, 100]}
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Radar
                    name={selectedStock}
                    dataKey="stock"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.6}
                  />
                  <Radar
                    name="Nifty 50"
                    dataKey="nifty"
                    stroke="hsl(var(--muted-foreground))"
                    fill="hsl(var(--muted-foreground))"
                    fillOpacity={0.3}
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Metric Details */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {metricDetails.map((metric) => {
              const Icon = metric.icon;
              return (
                <Card key={metric.name} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className={`h-5 w-5 ${metric.color}`} />
                        <CardTitle className="text-lg">{metric.name}</CardTitle>
                      </div>
                      <Badge variant="outline" className="text-lg font-semibold">
                        {metric.score}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{metric.description}</p>
                    <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${metric.color.replace('text-', 'bg-')}`}
                        style={{ width: `${metric.score}%` }}
                      />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Key Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Key Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 mt-2" />
                  <p className="text-sm">
                    <span className="font-semibold">Quality score of 92</span> indicates excellent management efficiency and profitability metrics
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 mt-2" />
                  <p className="text-sm">
                    <span className="font-semibold">Safety score of 88</span> shows strong balance sheet with manageable debt levels
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-2 w-2 rounded-full bg-yellow-500 mt-2" />
                  <p className="text-sm">
                    <span className="font-semibold">Income score of 75</span> suggests room for improvement in dividend consistency
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 mt-2" />
                  <p className="text-sm">
                    <span className="font-semibold">Outperforms Nifty 50</span> across all five metrics with an average lead of {overallScore - 72} points
                  </p>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SnowflakeAnalysis;
