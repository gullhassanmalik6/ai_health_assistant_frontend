export const SPECIALISTS = [
  { id: "general", name: "AI General Physician", short: "General", category: "general", color: "#2f6bff", icon: "🩺", blurb: "Everyday symptoms, fever, infections, and first-line guidance.", concerns: ["Fever", "Cold & cough", "Fatigue", "Headache"] },
  { id: "cardio", name: "AI Cardiologist", short: "Cardiologist", category: "heart", color: "#e11d48", icon: "❤️", blurb: "Heart health guidance, blood pressure, lifestyle, and warning signs.", concerns: ["Chest pain", "High blood pressure", "Rapid heartbeat", "Heart health tips"] },
  { id: "derm", name: "AI Dermatologist", short: "Dermatologist", category: "skin", color: "#f59e0b", icon: "✨", blurb: "Skin, hair, and acne guidance with lifestyle recommendations.", concerns: ["Acne", "Hair fall", "Rash", "Dry skin"] },
  { id: "neuro", name: "AI Neurologist", short: "Neurologist", category: "brain", color: "#7c3aed", icon: "🧠", blurb: "Headaches, sleep, dizziness, and nerve-related questions.", concerns: ["Migraine", "Dizziness", "Numbness", "Sleep issues"] },
  { id: "ortho", name: "AI Orthopedist", short: "Orthopedist", category: "general", color: "#0f766e", icon: "🦴", blurb: "Joints, back pain, posture, and recovery tips.", concerns: ["Back pain", "Knee pain", "Sports injury", "Posture"] },
  { id: "psych", name: "AI Psychiatrist", short: "Psychiatrist", category: "brain", color: "#2563eb", icon: "🌿", blurb: "Stress, mood, and mental wellbeing support — not a replacement for care.", concerns: ["Anxiety", "Low mood", "Stress", "Sleep"] },
  { id: "dentist", name: "AI Dentist", short: "Dentist", category: "general", color: "#06b6d4", icon: "🦷", blurb: "Tooth pain, gums, and oral-care routines.", concerns: ["Toothache", "Bleeding gums", "Sensitivity", "Whitening"] },
  { id: "gyn", name: "AI Gynecologist", short: "Gynecologist", category: "woman", color: "#db2777", icon: "🌸", blurb: "Women’s health questions and cycle-related guidance.", concerns: ["Cycle changes", "PCOS questions", "Pregnancy FAQs", "Hormones"] },
  { id: "pedia", name: "AI Pediatrician", short: "Pediatrician", category: "general", color: "#ea580c", icon: "👶", blurb: "Child health, fever, feeding, and growth questions.", concerns: ["Child fever", "Vaccines", "Feeding", "Rash"] },
  { id: "ent", name: "AI ENT", short: "ENT", category: "general", color: "#4f46e5", icon: "👂", blurb: "Ear, nose, throat, sinus, and allergy-related questions.", concerns: ["Sinus", "Sore throat", "Hearing", "Allergy"] },
  { id: "eye", name: "AI Ophthalmologist", short: "Eye", category: "general", color: "#0891b2", icon: "👁️", blurb: "Eye strain, redness, and vision-care basics.", concerns: ["Eye strain", "Redness", "Dry eyes", "Blurred vision"] },
  { id: "nutrition", name: "AI Nutritionist", short: "Nutrition", category: "general", color: "#65a30d", icon: "🥗", blurb: "Meals, hydration, and healthier everyday eating.", concerns: ["Weight", "Diet plan", "Hydration", "Energy"] },
];

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "general", label: "General" },
  { id: "heart", label: "Heart" },
  { id: "brain", label: "Brain" },
  { id: "skin", label: "Skin" },
  { id: "woman", label: "Woman" },
];

export const TOOLS = [
  { id: "assistant", name: "AI Health Assistant", to: "/app/chat", icon: "🤖" },
  { id: "symptoms", name: "Symptom Checker", to: "/app/health", icon: "🔍" },
  { id: "reports", name: "Report Analyzer", to: "/app/premium", icon: "📄" },
  { id: "rx", name: "Prescription Reader", to: "/app/premium", icon: "💊" },
];

export const TIPS = [
  {
    id: "hydrate",
    title: "Stay Hydrated 💧",
    summary: "Start your morning with a glass of water to boost energy and focus.",
    body: "Most adults feel better when they sip water through the day rather than waiting until they are thirsty. Keep a bottle at your desk, add lemon if it helps you drink more, and ease up on sugary drinks. Hydration supports energy, skin, digestion, and concentration.",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "walk",
    title: "Walk 20 minutes",
    summary: "A brisk 20-minute walk can lift mood and support heart health.",
    body: "You do not need a gym to help your heart. A purposeful walk after lunch or in the evening improves circulation, eases stiffness, and often improves sleep. If you are new to activity, start with 10 minutes and build up.",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "sleep",
    title: "Protect your sleep",
    summary: "A consistent bedtime is one of the highest-leverage health habits.",
    body: "Aim for a wind-down hour: dim lights, put the phone away, and keep caffeine earlier in the day. Seven to nine hours is a useful target for most adults, but consistency matters as much as duration.",
    image: "https://images.unsplash.com/photo-1520206183501-b80df61043c2?auto=format&fit=crop&w=1400&q=80",
  },
];

export const POPULAR = ["Cardiologist", "Skin allergy", "Hair fall", "Back pain", "Acne", "Fever", "Headache"];
