import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Zap, Crown } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Perfect for getting started with stock analysis",
    icon: Check,
    features: [
      "Basic Snowflake charts",
      "5 stocks in watchlist",
      "Basic screener (20 filters)",
      "Price alerts (3 active)",
      "News feed (Hinglish)",
      "Community support",
    ],
    cta: "Start Free",
    variant: "outline" as const,
  },
  {
    name: "Premium",
    price: "₹299",
    period: "/month",
    description: "Full access to professional tools",
    icon: Zap,
    popular: true,
    features: [
      "Everything in Free",
      "Unlimited watchlists",
      "Advanced screener (100+ filters)",
      "Portfolio sync (Zerodha/Groww)",
      "Dividend planner",
      "CRAG Analysis AI",
      "Annual Report AI (5/month)",
      "Priority email support",
      "Export to PDF",
    ],
    cta: "Start Premium",
    variant: "hero" as const,
  },
  {
    name: "Unlimited",
    price: "₹599",
    period: "/month",
    description: "For serious investors and traders",
    icon: Crown,
    features: [
      "Everything in Premium",
      "Unlimited Annual Report AI",
      "API access",
      "Custom screener formulas",
      "FII/DII flow tracking",
      "Insider trade alerts",
      "Live chat support",
      "Early access to new features",
      "Dedicated account manager",
    ],
    cta: "Go Unlimited",
    variant: "default" as const,
  },
];

const Pricing = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Simple, Transparent{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your investment journey. Cancel anytime via UPI autopay.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-8 relative ${
                plan.popular
                  ? "border-2 border-primary shadow-xl scale-105"
                  : "border-border/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-accent text-primary-foreground text-sm font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <plan.icon className={`w-12 h-12 mb-4 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <Button variant={plan.variant} className="w-full mb-6" size="lg">
                {plan.cta}
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            All plans include SEBI disclaimers and comply with Indian regulations
          </p>
          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <span>🔒 UPI Autopay</span>
            <span>•</span>
            <span>📱 iOS + Android + Web</span>
            <span>•</span>
            <span>✓ Cancel Anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
