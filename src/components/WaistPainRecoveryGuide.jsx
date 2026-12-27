import React, { useState, useEffect } from 'react';
import {
  Activity, ShieldCheck, Clock, CheckCircle2, RotateCcw,
  AlertTriangle, Sparkles, ZoomIn, X, Heart, Check
} from 'lucide-react';

const RELEASE_EXERCISES = [
  {
    id: 'release-1',
    num: 1,
    name: 'Supine Knee-to-Chest',
    dosage: '30 sec each side, then both knees',
    target: 'Lower Back Decompression',
    cue: 'Lie on your back and gently pull one knee toward your chest while keeping the other leg bent (foot on floor) or straight. Unloads the lower back right away.'
  },
  {
    id: 'release-2',
    num: 2,
    name: 'Lying Spinal Twist',
    dosage: '30 sec each side',
    target: 'Waist, QL & Obliques',
    cue: 'Lie on your back with knees bent, keep your shoulders flat on the floor, and slowly drop both knees to one side. Directly releases tension around the waist and obliques.'
  },
  {
    id: 'release-3',
    num: 3,
    name: 'Kneeling Hip Flexor + Side Reach',
    dosage: '30 sec each side',
    target: 'Hip Flexors & Side Waist (QL)',
    cue: 'Half-kneel on a cushion/mat (one foot forward, one knee down). Gently tuck your tailbone under until you feel a stretch at the front of the back hip, then raise that same-side arm overhead and lean slightly away.'
  },
  {
    id: 'release-4',
    num: 4,
    name: 'Figure-4 Glute Stretch',
    dosage: '30 sec each side',
    target: 'Glutes & Piriformis',
    cue: 'Lie on your back, cross your right ankle over your left knee, and gently pull your left thigh toward you. Tight glutes often pull directly on the lower back and waist.'
  }
];

const STABILITY_EXERCISES = [
  {
    id: 'stab-1',
    num: 1,
    name: 'Glute Bridges',
    dosage: '2 sets × 10–12 slow reps',
    target: 'Glutes & Posterior Chain',
    cue: "Lie on your back, knees bent, feet flat hip-width apart. Squeeze your glutes to lift your hips into a straight line from shoulders to knees—don't over-arch your lower back."
  },
  {
    id: 'stab-2',
    num: 2,
    name: 'Bird-Dog',
    dosage: '2 sets × 6–8 slow reps / side',
    target: 'Deep Core & Anti-Rotation',
    cue: 'On hands and knees, tighten your abs gently and extend your opposite arm and leg slowly without letting your hips tilt or twist. Pause 2 seconds, then switch sides.'
  },
  {
    id: 'stab-3',
    num: 3,
    name: 'Dead Bug (Heel Taps)',
    dosage: '2 sets × 6–8 slow reps / side',
    target: 'Anterior Core & Lumbar Control',
    cue: 'Lie on your back with knees bent at 90° above your hips. Keep your lower back gently pressed into the floor while slowly lowering one heel to tap the mat, then return and switch.'
  },
  {
    id: 'stab-4',
    num: 4,
    name: 'Side Plank from Knees',
    dosage: '2 × 15–20 sec / side',
    target: 'Side Waist (QL) & Hip Stabilizers',
    cue: 'Prop on your forearm with knees bent behind you (up to ~90° if steadier) and lift your hips into a straight line. Directly strengthens the side-waist and hip stabilizers that protect your waist while running.'
  }
];

const STORAGE_KEY = 'optimus_waist_pain_checklist_v1';

