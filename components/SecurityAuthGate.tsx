"use client";

import React, { useState } from "react";
import { ShieldCheck, ArrowLeft, Info } from "lucide-react";
import { tacticalAudio } from "@/lib/audio";

interface SecurityAuthGateProps {
  onAuthenticate: (clearanceData: { name: string; role: string; level: string; code: string }) => void;
  soundEnabled: boolean;
}

export default function SecurityAuthGate({ onAuthenticate, soundEnabled }: SecurityAuthGateProps) {
  const [imgLoadError, setImgLoadError] = useState<boolean>(false);

  const handleEnter = () => {
    if (soundEnabled) tacticalAudio.playRadarPing();
    onAuthenticate({
      name: "مستعرض المبادرة التصوّرية",
      role: "reviewer",
      level: "UNOFFICIAL CONCEPTUAL PREVIEW",
      code: "OPEN_PREVIEW",
    });
  };

  return (
    <div className="min-h-screen bg-[#060B16] flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* خلفية المنصة المصممة */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {!imgLoadError && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src="/images/pylon_tactical_bg.jpg"
            alt="خلفية مبادرة أبراج الحصن التصوّرية"
            referrerPolicy="no-referrer"
            onError={() => setImgLoadError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-slate-950/65" />
      </div>

      {/* بطاقة الغلاف الزجاجية */}
      <div className="relative z-10 max-w-lg w-full bg-gradient-to-b from-slate-900/60 via-slate-900/75 to-slate-950/85 backdrop-blur-xl border border-emerald-400/40 rounded-2xl shadow-[0_0_50px_rgba(16,185,129,0.22)] overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400" />

        <div className="p-6 sm:p-8 text-center space-y-5">
          <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-2xl bg-emerald-500/30 blur-md" />
            <div className="relative w-full h-full rounded-2xl bg-slate-950/60 border border-emerald-400/70 flex items-center justify-center text-emerald-300">
              <ShieldCheck className="w-9 h-9" />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-950/60 border border-amber-400/50 text-amber-200 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>مبادرة وطنية تصوّرية غير رسمية</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-extrabold font-display text-white leading-snug">
              منظومة أبراج الحصن للدفاع الجوي
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              تصوّر فكري أولي لدراسة استثمار أبراج وممرات الضغط العالي (380kV / 500kV) في تعزيز حماية المنشآت الحيوية
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/75 border border-slate-700/80 text-right text-xs text-slate-300 leading-relaxed flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>تنويه:</strong> هذه المنصة نموذج رقمي توضيحي مُقدَّم للاستئناس أمام المختصين؛ جميع الأرقام والمواصفات والمحاكاة الواردة فيه افتراضات أولية لا تُعدّ دراسة عسكرية أو هندسية معتمدة.
            </span>
          </div>

          <button
            type="button"
            onClick={handleEnter}
            className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-emerald-950/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>الدخول لاستعراض المبادرة</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          <p className="text-xs text-slate-400 pt-1">
            مقدم المبادرة: أ. فهد خالد سعيد الغامدي
          </p>
        </div>
      </div>
    </div>
  );
}
