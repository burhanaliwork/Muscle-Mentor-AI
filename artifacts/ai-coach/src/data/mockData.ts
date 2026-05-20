export const MOCK_USER = {
  name: "Alex Carter",
  age: 27,
  weight: 84.5,
  height: 182,
  goal: "muscle gain",
  level: "intermediate",
  trainingDays: 4,
  trainingStyle: "bodybuilding"
};

export const MOCK_WEIGHT_DATA = [
  { week: "W1", weight: 82.1 },
  { week: "W2", weight: 82.5 },
  { week: "W3", weight: 82.8 },
  { week: "W4", weight: 83.2 },
  { week: "W5", weight: 83.4 },
  { week: "W6", weight: 83.9 },
  { week: "W7", weight: 84.2 },
  { week: "W8", weight: 84.5 },
];

export const MOCK_VOLUME_DATA = [
  { group: "Chest", volume: 12000 },
  { group: "Back", volume: 14500 },
  { group: "Legs", volume: 18000 },
  { group: "Shoulders", volume: 8000 },
  { group: "Arms", volume: 9500 },
];

export const MOCK_RECENT_WORKOUTS = [
  {
    id: "1",
    name: "Push Day (Hypertrophy)",
    date: "Today",
    duration: "65 min",
    exercises: [
      { name: "Incline Dumbbell Press", sets: 4, reps: "8-10", weight: 36, notes: "Felt strong" },
      { name: "Flat Bench Press", sets: 3, reps: "8-10", weight: 80, notes: "" },
      { name: "Cable Crossovers", sets: 3, reps: "12-15", weight: 15, notes: "Good squeeze" },
      { name: "Overhead Tricep Extension", sets: 4, reps: "12-15", weight: 25, notes: "" },
    ]
  },
  {
    id: "2",
    name: "Pull Day (Thickness)",
    date: "Yesterday",
    duration: "70 min",
    exercises: [
      { name: "Barbell Rows", sets: 4, reps: "8", weight: 80, notes: "Strict form" },
      { name: "Lat Pulldowns", sets: 3, reps: "10-12", weight: 60, notes: "" },
      { name: "Face Pulls", sets: 3, reps: "15", weight: 20, notes: "" },
      { name: "Hammer Curls", sets: 4, reps: "10", weight: 15, notes: "" },
    ]
  },
  {
    id: "3",
    name: "Leg Day (Quad Focus)",
    date: "3 days ago",
    duration: "85 min",
    exercises: [
      { name: "Barbell Squats", sets: 4, reps: "6-8", weight: 100, notes: "Deep" },
      { name: "Leg Press", sets: 3, reps: "10-12", weight: 200, notes: "" },
      { name: "Leg Extensions", sets: 3, reps: "15", weight: 60, notes: "Burn" },
      { name: "Calf Raises", sets: 4, reps: "15-20", weight: 40, notes: "" },
    ]
  }
];

export const MOCK_INSIGHTS = [
  { id: 1, text: "Your squat volume dropped 20% this week — consider adding a deload day.", type: "warning" },
  { id: 2, text: "Protein intake has been consistent — keep it up!", type: "success" },
  { id: 3, text: "Sleep quality is affecting recovery — try to get 7+ hours.", type: "info" },
  { id: 4, text: "You've hit a 14-day streak. Your adherence is top 5% of users.", type: "success" }
];

export const MOCK_CHAT_HISTORY = [
  { id: "c1", title: "Chest day plan", date: "2 days ago" },
  { id: "c2", title: "Cutting advice", date: "1 week ago" },
  { id: "c3", title: "Supplement stack", date: "2 weeks ago" }
];

export const MOCK_CHAT_MESSAGES = [
  { id: "m1", role: "user", content: "Hey, I need a good chest workout for today. Hypertrophy focus." },
  { id: "m2", role: "assistant", content: "I've got you. Let's focus on upper chest and a deep stretch. Here is the plan:\n\n1. Incline Dumbbell Press: 4 sets x 8-10 reps\n2. Flat Machine Press: 3 sets x 10-12 reps\n3. Low-to-High Cable Crossovers: 3 sets x 12-15 reps\n4. Push-ups to failure: 2 sets\n\nRest 90 seconds between compound movements. Ready to crush it?" }
];

export const MOCK_AI_RESPONSES = [
  "That's a solid approach. Keep the intensity high and rest strict.",
  "Remember to focus on the eccentric portion of the lift. Time under tension builds mass.",
  "Your recovery is just as important as your lifts. Make sure you are eating enough protein today.",
  "I'm adjusting your next mesocycle based on this. We'll increase the volume slightly.",
  "Don't ego lift. Drop the weight by 10% and perfect the form.",
  "Excellent work. A 14-day streak shows real discipline.",
  "Let's focus on progressive overload. Try to add 2.5kg to your main lifts next week.",
  "If you're feeling fatigued, take an active recovery day. Light cardio and mobility work."
];
