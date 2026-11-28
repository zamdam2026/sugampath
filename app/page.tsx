'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Place, Report, ReportStatus } from '@/types/database';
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
  ExternalLink,
  Upload,
  Globe,
} from 'lucide-react';

type Mode = 'traveller' | 'worker';
type TravellerTab = 'places' | 'route' | 'ai';
type Lang = 'en' | 'hi';
type AidProfile = 'wheelchair' | 'blind' | 'walker' | 'none';

interface AiCheckResult {
  score: number;
  rating: string;
  mobility_notes: string;
  vision_notes: string;
  recommended_fix: string;
}

const COPY = {
  en: {
    subtitle: 'VIT Bhopal · Live DB',
    traveller: 'Traveller View',
    worker: 'Campus Team',
    settings: 'Settings',
    places: 'Places',
    safePath: 'Safe Path',
    aiCheck: 'AI Check',
    searchPlaceholder: 'Search VIT Bhopal blocks, hostels, or gates...',
    surface: 'Surface',
    ramp: 'Ramp',
    steps: 'Steps',
    yes: 'Yes',
    no: 'No',
    hasSteps: 'Has steps',
    stepFree: 'Step-free',
    readAloud: 'Read aloud',
    routeHere: 'Route here →',
    from: 'From',
    to: 'To',
    accessiblePath: 'Accessible Path',
    openMaps: 'Open Walking Route in Google Maps',
    tourCaption: '360° Campus Preview via VITsta360 (drag to look around)',
    open360: 'Open 360° Full Screen ↗',
    aiTitle: 'AI Footpath & Ramp Check',
    aiDesc:
      "Upload a campus gate, ramp, or footpath photo (please avoid capturing people's faces) for a live Gemini accessibility audit.",
    choosePhoto: 'Choose a Campus Photo',
    analyzeBtn: 'Analyze with Gemini AI',
    analyzing: 'Analyzing with Gemini...',
    fixListTitle: 'Campus Fix List (Live Supabase)',
    fixListDesc: 'Track and resolve accessibility barriers across VIT Bhopal.',
    downloadCsv: 'Download CSV',
    openProblems: 'Open Problems',
    workingOnIt: 'Working On It',
    fixed: 'Fixed',
    welcomeTitle: 'Welcome to SugamPath VIT Bhopal',
    welcomeSubtitle:
      'Select your language and accessibility need so we can tailor routes, display, and voice guidance for you.',
    changeProfile: 'Change accessibility profile',
  },
  hi: {
    subtitle: 'वीआईटी भोपाल · लाइव डेटा',
    traveller: 'यात्री व्यू',
    worker: 'कैंपस टीम',
    settings: 'सेटिंग्स',
    places: 'स्थान',
    safePath: 'सुरक्षित मार्ग',
    aiCheck: 'AI जांच',
    searchPlaceholder: 'वीआईटी भोपाल के ब्लॉक, हॉस्टल या गेट खोजें...',
    surface: 'सतह',
    ramp: 'रैंप',
    steps: 'सीढ़ियां',
    yes: 'हाँ',
    no: 'नहीं',
    hasSteps: 'सीढ़ियां हैं',
    stepFree: 'बिना सीढ़ी',
    readAloud: 'सुनें',
    routeHere: 'रास्ता देखें →',
    from: 'कहाँ से',
    to: 'कहाँ तक',
    accessiblePath: 'सुगम मार्ग',
    openMaps: 'Google Maps में पैदल रास्ता खोलें',
    tourCaption: 'VITsta360 द्वारा 360° कैंपस व्यू (घुमाने के लिए ड्रैग करें)',
    open360: '360° फुल स्क्रीन खोलें ↗',
    aiTitle: 'AI फुटपाथ और रैंप जांच',
    aiDesc:
      'लाइव Gemini जांच के लिए कैंपस गेट, रैंप या फुटपाथ की फोटो अपलोड करें (कृपया चेहरों की फोटो न लें)।',
    choosePhoto: 'कैंपस फोटो चुनें',
    analyzeBtn: 'Gemini AI से जांचें',
    analyzing: 'Gemini जांच कर रहा है...',
    fixListTitle: 'कैंपस फिक्स लिस्ट (लाइव)',
    fixListDesc: 'वीआईटी भोपाल में सुगमता बाधाओं को ट्रैक और ठीक करें।',
    downloadCsv: 'CSV डाउनलोड करें',
    openProblems: 'बाकी समस्याएं',
    workingOnIt: 'काम जारी है',
    fixed: 'ठीक हो गया',
    welcomeTitle: 'सुगमपथ वीआईटी भोपाल में आपका स्वागत है',
    welcomeSubtitle:
      'अपनी भाषा और सुगमता आवश्यकता चुनें ताकि हम आपके अनुसार रास्ता, टेक्स्ट और आवाज़ सेट कर सकें।',
    changeProfile: 'सुगमता प्रोफ़ाइल बदलें',
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [aidProfile, setAidProfile] = useState<AidProfile | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(false);

  const [mode, setMode] = useState<Mode>('traveller');
  const [tab, setTab] = useState<TravellerTab>('places');
  const [query, setQuery] = useState('');
  const [places, setPlaces] = useState<Place[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [fromId, setFromId] = useState('main-gate');
  const [toId, setToId] = useState('ab1');
  const [showSettings, setShowSettings] = useState(false);
  const [bigText, setBigText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  // AI Check states
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AiCheckResult | null>(null);

  const t = COPY[lang];

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [placesRes, reportsRes] = await Promise.all([
        supabase.from('places').select('*').order('score', { ascending: false }),
        supabase.from('reports').select('*').order('created_at', { ascending: false }),
      ]);

      if (placesRes.data) setPlaces(placesRes.data as Place[]);
      if (reportsRes.data) setReports(reportsRes.data as Report[]);
      setLoading(false);
    }
    loadData();
  }, []);

  const speak = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    synth.resume();
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      utterance.rate = 0.95;
      synth.speak(utterance);
    }, 50);
  };

  const applyProfile = (profile: AidProfile) => {
    setAidProfile(profile);
    if (profile === 'blind') {
      setHighContrast(true);
      setBigText(true);
      setAutoSpeak(true);
      speak(
        lang === 'hi'
          ? 'दृष्टि सहायता मोड चालू हो गया है। हाई कॉन्ट्रास्ट, बड़ा टेक्स्ट और आवाज़ मार्गदर्शन सक्रिय है।'
          : 'Blind and low-vision mode enabled. High contrast, larger text, and voice guidance are now active.'
      );
    } else if (profile === 'wheelchair') {
      setHighContrast(false);
      setBigText(false);
      setAutoSpeak(false);
    } else if (profile === 'walker') {
      setHighContrast(false);
      setBigText(true);
      setAutoSpeak(false);
    } else {
      setHighContrast(false);
      setBigText(false);
      setAutoSpeak(false);
    }
    setShowOnboarding(false);
  };

  // Tailor place ordering for wheelchair users (step-free + ramp first)
  const filteredPlaces = [...places]
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      if (aidProfile === 'wheelchair') {
        const aStepFree = a.has_ramp && !a.has_steps ? 1 : 0;
        const bStepFree = b.has_ramp && !b.has_steps ? 1 : 0;
        if (bStepFree !== aStepFree) return bStepFree - aStepFree;
      }
      return b.score - a.score;
    });

  const fromPlace = places.find((p) => p.id === fromId) ?? places[0];
  const toPlace = places.find((p) => p.id === toId) ?? places[0];

  const getPlaceName = (placeId: string | null) => {
    if (!placeId) return 'VIT Bhopal Campus';
    return places.find((p) => p.id === placeId)?.name ?? placeId;
  };

  const updateReportStatus = async (id: string, status: ReportStatus) => {
    setReports((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    await supabase.from('reports').update({ status }).eq('id', id);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
    setAiError(null);
    setAiResult(null);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  };

  const runLiveAiCheck = async () => {
    if (!selectedFile) return;
    setAiLoading(true);
    setAiError(null);
    setAiResult(null);
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      const res = await fetch('/api/ai-check', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || 'Could not analyze photo.');
      } else {
        setAiResult(data as AiCheckResult);
      }
    } catch {
      setAiError('Network error while contacting Gemini AI.');
    } finally {
      setAiLoading(false);
    }
  };

  const downloadCsv = () => {
    const header = 'ID,Place,Problem,Status,Note\n';
    const rows = reports
      .map(
        (r) =>
          `"${r.id}","${getPlaceName(r.place_id)}","${r.title}","${r.status}","${r.note ?? ''}"`
      )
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

  const profileBadgeText = () => {
    if (aidProfile === 'wheelchair')
      return lang === 'hi'
        ? 'व्हीलचेयर मोड: बिना सीढ़ी और रैंप वाले ब्लॉक सबसे ऊपर दिखाए गए हैं'
        : 'Wheelchair Mode: Step-free & ramp-accessible blocks prioritized';
    if (aidProfile === 'blind')
      return lang === 'hi'
        ? 'दृष्टि सहायता मोड: हाई कॉन्ट्रास्ट, बड़ा टेक्स्ट और आवाज़ मार्गदर्शन सक्रिय'
        : 'Blind / Low-Vision Mode: High contrast, big text & auto-voice active';
    if (aidProfile === 'walker')
      return lang === 'hi'
        ? 'वॉकर / वरिष्ठ मोड: बड़ा टेक्स्ट और समतल सतह हाइलाइट'
        : 'Walker / Elder Mode: Larger text & smooth surfaces highlighted';
    return null;
  };

  const googleMapsEmbedUrl = toPlace
    ? `https://maps.google.com/maps?q=${toPlace.lat},${toPlace.lng}&t=k&z=18&output=embed`
    : '';

  const googleMapsDirectUrl =
    fromPlace && toPlace
      ? `https://www.google.com/maps/dir/?api=1&origin=${fromPlace.lat},${fromPlace.lng}&destination=${toPlace.lat},${toPlace.lng}&travelmode=walking`
      : '';

  const bgClass = highContrast
    ? 'bg-black text-white'
    : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 text-neutral-900';
  const cardClass = highContrast
    ? 'bg-neutral-950 border-2 border-yellow-400 text-white'
    : 'bg-white border border-neutral-200 text-neutral-900';

  return (
    <div className={`min-h-screen ${bgClass} ${bigText ? 'text-lg' : 'text-base'}`}>
      {/* Welcome Disability & Language Onboarding Modal */}
      {showOnboarding && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-xl bg-white text-neutral-900 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#FACC15] text-black font-black flex items-center justify-center">
                  SP
                </div>
                <span className="font-bold text-lg">SugamPath</span>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-neutral-100">
                <button
                  onClick={() => setLang('en')}
                  className={`px-3 py-1 rounded-lg text-sm font-bold ${
                    lang === 'en' ? 'bg-black text-[#FACC15]' : 'text-neutral-700'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLang('hi')}
                  className={`px-3 py-1 rounded-lg text-sm font-bold ${
                    lang === 'hi' ? 'bg-black text-[#FACC15]' : 'text-neutral-700'
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            <div>
              <h1 className="text-2xl font-black">{t.welcomeTitle}</h1>
              <p className="text-sm text-neutral-600 mt-1">{t.welcomeSubtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <button
                onClick={() => applyProfile('wheelchair')}
                className="p-4 rounded-2xl border-2 border-neutral-200 hover:border-black text-left transition"
              >
                <div className="font-bold text-base">
                  {lang === 'hi' ? 'व्हीलचेयर / मोबिलिटी' : 'Wheelchair / Mobility Aid'}
                </div>
                <div className="text-xs text-neutral-600 mt-1">
                  {lang === 'hi'
                    ? 'रैंप और बिना सीढ़ी वाले रास्ते सबसे पहले दिखाएं'
                    : 'Prioritizes step-free ramps and smooth paved paths'}
                </div>
              </button>

              <button
                onClick={() => applyProfile('blind')}
                className="p-4 rounded-2xl border-2 border-neutral-200 hover:border-black text-left transition"
              >
                <div className="font-bold text-base">
                  {lang === 'hi' ? 'दृष्टिबाधित / कम दृष्टि' : 'Blind / Low-Vision'}
                </div>
                <div className="text-xs text-neutral-600 mt-1">
                  {lang === 'hi'
                    ? 'हाई कॉन्ट्रास्ट, बड़ा टेक्स्ट और आवाज़ गाइड चालू करें'
                    : 'Auto-enables High Contrast, Big Text & Voice Read Aloud'}
                </div>
              </button>

              <button
                onClick={() => applyProfile('walker')}
                className="p-4 rounded-2xl border-2 border-neutral-200 hover:border-black text-left transition"
              >
                <div className="font-bold text-base">
                  {lang === 'hi' ? 'वॉकर / वरिष्ठ नागरिक' : 'Walker / Elder'}
                </div>
                <div className="text-xs text-neutral-600 mt-1">
                  {lang === 'hi'
                    ? 'बड़ा टेक्स्ट और आसान, समतल रास्ते दिखाएं'
                    : 'Enables Bigger Text and highlights gentle slopes'}
                </div>
              </button>

              <button
                onClick={() => applyProfile('none')}
                className="p-4 rounded-2xl border-2 border-neutral-200 hover:border-black text-left transition"
              >
                <div className="font-bold text-base">
                  {lang === 'hi' ? 'सामान्य / कैंपस विज़िटर' : 'No Aid / Campus Visitor'}
                </div>
                <div className="text-xs text-neutral-600 mt-1">
                  {lang === 'hi'
                    ? 'सभी स्थान और रिपोर्टिंग टूल्स सामान्य व्यू में देखें'
                    : 'Standard campus view with all places & reporting tools'}
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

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
              <div className="text-xs opacity-70">{t.subtitle}</div>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-neutral-100 text-neutral-900">
            <button
              onClick={() => setMode('traveller')}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
                mode === 'traveller' ? 'bg-black text-[#FACC15]' : 'hover:bg-neutral-200'
              }`}
            >
              {t.traveller}
            </button>
            <button
              onClick={() => setMode('worker')}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition flex items-center gap-1.5 ${
                mode === 'worker' ? 'bg-black text-[#FACC15]' : 'hover:bg-neutral-200'
              }`}
            >
              <Wrench className="w-4 h-4" />
              {t.worker}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="px-3 py-1.5 rounded-xl border border-neutral-300 text-sm font-bold flex items-center gap-1.5 hover:bg-neutral-100 hover:text-black"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'हिन्दी' : 'EN'}
            </button>

            <button
              onClick={() => setShowSettings(true)}
              className="px-3 py-1.5 rounded-xl border border-neutral-300 font-medium flex items-center gap-1.5 hover:bg-neutral-100 hover:text-black"
            >
              <Settings className="w-4 h-4" />
              {t.settings}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {profileBadgeText() && (
          <div className="mb-4 px-4 py-2.5 rounded-xl bg-[#FACC15]/25 border border-[#FACC15] flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
            <span>{profileBadgeText()}</span>
            <button
              onClick={() => setShowOnboarding(true)}
              className="underline text-xs font-bold"
            >
              {t.changeProfile}
            </button>
          </div>
        )}

        {loading ? (
          <div className={`p-8 rounded-2xl text-center ${cardClass}`}>
            Loading VIT Bhopal accessibility data from Supabase...
          </div>
        ) : mode === 'traveller' ? (
          <>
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
                {t.places} ({places.length})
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
                {t.safePath}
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
                {t.aiCheck}
              </button>
            </div>

            {tab === 'places' && (
              <div className="space-y-4">
                <div className="relative">
                  <Search className="w-5 h-5 absolute left-3.5 top-3.5 opacity-50" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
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
                          {t.surface}: {place.surface ?? 'Not checked'}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-800">
                          {t.ramp}: {place.has_ramp ? t.yes : t.no}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-800">
                          {t.steps}: {place.has_steps ? t.hasSteps : t.stepFree}
                        </span>
                      </div>

                      <p className="text-sm opacity-80 mb-4">
                        {place.notes ?? 'No extra notes yet.'}
                      </p>

                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            speak(
                              lang === 'hi'
                                ? `${place.name}। सुगमता स्कोर ${place.score} सौ में से। ${
                                    place.notes ?? ''
                                  }`
                                : `${place.name}. Accessibility score ${place.score} out of 100. ${
                                    place.notes ?? ''
                                  }`
                            )
                          }
                          className="px-3 py-2 rounded-xl border border-neutral-300 text-sm font-semibold flex items-center gap-1.5"
                        >
                          <Volume2 className="w-4 h-4" />
                          {t.readAloud}
                        </button>
                        <button
                          onClick={() => {
                            setToId(place.id);
                            setTab('route');
                            if (autoSpeak) {
                              speak(
                                lang === 'hi'
                                  ? `${place.name} के लिए सुगम रास्ता खुल गया है।`
                                  : `Showing accessible route to ${place.name}. ${place.notes ?? ''}`
                              );
                            }
                          }}
                          className="px-3 py-2 rounded-xl bg-black text-[#FACC15] text-sm font-semibold"
                        >
                          {t.routeHere}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'route' && (
              <div className={`p-6 rounded-2xl space-y-5 ${cardClass}`}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">{t.from}</label>
                    <select
                      value={fromId}
                      onChange={(e) => setFromId(e.target.value)}
                      className="w-full p-3 rounded-xl border border-neutral-300 text-black bg-white"
                    >
                      {places.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">{t.to}</label>
                    <select
                      value={toId}
                      onChange={(e) => setToId(e.target.value)}
                      className="w-full p-3 rounded-xl border border-neutral-300 text-black bg-white"
                    >
                      {places.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {toPlace && (
                  <div className="rounded-2xl overflow-hidden border border-neutral-200">
                    {toPlace.photo_url ? (
                      <div className="relative bg-black">
                        <iframe
                          title={`360° Campus View - ${toPlace.name}`}
                          src={toPlace.photo_url}
                          className="w-full h-80 border-0"
                          loading="lazy"
                          allowFullScreen
                        />
                        <div className="px-4 py-2 bg-neutral-900 text-neutral-200 text-xs flex flex-wrap items-center justify-between gap-2">
                          <span>{t.tourCaption}</span>
                          <a
                            href={toPlace.photo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#FACC15] font-semibold underline"
                          >
                            {t.open360}
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="h-44 bg-neutral-100 text-neutral-600 flex flex-col items-center justify-center p-4 text-center">
                        <Camera className="w-7 h-7 mb-1.5 opacity-60" />
                        <div className="font-semibold text-sm">
                          360° view for {toPlace.name} not linked yet
                        </div>
                      </div>
                    )}
                    <div className="p-4 bg-blue-50 text-blue-950 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="font-bold">
                          {t.accessiblePath}: {fromPlace?.name} → {toPlace.name}
                        </div>
                        <p className="text-sm">
                          Score: {toPlace.score}/100 · {toPlace.surface} ·{' '}
                          {toPlace.has_ramp ? 'Ramp available' : 'No ramp'} · {toPlace.notes}
                        </p>
                      </div>
                      <a
                        href={googleMapsDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-black text-[#FACC15] text-sm font-semibold flex items-center gap-1.5"
                      >
                        {t.openMaps}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                )}

                {googleMapsEmbedUrl && (
                  <div className="rounded-2xl overflow-hidden border border-neutral-200">
                    <iframe
                      title="VIT Bhopal Campus Satellite Map"
                      src={googleMapsEmbedUrl}
                      className="w-full h-96 border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                )}
              </div>
            )}

            {tab === 'ai' && (
              <div className={`p-6 rounded-2xl space-y-5 ${cardClass}`}>
                <div>
                  <h2 className="text-xl font-bold">{t.aiTitle}</h2>
                  <p className="text-sm opacity-80">{t.aiDesc}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="px-4 py-2.5 rounded-xl border-2 border-dashed border-neutral-400 cursor-pointer font-semibold flex items-center gap-2 hover:bg-neutral-100 hover:text-black">
                    <Upload className="w-4 h-4" />
                    {selectedFile ? selectedFile.name : t.choosePhoto}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  <button
                    onClick={runLiveAiCheck}
                    disabled={!selectedFile || aiLoading}
                    className="px-5 py-2.5 rounded-xl bg-black text-[#FACC15] font-semibold disabled:opacity-40"
                  >
                    {aiLoading ? t.analyzing : t.analyzeBtn}
                  </button>
                </div>

                {previewUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt="Uploaded campus path preview"
                    className="w-full max-h-64 object-cover rounded-2xl border border-neutral-200"
                  />
                )}

                {aiError && (
                  <div className="p-4 rounded-xl bg-red-100 text-red-900 border border-red-300 text-sm font-medium">
                    {aiError}
                  </div>
                )}

                {aiResult && (
                  <div className="p-5 rounded-2xl bg-[#FACC15]/15 border-2 border-[#FACC15] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-black border ${scoreColor(
                          aiResult.score
                        )}`}
                      >
                        Score: {aiResult.score}/100 ({aiResult.rating})
                      </span>
                      <button
                        onClick={() =>
                          speak(
                            `Accessibility score ${aiResult.score} out of 100, rated ${aiResult.rating}. Mobility: ${aiResult.mobility_notes}. Vision: ${aiResult.vision_notes}. Suggested fix: ${aiResult.recommended_fix}`
                          )
                        }
                        className="px-3 py-1.5 rounded-xl bg-black text-[#FACC15] text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Volume2 className="w-4 h-4" />
                        {t.readAloud}
                      </button>
                    </div>
                    <div className="text-sm">
                      <strong>Wheelchair / Mobility:</strong> {aiResult.mobility_notes}
                    </div>
                    <div className="text-sm">
                      <strong>Blind / Low-Vision:</strong> {aiResult.vision_notes}
                    </div>
                    <div className="text-sm">
                      <strong>Recommended Maintenance Fix:</strong>{' '}
                      {aiResult.recommended_fix}
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-neutral-200">
                  <div className="text-xs font-semibold opacity-60 mb-2">
                    Quick Demo Samples (works offline):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() =>
                        setAiResult({
                          score: 89,
                          rating: 'Easy',
                          mobility_notes:
                            'Smooth concrete ramp with gentle incline and clear entry width.',
                          vision_notes:
                            'Clear handrail contrast; adding yellow edge striping would help low-vision users.',
                          recommended_fix: 'Add yellow high-contrast strip along ramp edges.',
                        })
                      }
                      className="px-3 py-2 rounded-xl border border-neutral-300 text-sm font-semibold"
                    >
                      Sample: AB1 Ramp
                    </button>
                    <button
                      onClick={() =>
                        setAiResult({
                          score: 34,
                          rating: 'Poor',
                          mobility_notes:
                            '4 steep steps with no side ramp; inaccessible for wheelchairs.',
                          vision_notes:
                            'Unmarked step edges with no tactile warning blocks before descent.',
                          recommended_fix:
                            'Install modular side ramp and tactile warning strip.',
                        })
                      }
                      className="px-3 py-2 rounded-xl border border-neutral-300 text-sm font-semibold"
                    >
                      Sample: Boys Hostel Steps
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold">{t.fixListTitle}</h1>
                <p className="text-sm opacity-75">{t.fixListDesc}</p>
              </div>
              <button
                onClick={downloadCsv}
                className="px-4 py-2.5 rounded-xl bg-black text-[#FACC15] font-semibold flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                {t.downloadCsv}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className={`p-4 rounded-2xl ${cardClass}`}>
                <div className="text-xs opacity-70">{t.openProblems}</div>
                <div className="text-2xl font-black text-red-600">
                  {reports.filter((r) => r.status === 'open').length}
                </div>
              </div>
              <div className={`p-4 rounded-2xl ${cardClass}`}>
                <div className="text-xs opacity-70">{t.workingOnIt}</div>
                <div className="text-2xl font-black text-amber-600">
                  {reports.filter((r) => r.status === 'working').length}
                </div>
              </div>
              <div className={`p-4 rounded-2xl ${cardClass}`}>
                <div className="text-xs opacity-70">{t.fixed}</div>
                <div className="text-2xl font-black text-green-600">
                  {reports.filter((r) => r.status === 'fixed').length}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className={`p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 ${cardClass}`}
                >
                  <div>
                    <div className="text-xs font-bold opacity-60">
                      {getPlaceName(report.place_id)}
                    </div>
                    <div className="font-bold text-lg flex items-center gap-2">
                      {report.status === 'fixed' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-amber-500" />
                      )}
                      {report.title}
                    </div>
                    <div className="text-sm opacity-80">{report.note}</div>
                  </div>

                  <select
                    value={report.status}
                    onChange={(e) =>
                      updateReportStatus(report.id, e.target.value as ReportStatus)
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

      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className={`w-full max-w-md p-6 rounded-2xl space-y-4 ${cardClass}`}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">{t.settings}</h2>
              <button onClick={() => setShowSettings(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={() => {
                setShowSettings(false);
                setShowOnboarding(true);
              }}
              className="w-full py-2.5 rounded-xl bg-[#FACC15] text-black font-bold text-sm"
            >
              {t.changeProfile}
            </button>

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