export default function WaistPainRecoveryGuide() {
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
  const totalCount = RELEASE_EXERCISES.length + STABILITY_EXERCISES.length;

  return (
    <article className="space-y-8 animate-fade-in font-sans text-stone-900">
      {/* HEADER */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3.5 py-1 rounded-full bg-teal-100 text-teal-900 font-bold text-xs uppercase tracking-wider border border-teal-200 inline-flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-teal-700" />
            Article 43 • Running Recovery & Mobility
          </span>
          <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-700 font-bold text-xs border border-stone-200 inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-700" />
            8–10 Min • Zero Equipment
          </span>
        </div>

        <h2 className="text-3xl lg:text-4xl font-extrabold text-stone-900 leading-tight tracking-tight">
          Post-Run Waist & Lower Back Exercise Guide
        </h2>
        <p className="text-stone-600 text-sm lg:text-base leading-relaxed max-w-3xl">
          A gentle, zero-equipment two-part routine designed to release post-run waist and lower-back tightness right after running—and build the core and hip stability between runs that keeps it from coming back.
        </p>
      </div>

      {/* WHY IT HAPPENS + INTERACTIVE PROGRESS BAR */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 text-white border border-slate-700 shadow-md space-y-2.5">
          <div className="flex items-center gap-2 text-teal-300 font-extrabold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            Why Waist Pain Happens After Running
          </div>
          <p className="text-sm text-slate-200 leading-relaxed">
            Waist and lower-back aching after running usually comes from tight <strong className="text-white">hip flexors, glutes, and side-waist muscles (quadratus lumborum / obliques)</strong> picking up extra load when your core and glutes fatigue late in a run.
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            <strong>Part 1 (4 min)</strong> immediately unloads and lengthens those tight tissues after your run. <strong>Part 2 (5 min, 3×/week)</strong> strengthens the glutes and deep stabilizers so your waist doesn&apos;t have to overwork next time.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                Session Checklist
              </span>
              <span className="text-xs font-mono font-black text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
                {completedCount} / {totalCount}
              </span>
            </div>
            <p className="text-xs text-stone-600">
              Tap any exercise card below to check it off as you go.
            </p>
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
            Reset Checklist
          </button>
        </div>
      </div>

      {/* PART 1: RIGHT AFTER RUNNING */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
              Part 1 • Right After Running
            </span>
            <h3 className="text-2xl font-extrabold text-stone-900">
              Gentle Release & Decompression (4 min)
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-900 border border-teal-200 text-xs font-bold">
            Hold 30 sec per side • Breathe slowly
          </span>
        </div>

        {/* Illustrated 2x2 Chart 1 */}
        <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm">
          <div
            onClick={() => setLightboxImg({ src: './waist-release-guide.jpg', title: 'Part 1: Post-Run Waist & Lower Back Release (4 min)' })}
            className="relative cursor-zoom-in group"
          >
            <img
              src="./waist-release-guide.jpg"
              alt="Post-Run Waist & Lower Back Release Guide"
              className="w-full h-auto object-contain bg-[#FAF8F5]"
            />
            <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-stone-900/80 text-white text-xs font-bold inline-flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition no-print">
              <ZoomIn className="w-3.5 h-3.5" />
              Click to Enlarge
            </div>
          </div>
        </div>

        {/* 4 Release Exercise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RELEASE_EXERCISES.map((ex) => {
            const isDone = !!checked[ex.id];
            return (
              <div
                key={ex.id}
                onClick={() => toggleItem(ex.id)}
                className={`p-5 rounded-2xl border transition cursor-pointer space-y-2.5 ${
                  isDone
                    ? 'bg-emerald-50/80 border-emerald-400 shadow-xs'
                    : 'bg-stone-50 border-stone-200 hover:border-teal-400 hover:bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono font-black text-xs shrink-0 ${
                      isDone ? 'bg-emerald-600 text-white' : 'bg-teal-700 text-white'
                    }`}>
                      {isDone ? <Check className="w-4 h-4" /> : ex.num}
                    </span>
                    <div>
                      <h4 className={`font-extrabold text-sm sm:text-base ${isDone ? 'text-emerald-950 line-through' : 'text-stone-900'}`}>
                        {ex.name}
                      </h4>
                      <span className="text-[11px] font-bold text-teal-800">{ex.target}</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-stone-700 border border-stone-200 text-[11px] font-mono font-bold shrink-0">
                    {ex.dosage}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {ex.cue}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* PART 2: BETWEEN RUNS */}
      <section className="space-y-5 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
              Part 2 • Between Runs (3×/Week)
            </span>
            <h3 className="text-2xl font-extrabold text-stone-900">
              Core & Hip Stability for Runners (5 min)
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold">
            Slow & controlled • Neutral lower back
          </span>
        </div>

        {/* Illustrated 2x2 Chart 2 */}
        <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm">
          <div
            onClick={() => setLightboxImg({ src: './waist-core-stability-guide.jpg', title: 'Part 2: Core & Hip Stability for Runners (5 min, 3×/week)' })}
            className="relative cursor-zoom-in group"
          >
            <img
              src="./waist-core-stability-guide.jpg"
              alt="Core & Hip Stability for Runners Guide"
              className="w-full h-auto object-contain bg-[#FAF8F5]"
            />
            <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-stone-900/80 text-white text-xs font-bold inline-flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition no-print">
              <ZoomIn className="w-3.5 h-3.5" />
              Click to Enlarge
            </div>
          </div>
        </div>

        {/* 4 Stability Exercise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STABILITY_EXERCISES.map((ex) => {
            const isDone = !!checked[ex.id];
            return (
              <div
                key={ex.id}
                onClick={() => toggleItem(ex.id)}
                className={`p-5 rounded-2xl border transition cursor-pointer space-y-2.5 ${
                  isDone
                    ? 'bg-emerald-50/80 border-emerald-400 shadow-xs'
                    : 'bg-stone-50 border-stone-200 hover:border-amber-400 hover:bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono font-black text-xs shrink-0 ${
                      isDone ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
                    }`}>
                      {isDone ? <Check className="w-4 h-4" /> : ex.num}
                    </span>
                    <div>
                      <h4 className={`font-extrabold text-sm sm:text-base ${isDone ? 'text-emerald-950 line-through' : 'text-stone-900'}`}>
                        {ex.name}
                      </h4>
                      <span className="text-[11px] font-bold text-amber-800">{ex.target}</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-stone-700 border border-stone-200 text-[11px] font-mono font-bold shrink-0">
                    {ex.dosage}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {ex.cue}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SAFETY & PRO TIPS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
          <div className="flex items-center gap-2 text-amber-900 font-extrabold text-xs uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            Quick Safety Rules
          </div>
          <ul className="text-xs sm:text-sm text-stone-700 space-y-1.5 list-disc pl-4">
            <li>Everything should feel like a <strong>mild stretch or gentle muscle burn</strong>—skip any move that causes sharp, pinching, or radiating pain.</li>
            <li>If waist pain lingers after runs, worsens over 1–2 weeks, radiates into a leg/groin, or feels deep/internal rather than muscular, check in with a doctor or physical therapist.</li>
          </ul>
        </div>

        <div className="p-5 rounded-2xl bg-teal-50 border border-teal-200 space-y-2">
          <div className="flex items-center gap-2 text-teal-900 font-extrabold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-teal-700" />
            Form Tip: Side Plank from Knees
          </div>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            For <strong>Side Plank from Knees</strong>, you can bend your knees further back (up to ~90°) if that feels steadier on your hips and lower back. Always breathe smoothly—never hold your breath during holds.
          </p>
        </div>
      </div>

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
