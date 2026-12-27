import React, { useState, useEffect } from 'react';
import {
  Dumbbell, Heart, Brain, Flame, Clock, ShieldCheck,
  Check, RotateCcw, ZoomIn, X, Watch, Sparkles
} from 'lucide-react';

const DUMBBELL_EXERCISES = [
  {
    id: 'db-1',
    code: '1',
    name: 'Dumbbell Chair Squats (Goblet Hold)',
    targets: 'Legs, Glutes & Metabolic Engine',
    dosage: '2–3 sets × 8–12 reps',
    image: './dumbbell-1-chair-squats.jpg',
    cues: [
      'Hold one dumbbell vertically at chest height with both hands.',
      'Sit back gently until you lightly tap a sturdy dining chair, then stand smoothly while exhaling.'
    ]
  },
  {
    id: 'db-2',
    code: '2',
    name: 'One-Arm Dumbbell Row',
    targets: 'Upper Back & Running Posture',
    dosage: '2–3 sets × 8–12 reps / arm',
    image: './dumbbell-2-one-arm-row.jpg',
    cues: [
      'Support one hand firmly on a sturdy chair or counter with a flat, neutral back.',
      'Pull the dumbbell smoothly toward your hip while exhaling, squeezing your shoulder blade back. Switch sides.'
    ]
  },
  {
    id: 'db-3',
    code: '3',
    name: 'Dumbbell Floor Press',
    targets: 'Chest, Shoulders & Arms',
    dosage: '2–3 sets × 8–12 reps',
    image: './dumbbell-3-floor-press.jpg',
    cues: [
      'Lie on a mat with knees bent and elbows resting comfortably on the floor at ~45° from your torso.',
      'Press both dumbbells smoothly straight up while exhaling, then lower with control until elbows touch the mat.'
    ]
  },
  {
    id: 'db-4',
    code: '4',
    name: 'Dumbbell Glute Bridges',
    targets: 'Hips & Posterior Chain for Running',
    dosage: '2–3 sets × 8–12 reps',
    image: './dumbbell-4-glute-bridges.jpg',
    cues: [
      'Lie on a mat with knees bent and rest one dumbbell securely across your hips with both hands.',
      'Drive through your heels to lift hips into a straight line, pause 2 seconds, and lower slowly.'
    ]
  },
  {
    id: 'db-5',
    code: '5',
    name: 'Standing Dumbbell Heel Raises',
    targets: 'Calves, Ankles & Running Economy',
    dosage: '2–3 sets × 10–12 reps',
    image: './dumbbell-5-heel-raises.jpg',
    cues: [
      'Rest one hand lightly on a chair back for balance and hold a dumbbell in the other hand.',
      'Rise smoothly onto the balls of both feet while exhaling, pause 1 second at the top, and lower slowly. Switch hands between sets.'
    ]
  },
  {
    id: 'db-6a',
    code: '6A',
    name: "Dumbbell Farmer's Carry",
    targets: 'Grip Strength, Core & Longevity',
    dosage: '2–3 × 30–45 sec walk',
    image: './dumbbell-6a-farmers-carry.jpg',
    cues: [
      'Stand tall with shoulders pulled back and down, holding a dumbbell firmly in each hand at your sides.',
      'Walk steadily for 30–45 seconds while breathing smoothly—grip strength is one of the strongest clinical markers of longevity and cognitive health.'
    ]
  },
  {
    id: 'db-6b',
    code: '6B',
    name: 'Single-Leg Balance',
    targets: 'Brain Health, Cerebellar Coordination & Fall Prevention',
    dosage: '2 × 20–30 sec / leg',
    image: './dumbbell-6b-single-leg-balance.jpg',
    cues: [
      'Stand tall beside a sturdy chair, hovering your hand lightly above the chair back for safety.',
      'Hold 20–30 seconds per leg while keeping your eyes level and breathing steadily.'
    ]
  }
];

const STORAGE_KEY = 'optimus_dumbbell_routine_v1';

