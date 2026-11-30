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

      {/* بطاقة الغلاف الزجاجية ثلاثية الأبعاد العائمة */}
      <div className="float-3d-panel relative z-10 max-w-lg w-full bg-gradient-to-b from-[#13203A]/80 via-[#0C1528]/88 to-[#070D1A]/94 backdrop-blur-xl border border-emerald-400/45 rounded-2xl overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 shadow-[0_2px_14px_rgba(52,211,153,0.45)]" />

        <div className="p-6 sm:p-8 text-center space-y-5">
          <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-2xl bg-emerald-500/30 blur-md" />
            <div className="float-3d-tile relative w-full h-full rounded-2xl bg-gradient-to-b from-[#162845] to-[#091224] border border-emerald-400/75 flex items-center justify-center text-emerald-300">
              <ShieldCheck className="w-9 h-9 drop-shadow-[0_2px_8px_rgba(52,211,153,0.45)]" />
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

          <div className="float-3d-tile p-4 rounded-xl bg-gradient-to-b from-[#131E36]/95 to-[#091020]/95 border border-slate-600/80 text-right text-xs text-slate-200 leading-relaxed flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>تنويه:</strong> هذه المنصة نموذج رقمي توضيحي مُقدَّم للاستئناس أمام المختصين؛ جميع الأرقام والمواصفات والمحاكاة الواردة فيه افتراضات أولية لا تُعدّ دراسة عسكرية أو هندسية معتمدة.
            </span>
          </div>

          <button
            type="button"
            onClick={handleEnter}
            className="float-3d-btn float-3d-btn-emerald w-full py-3.5 px-5 rounded-xl bg-gradient-to-b from-emerald-400 via-emerald-500 to-teal-600 hover:from-emerald-300 hover:via-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-sm sm:text-base border border-emerald-300/60 flex items-center justify-center gap-2 cursor-pointer"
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
