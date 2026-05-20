import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dumbbell, ArrowRight, ArrowLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function OnboardingPage() {
  const [, setLocation] = useLocation();
  const { setProfile, completeOnboarding } = useApp();
  const [step, setStep] = useState(1);
  const totalSteps = 7;

  const [formData, setFormData] = useState({
    age: "",
    height: "",
    weight: "",
    goal: "",
    trainingDays: 4,
    level: "",
    trainingStyle: ""
  });

  const updateForm = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(s => s + 1);
    else handleComplete();
  };

  const prevStep = () => {
    if (step > 1) setStep(s => s - 1);
  };

  const handleComplete = () => {
    setProfile({
      ...formData,
      age: Number(formData.age),
      height: Number(formData.height),
      weight: Number(formData.weight)
    });
    completeOnboarding();
    setLocation("/dashboard");
  };

  const stepVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header & Progress */}
      <div className="w-full h-2 bg-secondary">
        <div 
          className="h-full bg-primary transition-all duration-300 ease-out"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={stepVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {step === 1 && (
                <div className="text-center space-y-6">
                  <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center mx-auto shadow-lg shadow-primary/20">
                    <Dumbbell className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight">Let's build your perfect program.</h1>
                  <p className="text-muted-foreground text-lg">We need some details to calibrate your AI coach.</p>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Basic Information</h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Age</label>
                      <Input 
                        type="number" 
                        value={formData.age} 
                        onChange={(e) => updateForm("age", e.target.value)} 
                        className="h-14 text-lg bg-card border-border"
                        placeholder="Years"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Height (cm)</label>
                      <Input 
                        type="number" 
                        value={formData.height} 
                        onChange={(e) => updateForm("height", e.target.value)} 
                        className="h-14 text-lg bg-card border-border"
                        placeholder="cm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Weight (kg)</label>
                      <Input 
                        type="number" 
                        value={formData.weight} 
                        onChange={(e) => updateForm("weight", e.target.value)} 
                        className="h-14 text-lg bg-card border-border"
                        placeholder="kg"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Primary Goal</h2>
                  <div className="grid gap-3">
                    {["Muscle Gain", "Fat Loss", "Recomposition", "Strength", "Endurance"].map((goal) => (
                      <button
                        key={goal}
                        onClick={() => updateForm("goal", goal.toLowerCase())}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          formData.goal === goal.toLowerCase()
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card hover:border-muted-foreground/50 text-foreground"
                        }`}
                      >
                        <div className="font-semibold text-lg">{goal}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Training Days Per Week</h2>
                  <div className="flex justify-between items-center gap-2">
                    {[2, 3, 4, 5, 6].map((days) => (
                      <button
                        key={days}
                        onClick={() => updateForm("trainingDays", days)}
                        className={`flex-1 aspect-square rounded-xl border flex items-center justify-center text-2xl font-bold transition-all ${
                          formData.trainingDays === days
                            ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20"
                            : "border-border bg-card hover:bg-accent text-foreground"
                        }`}
                      >
                        {days}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Experience Level</h2>
                  <div className="grid gap-3">
                    {[
                      { id: "beginner", label: "Beginner", desc: "< 1 year lifting" },
                      { id: "intermediate", label: "Intermediate", desc: "1-3 years lifting" },
                      { id: "advanced", label: "Advanced", desc: "3+ years lifting" }
                    ].map((level) => (
                      <button
                        key={level.id}
                        onClick={() => updateForm("level", level.id)}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          formData.level === level.id
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card hover:border-muted-foreground/50"
                        }`}
                      >
                        <div className="font-semibold text-lg">{level.label}</div>
                        <div className={`text-sm mt-1 ${formData.level === level.id ? 'text-primary/80' : 'text-muted-foreground'}`}>{level.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Training Style</h2>
                  <div className="grid gap-3">
                    {["Bodybuilding", "Powerlifting", "Calisthenics", "Mixed"].map((style) => (
                      <button
                        key={style}
                        onClick={() => updateForm("trainingStyle", style.toLowerCase())}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          formData.trainingStyle === style.toLowerCase()
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card hover:border-muted-foreground/50 text-foreground"
                        }`}
                      >
                        <div className="font-semibold text-lg">{style}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 7 && (
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto" />
                  <h2 className="text-2xl font-bold">Calibrating AI Model...</h2>
                  <p className="text-muted-foreground">Analyzing your profile to generate the optimal program structure.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="mt-12 flex items-center justify-between gap-4">
            {step > 1 && step < totalSteps ? (
              <Button variant="ghost" size="lg" onClick={prevStep} className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-5 h-5 mr-2" /> Back
              </Button>
            ) : (
              <div /> // Spacer
            )}
            
            {step < totalSteps && (
              <Button 
                size="lg" 
                onClick={nextStep} 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 shadow-md shadow-primary/20"
                disabled={
                  (step === 2 && (!formData.age || !formData.height || !formData.weight)) ||
                  (step === 3 && !formData.goal) ||
                  (step === 5 && !formData.level) ||
                  (step === 6 && !formData.trainingStyle)
                }
              >
                {step === 1 ? "Start" : "Continue"} <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            )}
            
            {step === totalSteps && (
              <Button size="lg" onClick={handleComplete} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 text-lg">
                Generate My Program
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
