import React, { useState, useEffect } from 'react';
import {
  Dumbbell, Heart, Clock, ShieldCheck, Check, RotateCcw, ZoomIn, X, Sparkles, Activity
} from 'lucide-react';

const HAMSTRING_EXERCISES = [
  {
    id: 'ham-1',
    code: '1',
    category: 'Hip Hinge • Lengthened Strength',
    name: 'Dumbbell Romanian Deadlift (RDL)',
    equipment: 'Light–Moderate Dumbbells (or Bodyweight)',
    dosage: '2–3 sets × 8–10 reps • Slow 3-sec lower',
    image: './hamstring-1-rdl.jpg',
    cues: [
      'Stand tall with a slight, fixed bend in your knees and hold the dumbbells close to the front of your thighs.',
      'Push your hips straight back while keeping your spine flat and chest proud until you feel a comfortable stretch along the back of your thighs.',
      'Exhale smoothly as you drive your hips forward to return to standing—never round your lower back.'
    ]
  },
  {
    id: 'ham-2',
    code: '2',
    category: 'Hip Hinge • Balance & Running Stability',
    name: 'Single-Leg Romanian Deadlift',
    equipment: 'Bodyweight or 1 Light Dumbbell (Wall/Chair Optional)',
    dosage: '2 sets × 6–8 reps / leg',
    image: './hamstring-2-single-leg-rdl.jpg',
    cues: [
      'Stand tall on one leg (rest one fingertip lightly on a wall or chair back if you want extra balance support).',
      'Hinge forward at the hip with a flat back while your free leg extends straight behind you into a smooth line.',
      'Keep your hips square to the floor and press through your standing heel to return upright while exhaling.'
    ]
  },
  {
    id: 'ham-3',
    code: '3',
    category: 'Knee Flexion • Isolated Curl',
    name: 'Stability Ball (or Towel Slider) Hamstring Curl',
    equipment: 'Stability Ball (or Towel on Smooth Floor)',
    dosage: '2–3 sets × 8–12 reps',
    image: './hamstring-3-ball-curl.jpg',
    cues: [
      'Lie on your back on a mat with arms relaxed at your sides and heels resting on a stability ball (or on folded towels on a smooth floor).',
      'Lift your hips into a steady bridge, then pull your heels smoothly toward your glutes while keeping your hips elevated.',
      'Extend your legs back out slowly over 2–3 seconds without letting your lower back sag.'
    ]
  },
  {
    id: 'ham-4',
    code: '4',
    category: 'Knee Flexion • Zero Equipment',
    name: 'Hamstring Walkouts',
    equipment: 'Floor Mat Only (No Equipment)',
    dosage: '2–3 sets × 4–6 walkouts',
    image: './hamstring-4-walkouts.jpg',
    cues: [
      'Start on your back in a comfortable glute bridge with knees bent ~90° and heels planted firmly on the mat.',
      'Keeping your hips lifted, take small, controlled steps forward with your heels until your legs are nearly straight.',
      'Walk your heels back in step by step to the starting bridge, breathing steadily the entire time.'
    ]
  }
];

const STORAGE_KEY = 'optimus_hamstring_guide_v1';

