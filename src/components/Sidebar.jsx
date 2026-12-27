import React, { useState, useRef, useEffect } from 'react';
import { 
  BookOpen, Search, X, Smile, Flame, Cpu, Zap, BarChart2, Activity, Clock, 
  ShieldCheck, User, Heart, BatteryCharging, TrendingUp, Droplet, Sun, Layers, Award, Dna, Trophy,
  ArrowDownAZ, FileText, LayoutGrid, Link, Check, ExternalLink, Sparkles, Calculator, Calendar, Orbit, Tv, MessageSquare, Dumbbell, Brain
} from 'lucide-react';

function GithubIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export const PAGES_LIST = [
  // TIER 1: ESSENTIAL CORE & ATHLETE DATA (HIGHEST PRIORITY)
  { id: 1, title: "Editor's Foreword & Mission", label: 'Article 1: Foreword & Mission', category: 'Fundamentals', icon: BookOpen, badge: '📰 Mission' },
  { id: 2, title: 'Ishai Athlete Profile', label: 'Article 2: Ishai Profile', category: 'Personal Data', icon: User, badge: '👤 Profile' },
  { id: 3, title: 'Apple Watch Ultra 4 Telemetry & Runs', label: 'Article 3: Watch Runs & Telemetry', category: 'Personal Data', icon: Heart, badge: '⌚ Telemetry' },
  { id: 4, title: 'What is Zone 2? (Easy Intro)', label: 'Article 4: What is Zone 2?', category: 'Fundamentals', icon: Smile, badge: 'Beginner' },
  { id: 5, title: 'FATmax Science & Bioenergetics', label: 'Article 5: FATmax Science', category: 'Fundamentals', icon: Flame, badge: 'Core' },
  { id: 6, title: 'Wingate Lab Test Prep & Entry', label: 'Article 6: Wingate Lab Prep', category: 'Protocols', icon: Calendar, badge: '🔬 Wingate Prep' },

  // TIER 2: INTERACTIVE CALCULATORS & ACCREDITATION
  { id: 7, title: 'Apple Watch Bioenergetics Calculator', label: 'Article 7: Substrate & ATP Calc', category: 'Personal Data', icon: Calculator, badge: '🧮 Calculator' },
  { id: 8, title: '8-Week Zone 2 10K Training & Nutrition Plan (From 7.59 km to 10K)', label: 'Article 8: 10K Plan & Nutrition', category: 'Protocols', icon: Trophy, badge: '🏆 10K Blueprint' },
  { id: 9, title: 'Optimus Bioenergetic & Longevity Index (OBLI)', label: 'Article 9: Longevity Index', category: 'Personal Data', icon: ShieldCheck, badge: '🏆 Longevity Index' },
  { id: 10, title: "Runner's License & Certification", label: "Article 10: Runner's License", category: 'Fundamentals', icon: Award, badge: '📜 License' },
  { id: 11, title: 'Scientific Advisory & Accreditation', label: 'Article 11: Scientific Accreditation', category: 'Fundamentals', icon: ShieldCheck, badge: '🛡️ Scientific Seal' },
  { id: 12, title: 'Live Cell Visualizer', label: 'Article 12: Live Cell Visualizer', category: 'Cell Biology', icon: Zap, badge: '⭐ Featured' },

  // TIER 3: KEY PROTOCOLS & PHYSIOLOGY
  { id: 13, title: 'Cell Engine & PGC-1α Biogenesis', label: 'Article 13: PGC-1α Biogenesis', category: 'Cell Biology', icon: Cpu, badge: 'Science' },
  { id: 14, title: 'Lactate Paradox & Shuttle', label: 'Article 14: Lactate Paradox', category: 'Cell Biology', icon: Activity, badge: 'Mythbusting' },
  { id: 15, title: 'Zone 2 & Recovery Mastery', label: 'Article 15: Zone 2 & Recovery', category: 'Protocols', icon: BatteryCharging, badge: '🔋 Fuel' },
  { id: 16, title: 'Aerobic Expectations & HR Drift', label: 'Article 16: Aerobic Expectations', category: 'Protocols', icon: TrendingUp, badge: 'HR Drift' },
  { id: 17, title: 'Nutrition & Blood Pressure', label: 'Article 17: Nutrition & BP', category: 'Protocols', icon: Droplet, badge: '🥗 Health' },
  { id: 18, title: 'Heat & Humidity Guide', label: 'Article 18: Heat & Humidity', category: 'Protocols', icon: Sun, badge: '☀️ Weather' },
  { id: 19, title: 'Longevity Masterclass & Protocols', label: 'Article 19: Longevity Masterclass', category: 'Field Studies', icon: ShieldCheck, badge: 'Health' },
  { id: 20, title: 'Anti-Aging & Longevity Science', label: 'Article 20: Anti-Aging Science', category: 'Deep Physiology', icon: Sparkles, badge: '✨ Anti-Aging' },

  // TIER 4: DEEP BIOLOGY & ADVANCED VISUALIZERS
  { id: 21, title: 'Whole-Body Organ Systems', label: 'Article 21: Whole-Body Organ Systems', category: 'Deep Physiology', icon: Layers, badge: '🫀 Organs' },
  { id: 22, title: 'How the Human Body Creates Fat', label: 'Article 22: How Body Creates Fat', category: 'Deep Physiology', icon: Layers, badge: '🧪 Lipogenesis' },
  { id: 23, title: 'Molecular Assembly Line (Citrate)', label: 'Article 23: Molecular Assembly Line', category: 'Cell Biology', icon: Cpu, badge: '⚡ Interactive' },
  { id: 24, title: 'The Cellular Cosmos (3D Cell Model)', label: 'Article 24: The Cellular Cosmos', category: 'Cell Biology', icon: Sparkles, badge: '🌌 3D Model' },
  { id: 25, title: 'Bacterial & Mitochondrial Evolution', label: 'Article 25: Mito Fission & Dynamics', category: 'Deep Physiology', icon: Dna, badge: '🦠 Evolution' },
  { id: 26, title: 'Zone 2 vs. Other Sports', label: 'Article 26: vs. Other Sports', category: 'Cell Biology', icon: BarChart2, badge: 'Comparison' },
  { id: 27, title: 'Outdoor Run Field Laboratory (7.59 km Real-Time Telemetry)', label: 'Article 27: 7.59km Field Lab', category: 'Field Studies', icon: Clock, badge: 'Record 🏆' },
  { id: 28, title: 'Run Progress & Adaptation Matrix', label: 'Article 28: Adaptation Matrix', category: 'Deep Physiology', icon: TrendingUp, badge: '⚡ Matrix' },
  { id: 29, title: 'Muscle Hypertrophy Bioenergetics Calculator', label: 'Article 29: Muscle Hypertrophy Calc', category: 'Calculators & Bioenergetics', icon: Calculator, badge: '💪 Muscle Bioenergetics' },
  { id: 30, title: '12-Week Practical Lean Gains & Recomposition Blueprint', label: 'Article 30: 12-Week Blueprint', category: 'Protocols', icon: Calendar, badge: '📋 12-Wk Blueprint' },
  { id: 31, title: 'As Above, So Below (Universal Self-Similarity)', label: 'Article 31: As Above, So Below', category: 'Deep Physiology', icon: Orbit, badge: '✨ Self-Similarity' },
  { id: 32, title: 'Huberman Lab: How Mitochondria Control Your Metabolism (Dr. Jared Rutter)', label: 'Article 32: Huberman Lab & Dr. Rutter', category: 'Podcast & Bioenergetics', icon: Tv, badge: '🎙️ Huberman Special' },
  { id: 33, title: 'Microscopic Muscle Capillarization & Blood Health Masterclass', label: 'Article 33: Capillarization & Blood Health', category: 'Deep Physiology', icon: Droplet, badge: '🩸 Blood Health' },

  // TIER 5: EXPERT SPOTLIGHTS & LIVE RESEARCH
  { id: 34, title: 'Dr. San Millán: VO₂max vs. Lactate (Expert Spotlight)', label: 'Article 34: VO₂max vs. Lactate', category: 'Expert Spotlights', icon: MessageSquare, badge: '🔬 San Millán' },
  { id: 35, title: 'Muscle Growth vs. Mitochondrial Biogenesis & Oxygen Journey', label: 'Article 35: Hypertrophy vs Mito', category: 'Deep Physiology', icon: Dumbbell, badge: '💪 Muscle vs. Mito' },
  { id: 36, title: 'Prof. Asker Jeukendrup: Marathon Fueling Masterclass', label: 'Article 36: Marathon Fueling Guide', category: 'Expert Spotlights', icon: Flame, badge: '🏃 Marathon Fueling' },
  { id: 37, title: 'Alan Couzens: Aerobic Base vs. Threshold (The Endurance Code)', label: 'Article 37: The Endurance Code', category: 'Expert Spotlights', icon: TrendingUp, badge: '📈 Endurance Code' },
  { id: 38, title: 'Zone 2 & Working Memory: How Aerobic Exercise Rewires the Brain', label: 'Article 38: Zone 2 & Memory', category: 'Neuroscience & Cognition', icon: Brain, badge: '🧠 Brain & Memory' },
  { id: 39, title: 'Dr. San Millán: What is Zone 2? Metabolic Equilibrium vs. Drift', label: 'Article 39: Zone 2 Metabolic State', category: 'Expert Spotlights', icon: Zap, badge: '🔬 Metabolic State' },
  { id: 40, title: 'Mitochondrial Biogenesis Masterclass: Rebuilding Cellular Powerhouses at 65+ (Zone 2 vs. HIIT)', label: 'Article 40: Mito Biogenesis & HIIT', category: 'Deep Physiology', icon: Dna, badge: '⚡ Flagship 65+' },
  { id: 41, title: 'Targeting Visceral & Abdominal Fat: Bioenergetics of Running, Receptor Densities & Lipolysis', label: 'Article 41: Visceral & Belly Fat Science', category: 'Deep Physiology', icon: Flame, badge: '🔥 Visceral Fat' },
  { id: 42, title: 'Alan Couzens & BMJ Medicine: Multi-Sport Longevity (-19% Mortality) & Walking Base', label: 'Article 42: Multi-Sport & Walking Longevity', category: 'Expert Spotlights', icon: Trophy, badge: '🚶 -19% Mortality' },
  { id: 43, title: 'Post-Run Waist & Lower Back Exercise Guide (Release & Core Stability)', label: 'Article 43: Waist Pain Recovery Guide', category: 'Protocols', icon: Activity, badge: '🧘 Waist Relief' },
  { id: 44, title: 'At-Home Dumbbell Strength Routine (2×/Week for Metabolic Age & Brain Health)', label: 'Article 44: Dumbbell Strength Routine', category: 'Protocols', icon: Dumbbell, badge: '🏋️ Home Strength' },
  { id: 45, title: 'Step-by-Step Visual Guide to a Longer, Smoother Stride', label: 'Article 45: Visual Stride Guide', category: 'Protocols', icon: Activity, badge: '🏃 Stride Pictures' },
  { id: 46, title: 'At-Home Hamstring Strength Guide (Step-by-Step Pictures)', label: 'Article 46: Home Hamstring Guide', category: 'Protocols', icon: Dumbbell, badge: '🦵 Hamstrings' },
];

