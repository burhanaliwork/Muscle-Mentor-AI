import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Save, ChevronDown, ChevronUp, Battery, Moon, Dumbbell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function WorkoutPage() {
  const { recentWorkouts, addWorkout } = useApp();
  const { toast } = useToast();
  
  const [workoutName, setWorkoutName] = useState("");
  const [energy, setEnergy] = useState(3);
  const [sleep, setSleep] = useState("");
  const [notes, setNotes] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  const [exercises, setExercises] = useState([
    { id: "1", name: "", sets: "", reps: "", weight: "", notes: "" }
  ]);

  const addExercise = () => {
    setExercises([
      ...exercises, 
      { id: Date.now().toString(), name: "", sets: "", reps: "", weight: "", notes: "" }
    ]);
  };

  const removeExercise = (id: string) => {
    if (exercises.length === 1) return;
    setExercises(exercises.filter(e => e.id !== id));
  };

  const updateExercise = (id: string, field: string, value: string) => {
    setExercises(exercises.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const handleSave = () => {
    if (!workoutName) {
      toast({ title: "Workout name required", variant: "destructive" });
      return;
    }

    const validExercises = exercises.filter(e => e.name && e.sets && e.reps);
    if (validExercises.length === 0) {
      toast({ title: "Add at least one valid exercise", variant: "destructive" });
      return;
    }

    const newWorkout = {
      id: Date.now().toString(),
      name: workoutName,
      date: "Just now",
      duration: "1h 15m",
      exercises: validExercises
    };

    addWorkout(newWorkout);
    toast({ title: "Workout Saved!", description: "Great job crushing it today.", className: "bg-green-600 text-white border-none" });
    
    // Reset form
    setWorkoutName("");
    setEnergy(3);
    setSleep("");
    setNotes("");
    setExercises([{ id: Date.now().toString(), name: "", sets: "", reps: "", weight: "", notes: "" }]);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8 pb-24">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Log Workout</h1>
        <p className="text-muted-foreground mt-1">Track your sets, reps, and progression.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Logging Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border bg-card shadow-lg shadow-black/20">
            <CardHeader className="pb-4">
              <CardTitle>Today's Session</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Workout Name / Focus</label>
                <Input 
                  value={workoutName}
                  onChange={(e) => setWorkoutName(e.target.value)}
                  placeholder="e.g. Heavy Push Day"
                  className="bg-background border-border h-12 text-lg"
                  data-testid="input-workout-name"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-muted-foreground">Exercises</label>
                  <Button variant="outline" size="sm" onClick={addExercise} className="h-8 border-primary text-primary hover:bg-primary/10" data-testid="button-add-exercise">
                    <Plus className="w-4 h-4 mr-1" /> Add Exercise
                  </Button>
                </div>

                <div className="space-y-3">
                  <AnimatePresence initial={false}>
                    {exercises.map((ex, index) => (
                      <motion.div 
                        key={ex.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-background border border-border p-4 rounded-xl space-y-3 relative group"
                      >
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Exercise {index + 1}</span>
                          {exercises.length > 1 && (
                            <button onClick={() => removeExercise(ex.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        
                        <Input 
                          placeholder="Exercise Name (e.g. Barbell Squat)" 
                          value={ex.name}
                          onChange={(e) => updateExercise(ex.id, "name", e.target.value)}
                          className="bg-card border-border"
                        />
                        
                        <div className="grid grid-cols-3 gap-3">
                          <Input 
                            placeholder="Sets" type="number" 
                            value={ex.sets} onChange={(e) => updateExercise(ex.id, "sets", e.target.value)}
                            className="bg-card border-border" 
                          />
                          <Input 
                            placeholder="Reps" 
                            value={ex.reps} onChange={(e) => updateExercise(ex.id, "reps", e.target.value)}
                            className="bg-card border-border" 
                          />
                          <Input 
                            placeholder="Weight (kg)" type="number" 
                            value={ex.weight} onChange={(e) => updateExercise(ex.id, "weight", e.target.value)}
                            className="bg-card border-border" 
                          />
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Battery className="w-4 h-4" /> Energy Level
                  </label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <button 
                        key={level}
                        onClick={() => setEnergy(level)}
                        className={`flex-1 h-10 rounded-md border flex items-center justify-center transition-colors ${
                          energy >= level ? 'bg-primary border-primary text-primary-foreground' : 'bg-background border-border text-muted-foreground'
                        }`}
                      >
                        <Battery className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Moon className="w-4 h-4" /> Sleep (hrs)
                  </label>
                  <Input 
                    type="number" 
                    value={sleep}
                    onChange={(e) => setSleep(e.target.value)}
                    placeholder="8" 
                    className="bg-background border-border h-10" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Session Notes (Optional)</label>
                <Textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="How did the session feel?" 
                  className="bg-background border-border resize-none" 
                  rows={3} 
                />
              </div>

              <Button 
                onClick={handleSave}
                className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-md shadow-primary/20"
                data-testid="button-save-workout"
              >
                <Save className="w-5 h-5 mr-2" /> Save Workout
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Sessions */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Recent History</h2>
          <div className="space-y-4">
            {recentWorkouts.map((w, i) => (
              <Card key={i} className="bg-card border-border overflow-hidden group">
                <div 
                  className="p-4 cursor-pointer flex items-center justify-between hover:bg-accent/50 transition-colors"
                  onClick={() => toggleExpand(w.id || i.toString())}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Dumbbell className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{w.name}</h3>
                      <p className="text-xs text-muted-foreground">{w.date} • {w.exercises.length} exercises</p>
                    </div>
                  </div>
                  {expandedId === (w.id || i.toString()) ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                
                <AnimatePresence>
                  {expandedId === (w.id || i.toString()) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-border bg-background/50"
                    >
                      <div className="p-4 space-y-3">
                        {w.exercises.map((ex: any, idx: number) => (
                          <div key={idx} className="text-sm grid grid-cols-12 gap-2 border-b border-border/50 pb-2 last:border-0 last:pb-0">
                            <div className="col-span-6 font-medium truncate" title={ex.name}>{ex.name}</div>
                            <div className="col-span-3 text-muted-foreground text-right">{ex.sets}x{ex.reps}</div>
                            <div className="col-span-3 font-semibold text-right text-primary">{ex.weight}kg</div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