export default function HomeDumbbellStrengthRoutine() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore storage errors
    }
  }, [checked]);

  const toggleItem = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => setChecked({});

  const completedCount = Object.values(checked).filter(Boolean).length;
  const totalCount = DUMBBELL_EXERCISES.length;

  return (
    <article className="space-y-8 animate-fade-in font-sans text-stone-900">
      {/* HEADER */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs uppercase tracking-wider border border-emerald-200 inline-flex items-center gap-1.5">
            <Dumbbell className="w-3.5 h-3.5 text-emerald-700" />
            Article 44 • At-Home Strength Protocol
          </span>
          <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-700 font-bold text-xs border border-stone-200 inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-700" />
            ~25 Min • 2×/Week (Non-Running Days)
          </span>
        </div>

        <h2 className="text-3xl lg:text-4xl font-extrabold text-stone-900 leading-tight tracking-tight">
          At-Home Dumbbell Strength Routine (2×/Week)
        </h2>
        <p className="text-stone-600 text-sm lg:text-base leading-relaxed max-w-3xl">
          A joint-friendly, illustrated 6-move home routine designed specifically to pair with your Zone 2 runs—preserving lean muscle mass (<strong>Metabolic Age</strong>), stimulating neuroplasticity (<strong>Brain Health</strong>), and reinforcing running economy safely at home.
        </p>
      </div>

      {/* CRITICAL CARDIAC BREATHING & SAFETY RULE */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-950 via-slate-900 to-slate-950 text-white border border-rose-500/40 shadow-md space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-rose-300 font-extrabold text-xs uppercase tracking-wider">
            <Heart className="w-4 h-4 text-rose-400" />
            Breathing & Cardiac Safety Rule (Moderate Aortic Insufficiency)
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[11px] font-bold inline-flex items-center gap-1">
            <Watch className="w-3.5 h-3.5" />
            Apple Watch: Functional Strength Training
          </span>
        </div>
        <p className="text-sm text-slate-100 leading-relaxed">
          Always <strong>exhale smoothly on every lift or press</strong> — never hold your breath or strain (no Valsalva maneuver). Stop each set with <strong>2–3 comfortable reps left in reserve</strong> and rest <strong>60–90 seconds</strong> between sets.
        </p>
        <p className="text-xs text-slate-300">
          <strong>Target Volume:</strong> 2 non-consecutive days/week (non-running days) · 2–3 sets × 8–12 controlled reps per exercise. Start <em>Functional Strength Training</em> on your Apple Watch so Health Auto Export logs each session automatically.
        </p>
      </div>

      {/* WHY IT PAIRS WITH ZONE 2 + CHECKLIST TRACKER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-1.5">
          <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-xs uppercase tracking-wider">
            <Flame className="w-4 h-4 text-emerald-700" />
            Metabolic Age & Lean Mass
          </div>
          <p className="text-xs text-stone-700 leading-relaxed">
            Running builds mitochondrial aerobic efficiency, while resistance training preserves and builds lean skeletal muscle—raising resting metabolic rate and insulin sensitivity.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-1.5">
          <div className="flex items-center gap-2 text-indigo-900 font-extrabold text-xs uppercase tracking-wider">
            <Brain className="w-4 h-4 text-indigo-700" />
            Brain Health & Myokines
          </div>
          <p className="text-xs text-stone-700 leading-relaxed">
            Strength + grip + single-leg balance release BDNF, IGF-1, and irisin while engaging cerebellar coordination—directly supporting memory, executive function, and fall prevention.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
              Workout Progress
            </span>
            <span className="text-xs font-mono font-black text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
              {completedCount} / {totalCount}
            </span>
          </div>
          <div className="w-full h-2.5 bg-emerald-200/70 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-300 rounded-full"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </div>
          <button
            onClick={resetChecklist}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 text-xs font-bold border border-emerald-300 transition no-print"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Session
          </button>
        </div>
      </div>

      {/* ILLUSTRATED EXERCISE CARDS */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              Step-by-Step Visual Guide
            </span>
            <h3 className="text-2xl font-extrabold text-stone-900">
              The 6-Move Illustrated Dumbbell Sequence
            </h3>
          </div>
          <span className="text-xs text-stone-500 font-medium">
            Click any illustration to zoom • Tap the check button to mark done
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {DUMBBELL_EXERCISES.map((ex) => {
            const isDone = !!checked[ex.id];
            return (
              <div
                key={ex.id}
                className={`rounded-2xl border overflow-hidden transition shadow-xs ${
                  isDone
                    ? 'bg-emerald-50/70 border-emerald-400'
                    : 'bg-white border-stone-200'
                }`}
              >
                {/* Card Top Header */}
                <div className="px-5 py-3.5 bg-stone-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-1 rounded-xl font-mono font-black text-xs ${
                      isDone ? 'bg-emerald-600 text-white' : 'bg-stone-900 text-emerald-300'
                    }`}>
                      {ex.code}
                    </span>
                    <div>
                      <h4 className={`font-extrabold text-base sm:text-lg leading-tight ${
                        isDone ? 'text-emerald-950 line-through' : 'text-stone-900'
                      }`}>
                        {ex.name}
                      </h4>
                      <span className="text-xs font-bold text-emerald-800">{ex.targets}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-white text-stone-800 border border-stone-300 text-xs font-mono font-bold">
                      {ex.dosage}
                    </span>
                    <button
                      onClick={() => toggleItem(ex.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition no-print ${
                        isDone
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white hover:bg-emerald-50 text-stone-800 border-stone-300'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      {isDone ? 'Done' : 'Mark Done'}
                    </button>
                  </div>
                </div>

                {/* Illustration + Cues */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  <div
                    onClick={() => setLightboxImg({ src: ex.image, title: `${ex.code}. ${ex.name}` })}
                    className="lg:col-span-8 bg-[#FAF8F5] relative cursor-zoom-in group border-b lg:border-b-0 lg:border-r border-stone-200"
                  >
                    <img
                      src={ex.image}
                      alt={`${ex.code}. ${ex.name}`}
                      className="w-full h-auto object-contain"
                    />
                    <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-stone-900/75 text-white text-[11px] font-bold inline-flex items-center gap-1 opacity-85 group-hover:opacity-100 transition no-print">
                      <ZoomIn className="w-3 h-3" />
                      Zoom
                    </div>
                  </div>

                  <div className="lg:col-span-4 p-5 flex flex-col justify-center space-y-3">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                      Form & Breathing Cues
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed list-disc pl-4">
                      {ex.cues.map((cue, idx) => (
                        <li key={idx}>{cue}</li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-stone-200/80 text-[11px] font-semibold text-emerald-900 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      Exhale smoothly on effort • 60–90s rest
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 no-print"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-stone-700"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-stone-900 text-white">
              <span className="font-bold text-sm">{lightboxImg.title}</span>
              <button
                onClick={() => setLightboxImg(null)}
                className="p-1.5 rounded-lg hover:bg-stone-800 transition"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img src={lightboxImg.src} alt={lightboxImg.title} className="w-full max-h-[82vh] object-contain bg-[#FAF8F5]" />
          </div>
        </div>
      )}
    </article>
  );
}
