import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Moon, Battery, Utensils, Activity, ActivitySquare, Play, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CheckInPage() {
  const [isResult, setIsResult] = useState(false);
  const [metrics, setMetrics] = useState({
    sleep: 5,
    energy: 5,
    hunger: 5,
    soreness: 5
  });
  const [notes, setNotes] = useState("");

  const handleAnalyze = () => {
    setIsResult(true);
  };

  const handleReset = () => {
    setIsResult(false);
    setMetrics({ sleep: 5, energy: 5, hunger: 5, soreness: 5 });
    setNotes("");
  };

  // Calculate fake readiness
  // High soreness is bad, others high is good (roughly)
  const readiness = ((metrics.sleep + metrics.energy + metrics.hunger + (11 - metrics.soreness)) / 40) * 10;
  const readinessScore = readiness.toFixed(1);
  const ringProgress = (readiness / 10) * 100;

  const getRecommendation = () => {
    if (readiness >= 8) return "You are fully recovered and primed for growth. Push the intensity today and aim for PRs on your compound movements.";
    if (readiness >= 5) return "Moderate readiness. Stick to your programmed volume. Ensure you hit your protein targets and get to bed early tonight.";
    return "High fatigue detected. Consider a deload day, active recovery, or significantly reducing volume today to prevent injury.";
  };

  return (
    <div className="p-6 md:p-12 max-w-2xl mx-auto space-y-8 pb-24 min-h-[calc(100vh-4rem)] flex flex-col justify-center">
      
      <AnimatePresence mode="wait">
        {!isResult ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ActivitySquare className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight">Daily Check-In</h1>
              <p className="text-muted-foreground">Calibrate your AI coach for today's session.</p>
            </div>

            <Card className="border-border bg-card shadow-xl">
              <CardContent className="p-6 space-y-8">
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium flex items-center gap-2"><Moon className="w-4 h-4 text-blue-400"/> Sleep Quality</label>
                    <span className="text-sm font-bold text-primary">{metrics.sleep}/10</span>
                  </div>
                  <Slider 
                    value={[metrics.sleep]} 
                    onValueChange={(val) => setMetrics(m => ({ ...m, sleep: val[0] }))} 
                    max={10} min={1} step={1} 
                    className="cursor-pointer"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium flex items-center gap-2"><Battery className="w-4 h-4 text-green-400"/> Energy Level</label>
                    <span className="text-sm font-bold text-primary">{metrics.energy}/10</span>
                  </div>
                  <Slider 
                    value={[metrics.energy]} 
                    onValueChange={(val) => setMetrics(m => ({ ...m, energy: val[0] }))} 
                    max={10} min={1} step={1} 
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium flex items-center gap-2"><Utensils className="w-4 h-4 text-orange-400"/> Appetite</label>
                    <span className="text-sm font-bold text-primary">{metrics.hunger}/10</span>
                  </div>
                  <Slider 
                    value={[metrics.hunger]} 
                    onValueChange={(val) => setMetrics(m => ({ ...m, hunger: val[0] }))} 
                    max={10} min={1} step={1} 
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium flex items-center gap-2"><Activity className="w-4 h-4 text-red-400"/> Muscle Soreness</label>
                    <span className="text-sm font-bold text-primary">{metrics.soreness}/10</span>
                  </div>
                  <Slider 
                    value={[metrics.soreness]} 
                    onValueChange={(val) => setMetrics(m => ({ ...m, soreness: val[0] }))} 
                    max={10} min={1} step={1} 
                  />
                  <div className="flex justify-between text-xs text-muted-foreground px-1">
                    <span>None</span>
                    <span>Severe</span>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <label className="text-sm font-medium text-muted-foreground">Additional Notes</label>
                  <Textarea 
                    placeholder="E.g. Right shoulder feels a bit tight..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="bg-background border-border resize-none"
                    rows={2}
                  />
                </div>

                <Button 
                  size="lg" 
                  className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25"
                  onClick={handleAnalyze}
                >
                  Analyze My Day
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">Readiness Analysis</h1>
              <p className="text-muted-foreground">Based on your biometric inputs</p>
            </div>

            <Card className="border-primary/50 bg-card shadow-2xl shadow-primary/10 overflow-hidden relative">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
              <CardContent className="p-8 space-y-8">
                
                {/* Score Ring */}
                <div className="flex justify-center">
                  <div className="relative w-48 h-48">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="none" className="text-secondary" />
                      <motion.circle 
                        cx="50" cy="50" r="40" 
                        stroke="currentColor" 
                        strokeWidth="8" 
                        fill="none" 
                        className="text-primary"
                        strokeDasharray="251.2"
                        initial={{ strokeDashoffset: 251.2 }}
                        animate={{ strokeDashoffset: 251.2 - (251.2 * ringProgress) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-5xl font-black">{readinessScore}</span>
                      <span className="text-sm font-medium text-muted-foreground">/ 10</span>
                    </div>
                  </div>
                </div>

                {/* AI Recommendation */}
                <div className="bg-secondary/50 border border-border p-5 rounded-xl">
                  <div className="flex items-center gap-2 mb-2 text-primary font-semibold">
                    <ActivitySquare className="w-4 h-4" /> AI Recommendation
                  </div>
                  <p className="text-foreground leading-relaxed">{getRecommendation()}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground h-14 shadow-lg shadow-primary/20">
                    <Link href="/workout">
                      <Play className="w-5 h-5 mr-2 fill-current" /> Start Today's Workout
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" onClick={handleReset} className="flex-1 border-border hover:bg-accent h-14">
                    <RefreshCw className="w-5 h-5 mr-2" /> Log Another
                  </Button>
                </div>

              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
