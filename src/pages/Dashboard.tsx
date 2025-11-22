import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import DashboardHeader from "@/components/DashboardHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, BarChart3, Bell, FileText, Search, ArrowUpRight, ArrowDownRight, Clock, ChevronRight } from "lucide-react";
import type { User } from "@supabase/supabase-js";

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
      setLoading(false);
    });

    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (!session) {
          navigate("/auth");
        } else {
          setUser(session.user);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      <main className="container mx-auto px-4 py-8 pt-24">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome to Your Dashboard</h1>
          <p className="text-muted-foreground">
            Logged in as: {user?.email}
          </p>
        </div>

        <div className="mb-8">
          <Link to="/stock-search">
            <Button size="lg" className="w-full sm:w-auto">
              <Search className="mr-2 h-5 w-5" />
              Search Stocks
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹0</div>
              <div className="flex items-center text-xs text-success mt-1">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                <span>0.0% today</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Add holdings to track</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Watchlist Stocks</CardTitle>
              <div className="h-8 w-8 rounded-full bg-secondary/10 flex items-center justify-center">
                <BarChart3 className="h-4 w-4 text-secondary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground mt-3">Create your first watchlist</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <div className="h-8 w-8 rounded-full bg-warning/10 flex items-center justify-center">
                <Bell className="h-4 w-4 text-warning" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground mt-3">Set price or event alerts</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Reports Analyzed</CardTitle>
              <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center">
                <FileText className="h-4 w-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground mt-3">Upload annual reports</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Watchlist Activity</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/stock-search">
                    View All <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <CardDescription>Top performing stocks in your watchlists</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-center py-12 text-muted-foreground">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 mx-auto mb-3 opacity-20" />
                    <p className="text-sm">No watchlist stocks yet</p>
                    <Button variant="link" className="mt-2" asChild>
                      <Link to="/stock-search">Search for stocks</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Alerts</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/smart-alerts">
                    View All <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <CardDescription>Latest price and event notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-center py-12 text-muted-foreground">
                  <div className="text-center">
                    <Bell className="h-12 w-12 mx-auto mb-3 opacity-20" />
                    <p className="text-sm">No active alerts</p>
                    <Button variant="link" className="mt-2" asChild>
                      <Link to="/smart-alerts">Set up alerts</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with StockInsight Pro features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2" asChild>
                <Link to="/portfolio-tracker">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <div className="text-left">
                    <div className="font-semibold">Portfolio Tracker</div>
                    <div className="text-xs text-muted-foreground">Sync with Zerodha/Groww</div>
                  </div>
                </Link>
              </Button>

              <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2" asChild>
                <Link to="/crag-analysis">
                  <BarChart3 className="h-5 w-5 text-secondary" />
                  <div className="text-left">
                    <div className="font-semibold">CRAG Analysis</div>
                    <div className="text-xs text-muted-foreground">Growth metrics & forecasts</div>
                  </div>
                </Link>
              </Button>

              <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2" asChild>
                <Link to="/annual-report-ai">
                  <FileText className="h-5 w-5 text-accent" />
                  <div className="text-left">
                    <div className="font-semibold">Annual Report AI</div>
                    <div className="text-xs text-muted-foreground">AI-powered summaries</div>
                  </div>
                </Link>
              </Button>

              <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2" asChild>
                <Link to="/snowflake-analysis">
                  <TrendingUp className="h-5 w-5 text-info" />
                  <div className="text-left">
                    <div className="font-semibold">Snowflake Analysis</div>
                    <div className="text-xs text-muted-foreground">Visual 5-petal metrics</div>
                  </div>
                </Link>
              </Button>

              <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2" asChild>
                <Link to="/advanced-screener">
                  <Search className="h-5 w-5 text-warning" />
                  <div className="text-left">
                    <div className="font-semibold">Advanced Screener</div>
                    <div className="text-xs text-muted-foreground">100+ filters</div>
                  </div>
                </Link>
              </Button>

              <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2" asChild>
                <Link to="/smart-alerts">
                  <Bell className="h-5 w-5 text-destructive" />
                  <div className="text-left">
                    <div className="font-semibold">Smart Alerts</div>
                    <div className="text-xs text-muted-foreground">Price & event notifications</div>
                  </div>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