export default function Sidebar({
  activeArticle,
  setActiveArticle,
  isOpen,
  setIsOpen,
  searchQuery,
  setSearchQuery
}) {
  const [sortMode, setSortMode] = useState('num'); // 'num' (By Page #) | 'atoz' (A-Z) | 'cat' (Categories)
  const [copiedId, setCopiedId] = useState(null);
  const activeItemRef = useRef(null);

  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }, [activeArticle]);

  const copyChapterUrl = async (e, pageId) => {
    e.stopPropagation();
    const url = `https://ishaypesok.github.io/optimus-magazine/#page=${pageId}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        setCopiedId(pageId);
        setTimeout(() => setCopiedId(null), 2000);
        return;
      }
    } catch {
      // Fall through to fallback
    }

    try {
      const textArea = document.createElement('textarea');
      textArea.value = url;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      textArea.style.top = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const success = document.execCommand('copy');
      document.body.removeChild(textArea);
      if (success) {
        setCopiedId(pageId);
        setTimeout(() => setCopiedId(null), 2000);
      }
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const shareOnX = (e, page) => {
    e.stopPropagation();
    const chapterUrl = `https://ishaypesok.github.io/optimus-magazine/#page=${page.id}`;
    const text = encodeURIComponent(`Reading "${page.title}" in OPTIMUS — Longevity 65+ 🏃‍♂️⚡`);
    const url = encodeURIComponent(chapterUrl);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'noopener,noreferrer');
  };

  // Filter pages by search query
  const filteredPages = PAGES_LIST.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    `page ${p.id}`.includes(searchQuery.toLowerCase())
  );

  // Process sorting based on active mode
  const getSortedPages = () => {
    const list = [...filteredPages];
    if (sortMode === 'atoz') {
      return list.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortMode === 'num') {
      return list.sort((a, b) => a.id - b.id);
    }
    return list; // default order
  };

  const sortedPages = getSortedPages();
  const categories = Array.from(new Set(filteredPages.map(p => p.category)));

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Navigation Panel */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-80 bg-[#f4f1e8] border-r border-stone-200 shadow-xl lg:shadow-none transition-transform duration-300 ease-in-out flex flex-col font-sans ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        
        {/* Top Brand Masthead with Large Magazine Cover Badge */}
        <div className="p-4 border-b border-stone-200 bg-white/90 backdrop-blur-xs flex items-center justify-between">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-20 h-26 rounded-2xl bg-black p-0.5 shadow-md border-2 border-emerald-500/50 overflow-hidden shrink-0 group">
              <img 
                src="./optimus-logo.jpg" 
                alt="Optimus Cover Logo" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300" 
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black text-stone-900 tracking-tight leading-tight">
                OPTIMUS <span className="text-emerald-700 block">Longevity 65+</span>
              </h1>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-950 text-[10px] font-black border border-emerald-300 uppercase tracking-wide">
                The Practical Handbook
              </span>
              <p className="text-[10px] sm:text-[11px] font-semibold text-stone-600 tracking-tight mt-1 leading-snug">
                Science, fitness & bioenergetics for healthy aging
              </p>
            </div>
          </div>

          {/* Close Button for Mobile */}
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200 lg:hidden transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Controls: Search & Sort Toggle Bar */}
        <div className="p-4 border-b border-stone-200 bg-stone-100/70 space-y-3">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search ${PAGES_LIST.length} magazine articles...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-stone-300 text-xs font-medium text-stone-800 placeholder-stone-400 focus:outline-none focus:border-emerald-600 transition shadow-2xs"
            />
          </div>

          {/* Sort Selector Bar */}
          <div className="flex items-center justify-between gap-1 text-[11px] font-bold">
            <span className="text-stone-500 uppercase text-[10px] tracking-wider shrink-0">Sort:</span>
            
            <div className="flex items-center gap-1 bg-stone-200/80 p-0.5 rounded-xl text-stone-700 w-full justify-end">
              {/* Left: Articles */}
              <button
                onClick={() => setSortMode('num')}
                className={`flex-1 flex items-center justify-center gap-1 py-1 px-2 rounded-lg transition ${
                  sortMode === 'num'
                    ? 'bg-emerald-800 text-white shadow-2xs font-extrabold'
                    : 'hover:bg-stone-300/60 text-stone-700'
                }`}
                title={`Sort by Article Order 1-${PAGES_LIST.length}`}
              >
                <FileText className="w-3.5 h-3.5 text-emerald-300" />
                <span>Articles</span>
              </button>

              {/* Middle: A-Z */}
              <button
                onClick={() => setSortMode('atoz')}
                className={`flex-1 flex items-center justify-center gap-1 py-1 px-2 rounded-lg transition ${
                  sortMode === 'atoz'
                    ? 'bg-emerald-800 text-white shadow-2xs font-extrabold'
                    : 'hover:bg-stone-300/60 text-stone-700'
                }`}
                title="Sort Alphabetically A to Z"
              >
                <ArrowDownAZ className="w-3.5 h-3.5" />
                <span>A-Z</span>
              </button>

              {/* Right: Category */}
              <button
                onClick={() => setSortMode('cat')}
                className={`flex-1 flex items-center justify-center gap-1 py-1 px-2 rounded-lg transition ${
                  sortMode === 'cat'
                    ? 'bg-emerald-800 text-white shadow-2xs font-extrabold'
                    : 'hover:bg-stone-300/60 text-stone-700'
                }`}
                title="Group by Category"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Categories</span>
              </button>
            </div>
          </div>

        </div>

        {/* Scrollable Page List Navigation */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
          
          {/* CATEGORY GROUPED VIEW */}
          {sortMode === 'cat' ? (
            categories.map((cat, catIdx) => {
              const pagesInCat = filteredPages.filter(p => p.category === cat);
              if (pagesInCat.length === 0) return null;

              return (
                <div key={catIdx} className="space-y-2">
                  <div className="text-[10px] uppercase font-black text-stone-600 tracking-wider px-2">
                    {cat}
                  </div>

                  <div className="space-y-1">
                    {pagesInCat.map(page => {
                      const Icon = page.icon;
                      const isActive = activeArticle === page.id;

                      return (
                        <div
                          key={page.id}
                          ref={isActive ? activeItemRef : null}
                          onClick={() => {
                            setActiveArticle(page.id);
                            setIsOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl font-bold text-xs transition cursor-pointer group ${
                            isActive
                              ? 'bg-emerald-800 text-white shadow-sm'
                              : 'text-stone-800 hover:bg-stone-200/90 hover:text-stone-950'
                          }`}
                        >
                          <div className="flex flex-col min-w-0 pr-2">
                            <div className="flex items-center gap-2">
                              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-300' : 'text-emerald-700'}`} />
                              <span className="truncate">{page.title}</span>
                            </div>
                            <span className={`text-[9px] font-mono pl-6 ${isActive ? 'text-emerald-200' : 'text-stone-400 group-hover:text-stone-600'}`}>
                              /#page={page.id}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            {/* Copy Address Button */}
                            <button
                              onClick={(e) => copyChapterUrl(e, page.id)}
                              className={`p-1 rounded-md transition ${
                                isActive 
                                  ? 'hover:bg-emerald-700 text-emerald-200' 
                                  : 'hover:bg-stone-300 text-stone-500 hover:text-stone-900'
                              }`}
                              title="Copy Direct Online Link"
                            >
                              {copiedId === page.id ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Link className="w-3.5 h-3.5" />}
                            </button>

                            {/* Share on X Button */}
                            <button
                              onClick={(e) => shareOnX(e, page)}
                              className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] transition font-bold ${
                                isActive
                                  ? 'bg-stone-900 text-white hover:bg-black'
                                  : 'bg-stone-300/80 text-stone-800 hover:bg-black hover:text-white'
                              }`}
                              title="Share on X"
                            >
                              𝕏
                            </button>

                            {/* Page # Badge */}
                            <span className={`text-[10px] px-2 py-0.5 rounded-md font-extrabold ${
                              isActive 
                                ? 'bg-emerald-700 text-emerald-100 border border-emerald-600' 
                                : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                            }`}>
                              Pg {page.id}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          ) : (
            /* FLAT ALPHABETICAL (A-Z) OR NUMERICAL LIST VIEW */
            <div className="space-y-1">
              <div className="text-[10px] uppercase font-black text-stone-500 tracking-wider px-2 mb-2 flex items-center justify-between">
                <span>{sortMode === 'atoz' ? 'Articles (A – Z Alphabetical)' : `Articles (Page 1 – ${PAGES_LIST.length})`}</span>
                <span>{sortedPages.length} Pages</span>
              </div>

              {sortedPages.map(page => {
                const Icon = page.icon;
                const isActive = activeArticle === page.id;

                return (
                  <div
                    key={page.id}
                    ref={isActive ? activeItemRef : null}
                    onClick={() => {
                      setActiveArticle(page.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl font-bold text-xs transition cursor-pointer group ${
                      isActive
                        ? 'bg-emerald-800 text-white shadow-sm'
                        : 'text-stone-800 hover:bg-stone-200/90 hover:text-stone-950'
                    }`}
                  >
                    {/* Left: Icon + Title + Direct URL anchor */}
                    <div className="flex flex-col min-w-0 pr-2">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 shrink-0 transition ${
                          isActive ? 'text-emerald-300' : 'text-emerald-700 group-hover:scale-110'
                        }`} />
                        <span className="truncate leading-snug">{page.title}</span>
                      </div>
                      <span className={`text-[9.5px] font-mono pl-6 transition ${
                        isActive ? 'text-emerald-200' : 'text-stone-400 group-hover:text-emerald-800'
                      }`}>
                        /#page={page.id}
                      </span>
                    </div>

                    {/* Right: Actions & Page Number Pill */}
                    <div className="flex items-center gap-1 shrink-0">
                      
                      {/* Copy Address Button */}
                      <button
                        onClick={(e) => copyChapterUrl(e, page.id)}
                        className={`p-1 rounded-md transition ${
                          isActive 
                            ? 'hover:bg-emerald-700 text-emerald-200' 
                            : 'hover:bg-stone-300 text-stone-500 hover:text-stone-900'
                        }`}
                        title="Copy Direct Online Address for X"
                      >
                        {copiedId === page.id ? (
                          <span className="text-[9px] font-bold text-emerald-300 px-1">Copied!</span>
                        ) : (
                          <Link className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {/* Post on X Button */}
                      <button
                        onClick={(e) => shareOnX(e, page)}
                        className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] transition font-black ${
                          isActive
                            ? 'bg-stone-950 text-white hover:bg-black'
                            : 'bg-stone-300/80 text-stone-800 hover:bg-black hover:text-white'
                        }`}
                        title="Post Chapter on X"
                      >
                        𝕏
                      </button>

                      {/* Page Number Pill */}
                      <span className={`text-[10px] px-2 py-0.5 rounded-lg font-mono font-black transition ${
                        isActive 
                          ? 'bg-emerald-700 text-emerald-100 border border-emerald-600' 
                          : 'bg-stone-200 text-emerald-950 group-hover:bg-emerald-100 group-hover:text-emerald-900 border border-stone-300'
                      }`}>
                        Pg {page.id}
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* Sidebar Footer Metadata & Root Address */}
        <div className="p-4 border-t border-stone-200 bg-white/60 text-[11px] text-stone-600 font-semibold text-center space-y-1">
          <div className="flex items-center justify-center gap-1 font-mono text-[10px] text-emerald-900 bg-emerald-50 py-1 px-2 rounded-lg border border-emerald-200 truncate">
            <ExternalLink className="w-3 h-3 text-emerald-700 shrink-0" />
            <a 
              href="https://ishaypesok.github.io/optimus-magazine/" 
              target="_blank" 
              rel="noreferrer"
              className="hover:underline font-bold truncate"
            >
              ishaypesok.github.io/optimus-magazine
            </a>
          </div>
          <a
            href="https://github.com/ishaypesok/optimus-magazine"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl bg-stone-900 text-white hover:bg-black font-mono text-[10px] font-bold shadow-2xs transition border border-stone-800 hover:border-emerald-500 my-1"
          >
            <GithubIcon className="w-3.5 h-3.5 fill-current text-white" />
            <span>GitHub: ishaypesok/optimus-magazine</span>
          </a>
          <div>OPTIMUS Bioenergetics Press • {PAGES_LIST.length} Articles</div>
        </div>

      </aside>
    </>
  );
}
