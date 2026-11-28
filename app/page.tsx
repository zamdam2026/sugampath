'use client';

import { useState } from 'react';
import {
  MapPin,
  Route,
  Camera,
  Wrench,
  Settings,
  Volume2,
  Download,
  Search,
  X,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

type Mode = 'traveller' | 'worker';
type TravellerTab = 'places' | 'route' | 'ai';
type IssueStatus = 'open' | 'working' | 'fixed';

interface CampusPlace {
  id: string;
  name: string;
  score: number;
  hasRamp: boolean;
  hasSteps: boolean;
  surface: string;
  notes: string;
}

interface BarrierIssue {
  id: string;
  placeName: string;
  title: string;
  note: string;
  status: IssueStatus;
}

const INITIAL_PLACES: CampusPlace[] = [
  {
    id: 'academic-block',
    name: 'Academic Block',
    score: 94,
    hasRamp: true,
    hasSteps: false,
    surface: 'Smooth paved',
    notes: 'Step-free ramp at main entrance near lift.',
  },
  {
    id: 'lab-complex',
    name: 'Laboratory Complex',
    score: 86,
    hasRamp: true,
    hasSteps: false,
    surface: 'Mostly smooth',
    notes: 'Wide doorway and side ramp available.',
  },
  {
    id: 'main-gate',
    name: 'VIT Bhopal Main Gate',
    score: 78,
    hasRamp: true,
    hasSteps: true,
    surface: 'Paved with minor slope',
    notes: 'Use left pedestrian lane to avoid speed breaker.',
  },
  {
    id: 'boys-hostel-1',
    name: 'Boys Hostel Block 1',
    score: 64,
    hasRamp: true,
    hasSteps: true,
    surface: 'Uneven near side gate',
    notes: 'Front has stairs; ramp is on the east entrance.',
  },
  {
    id: 'girls-hostel',
    name: 'Girls Hostel Block',
    score: 88,
    hasRamp: true,
    hasSteps: false,
    surface: 'Smooth concrete',
    notes: 'Well-lit ramp and ground-floor accessible rooms.',
  },
];

const INITIAL_ISSUES: BarrierIssue[] = [
  {
    id: 'ISS-101',
    placeName: 'Academic Block',
    title: 'Parked bikes blocking side ramp',
    note: 'Reported near east wing entrance.',
    status: 'open',
  },
  {
    id: 'ISS-102',
    placeName: 'Boys Hostel Block 1',
    title: 'Broken paving tile on walkway',
    note: 'Wheelchair casters catch on gap.',
    status: 'working',
  },
  {
    id: 'ISS-103',
    placeName: 'VIT Bhopal Main Gate',
    title: 'Low-visibility curb at crossing',
    note: 'Needs yellow high-contrast paint.',
    status: 'fixed',
  },
];

export default function Home() {
  const [mode, setMode] = useState<Mode>('traveller');
  const [tab, setTab] = useState<TravellerTab>('places');
  const [query, setQuery] = useState('');
  const [fromId, setFromId] = useState('main-gate');
  const [toId, setToId] = useState('academic-block');
  const [issues, setIssues] = useState<BarrierIssue[]>(INITIAL_ISSUES);
  const [showSettings, setShowSettings] = useState(false);
  const [bigText, setBigText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);

  const filteredPlaces = INITIAL_PLACES.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
  };

  const updateIssueStatus = (id: string, status: IssueStatus) => {
    setIssues((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const downloadCsv = () => {
    const header = 'ID,Place,Problem,Status,Note\n';
    const rows = issues
      .map((i) => `"${i.id}","${i.placeName}","${i.title}","${i.status}","${i.note}"`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vit-bhopal-fix-list.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const scoreColor = (score: number) => {
    if (score >= 75) return 'bg-green-100 text-green-900 border-green-300';
    if (score >= 40) return 'bg-yellow-100 text-yellow-900 border-yellow-300';
    return 'bg-red-100 text-red-900 border-red-300';
  };

  const bgClass = highContrast
    ? 'bg-black text-white'
    : 'bg-[#F8F6F1] text-neutral-900';
  const cardClass = highContrast
    ? 'bg-neutral-950 border-2 border-yellow-400 text-white'
    : 'bg-white border border-neutral-200 text-neutral-900';

  return (
    <div className={`min-h-screen ${bgClass} ${bigText ? 'text-lg' : 'text-base'}`}>
      {/* Top Navbar */}
      <header
        className={`sticky top-0 z-20 border-b ${
          highContrast ? 'bg-black border-yellow-400' : 'bg-white border-neutral-200'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FACC15] text-black font-black flex items-center justify-center">
              SP
            </div>
            <div>
              <div className="font-bold leading-tight">SugamPath</div>
              <div className="text-xs opacity-70">VIT Bhopal Campus</div>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-neutral-100 text-neutral-900">
            <button
              onClick={() => setMode('traveller')}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
                mode === 'traveller' ? 'bg-black text-[#FACC15]' : 'hover:bg-neutral-200'
              }`}
            >
              Traveller View
            </button>
            <button
              onClick={() => setMode('worker')}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition flex items-center gap-1.5 ${
                mode === 'worker' ? 'bg-black text-[#FACC15]' : 'hover:bg-neutral-200'
              }`}
            >
              <Wrench className="w-4 h-4" />
              Campus Team
            </button>
          </div>

          <button
            onClick={() => setShowSettings(true)}
            className="px-3 py-1.5 rounded-xl border border-neutral-300 font-medium flex items-center gap-1.5 hover:bg-neutral-100 hover:text-black"
          >
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {mode === 'traveller' ? (
          <>
            {/* Traveller Sub-Tabs */}
            <div className="flex gap-2 mb-6 border-b border-neutral-200 pb-2">
              <button
                onClick={() => setTab('places')}
                className={`px-4 py-2 rounded-xl font-semibold flex items-center gap-2 ${
                  tab === 'places'
                    ? 'bg-[#FACC15] text-black'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <MapPin className="w-4 h-4" />
                Places
              </button>
              <button
                onClick={() => setTab('route')}
                className={`px-4 py-2 rounded-xl font-semibold flex items-center gap-2 ${
                  tab === 'route'
                    ? 'bg-[#FACC15] text-black'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <Route className="w-4 h-4" />
                Safe Path
              </button>
              <button
                onClick={() => setTab('ai')}
                className={`px-4 py-2 rounded-xl font-semibold flex items-center gap-2 ${
                  tab === 'ai'
                    ? 'bg-[#FACC15] text-black'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <Camera className="w-4 h-4" />
                AI Check
              </button>
            </div>

            {/* TAB 1: PLACES */}
            {tab === 'places' && (
              <div className="space-y-4">
                <div className="relative">
                  <Search className="w-5 h-5 absolute left-3.5 top-3.5 opacity-50" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search VIT Bhopal blocks, hostels, or gates..."
                    className={`w-full pl-11 pr-4 py-3 rounded-2xl ${cardClass}`}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {filteredPlaces.map((place) => (
                    <div key={place.id} className={`p-5 rounded-2xl ${cardClass}`}>
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="font-bold text-lg">{place.name}</h2>
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold border ${scoreColor(
                            place.score
                          )}`}
                        >
                          {place.score} / 100
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 my-3 text-xs font-medium">
                        <span className="px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-800">
                          Surface: {place.surface}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-800">
                          Ramp: {place.hasRamp ? 'Yes' : 'No'}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-800">
                          Steps: {place.hasSteps ? 'Has steps' : 'Step-free'}
                        </span>
                      </div>

                      <p className="text-sm opacity-80 mb-4">{place.notes}</p>

                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            speak(
                              `${place.name}. Accessibility score ${place.score} out of 100. ${place.notes}`
                            )
                          }
                          className="px-3 py-2 rounded-xl border border-neutral-300 text-sm font-semibold flex items-center gap-1.5"
                        >
                          <Volume2 className="w-4 h-4" />
                          Read aloud
                        </button>
                        <button
                          onClick={() => {
                            setToId(place.id);
                            setTab('route');
                          }}
                          className="px-3 py-2 rounded-xl bg-black text-[#FACC15] text-sm font-semibold"
                        >
                          Route here →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: SAFE PATH */}
            {tab === 'route' && (
              <div className={`p-6 rounded-2xl space-y-5 ${cardClass}`}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">From</label>
                    <select
                      value={fromId}
                      onChange={(e) => setFromId(e.target.value)}
                      className="w-full p-3 rounded-xl border border-neutral-300 text-black bg-white"
                    >
                      {INITIAL_PLACES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">To</label>
                    <select
                      value={toId}
                      onChange={(e) => setToId(e.target.value)}
                      className="w-full p-3 rounded-xl border border-neutral-300 text-black bg-white"
                    >
                      {INITIAL_PLACES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 text-blue-950">
                  <div className="font-bold mb-1">Recommended Step-Free Route</div>
                  <p className="text-sm">
                    Via Main Walkway Ramp · ~260m · Smooth concrete · 0 steps (avoids
                    curb shortcut).
                  </p>
                </div>

                <div className="h-64 rounded-2xl border-2 border-dashed border-neutral-300 flex flex-col items-center justify-center text-center p-4 opacity-75">
                  <MapPin className="w-8 h-8 mb-2" />
                  <div className="font-semibold">VIT Bhopal Leaflet Map Slot</div>
                  <div className="text-sm">
                    Member 2 plugs the interactive Leaflet map component here.
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: AI PHOTO CHECK */}
            {tab === 'ai' && (
              <div className={`p-6 rounded-2xl space-y-4 ${cardClass}`}>
                <h2 className="text-xl font-bold">AI Footpath &amp; Ramp Check</h2>
                <p className="text-sm opacity-80">
                  Upload a gate or footpath photo (avoid capturing faces) or test with a
                  campus sample below.
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() =>
                      setAiResult(
                        'Score: 89/100 (Easy) — Concrete ramp detected, mild slope, no obstacles blocking entry.'
                      )
                    }
                    className="px-4 py-2.5 rounded-xl bg-black text-[#FACC15] font-semibold"
                  >
                    Test Sample: Academic Block Ramp
                  </button>
                  <button
                    onClick={() =>
                      setAiResult(
                        'Score: 34/100 (Poor) — 4 unmarked steps detected with no side ramp. Route will avoid this path.'
                      )
                    }
                    className="px-4 py-2.5 rounded-xl border border-neutral-300 font-semibold"
                  >
                    Test Sample: Hostel Front Steps
                  </button>
                </div>

                {aiResult && (
                  <div className="p-4 rounded-xl bg-[#FACC15]/20 border border-[#FACC15] font-medium">
                    {aiResult}
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          /* CAMPUS TEAM / AUDITOR VIEW */
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold">Campus Fix List</h1>
                <p className="text-sm opacity-75">
                  Track and resolve accessibility barriers across VIT Bhopal.
                </p>
              </div>
              <button
                onClick={downloadCsv}
                className="px-4 py-2.5 rounded-xl bg-black text-[#FACC15] font-semibold flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download CSV
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className={`p-4 rounded-2xl ${cardClass}`}>
                <div className="text-xs opacity-70">Open Problems</div>
                <div className="text-2xl font-black text-red-600">
                  {issues.filter((i) => i.status === 'open').length}
                </div>
              </div>
              <div className={`p-4 rounded-2xl ${cardClass}`}>
                <div className="text-xs opacity-70">Working On It</div>
                <div className="text-2xl font-black text-amber-600">
                  {issues.filter((i) => i.status === 'working').length}
                </div>
              </div>
              <div className={`p-4 rounded-2xl ${cardClass}`}>
                <div className="text-xs opacity-70">Fixed</div>
                <div className="text-2xl font-black text-green-600">
                  {issues.filter((i) => i.status === 'fixed').length}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {issues.map((issue) => (
                <div
                  key={issue.id}
                  className={`p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 ${cardClass}`}
                >
                  <div>
                    <div className="text-xs font-bold opacity-60">
                      {issue.id} · {issue.placeName}
                    </div>
                    <div className="font-bold text-lg flex items-center gap-2">
                      {issue.status === 'fixed' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-amber-500" />
                      )}
                      {issue.title}
                    </div>
                    <div className="text-sm opacity-80">{issue.note}</div>
                  </div>

                  <select
                    value={issue.status}
                    onChange={(e) =>
                      updateIssueStatus(issue.id, e.target.value as IssueStatus)
                    }
                    className="px-3 py-2 rounded-xl border border-neutral-300 font-semibold text-black bg-white"
                  >
                    <option value="open">Open</option>
                    <option value="working">Working on it</option>
                    <option value="fixed">Fixed</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className={`w-full max-w-md p-6 rounded-2xl space-y-4 ${cardClass}`}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Accessibility Settings</h2>
              <button onClick={() => setShowSettings(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <label className="flex items-center justify-between p-3 rounded-xl border border-neutral-300 cursor-pointer">
              <span className="font-medium">Make text bigger</span>
              <input
                type="checkbox"
                checked={bigText}
                onChange={(e) => setBigText(e.target.checked)}
                className="w-5 h-5"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl border border-neutral-300 cursor-pointer">
              <span className="font-medium">Dark high contrast</span>
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="w-5 h-5"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
