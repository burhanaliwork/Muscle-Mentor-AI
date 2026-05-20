import { motion } from "framer-motion";
import { Link } from "wouter";
import { Dumbbell, ArrowRight, Brain, LineChart, Apple, CheckSquare, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const features = [
    { icon: Brain, title: "AI Programming", desc: "Adaptive workout plans that evolve with your progress and recovery." },
    { icon: LineChart, title: "Progress Tracking", desc: "Deep analytics on volume, intensity, and body composition." },
    { icon: Apple, title: "Nutrition Guidance", desc: "Macro targeting aligned with your specific physique goals." },
    { icon: CheckSquare, title: "Daily Check-In", desc: "Readiness scores based on sleep, fatigue, and energy levels." },
    { icon: Dumbbell, title: "Workout Logging", desc: "Frictionless logging for sets, reps, weight, and RPE." },
    { icon: MessageSquare, title: "AI Chat Coach", desc: "24/7 access to your personal bodybuilding expert." }
  ];

  const pricing = [
    { name: "Free", price: "$0", desc: "Basic tracking and standard programs.", features: ["Basic logging", "Static programs", "Community access"] },
    { name: "Pro", price: "$19", desc: "Full AI coaching and analytics.", popular: true, features: ["AI Programming", "Advanced Analytics", "Daily Check-ins", "Macro targets"] },
    { name: "Elite", price: "$49", desc: "Priority support and form review.", features: ["Everything in Pro", "Unlimited AI Chat", "Video form review", "Weekly adjustments"] }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <Dumbbell className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl tracking-tight">IronMind AI</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/onboarding" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">Log In</Link>
          <Link href="/onboarding">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background -z-10" />
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight"
          >
            Your AI Bodybuilding Coach.<br />
            <span className="text-primary">Always On.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Stop guessing. Start growing. IronMind AI builds adaptive programs, analyzes your recovery, and pushes you to your genetic potential.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link href="/onboarding" className="w-full sm:w-auto">
              <Button size="lg" className="w-full text-lg h-14 px-8 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                Start Free <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full text-lg h-14 px-8 border-border hover:bg-accent">
                See Demo
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Precision Engineering for Your Physique</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to optimize hypertrophy, track progress, and shatter plateaus.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Invest in Your Potential</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Choose the tier that matches your dedication.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((p, i) => (
              <div 
                key={i} 
                className={`p-8 rounded-3xl border flex flex-col ${p.popular ? 'border-primary bg-card shadow-2xl shadow-primary/10 relative' : 'border-border bg-background'}`}
              >
                {p.popular && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</div>}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">{p.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-4xl font-extrabold">{p.price}</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {p.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm">
                      <CheckSquare className="w-4 h-4 text-primary" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link href="/onboarding" className="mt-auto">
                  <Button className={`w-full ${p.popular ? 'bg-primary hover:bg-primary/90 text-primary-foreground' : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground'}`}>
                    Select {p.name}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-primary text-primary-foreground text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl font-extrabold">Ready to build your ultimate physique?</h2>
          <p className="text-lg opacity-90">Join thousands of athletes who have outsourced their programming to IronMind AI.</p>
          <Link href="/onboarding" className="inline-block">
            <Button size="lg" variant="secondary" className="text-lg h-14 px-8 bg-background text-foreground hover:bg-background/90">
              Start Your Free Trial
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
