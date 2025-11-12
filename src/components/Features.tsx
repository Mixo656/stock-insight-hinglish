import { Card } from "@/components/ui/card";
import { TrendingUp, Brain, FileText, Wallet, Bell, Filter } from "lucide-react";
import snowflakeImage from "@/assets/snowflake-visual.png";
import aiReportImage from "@/assets/ai-report.png";
import { Link } from "react-router-dom";
const features = [
  {
    icon: TrendingUp,
    title: "Visual Snowflake Analysis",
    description: "5-petal visual showing Value, Growth, Quality, Safety, and Income metrics vs Nifty benchmark.",
    color: "text-primary",
  },
  {
    icon: Brain,
    title: "CRAG Analysis AI",
    description: "3/5/10-year Revenue, EBITDA, PAT, FCF CAGR with risk-adjusted forecasts and peer comparisons.",
    color: "text-accent",
  },
  {
    icon: FileText,
    title: "Annual Report AI",
    description: "Auto-fetch BSE/NSE PDFs and get 2-min Hinglish summaries with red flags and sentiment analysis.",
    color: "text-secondary",
  },
  {
    icon: Wallet,
    title: "Portfolio Tracker",
    description: "Sync with Zerodha/Groww via Finvu or CSV. Track performance and dividends automatically.",
    color: "text-info",
  },
  {
    icon: Filter,
    title: "Advanced Screener",
    description: "100+ filters including ROCE, Piotroski Score, Magic Formula, and custom combinations.",
    color: "text-warning",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Price targets, earnings dates, bonus/split announcements, and snowflake metric changes.",
    color: "text-destructive",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Invest Smart
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional-grade analysis tools designed for Indian investors
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => {
            const isCrag = feature.title === "CRAG Analysis AI";
            const card = (
              <Card
                className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50"
              >
                <feature.icon className={`w-12 h-12 mb-4 ${feature.color}`} />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
            return isCrag ? (
              <Link
                key={index}
                to="/crag-analysis"
                aria-label="Open CRAG Analysis"
                className="block focus-visible:outline-none"
              >
                {card}
              </Link>
            ) : (
              <div key={index}>{card}</div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mt-24">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold">Snowflake Visual Analysis</h3>
            <p className="text-lg text-muted-foreground">
              See your stock's complete health at a glance. Our proprietary snowflake chart compares 5 critical metrics against Nifty benchmarks, helping you spot opportunities instantly.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <div>
                  <strong className="text-foreground">Value Score:</strong> P/E, P/B ratios vs sector
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <div>
                  <strong className="text-foreground">Growth Score:</strong> Revenue & earnings growth trends
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <div>
                  <strong className="text-foreground">Quality Score:</strong> ROE, ROCE, debt metrics
                </div>
              </li>
            </ul>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 blur-2xl rounded-full" />
            <img 
              src={snowflakeImage}
              alt="Snowflake chart showing 5-petal stock analysis"
              className="relative rounded-xl shadow-xl"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mt-24">
          <div className="relative lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-bl from-secondary/10 to-accent/10 blur-2xl rounded-full" />
            <img 
              src={aiReportImage}
              alt="AI analyzing annual report with highlights"
              className="relative rounded-xl shadow-xl"
            />
          </div>
          <div className="space-y-6 lg:order-2">
            <h3 className="text-3xl font-bold">Annual Report AI</h3>
            <p className="text-lg text-muted-foreground">
              Skip the 200-page reports. Our AI reads every annual report from BSE/NSE/MCA and gives you actionable insights in Hindi or English within 2 minutes.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                </div>
                <div>
                  <strong className="text-foreground">Smart Summaries:</strong> Key highlights in Hinglish
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                </div>
                <div>
                  <strong className="text-foreground">Red Flag Detection:</strong> Related party transactions, auditor changes
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                </div>
                <div>
                  <strong className="text-foreground">YoY Comparison:</strong> Automatic year-over-year analysis
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
