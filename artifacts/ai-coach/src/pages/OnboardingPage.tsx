import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dumbbell, ArrowLeft, ArrowRight } from "lucide-react";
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

  useEffect(() => {
    if (step === totalSteps) {
      const timer = setTimeout(() => {
        handleComplete();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const stepVariants = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress Bar */}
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
                  <h1 className="text-4xl font-extrabold tracking-tight">لنبني برنامجك المثالي.</h1>
                  <p className="text-muted-foreground text-lg">نحتاج بعض التفاصيل لضبط مدربك الذكي بدقة.</p>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">المعلومات الأساسية</h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">العمر</label>
                      <Input
                        type="number"
                        value={formData.age}
                        onChange={(e) => updateForm("age", e.target.value)}
                        className="h-14 text-lg bg-card border-border"
                        placeholder="سنة"
                        data-testid="input-age"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">الطول (سم)</label>
                      <Input
                        type="number"
                        value={formData.height}
                        onChange={(e) => updateForm("height", e.target.value)}
                        className="h-14 text-lg bg-card border-border"
                        placeholder="سم"
                        data-testid="input-height"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">الوزن (كغ)</label>
                      <Input
                        type="number"
                        value={formData.weight}
                        onChange={(e) => updateForm("weight", e.target.value)}
                        className="h-14 text-lg bg-card border-border"
                        placeholder="كغ"
                        data-testid="input-weight"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">هدفك الأساسي</h2>
                  <div className="grid gap-3">
                    {[
                      { id: "muscle gain", label: "بناء العضلات" },
                      { id: "fat loss", label: "حرق الدهون" },
                      { id: "recomposition", label: "إعادة التكوين الجسمي" },
                      { id: "strength", label: "القوة" },
                      { id: "endurance", label: "التحمل" },
                    ].map((goal) => (
                      <button
                        key={goal.id}
                        onClick={() => updateForm("goal", goal.id)}
                        data-testid={`goal-${goal.id}`}
                        className={`p-4 rounded-xl border text-right transition-all ${
                          formData.goal === goal.id
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card hover:border-muted-foreground/50 text-foreground"
                        }`}
                      >
                        <div className="font-semibold text-lg">{goal.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">أيام التدريب أسبوعياً</h2>
                  <div className="flex justify-between items-center gap-2">
                    {[2, 3, 4, 5, 6].map((days) => (
                      <button
                        key={days}
                        onClick={() => updateForm("trainingDays", days)}
                        data-testid={`days-${days}`}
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
                  <p className="text-muted-foreground text-sm text-center">أيام/أسبوع</p>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">مستوى الخبرة</h2>
                  <div className="grid gap-3">
                    {[
                      { id: "beginner", label: "مبتدئ", desc: "أقل من سنة تدريب" },
                      { id: "intermediate", label: "متوسط", desc: "من 1 إلى 3 سنوات" },
                      { id: "advanced", label: "متقدم", desc: "أكثر من 3 سنوات" }
                    ].map((level) => (
                      <button
                        key={level.id}
                        onClick={() => updateForm("level", level.id)}
                        data-testid={`level-${level.id}`}
                        className={`p-4 rounded-xl border text-right transition-all ${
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
                  <h2 className="text-2xl font-bold">أسلوب التدريب</h2>
                  <div className="grid gap-3">
                    {[
                      { id: "bodybuilding", label: "بودي بيلدنج" },
                      { id: "powerlifting", label: "رفع الأثقال" },
                      { id: "calisthenics", label: "كاليستينيكس" },
                      { id: "mixed", label: "مختلط" },
                    ].map((style) => (
                      <button
                        key={style.id}
                        onClick={() => updateForm("trainingStyle", style.id)}
                        data-testid={`style-${style.id}`}
                        className={`p-4 rounded-xl border text-right transition-all ${
                          formData.trainingStyle === style.id
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card hover:border-muted-foreground/50 text-foreground"
                        }`}
                      >
                        <div className="font-semibold text-lg">{style.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 7 && (
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto" />
                  <h2 className="text-2xl font-bold">جارٍ ضبط النموذج الذكي...</h2>
                  <p className="text-muted-foreground">نحلل ملفك الشخصي لإنشاء هيكل البرنامج الأمثل لك.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="mt-12 flex items-center justify-between gap-4">
            {step > 1 && step < totalSteps ? (
              <Button variant="ghost" size="lg" onClick={prevStep} className="text-muted-foreground hover:text-foreground" data-testid="button-back">
                <ArrowRight className="w-5 h-5 ml-2" /> رجوع
              </Button>
            ) : (
              <div />
            )}

            {step < totalSteps && (
              <Button
                size="lg"
                onClick={nextStep}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 shadow-md shadow-primary/20"
                data-testid="button-next"
                disabled={
                  (step === 2 && (!formData.age || !formData.height || !formData.weight)) ||
                  (step === 3 && !formData.goal) ||
                  (step === 5 && !formData.level) ||
                  (step === 6 && !formData.trainingStyle)
                }
              >
                {step === 1 ? "ابدأ" : "التالي"} <ArrowLeft className="w-5 h-5 mr-2" />
              </Button>
            )}

            {step === totalSteps && (
              <Button size="lg" onClick={handleComplete} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 text-lg" data-testid="button-generate">
                إنشاء برنامجي
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
