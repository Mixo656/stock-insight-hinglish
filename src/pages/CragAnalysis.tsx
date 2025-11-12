import { useState } from "react";
import { Search, TrendingUp, Loader2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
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

const CragAnalysis = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [region, setRegion] = useState<string>("ALL");
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const { toast } = useToast();

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Search Required",
        description: "Please enter a stock symbol or name to search",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      console.log("[CRAG] Invoking yahoo-finance with query:", searchQuery, "region:", region);
      const { data, error } = await supabase.functions.invoke("yahoo-finance", {
        body: { query: searchQuery, region },
      });
      console.log("[CRAG] yahoo-finance response:", { error, data });

      if (error) throw error;

      if (data?.stocks && data.stocks.length > 0) {
        setStocks(data.stocks);
        toast({
          title: "Search Complete",
          description: `Found ${data.stocks.length} stock(s)`,
        });
      } else {
        setStocks([]);
        toast({
          title: "No Results",
          description: "No stocks found matching your search",
        });
      }
    } catch (error) {
      console.error("[CRAG] Search error:", error);
      toast({
        title: "Search Failed",
        description: error instanceof Error ? error.message : "Failed to search stocks. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleStockSelect = (stock: Stock) => {
    setSelectedStock(stock);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <TrendingUp className="w-5 h-5" />
              <span className="font-semibold">CRAG Analysis AI</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">
              AI-Powered Stock Analysis
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Search and analyze stocks in real-time with advanced CRAG (Contextual Retrieval Augmented Generation) technology
            </p>
          </div>

          {/* Search Section */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Search Stocks</CardTitle>
              <CardDescription>
                Enter a stock symbol (e.g., AAPL, GOOGL) or company name
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-2">
                <Select value={region} onValueChange={setRegion}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Market" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Markets</SelectItem>
                    <SelectItem value="US">United States</SelectItem>
                    <SelectItem value="IN">India</SelectItem>
                    <SelectItem value="JP">Japan</SelectItem>
                    <SelectItem value="HK">Hong Kong</SelectItem>
                    <SelectItem value="GB">United Kingdom</SelectItem>
                    <SelectItem value="CA">Canada</SelectItem>
                    <SelectItem value="DE">Germany</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Search stocks... (e.g., AAPL, TCS, 9984.T)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="flex-1"
                />
                <Button type="button" onClick={handleSearch} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Search
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          {stocks.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Search Results</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {stocks.map((stock) => (
                  <Card
                    key={stock.symbol}
                    className="cursor-pointer transition-all hover:shadow-lg hover:border-primary"
                    onClick={() => handleStockSelect(stock)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl">{stock.symbol}</CardTitle>
                          <CardDescription className="text-sm mt-1">
                            {stock.name}
                          </CardDescription>
                        </div>
                        <div
                          className={`text-sm font-semibold px-2 py-1 rounded ${
                            stock.change >= 0
                              ? "bg-success/10 text-success"
                              : "bg-destructive/10 text-destructive"
                          }`}
                        >
                          {stock.change >= 0 ? "+" : ""}
                          {stock.changePercent.toFixed(2)}%
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground text-sm">Price</span>
                          <span className="font-bold text-lg">
                            ${stock.price.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground text-sm">Change</span>
                          <span
                            className={`font-semibold ${
                              stock.change >= 0 ? "text-success" : "text-destructive"
                            }`}
                          >
                            {stock.change >= 0 ? "+" : ""}${stock.change.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground text-sm">Market Cap</span>
                          <span className="font-semibold text-sm">
                            {stock.marketCap}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground text-sm">Exchange</span>
                          <span className="font-semibold text-sm">
                            {stock.exchange}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Selected Stock Detail */}
          {selectedStock && (
            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle className="text-2xl">
                  {selectedStock.symbol} - {selectedStock.name}
                </CardTitle>
                <CardDescription>Detailed Stock Information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="flex justify-between p-4 bg-muted rounded-lg">
                      <span className="font-semibold">Current Price</span>
                      <span className="text-2xl font-bold text-primary">
                        ${selectedStock.price.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between p-4 bg-muted rounded-lg">
                      <span className="font-semibold">Price Change</span>
                      <span
                        className={`text-xl font-bold ${
                          selectedStock.change >= 0 ? "text-success" : "text-destructive"
                        }`}
                      >
                        {selectedStock.change >= 0 ? "+" : ""}$
                        {selectedStock.change.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between p-4 bg-muted rounded-lg">
                      <span className="font-semibold">Percent Change</span>
                      <span
                        className={`text-xl font-bold ${
                          selectedStock.changePercent >= 0
                            ? "text-success"
                            : "text-destructive"
                        }`}
                      >
                        {selectedStock.changePercent >= 0 ? "+" : ""}
                        {selectedStock.changePercent.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex justify-between p-4 bg-muted rounded-lg">
                      <span className="font-semibold">Market Cap</span>
                      <span className="text-xl font-bold">
                        {selectedStock.marketCap}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CragAnalysis;
