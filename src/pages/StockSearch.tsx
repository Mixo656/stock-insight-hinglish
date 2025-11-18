import { useState, useEffect } from "react";
import { Search, TrendingUp, TrendingDown, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DashboardHeader from "@/components/DashboardHeader";
import { useToast } from "@/hooks/use-toast";

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: string;
  exchange: string;
}

const StockSearch = () => {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("IN");
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (query.trim().length >= 2) {
        searchStocks();
      } else {
        setStocks([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [query, region]);

  const searchStocks = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("yahoo-finance", {
        body: { query, region },
      });

      if (error) throw error;

      setStocks(data.stocks || []);
    } catch (error) {
      console.error("Error searching stocks:", error);
      toast({
        title: "Search Failed",
        description: "Unable to search stocks. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <DashboardHeader />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <Link to="/dashboard">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="max-w-4xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Stock Search</h1>
            <p className="text-muted-foreground">
              Search for stocks across NSE/BSE and global markets
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search stocks by name or symbol..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Select market" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="IN">India (NSE/BSE)</SelectItem>
                <SelectItem value="US">United States</SelectItem>
                <SelectItem value="GB">United Kingdom</SelectItem>
                <SelectItem value="JP">Japan</SelectItem>
                <SelectItem value="HK">Hong Kong</SelectItem>
                <SelectItem value="CA">Canada</SelectItem>
                <SelectItem value="DE">Germany</SelectItem>
                <SelectItem value="ALL">All Markets</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
              <p className="mt-4 text-muted-foreground">Searching stocks...</p>
            </div>
          )}

          {!loading && stocks.length === 0 && query.trim().length >= 2 && (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">
                  No stocks found. Try a different search term.
                </p>
              </CardContent>
            </Card>
          )}

          {!loading && stocks.length === 0 && query.trim().length < 2 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Start typing to search for stocks
                </p>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {stocks.map((stock) => (
              <Card
                key={stock.symbol}
                className="hover:bg-accent/50 transition-colors cursor-pointer"
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg truncate">
                          {stock.symbol}
                        </h3>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                          {stock.exchange}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate mb-2">
                        {stock.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Market Cap: {stock.marketCap}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold mb-1">
                        {region === "IN" ? "₹" : "$"}
                        {stock.price.toFixed(2)}
                      </p>
                      <div
                        className={`flex items-center justify-end gap-1 ${
                          stock.change >= 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {stock.change >= 0 ? (
                          <TrendingUp className="h-4 w-4" />
                        ) : (
                          <TrendingDown className="h-4 w-4" />
                        )}
                        <span className="text-sm font-medium">
                          {stock.change >= 0 ? "+" : ""}
                          {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default StockSearch;
