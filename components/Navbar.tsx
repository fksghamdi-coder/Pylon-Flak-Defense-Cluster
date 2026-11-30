"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Volume2, VolumeX, ArrowRight,
  Home, History, Layers, MapPin, Activity,
  Zap, Compass, Calculator
} from "lucide-react";
import { tacticalAudio } from "@/lib/audio";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  alertMode: boolean;
  setAlertMode?: (v: boolean) => void;
  onLockGate?: () => void;
  userClearance?: { name: string; role: string; level: string; code: string } | null;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  soundEnabled,
  setSoundEnabled,
  alertMode,
  onLockGate,
}: NavbarProps) {
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    tacticalAudio.enabled = next;
    if (next) {
      tacticalAudio.playRadarPing();
    }
  };

  const navItems = [
    { id: "home_overview", label: "الرئيسية والتحليل", icon: Home },
    { id: "historical_origin", label: "الإلهام التاريخي", icon: History },
    { id: "blueprint", label: "المخطط الهيكلي", icon: Layers },
    { id: "tactical_map", label: "الخريطة 3D", icon: MapPin },
    { id: "structural", label: "ممتصات الصدمات", icon: Activity },
    { id: "lightning", label: "مانعات الصواعق", icon: Zap },
    { id: "simulator", label: "محاكي الاشتباك", icon: Compass },
    { id: "calculator", label: "حاسبة الحمولات", icon: Calculator },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#070D19]/95 backdrop-blur-md border-b border-slate-800/90 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-4">
          <div className="flex items-center gap-3 z-10 shrink-0">
            <div className={`w-1 h-9 rounded-full shrink-0 ${alertMode ? "bg-red-500" : "bg-emerald-500"}`} />
            <div className="flex flex-col leading-tight">
              <span className="text-sm sm:text-base font-bold text-slate-50 font-display">
                مشروع حصون الدفاع الجوي
              </span>
              <span className="text-[11px] font-mono text-emerald-400/90 hidden sm:inline">
                PYLON-FLAK DEFENSE BASTION
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center z-10 py-1">
            <div className="float-3d-tile px-3.5 py-1.5 rounded-xl bg-gradient-to-b from-[#13203A]/95 to-[#0A1222]/95 border border-emerald-500/35 backdrop-blur-md flex items-center gap-2 text-xs">
              <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-semibold text-slate-100 whitespace-nowrap">
                مبادرة بحثية ومفهوم هندسي مقترح غير رسمي
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 z-10">
            {onLockGate && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onLockGate}
                title="العودة إلى شاشة البداية"
                className="float-3d-btn px-3 py-2 rounded-xl border border-slate-700/90 bg-gradient-to-b from-[#15223D] to-[#0B1324] hover:border-emerald-500/60 text-slate-200 hover:text-emerald-300 text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span className="hidden md:inline text-xs font-medium">شاشة البداية</span>
              </motion.button>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={toggleSound}
              title={soundEnabled ? "كتم المؤثرات الصوتية" : "تفعيل المؤثرات التكتيكية"}
              className={`float-3d-btn p-2.5 rounded-xl border text-xs cursor-pointer ${
                soundEnabled
                  ? "bg-gradient-to-b from-emerald-900/80 to-emerald-950/90 border-emerald-500/60 text-emerald-300"
                  : "bg-gradient-to-b from-[#15223D] to-[#0B1324] border-slate-700/90 text-slate-400 hover:text-slate-200"
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>

        <div className="py-3 border-t border-slate-800/80">
          <nav className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 relative">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              const IconComp = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (soundEnabled) tacticalAudio.playRadarPing();
                  }}
                  className={`float-3d-nav relative w-full text-center px-2.5 py-2 text-[11px] sm:text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer border ${
                    active
                      ? "text-emerald-100 font-bold border-emerald-400/70 bg-gradient-to-b from-emerald-500/25 to-emerald-950/80"
                      : "text-slate-300 hover:text-white border-slate-800/90 bg-gradient-to-b from-[#131E36] to-[#0B1222] hover:border-slate-600/80"
                  }`}
                  title={item.label}
                >
                  {active && (
                    <motion.div
                      layoutId="activeTabBackground"
                      className="float-3d-nav-active absolute inset-0 bg-gradient-to-b from-emerald-500/25 to-teal-900/50 border border-emerald-400/75 rounded-xl"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center gap-1.5 min-w-0">
                    <IconComp className={`w-3.5 h-3.5 shrink-0 ${active ? "text-emerald-300" : "text-slate-400"}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
