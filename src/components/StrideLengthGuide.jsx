import React, { useState, useEffect, useRef } from 'react';
import {
  Activity, Clock, Check, RotateCcw, ZoomIn, X, Watch, Sparkles, ShieldCheck, Calendar, ExternalLink, PlayCircle
} from 'lucide-react';

const STRIDE_STEPS = [
  {
    id: 'stride-1',
    stepNum: 'Step 1A',
    timing: 'Before Every Run • 1 min',
    name: 'Long-Step Hip Stretch',
    dosage: '30 seconds each side',
    image: './stride-1-hip-stretch.jpg',
    cues: [
      'Stand tall beside a wall or railing with one hand resting lightly on it for balance.',
      'Take a comfortable step forward with one foot, keeping your back heel slightly lifted.',
      'Keep your chest tall and shift your hips gently forward an inch or two until you feel a light stretch at the front of your back hip. Hold 30 seconds, then switch sides.'
    ]
  },
  {
    id: 'stride-2',
    stepNum: 'Step 1B',
    timing: 'Before Every Run • 1 min',
    name: 'Pendulum Leg Swings',
    dosage: '10 easy swings each leg',
    image: './stride-2-leg-swings.jpg',
    cues: [
      'Stand tall with one hand resting on a wall, fence, or railing for balance.',
      'Gently swing your outside leg forward and backward like a relaxed pendulum.',
      'Focus on letting your leg swing smoothly behind you without arching your lower back.'
    ]
  },
  {
    id: 'stride-3',
    stepNum: 'Step 2',
    timing: 'While You Run • Pick 1 Cue Per Run',
    name: 'Push Behind You (Never Reach Forward)',
    dosage: 'Easy feel during your Zone 2 run',
    image: './stride-3-running-cues.jpg',
    cues: [
      'Run tall: imagine a gentle string pulling the top of your head upward—do not bend forward at the waist.',
      'Land softly right underneath your hips—never reach your front foot far out ahead (reaching forward acts like a brake).',
      'Swing your elbows smoothly backward past your ribs; your legs naturally open up behind you like pushing off a kick scooter.'
    ]
  },
  {
    id: 'stride-4',
    stepNum: 'Step 4',
    timing: 'Twice a Week at Home • 3 min',
    name: 'Two Simple Home "Push-Off" Moves',
    dosage: '2 sets of 12 tiptoe raises • 2 sets of 10 hip lifts',
    image: './stride-4-home-spring.jpg',
    cues: [
      'Slow Tiptoe Raises: rest your fingertips lightly on the back of a sturdy chair or counter, rise slowly onto your tiptoes, pause 1 second, and lower slowly (2 × 12).',
      'Floor Hip Lifts: lie on your back on a mat with knees bent and feet flat, push through your heels to lift your hips into a gentle straight line from shoulders to knees, pause 2 seconds, and lower slowly (2 × 10).'
    ]
  }
];

const FOUR_WEEK_PLAN = [
  {
    week: 'Week 1',
    focus: 'Loosen Hips + Land Under You',
    action: 'Do Steps 1A & 1B (2 min) before every run. During your run, focus only on standing tall and letting your feet land right underneath you.'
  },
  {
    week: 'Week 2',
    focus: 'Elbows Back + Home Push-Off',
    action: 'Keep Week 1, add swinging your elbows smoothly backward on runs, and do the 2 home exercises (Step 4) twice this week.'
  },
  {
    week: 'Week 3',
    focus: 'First "Smooth Glides"',
    action: 'Near the end of one run (when warmed up and pain-free), add 3 × 15 seconds of slightly smoother, flowing running with 1 minute of easy jogging between each.'
  },
  {
    week: 'Week 4',
    focus: 'Build Your Natural Stride',
    action: 'Do 3–4 × 20-second Smooth Glides on two runs this week, and check your Apple Watch Ultra 4 stride length and heart rate.'
  }
];

const STORAGE_KEY = 'optimus_stride_guide_v1';

