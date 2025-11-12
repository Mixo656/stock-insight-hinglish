import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query, region } = await req.json();

    if (!query) {
      return new Response(
        JSON.stringify({ error: "Query parameter is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Build Yahoo Finance search URL with optional region
    const params = new URLSearchParams({
      q: query,
      quotesCount: "10",
      newsCount: "0",
    });
    const regionCode = typeof region === "string" && region !== "ALL" ? region : "";
    if (regionCode) {
      params.set("region", regionCode);
      // Use English lang, defaulting to en-US for better coverage
      params.set("lang", regionCode === "IN" ? "en-IN" : "en-US");
    }
    const searchUrl = `https://query2.finance.yahoo.com/v1/finance/search?${params.toString()}`;

    const searchResponse = await fetch(searchUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    });

    if (!searchResponse.ok) {
      throw new Error("Failed to fetch from Yahoo Finance");
    }

    const searchData = await searchResponse.json();
    const quotes = searchData.quotes || [];

    // Get detailed quote data for each symbol
    const stocks = await Promise.all(
      quotes.slice(0, 10).map(async (quote: any) => {
        try {
          const symbol = quote.symbol;
          const quoteUrl = `https://query2.finance.yahoo.com/v8/finance/chart/${symbol}?range=1d&interval=1d`;

          const quoteResponse = await fetch(quoteUrl, {
            headers: {
              "User-Agent": "Mozilla/5.0",
            },
          });

          if (!quoteResponse.ok) {
            return null;
          }

          const quoteData = await quoteResponse.json();
          const result = quoteData.chart?.result?.[0];
          const meta = result?.meta;

          if (!meta) {
            return null;
          }

          const currentPrice = meta.regularMarketPrice || 0;
          const previousClose = meta.chartPreviousClose || meta.previousClose || currentPrice;
          const change = currentPrice - previousClose;
          const changePercent = (change / previousClose) * 100;

          // Format market cap
          const marketCap = meta.marketCap
            ? formatMarketCap(meta.marketCap)
            : "N/A";

          return {
            symbol: symbol,
            name: quote.longname || quote.shortname || symbol,
            price: currentPrice,
            change: change,
            changePercent: changePercent,
            marketCap: marketCap,
            exchange: meta.exchangeName || quote.exchange || "N/A",
          };
        } catch (error) {
          console.error(`Error fetching quote for ${quote.symbol}:`, error);
          return null;
        }
      })
    );

    // Filter out null results
    const validStocks = stocks.filter((stock) => stock !== null);

    return new Response(JSON.stringify({ stocks: validStocks }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in yahoo-finance function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});

function formatMarketCap(marketCap: number): string {
  if (marketCap >= 1e12) {
    return `$${(marketCap / 1e12).toFixed(2)}T`;
  } else if (marketCap >= 1e9) {
    return `$${(marketCap / 1e9).toFixed(2)}B`;
  } else if (marketCap >= 1e6) {
    return `$${(marketCap / 1e6).toFixed(2)}M`;
  } else {
    return `$${marketCap.toFixed(2)}`;
  }
}
