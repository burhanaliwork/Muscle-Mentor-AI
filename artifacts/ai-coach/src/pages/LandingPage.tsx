import { motion } from "framer-motion";
import { Link } from "wouter";
import { Dumbbell, ArrowLeft, Brain, LineChart, Apple, CheckSquare, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const features = [
    { icon: Brain, title: "برمجة بالذكاء الاصطناعي", desc: "خطط تدريبية تتكيف مع تقدمك وتعافيك تلقائياً." },
    { icon: LineChart, title: "تتبع التقدم", desc: "تحليلات معمّقة للحجم والشدة ومكونات الجسم." },
    { icon: Apple, title: "التوجيه الغذائي", desc: "أهداف الماكرو مصممة خصيصاً لأهدافك الجسدية." },
    { icon: CheckSquare, title: "التسجيل اليومي", desc: "نقاط استعداد مبنية على النوم والإرهاق ومستوى الطاقة." },
    { icon: Dumbbell, title: "تسجيل التمارين", desc: "تسجيل سلس للمجموعات والتكرارات والأوزان." },
    { icon: MessageSquare, title: "مدرب AI بالدردشة", desc: "وصول فوري لخبيرك الشخصي في بناء الجسم على مدار الساعة." }
  ];

  const pricing = [
    { name: "مجاني", price: "$0", desc: "تتبع أساسي وبرامج قياسية.", features: ["تسجيل أساسي", "برامج ثابتة", "الوصول للمجتمع"] },
    { name: "برو", price: "$19", desc: "تدريب AI كامل وتحليلات متقدمة.", popular: true, features: ["برمجة بالذكاء الاصطناعي", "تحليلات متقدمة", "تسجيل يومي", "أهداف الماكرو"] },
    { name: "إيليت", price: "$49", desc: "دعم أولوي ومراجعة الأداء.", features: ["كل مزايا برو", "دردشة AI غير محدودة", "مراجعة فيديو الأداء", "تعديلات أسبوعية"] }
  ];

  const testimonials = [
    { name: "محمد العتيبي", sport: "بودي بيلدر محترف", quote: "IronMind AI غيّر طريقة تدريبي كلياً. البرامج دقيقة جداً والتحليلات لا تصدق." },
    { name: "سارة القحطاني", sport: "لاعبة لياقة بدنية", quote: "أخيراً مدرب يفهم هدفي ويكيّف الخطة حسب تعافيي اليومي. مذهل." },
    { name: "خالد الدوسري", sport: "رافع أثقال", quote: "14 أسبوعاً من الاستخدام وقدرتي على الرفع تحسنت 30%. الأفضل على الإطلاق." },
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
          <Link href="/onboarding" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">تسجيل الدخول</Link>
          <Link href="/onboarding">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              ابدأ الآن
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
            مدربك الذكي لبناء الجسم.<br />
            <span className="text-primary">دائماً معك.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            توقف عن التخمين. ابدأ بالنمو. IronMind AI يبني برامج تكيفية، يحلل تعافيك، ويدفعك نحو إمكاناتك الكاملة.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link href="/onboarding" className="w-full sm:w-auto">
              <Button size="lg" className="w-full text-lg h-14 px-8 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                ابدأ مجاناً <ArrowLeft className="mr-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full text-lg h-14 px-8 border-border hover:bg-accent">
                شاهد العرض التجريبي
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">هندسة دقيقة لجسمك</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">كل ما تحتاجه لتحسين الضخامة العضلية، وتتبع التقدم، وكسر الأطباق.</p>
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
            <h2 className="text-3xl font-bold mb-4">استثمر في إمكاناتك</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">اختر الخطة التي تناسب مستوى التزامك.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((p, i) => (
              <div
                key={i}
                className={`p-8 rounded-3xl border flex flex-col ${p.popular ? 'border-primary bg-card shadow-2xl shadow-primary/10 relative' : 'border-border bg-background'}`}
              >
                {p.popular && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">الأكثر شيوعاً</div>}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">{p.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-4xl font-extrabold">{p.price}</span>
                    <span className="text-muted-foreground">/شهر</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {p.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm">
                      <CheckSquare className="w-4 h-4 text-primary shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link href="/onboarding" className="mt-auto">
                  <Button className={`w-full ${p.popular ? 'bg-primary hover:bg-primary/90 text-primary-foreground' : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground'}`}>
                    اختر {p.name}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">ماذا يقول الرياضيون</h2>
            <p className="text-muted-foreground">آلاف الرياضيين يثقون في IronMind AI</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-background border border-border"
              >
                <p className="text-muted-foreground leading-relaxed mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.sport}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-primary text-primary-foreground text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl font-extrabold">هل أنت مستعد لبناء جسمك المثالي؟</h2>
          <p className="text-lg opacity-90">انضم لآلاف الرياضيين الذين سلّموا برمجتهم لـ IronMind AI.</p>
          <Link href="/onboarding" className="inline-block">
            <Button size="lg" variant="secondary" className="text-lg h-14 px-8 bg-background text-foreground hover:bg-background/90">
              ابدأ تجربتك المجانية
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