export default function StrideLengthGuide() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [lightboxImg, setLightboxImg] = useState(null);
  const tweetContainerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore storage errors
    }
  }, [checked]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.twttr && window.twttr.widgets) {
      window.twttr.widgets.load(tweetContainerRef.current);
      return;
    }
    const existingScript = document.querySelector('script[src*="platform.twitter.com/widgets.js"], script[src*="platform.x.com/widgets.js"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => {
        if (window.twttr && window.twttr.widgets) {
          window.twttr.widgets.load(tweetContainerRef.current);
        }
      });
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.async = true;
    script.charset = 'utf-8';
    script.onload = () => {
      if (window.twttr && window.twttr.widgets) {
        window.twttr.widgets.load(tweetContainerRef.current);
      }
    };
    document.body.appendChild(script);
  }, []);

  const toggleItem = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => setChecked({});

  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <article className="space-y-8 animate-fade-in font-sans text-stone-900">
      {/* HEADER */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs uppercase tracking-wider border border-emerald-200 inline-flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-emerald-700" />
            Article 45 • Illustrated Running Form Guide
          </span>
          <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-700 font-bold text-xs border border-stone-200 inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-700" />
            Plain English • Step-by-Step Pictures
          </span>
        </div>

        <h2 className="text-3xl lg:text-4xl font-extrabold text-stone-900 leading-tight tracking-tight">
          Step-by-Step Visual Guide to a Longer, Smoother Stride
        </h2>
        <p className="text-stone-600 text-sm lg:text-base leading-relaxed max-w-3xl">
          A simple, picture-guided 4-week plan to open up your running stride safely—without forcing big steps, without muscle jargon, and without bothering your lower back or waist.
        </p>
      </div>

      {/* GOLDEN RULE + APPLE WATCH ULTRA 4 TRACKER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 p-5 rounded-2xl bg-gradient-to-br from-emerald-950 via-teal-900 to-stone-900 text-white border border-emerald-800 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-emerald-300 font-extrabold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            The One Golden Rule
          </div>
          <p className="text-base font-bold text-white leading-snug">
            Lengthen your stride <span className="text-emerald-300">behind</span> you—never by reaching your foot farther <span className="text-rose-300">in front</span> of you.
          </p>
          <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
            Reaching your foot out in front acts like a brake on every step and jars your knees and lower back. A naturally longer stride happens when your hips are loose enough for your leg to swing smoothly behind you while your foot still lands lightly right underneath you.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-xs uppercase tracking-wider">
              <Watch className="w-4 h-4 text-emerald-700" />
              Apple Watch Ultra 4 Check
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white border border-emerald-200">
                <div className="text-[10px] font-bold text-stone-500 uppercase">Current (Dec 26)</div>
                <div className="text-lg font-black text-stone-900">~62 cm</div>
                <div className="text-[10px] text-emerald-700 font-semibold">110 BPM • 337ms</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-emerald-200">
                <div className="text-[10px] font-bold text-stone-500 uppercase">4-Week Goal</div>
                <div className="text-lg font-black text-emerald-700">65–68 cm</div>
                <div className="text-[10px] text-stone-600 font-semibold">110–124 BPM • Easy</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-emerald-200/80">
            <span className="text-xs font-bold text-emerald-900">
              Checklist: {completedCount}/{STRIDE_STEPS.length} done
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

      {/* 4-FRAME SLOW-MOTION PUSH-BACK SEQUENCE */}
      <section className="rounded-3xl bg-white border border-stone-200 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold uppercase tracking-wider border border-emerald-200">
              Slow-Motion Breakdown • Left (L) &amp; Right (R) Labeled
            </span>
            <h3 className="text-xl font-black text-stone-900">
              How a Smooth Push-Back Stride Works (4 Frames)
            </h3>
            <p className="text-xs text-stone-600">
              <strong className="text-emerald-700">Green (R) = Right Foot (near leg)</strong> • <strong className="text-blue-700">Blue (L) = Left Foot (far leg)</strong>. Both feet repeat the exact same 4 steps on every stride.
            </p>
          </div>
          <button
            onClick={() => setLightboxImg({ src: './stride-pushback-sequence-labeled.jpg', title: '4-Frame Slow-Motion Running Stride & Push-Back Sequence (Left & Right Labeled)' })}
            className="px-3 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition"
          >
            <ZoomIn className="w-3.5 h-3.5" /> Zoom Full View
          </button>
        </div>

        <div className="bg-white p-3 sm:p-5 flex items-center justify-center border-b border-stone-200">
          <img
            src="./stride-pushback-sequence-labeled.jpg"
            alt="4-Frame Slow-Motion Running Stride and Push-Back Sequence with Left (L) and Right (R) Foot Labels"
            onClick={() => setLightboxImg({ src: './stride-pushback-sequence-labeled.jpg', title: '4-Frame Slow-Motion Running Stride & Push-Back Sequence (Left & Right Labeled)' })}
            className="w-full h-auto rounded-2xl object-contain cursor-zoom-in"
          />
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
            <div className="font-black text-emerald-900">1. Land Under Hips (Right Foot R)</div>
            <p className="text-stone-600 leading-relaxed">
              Your <strong className="text-emerald-800">Right Foot (R, Green)</strong> lands lightly right on the vertical hip line with a soft, balanced knee—no heel braking out in front. Your <strong className="text-blue-700">Left Foot (L, Blue)</strong> trails behind.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
            <div className="font-black text-emerald-900">2. Push Back (Left Foot L)</div>
            <p className="text-stone-700 leading-relaxed">
              Your <strong className="text-blue-700">Left Foot (L, Blue)</strong> sweeps the ground backward behind your hips using your glutes, hamstrings, and calf like a kick scooter while your <strong className="text-emerald-800">Right Foot (R, Green)</strong> moves forward.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
            <div className="font-black text-emerald-900">3. Open Behind (Left Leg L)</div>
            <p className="text-stone-600 leading-relaxed">
              Your <strong className="text-blue-700">Left Leg (L, Blue)</strong> extends smoothly behind you at toe-off while your opposite elbow swings back past your ribs and your <strong className="text-emerald-800">Right Foot (R, Green)</strong> lands ahead.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
            <div className="font-black text-emerald-900">4. Relaxed Swing (Left L • Right R)</div>
            <p className="text-stone-600 leading-relaxed">
              Your <strong className="text-blue-700">Left Heel (L, Blue)</strong> folds up naturally behind to swing forward effortlessly while your <strong className="text-emerald-800">Right Foot (R, Green)</strong> supports you cleanly on the ground.
            </p>
          </div>
        </div>

        <div className="mx-5 sm:mx-6 mb-5 sm:mb-6 p-4 rounded-2xl bg-emerald-950 text-white border border-emerald-800 space-y-1.5 text-xs sm:text-sm">
          <div className="font-extrabold text-emerald-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <Watch className="w-3.5 h-3.5" />
            Zone 2 Reality Check (110–124 BPM)
          </div>
          <p className="text-stone-100 leading-relaxed">
            <strong>Do not force a big back-kick during Zone 2 runs.</strong> Wide rear extension only happens at faster speeds; forcing it at easy pace will push your heart rate above 124 BPM. During Zone 2, keep your stride short, quiet, and compact—focus only on <strong>landing softly under your hips</strong>. Real stride gains at the same heart rate come gradually from hip mobility, at-home hamstring/glute strength (Article 46), and optional 15-second Smooth Glides at the end of a run.
          </p>
        </div>
      </section>

      {/* LIVE VIDEO FORM REFERENCE: KNEE BEND & HIP HEIGHT */}
      <section className="rounded-3xl bg-white border border-stone-200 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold uppercase tracking-wider border border-emerald-200 inline-flex items-center gap-1.5">
              <PlayCircle className="w-3.5 h-3.5 text-emerald-700" />
              9-Second Video Cue • @GymFiesta
            </span>
            <h3 className="text-xl font-black text-stone-900">
              Find the Sweet Spot: Tall Hips &amp; Balanced Knee Bend
            </h3>
          </div>
          <a
            href="https://x.com/GymFiesta/status/2137421145204756543"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-stone-900 hover:bg-black text-white text-xs font-bold shadow-xs transition"
          >
            <span>Watch on X</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Embedded X Video */}
          <div
            ref={tweetContainerRef}
            className="lg:col-span-6 flex justify-center bg-stone-50 rounded-2xl border border-stone-200 p-3 sm:p-4 min-h-[260px]"
          >
            <blockquote className="twitter-tweet" data-media-max-width="560">
              <p lang="en" dir="ltr">
                🏃‍♂️ To improve your running form, find the balance between landing with your knee too straight and running with your knee overly bent.
              </p>
              &mdash; Gym Fiesta (@GymFiesta){' '}
              <a href="https://twitter.com/GymFiesta/status/2137421145204756543?ref_src=twsrc%5Etfw">
                December 28, 2026
              </a>
            </blockquote>
          </div>

          {/* Coaching Breakdown */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-sm text-stone-700 leading-relaxed">
              Landing with a straight, locked knee out in front acts like a brake—but sinking into an overly bent knee is just as costly. Watch the side-by-side red vs. green hip height lines in this clip:
            </p>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200 space-y-1">
                <div className="font-black text-rose-900">❌ 0:00–0:04 • Overly Bent Knee (&ldquo;Sitting&rdquo; Stance)</div>
                <p className="text-stone-700 leading-relaxed">
                  Collapsing too low into the stance knee drops your hip height, increases ground contact time, and steals natural spring from your stride.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-1">
                <div className="font-black text-emerald-900">✅ 0:05–0:09 • Tall Hips &amp; Balanced Knee Bend</div>
                <p className="text-stone-700 leading-relaxed">
                  Keeping a firm, athletic micro-bend (neither locked straight nor collapsed) keeps your hips noticeably higher, your landing lighter under you, and your push-off smoother.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-stone-900 text-stone-100 text-xs sm:text-sm leading-relaxed">
              <span className="font-extrabold text-emerald-400">On-the-Run Cue:</span> As you land under your hips in Step 2, feel your hips stay <strong>tall and springy</strong>—don&rsquo;t sink down into the pavement.
            </div>
          </div>
        </div>
      </section>

      {/* ILLUSTRATED STEPS */}
      <div className="space-y-6">
        {STRIDE_STEPS.map((step) => {
          const isDone = !!checked[step.id];
          return (
            <section
              key={step.id}
              className={`rounded-3xl border overflow-hidden shadow-sm transition ${isDone
                  ? 'bg-emerald-50/60 border-emerald-300'
                  : 'bg-white border-stone-200'
                }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Picture */}
                <div className="lg:col-span-7 bg-stone-50 p-3 sm:p-4 flex items-center justify-center relative group border-b lg:border-b-0 lg:border-r border-stone-200">
                  <img
                    src={step.image}
                    alt={step.name}
                    onClick={() => setLightboxImg({ src: step.image, title: `${step.stepNum}: ${step.name}` })}
                    className="w-full h-auto rounded-2xl object-contain cursor-zoom-in shadow-xs group-hover:scale-[1.01] transition"
                  />
                  <button
                    onClick={() => setLightboxImg({ src: step.image, title: `${step.stepNum}: ${step.name}` })}
                    className="absolute bottom-6 right-6 px-3 py-1.5 rounded-full bg-stone-900/80 hover:bg-stone-900 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md transition"
                  >
                    <ZoomIn className="w-3.5 h-3.5" /> Zoom
                  </button>
                </div>

                {/* Plain-English Instructions */}
                <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold uppercase tracking-wider border border-emerald-200">
                        {step.stepNum}
                      </span>
                      <span className="text-xs font-bold text-stone-500">{step.timing}</span>
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-stone-900 leading-snug">
                        {step.name}
                      </h3>
                      <p className="text-xs font-bold text-emerald-700 mt-0.5">
                        {step.dosage}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-sm text-stone-700 leading-relaxed">
                      {step.cues.map((cue, idx) => (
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
                    onClick={() => toggleItem(step.id)}
                    className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-2 transition border ${isDone
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                        : 'bg-stone-100 hover:bg-emerald-50 text-stone-800 border-stone-200'
                      }`}
                  >
                    <Check className="w-4 h-4" />
                    {isDone ? 'Completed' : 'Mark Step Done'}
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* STEP 3 CALLOUT: SMOOTH GLIDES */}
      <div className="p-6 rounded-3xl bg-amber-50/80 border border-amber-200 space-y-3">
        <div className="flex items-center gap-2 text-amber-900 font-extrabold text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-amber-700" />
          Step 3 • Near the End of Your Run (1–2× Per Week)
        </div>
        <h3 className="text-xl font-black text-stone-900">
          Add 3–4 Gentle &ldquo;Smooth Glides&rdquo; (15–20 Seconds Each)
        </h3>
        <p className="text-sm text-stone-700 leading-relaxed">
          Once you are fully warmed up and feeling good (no waist or lower-back tightness), pick a flat stretch of path and run <strong>slightly smoother and more flowing for 15–20 seconds</strong>—not sprinting, just tall posture, light feet landing underneath you, and a gentle push-off behind. Then drop back to your normal easy jog for <strong>1 full minute</strong>. Repeat 3–4 times.
        </p>
      </div>

      {/* 4-WEEK PROGRESSION */}
      <section className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-700" />
          <h3 className="text-xl font-black text-stone-900">Your Simple 4-Week Plan</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FOUR_WEEK_PLAN.map((item) => (
            <div
              key={item.week}
              className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-xs font-extrabold">
                  {item.week}
                </span>
                <span className="text-xs font-extrabold text-emerald-900">{item.focus}</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pt-1">
                {item.action}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-black text-stone-900 text-base sm:text-lg">{lightboxImg.title}</h4>
              <button
                onClick={() => setLightboxImg(null)}
                className="p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 transition"
                aria-label="Close zoomed picture"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </article>
  );
}
