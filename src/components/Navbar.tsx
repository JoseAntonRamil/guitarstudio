import React, { useState } from 'react';
import { guitarAudio } from '../utils/guitarAudio';
import { PixelGuitarIcon } from './PixelGuitarIcon';
import { 
  BookOpen, 
  PlayCircle, 
  Radio, 
  Activity, 
  Zap, 
  TrendingUp, 
  Volume2, 
  VolumeX, 
  HandMetal,
  Flame,
  Menu,
  X
} from 'lucide-react';

export type ActiveTab = 'library' | 'scales' | 'progression' | 'tuner' | 'metronome' | 'trainer' | 'progress';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  isLeftHanded: boolean;
  onToggleLeftHanded: () => void;
  streakCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  isLeftHanded,
  onToggleLeftHanded,
  streakCount,
}) => {
  const [isMuted, setIsMuted] = useState(guitarAudio.getIsMuted());
  const [volume, setVolume] = useState(guitarAudio.getVolume());
  const [showVolumePopup, setShowVolumePopup] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    guitarAudio.setMuted(nextMute);
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    guitarAudio.setVolume(newVol);
    if (newVol > 0 && isMuted) {
      setIsMuted(false);
      guitarAudio.setMuted(false);
    }
  };

  const navItems: Array<{ id: ActiveTab; label: string; icon: React.ReactNode; shortLabel: string }> = [
    { id: 'library', label: 'Chord Library', shortLabel: 'Chords', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'scales', label: 'Scales & Modes', shortLabel: 'Scales', icon: <Flame className="w-4 h-4" /> },
    { id: 'progression', label: 'Progression Player', shortLabel: 'Loops', icon: <PlayCircle className="w-4 h-4" /> },
    { id: 'tuner', label: 'Guitar Tuner', shortLabel: 'Tuner', icon: <Radio className="w-4 h-4" /> },
    { id: 'metronome', label: 'Metronome', shortLabel: 'Tempo', icon: <Activity className="w-4 h-4" /> },
    { id: 'trainer', label: 'Speed & Quiz', shortLabel: 'Trainer', icon: <Zap className="w-4 h-4" /> },
    { id: 'progress', label: 'Progress Stats', shortLabel: 'Progress', icon: <TrendingUp className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Top Main Navbar */}
      <header className="sticky top-0 z-40 bg-[#0A0A0B]/90 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 py-3 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onSelectTab('library')}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-9 h-9 rounded-xl bg-slate-900 border border-sky-500/40 flex items-center justify-center shadow-lg shadow-sky-500/20 group-hover:scale-105 group-hover:border-sky-400 transition-all p-1 bg-gradient-to-b from-slate-900 to-slate-950">
                <PixelGuitarIcon className="w-6 h-6" size={24} />
              </div>
              <div>
                <div className="font-extrabold text-base sm:text-lg tracking-tight text-white flex items-center gap-1.5 font-mono">
                  <span>6-STRING</span>
                  <span className="text-sky-400 font-sans font-bold text-xs px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/30">
                    STUDIO
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 -mt-0.5 hidden sm:block">
                  Acoustic Chords, Loops, Tuner & Metronome
                </div>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
            {navItems.map(item => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20 scale-100 font-extrabold'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Header Utilities: Streak, Left-Hand Toggle, Master Volume */}
          <div className="flex items-center gap-2">
            {/* Streak Counter */}
            <button
              onClick={() => onSelectTab('progress')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold hover:bg-sky-500/20 transition-colors"
              title="Current Daily Practice Streak"
            >
              <Flame className="w-3.5 h-3.5 fill-sky-400 text-sky-400" />
              <span>{streakCount}d</span>
            </button>

            {/* Left Handed Toggle Icon */}
            <button
              onClick={onToggleLeftHanded}
              title={isLeftHanded ? "Left-Handed Mode Active (Click for Right-Handed)" : "Right-Handed (Click for Left-Handed)"}
              className={`p-2 rounded-xl border text-xs transition-all hidden sm:flex items-center gap-1 ${
                isLeftHanded
                  ? 'bg-sky-500 text-slate-950 border-sky-400 font-bold'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <HandMetal className="w-4 h-4" />
              <span className="text-[11px] font-mono">{isLeftHanded ? 'LH' : 'RH'}</span>
            </button>

            {/* Volume Control Button & Popover */}
            <div className="relative">
              <button
                onClick={() => setShowVolumePopup(!showVolumePopup)}
                className={`p-2 rounded-xl border text-xs transition-all ${
                  isMuted || volume === 0
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
                }`}
                title="Master Volume Control"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              {/* Volume Slider Popover */}
              {showVolumePopup && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-slate-900 border border-slate-800 rounded-2xl p-3 shadow-2xl z-50 animate-in fade-in zoom-in-95">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                    <span>Master Audio</span>
                    <span>{isMuted ? 'Muted' : `${Math.round(volume * 100)}%`}</span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={e => handleVolumeChange(Number(e.target.value))}
                    className="w-full accent-sky-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />

                  <div className="mt-2 pt-2 border-t border-slate-800 flex justify-between">
                    <button
                      onClick={toggleMute}
                      className="text-[11px] text-slate-400 hover:text-white font-medium"
                    >
                      {isMuted ? 'Unmute' : 'Mute All'}
                    </button>
                    <button
                      onClick={() => {
                        guitarAudio.pluckString(0, 0);
                      }}
                      className="text-[11px] text-sky-400 hover:text-sky-300 font-semibold"
                    >
                      Test Sound ♪
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white lg:hidden"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Top) */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-slate-800/80 space-y-1 pb-2">
            {navItems.map(item => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                    isActive
                      ? 'bg-sky-500 text-slate-950 font-extrabold shadow-md'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {isActive && <span className="text-[10px] uppercase font-mono">Active</span>}
                </button>
              );
            })}

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between px-2 text-xs">
              <span className="text-slate-400">Handedness:</span>
              <button
                onClick={onToggleLeftHanded}
                className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-mono text-xs"
              >
                {isLeftHanded ? 'Left-Handed (Mirrored)' : 'Right-Handed'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Navigation Bar (Ultra convenient on iOS & Android phones) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0A0A0B]/95 backdrop-blur-lg border-t border-slate-800/90 px-1 py-1 shadow-2xl">
        <div className="grid grid-cols-7 gap-0.5 max-w-lg mx-auto">
          {navItems.map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`py-1 px-0.5 rounded-lg flex flex-col items-center justify-center transition-all ${
                  isActive
                    ? 'text-sky-400 font-bold scale-105'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <div className={`p-1 rounded-md ${isActive ? 'bg-sky-500/15' : ''}`}>
                  {item.icon}
                </div>
                <span className="text-[9px] tracking-tight truncate max-w-full">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
