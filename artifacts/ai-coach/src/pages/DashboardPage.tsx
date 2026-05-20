import { useApp } from "@/context/AppContext";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Flame, CheckCircle, Brain, Play } from "lucide-react";
import { MOCK_WEIGHT_DATA, MOCK_VOLUME_DATA, MOCK_INSIGHTS } from "@/data/mockData";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function DashboardPage() {
  const { profile, recentWorkouts } = useApp();

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">أهلاً بعودتك، {profile?.name?.split(' ')[0] || 'رياضي'}</h1>
          <p className="text-muted-foreground mt-1">اليوم الرابع من الأسبوع الثاني. أنت على المسار الصحيح.</p>
        </div>
        <Link href="/workout">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md shadow-primary/20" data-testid="button-start-workout">
            <Play className="w-5 h-5 ml-2 fill-current" /> ابدأ التمرين
          </Button>
        </Link>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">السعرات</p>
              <Flame className="w-4 h-4 text-orange-500" />
            </div>
            <div className="text-2xl font-bold">2,340 <span className="text-sm font-normal text-muted-foreground">/ 2500</span></div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">البروتين</p>
              <Dumbbell className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold">187غ <span className="text-sm font-normal text-muted-foreground">/ 200غ</span></div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">الوزن الحالي</p>
              <div className="w-4 h-4 rounded-full border-2 border-chart-3" />
            </div>
            <div className="text-2xl font-bold">{profile?.weight || 84.5} كغ</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">السلسلة</p>
              <CheckCircle className="w-4 h-4 text-green-500" />
            </div>
            <div className="text-2xl font-bold">14 يوماً</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>منحنى الوزن (آخر 8 أسابيع)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={MOCK_WEIGHT_DATA} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis domain={['dataMin - 1', 'dataMax + 1']} stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                      itemStyle={{ color: "hsl(var(--foreground))" }}
                    />
                    <Line type="monotone" dataKey="weight" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, fill: "hsl(var(--primary))" }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>الحجم التدريبي حسب المجموعة العضلية (كغ)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_VOLUME_DATA} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <XAxis dataKey="group" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      cursor={{ fill: "hsl(var(--accent))" }}
                      contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                    />
                    <Bar dataKey="volume" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Insights + Recent Sessions */}
        <div className="space-y-8">
          <Card className="bg-card border-border border-primary/20 shadow-lg shadow-primary/5">
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                رؤى الذكاء الاصطناعي
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              {MOCK_INSIGHTS.map((insight) => (
                <div key={insight.id} className="flex gap-3 text-sm">
                  <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${
                    insight.type === 'warning' ? 'bg-destructive' :
                    insight.type === 'success' ? 'bg-green-500' : 'bg-primary'
                  }`} />
                  <p className="text-muted-foreground leading-relaxed">
                    {insight.text}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle>آخر الجلسات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentWorkouts.slice(0, 3).map((w, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-accent/50 border border-border">
                  <div>
                    <p className="font-medium text-sm">{w.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{w.date} · {w.exercises.length} تمارين</p>
                  </div>
                  <div className="text-xs font-medium bg-background px-2 py-1 rounded-md text-muted-foreground">
                    {w.duration}
                  </div>
                </div>
              ))}
              <Button variant="link" className="w-full text-primary h-8" asChild>
                <Link href="/workout">عرض كل السجلات</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
