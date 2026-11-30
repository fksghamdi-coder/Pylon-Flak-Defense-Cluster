"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "@/components/Navbar";
import SecurityAuthGate from "@/components/SecurityAuthGate";
import HomeOverviewView from "@/components/HomeOverviewView";
import HistoricalInspirationView from "@/components/HistoricalInspirationView";
import UnifiedBlueprintAndSpecsView from "@/components/UnifiedBlueprintAndSpecsView";
import TacticalVirtualMap from "@/components/TacticalVirtualMap";
import StructuralShockView from "@/components/StructuralShockView";
import LightningDissipationView from "@/components/LightningDissipationView";
import EngagementSimulator from "@/components/EngagementSimulator";
import LoadCalculatorView from "@/components/LoadCalculatorView";
import PrintDossierView from "@/components/PrintDossierView";
import { generateAndDownloadPDF } from "@/lib/pdfGenerator";
import { Download, Printer, FileText, Info } from "lucide-react";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userClearance, setUserClearance] = useState<{ name: string; role: string; level: string; code: string } | null>(null);
  const [activeTab, setActiveTab] = useState<string>("home_overview");
  const [towerThreeChoice, setTowerThreeChoice] = useState<"laser" | "missiles" | "ciws">("laser");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [alertMode, setAlertMode] = useState<boolean>(false);

  const handleAuthentication = (clearanceData: { name: string; role: string; level: string; code: string }) => {
    setUserClearance(clearanceData);
    setIsAuthenticated(true);
  };

  const handleLockGate = () => {
    setIsAuthenticated(false);
    setUserClearance(null);
  };

  // Show the conceptual welcome cover screen until the user enters
  if (!isAuthenticated) {
    return (
      <SecurityAuthGate
        onAuthenticate={handleAuthentication}
        soundEnabled={soundEnabled}
      />
    );
  }

  return (
    <div className={`min-h-screen flex flex-col ${alertMode ? "border-t-4 border-red-600" : ""}`}>
      {/* Top Bar Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        alertMode={alertMode}
        setAlertMode={setAlertMode}
        onLockGate={handleLockGate}
        userClearance={userClearance}
      />

      {/* Main Content Area with Persistent Conceptual Disclaimer & View Transitions */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 pb-20 sm:pb-24 overflow-x-clip">
        <div
          role="note"
          className="float-3d-tile mb-6 p-3.5 sm:px-4 rounded-xl bg-gradient-to-b from-amber-950/55 to-[#17120A]/90 border border-amber-500/45 text-amber-100/95 text-xs leading-relaxed flex items-start gap-2.5 print:hidden"
        >
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-amber-300">تنويه:</strong> نموذج رقمي لمبادرة وطنية تصوّرية غير رسمية مُقدَّمة للاستئناس أمام المختصين؛ كافة الأرقام والمواصفات افتراضات توضيحية أولية لا تُعدّ دراسة عسكرية أو هندسية معتمدة.
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {activeTab === "home_overview" && (
              <HomeOverviewView onNavigateTab={(tab) => setActiveTab(tab)} />
            )}

            {activeTab === "historical_origin" && (
              <HistoricalInspirationView onNavigateTab={(tab) => setActiveTab(tab)} />
            )}

            {(activeTab === "blueprint" || activeTab === "specs" || activeTab === "pylon_engineering") && (
              <UnifiedBlueprintAndSpecsView
                towerThreeChoice={towerThreeChoice}
                setTowerThreeChoice={setTowerThreeChoice}
                onNavigateToSimulator={() => setActiveTab("simulator")}
                soundEnabled={soundEnabled}
              />
            )}

            {activeTab === "tactical_map" && (
              <TacticalVirtualMap />
            )}

            {activeTab === "structural" && (
              <StructuralShockView soundEnabled={soundEnabled} />
            )}

            {activeTab === "lightning" && (
              <LightningDissipationView soundEnabled={soundEnabled} />
            )}

            {activeTab === "simulator" && (
              <EngagementSimulator
                towerThreeChoice={towerThreeChoice}
                soundEnabled={soundEnabled}
              />
            )}

            {activeTab === "calculator" && (
              <LoadCalculatorView
                towerThreeChoice={towerThreeChoice}
                setTowerThreeChoice={setTowerThreeChoice}
              />
            )}

            {activeTab === "print_dossier" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">تصدير المخططات الهندسية</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 print:hidden">
                  <button
                    onClick={() => generateAndDownloadPDF({ towerThreeChoice, optionType: "full_dossier" })}
                    className="float-3d-card p-6 bg-gradient-to-b from-[#131F37] to-[#0A1120] border border-slate-700/85 hover:border-emerald-400/70 rounded-2xl text-center cursor-pointer"
                  >
                    <FileText className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
                    <span className="text-sm font-semibold text-white">مخطط كامل</span>
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="float-3d-card p-6 bg-gradient-to-b from-[#131F37] to-[#0A1120] border border-slate-700/85 hover:border-emerald-400/70 rounded-2xl text-center cursor-pointer"
                  >
                    <Printer className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
                    <span className="text-sm font-semibold text-white">للطباعة</span>
                  </button>
                  <button
                    onClick={() => generateAndDownloadPDF({ towerThreeChoice, optionType: "executive_brief" })}
                    className="float-3d-card p-6 bg-gradient-to-b from-[#131F37] to-[#0A1120] border border-slate-700/85 hover:border-emerald-400/70 rounded-2xl text-center cursor-pointer"
                  >
                    <Download className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
                    <span className="text-sm font-semibold text-white">تنزيل PDF</span>
                  </button>
                </div>

                <PrintDossierView towerThreeChoice={towerThreeChoice} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Fixed compact bottom bar with concise proposer attribution */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800/90 bg-[#070D19]/95 backdrop-blur-md py-2 text-xs text-slate-300 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2 min-h-8">
          <div className="flex items-center gap-2 text-right">
            <span className="font-bold text-white font-display">منظومة درع الأبراج</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-300 hidden md:inline">مبادرة وطنية تصوّرية غير رسمية</span>
          </div>

          {/* Proposer Attribution Bar */}
          <div className="float-3d-tile flex items-center px-3.5 py-1.5 rounded-lg bg-gradient-to-b from-[#142038] to-[#0A1222] border border-emerald-700/60">
            <span className="font-semibold text-slate-100 text-xs">
              مقدم المبادرة: أ. فهد خالد سعيد الغامدي
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
