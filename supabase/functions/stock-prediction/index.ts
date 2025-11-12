import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { symbol, days = 30 } = await req.json();
    console.log(`[Stock Prediction] Analyzing ${symbol} for ${days} days`);

    if (!symbol) {
      return new Response(
        JSON.stringify({ error: "Stock symbol is required" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Fetch historical data from Yahoo Finance
    const historyUrl = `https://query2.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1y&interval=1d`;
    
    const historyResponse = await fetch(historyUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
      },
    });

    if (!historyResponse.ok) {
      console.error(`Yahoo Finance API error: ${historyResponse.status}`);
      return new Response(
        JSON.stringify({ error: "Failed to fetch stock data. Please check the symbol." }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const historyData = await historyResponse.json();
    const result = historyData?.chart?.result?.[0];
    
    if (!result || !result.timestamp || !result.indicators?.quote?.[0]?.close) {
      return new Response(
        JSON.stringify({ error: "Invalid stock data received" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const timestamps = result.timestamp;
    const closes = result.indicators.quote[0].close;
    const currentPrice = closes[closes.length - 1];

    // Prepare historical data for AI analysis
    const recentData = timestamps.slice(-90).map((ts: number, i: number) => ({
      date: new Date(ts * 1000).toISOString().split('T')[0],
      price: closes[closes.length - 90 + i]
    })).filter((d: any) => d.price !== null);

    // Calculate some basic metrics
    const prices = recentData.map((d: any) => d.price);
    const avgPrice = prices.reduce((a: number, b: number) => a + b, 0) / prices.length;
    const volatility = Math.sqrt(
      prices.reduce((sum: number, price: number) => sum + Math.pow(price - avgPrice, 2), 0) / prices.length
    );
    const priceChange = ((currentPrice - prices[0]) / prices[0]) * 100;

    // Use Lovable AI to analyze and predict
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const prompt = `You are a financial analyst AI. Analyze this stock data and provide predictions.

Stock: ${symbol}
Current Price: $${currentPrice.toFixed(2)}
90-day Average: $${avgPrice.toFixed(2)}
Volatility: ${volatility.toFixed(2)}
Price Change (90d): ${priceChange.toFixed(2)}%

Recent prices (last 20 days):
${recentData.slice(-20).map((d: any) => `${d.date}: $${d.price.toFixed(2)}`).join('\n')}

Provide a ${days}-day price prediction with:
1. Daily predicted prices
2. Confidence intervals (high/low bounds)
3. Overall trend (bullish/bearish/neutral)
4. Confidence level (high/medium/low)
5. Reasoning for your prediction
6. Investment recommendation

Format your response as JSON with this structure:
{
  "predictions": [
    {"date": "YYYY-MM-DD", "predicted": number, "confidence": {"low": number, "high": number}}
  ],
  "trend": "bullish|bearish|neutral",
  "confidence": "high|medium|low",
  "reasoning": "detailed explanation",
  "recommendation": "investment advice"
}`;

    console.log("[Stock Prediction] Calling AI for analysis");
    
    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: "You are a financial analyst AI that provides stock predictions. Always respond with valid JSON only, no markdown formatting."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error(`AI Gateway error: ${aiResponse.status} - ${errorText}`);
      
      if (aiResponse.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (aiResponse.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      throw new Error("AI analysis failed");
    }

    const aiData = await aiResponse.json();
    const aiContent = aiData.choices[0].message.content;
    
    console.log("[Stock Prediction] AI Response received");
    
    // Parse AI response (remove markdown if present)
    let analysis;
    try {
      const jsonMatch = aiContent.match(/\{[\s\S]*\}/);
      const jsonStr = jsonMatch ? jsonMatch[0] : aiContent;
      analysis = JSON.parse(jsonStr);
    } catch (e) {
      console.error("Failed to parse AI response:", aiContent);
      throw new Error("Failed to parse AI prediction");
    }

    // Return formatted response
    const response = {
      symbol: symbol.toUpperCase(),
      currentPrice,
      predictions: analysis.predictions,
      trend: analysis.trend,
      confidence: analysis.confidence,
      reasoning: analysis.reasoning,
      recommendation: analysis.recommendation,
    };

    console.log(`[Stock Prediction] Successfully analyzed ${symbol}`);

    return new Response(
      JSON.stringify(response),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Stock prediction error:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