export default function HomeHamstringGuide() {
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
  const totalCount = HAMSTRING_EXERCISES.length;

  return (
    <article className="space-y-8 animate-fade-in font-sans text-stone-900">
      {/* HEADER */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs uppercase tracking-wider border border-emerald-200 inline-flex items-center gap-1.5">
            <Dumbbell className="w-3.5 h-3.5 text-emerald-700" />
            Article 46 • At-Home Hamstring Protocol
          </span>
          <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-700 font-bold text-xs border border-stone-200 inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-700" />
            10–15 Min • 2×/Week at Home
          </span>
        </div>

        <h2 className="text-3xl lg:text-4xl font-extrabold text-stone-900 leading-tight tracking-tight">
          At-Home Hamstring Strength Guide (Step-by-Step Pictures)
        </h2>
        <p className="text-stone-600 text-sm lg:text-base leading-relaxed max-w-3xl">
          Strong, resilient hamstrings protect your knees and lower back, power your running stride, and support healthy aging. Because the hamstrings perform two distinct jobs—<strong>extending the hip</strong> and <strong>flexing the knee</strong>—this home routine pairs two hip-hinge moves with two knee-flexion moves.
        </p>
      </div>

      {/* SAFETY + TWO-JOB OVERVIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 p-5 rounded-2xl bg-gradient-to-r from-rose-950 via-slate-900 to-slate-950 text-white border border-rose-500/40 shadow-md space-y-2.5">
          <div className="flex items-center gap-2 text-rose-300 font-extrabold text-xs uppercase tracking-wider">
            <Heart className="w-4 h-4 text-rose-400" />
            Breathing, Eccentric Control & Joint Safety
          </div>
          <p className="text-sm text-slate-100 leading-relaxed">
            Always <strong>exhale smoothly on the effort</strong>—never hold your breath or strain. Hamstrings respond best to a <strong>slow 2–3 second lowering phase</strong> with light-to-moderate load. Stop each set with <strong>2–3 comfortable reps in reserve</strong> and rest 60–90 seconds between sets.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-emerald-700" />
              Quick Home Pairing
            </div>
            <p className="text-xs text-stone-700 leading-relaxed">
              Pick <strong>1 Hip Hinge</strong> (Moves 1–2) + <strong>1 Knee Flexion</strong> (Moves 3–4) per session, twice a week on non-running days—or do all 4 for a dedicated 15-minute posterior-chain session.
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-emerald-200/80">
            <span className="text-xs font-bold text-emerald-900">
              Checklist: {completedCount}/{totalCount} done
            </span>
            <button
              onClick={resetChecklist}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-100 text-emerald-900 text-xs font-bold border border-emerald-300 transition"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
        </div>
      </div>

      {/* ILLUSTRATED EXERCISES */}
      <div className="space-y-6">
        {HAMSTRING_EXERCISES.map((ex) => {
          const isDone = !!checked[ex.id];
          return (
            <section
              key={ex.id}
              className={`rounded-3xl border overflow-hidden shadow-sm transition ${
                isDone
                  ? 'bg-emerald-50/60 border-emerald-300'
                  : 'bg-white border-stone-200'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Illustration */}
                <div className="lg:col-span-7 bg-white p-3 sm:p-4 flex items-center justify-center relative group border-b lg:border-b-0 lg:border-r border-stone-200">
                  <img
                    src={ex.image}
                    alt={ex.name}
                    onClick={() => setLightboxImg({ src: ex.image, title: `Exercise ${ex.code}: ${ex.name}` })}
                    className="w-full h-auto rounded-2xl object-contain cursor-zoom-in shadow-xs group-hover:scale-[1.01] transition"
                  />
                  <button
                    onClick={() => setLightboxImg({ src: ex.image, title: `Exercise ${ex.code}: ${ex.name}` })}
                    className="absolute bottom-6 right-6 px-3 py-1.5 rounded-full bg-stone-900/80 hover:bg-stone-900 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md transition"
                  >
                    <ZoomIn className="w-3.5 h-3.5" /> Zoom
                  </button>
                </div>

                {/* Instructions */}
                <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold uppercase tracking-wider border border-emerald-200">
                        Move {ex.code}
                      </span>
                      <span className="text-xs font-bold text-stone-500">{ex.category}</span>
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-stone-900 leading-snug">
                        {ex.name}
                      </h3>
                      <p className="text-xs font-bold text-emerald-700 mt-0.5">
                        {ex.dosage}
                      </p>
                      <p className="text-[11px] font-medium text-stone-500 mt-0.5">
                        Equipment: {ex.equipment}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-sm text-stone-700 leading-relaxed">
                      {ex.cues.map((cue, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{cue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => toggleItem(ex.id)}
                    className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-2 transition border ${
                      isDone
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                        : 'bg-stone-100 hover:bg-emerald-50 text-stone-800 border-stone-200'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>{isDone ? 'Completed Today' : 'Mark Move Done'}</span>
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* WEEKLY INTEGRATION TIP */}
      <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="space-y-1 text-xs sm:text-sm text-stone-700 leading-relaxed">
          <div className="font-black text-stone-900 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-emerald-700" />
            How to Pair with Your Running & Strength Schedule
          </div>
          <p>
            Perform these hamstring moves on your <strong>non-running days</strong> (or seamlessly fold 1 hip-hinge + 1 knee-flexion move into your 2×/week At-Home Dumbbell Strength Routine in Article 44). Mild muscle warmth the next day is normal; sharp pulling behind the knee or lower back means shorten the range of motion and lighten the load.
          </p>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-stone-200"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-200 bg-stone-50">
              <span className="font-bold text-sm text-stone-900">{lightboxImg.title}</span>
              <button
                onClick={() => setLightboxImg(null)}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200 transition"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-white flex items-center justify-center">
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                className="max-h-[78vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
