import React, { useEffect, useState } from 'react';
import { ChevronRight, ChevronLeft, Hand, Pause, Play, RotateCcw } from 'lucide-react';
import { Language, SignGesture, SignStep } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface SignLanguageAvatarProps {
  steps: SignStep[];
  language: Language;
  title?: string;
}

interface PoseCoords {
  leftElbow: [number, number];
  leftHand: [number, number];
  rightElbow: [number, number];
  rightHand: [number, number];
  headTilt: number;
  handShape: 'open' | 'cup' | 'point' | 'crest';
}

const GESTURE_POSES: Record<SignGesture, PoseCoords> = {
  welcome: {
    leftElbow: [52, 138],
    leftHand: [36, 98],
    rightElbow: [148, 138],
    rightHand: [164, 98],
    headTilt: 0,
    handShape: 'open',
  },
  mountain: {
    leftElbow: [62, 128],
    leftHand: [95, 76],
    rightElbow: [138, 128],
    rightHand: [105, 76],
    headTilt: -4,
    handShape: 'crest',
  },
  water: {
    leftElbow: [58, 146],
    leftHand: [74, 122],
    rightElbow: [144, 140],
    rightHand: [126, 114],
    headTilt: 3,
    handShape: 'open',
  },
  fort: {
    leftElbow: [62, 132],
    leftHand: [66, 90],
    rightElbow: [138, 132],
    rightHand: [134, 90],
    headTilt: 0,
    handShape: 'cup',
  },
  desert: {
    leftElbow: [56, 145],
    leftHand: [44, 118],
    rightElbow: [144, 142],
    rightHand: [152, 110],
    headTilt: 4,
    handShape: 'open',
  },
  market: {
    leftElbow: [62, 142],
    leftHand: [86, 118],
    rightElbow: [138, 142],
    rightHand: [114, 118],
    headTilt: -3,
    handShape: 'cup',
  },
  cave: {
    leftElbow: [60, 124],
    leftHand: [92, 82],
    rightElbow: [140, 124],
    rightHand: [108, 82],
    headTilt: 0,
    handShape: 'cup',
  },
  island: {
    leftElbow: [62, 144],
    leftHand: [98, 128],
    rightElbow: [138, 134],
    rightHand: [118, 102],
    headTilt: -2,
    handShape: 'open',
  },
  history: {
    leftElbow: [66, 146],
    leftHand: [88, 128],
    rightElbow: [138, 124],
    rightHand: [122, 84],
    headTilt: -3,
    handShape: 'point',
  },
  sun: {
    leftElbow: [58, 144],
    leftHand: [78, 136],
    rightElbow: [146, 118],
    rightHand: [148, 72],
    headTilt: -5,
    handShape: 'open',
  },
  compass: {
    leftElbow: [64, 142],
    leftHand: [92, 120],
    rightElbow: [140, 132],
    rightHand: [132, 92],
    headTilt: 2,
    handShape: 'point',
  },
};

export const SignLanguageAvatar: React.FC<SignLanguageAvatarProps> = ({
  steps,
  language,
  title,
}) => {
  const t = TRANSLATIONS[language].details;
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [pulsePhase, setPulsePhase] = useState(false);

  const safeSteps = steps.length > 0 ? steps : [];
  const currentStep = safeSteps[stepIndex] || safeSteps[0];

  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(true);
  }, [steps]);

  useEffect(() => {
    if (!isPlaying || safeSteps.length <= 1) return;
    const stepTimer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % safeSteps.length);
    }, 2800);
    const microTimer = window.setInterval(() => {
      setPulsePhase((p) => !p);
    }, 700);
    return () => {
      window.clearInterval(stepTimer);
      window.clearInterval(microTimer);
    };
  }, [isPlaying, safeSteps.length]);

  if (!currentStep) return null;

  const basePose = GESTURE_POSES[currentStep.gesture] || GESTURE_POSES.welcome;
  const waveOffset = isPlaying && pulsePhase ? -5 : 0;

  const lh: [number, number] = [basePose.leftHand[0], basePose.leftHand[1] + waveOffset];
  const rh: [number, number] = [basePose.rightHand[0], basePose.rightHand[1] - waveOffset];

  return (
    <div className="rounded-2xl border border-[#DED5C4] bg-[#FAF8F4] p-4 space-y-4 hc:bg-black hc:border-2 hc:border-[#FFD600]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E5A72]/10 text-[#0E5A72] hc:bg-[#00E5FF] hc:text-black">
            <Hand className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-bold text-sm text-[#18211D] hc:text-white">
              {title || t.signTitle}
            </h3>
            <p className="text-xs text-[#55635C] hc:text-[#FFD600] tabular-nums">
              {t.signActiveLabel} · {stepIndex + 1}/{safeSteps.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0E5A72] text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-[#094355] transition-colors hc:bg-[#00E5FF] hc:text-black"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span>{isPlaying ? t.signPause : t.signPlay}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setStepIndex((prev) => (prev + 1) % safeSteps.length);
            }}
            aria-label={t.signNext}
            className="min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl border border-[#CFC4B0] bg-white text-[#18211D] text-xs font-semibold flex items-center justify-center gap-1 hover:bg-[#EFE9DC] transition-colors hc:bg-black hc:text-white hc:border-white"
          >
            {language === 'ar' ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setStepIndex(0);
              setIsPlaying(true);
            }}
            aria-label={t.signReplay}
            className="min-h-[44px] min-w-[44px] p-2 rounded-xl border border-[#CFC4B0] bg-white text-[#18211D] flex items-center justify-center hover:bg-[#EFE9DC] transition-colors hc:bg-black hc:text-white hc:border-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-4 items-center">
        {/* Animated Virtual Sign Interpreter Avatar */}
        <div className="mx-auto w-full max-w-[200px] aspect-square rounded-2xl bg-gradient-to-b from-[#E8EFEA] to-[#DCE7E1] border border-[#CFDAD3] flex items-center justify-center overflow-hidden hc:from-neutral-900 hc:to-neutral-950 hc:border-white">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full"
            role="img"
            aria-label={currentStep.gloss[language]}
          >
            {/* Subtle Omani arch backdrop */}
            <path
              d="M35 190 V95 C35 50 65 25 100 25 C135 25 165 50 165 95 V190 Z"
              className="fill-white/50 hc:fill-neutral-800/70"
            />
            {/* Torso */}
            <path
              d="M64 195 L72 122 C74 110 86 104 100 104 C114 104 126 110 128 122 L136 195 Z"
              className="fill-[#14533C] hc:fill-[#0E5A72]"
            />
            {/* Traditional collar trim */}
            <path
              d="M88 105 L100 124 L112 105"
              stroke="#B8862D"
              strokeWidth="3"
              fill="none"
            />
            {/* Neck & Head */}
            <rect x="92" y="88" width="16" height="18" rx="6" fill="#D9A882" />
            <g
              style={{
                transform: `rotate(${basePose.headTilt}deg)`,
                transformOrigin: '100px 68px',
                transition: 'transform 350ms ease-out',
              }}
            >
              {/* Traditional Omani Kummah cap */}
              <path
                d="M78 55 C78 38 122 38 122 55 L122 62 L78 62 Z"
                fill="#F7F3EA"
                stroke="#B8862D"
                strokeWidth="2"
              />
              {/* Face */}
              <ellipse cx="100" cy="70" rx="20" ry="23" fill="#E3B58F" />
              {/* Eyes & Warm Smile */}
              <circle cx="92" cy="68" r="2.2" fill="#1E2824" />
              <circle cx="108" cy="68" r="2.2" fill="#1E2824" />
              <path
                d="M93 80 Q100 85 107 80"
                stroke="#7A4933"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Left Arm */}
            <path
              d={`M 74 116 Q ${basePose.leftElbow[0]} ${basePose.leftElbow[1]} ${lh[0]} ${lh[1]}`}
              stroke="#14533C"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
              style={{ transition: 'all 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            />
            {/* Right Arm */}
            <path
              d={`M 126 116 Q ${basePose.rightElbow[0]} ${basePose.rightElbow[1]} ${rh[0]} ${rh[1]}`}
              stroke="#14533C"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
              style={{ transition: 'all 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            />

            {/* Signing Left Hand */}
            <g
              style={{
                transform: `translate(${lh[0]}px, ${lh[1]}px)`,
                transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <circle r="9" fill="#E3B58F" stroke="#18211D" strokeWidth="1.2" />
              {basePose.handShape === 'open' && (
                <path d="M-5 -6 L-7 -15 M-1 -8 L-1 -17 M4 -7 L5 -15 M8 -4 L11 -11" stroke="#E3B58F" strokeWidth="2.6" strokeLinecap="round" />
              )}
              {basePose.handShape === 'point' && (
                <path d="M0 -8 L0 -19" stroke="#E3B58F" strokeWidth="3.2" strokeLinecap="round" />
              )}
              {basePose.handShape === 'crest' && (
                <path d="M-4 -6 L3 -16 M2 -6 L7 -14" stroke="#E3B58F" strokeWidth="3" strokeLinecap="round" />
              )}
            </g>

            {/* Signing Right Hand */}
            <g
              style={{
                transform: `translate(${rh[0]}px, ${rh[1]}px)`,
                transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <circle r="9" fill="#E3B58F" stroke="#18211D" strokeWidth="1.2" />
              {basePose.handShape === 'open' && (
                <path d="M-8 -4 L-11 -11 M-4 -7 L-5 -15 M1 -8 L1 -17 M5 -6 L7 -15" stroke="#E3B58F" strokeWidth="2.6" strokeLinecap="round" />
              )}
              {basePose.handShape === 'point' && (
                <path d="M0 -8 L0 -19" stroke="#E3B58F" strokeWidth="3.2" strokeLinecap="round" />
              )}
              {basePose.handShape === 'crest' && (
                <path d="M4 -6 L-3 -16 M-2 -6 L-7 -14" stroke="#E3B58F" strokeWidth="3" strokeLinecap="round" />
              )}
            </g>
          </svg>
        </div>

        {/* Synchronized Sign Gloss & Caption */}
        <div className="space-y-3">
          <div className="rounded-xl bg-white border border-[#DED5C4] p-3.5 hc:bg-neutral-950 hc:border-white">
            <p className="text-xs font-semibold text-[#B8862D] hc:text-[#FFD600] mb-1">
              {currentStep.gloss[language]}
            </p>
            <p className="text-base font-medium text-[#18211D] hc:text-white leading-relaxed">
              {currentStep.caption[language]}
            </p>
          </div>

          {/* Step selector dots as real interactive buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {safeSteps.map((step, idx) => (
              <button
                key={`${step.gesture}-${idx}`}
                type="button"
                onClick={() => {
                  setStepIndex(idx);
                  setIsPlaying(false);
                }}
                className={`min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  idx === stepIndex
                    ? 'bg-[#14533C] text-white hc:bg-[#FFD600] hc:text-black'
                    : 'bg-white border border-[#DED5C4] text-[#45534C] hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-white'
                }`}
              >
                {idx + 1}. {step.gloss[language]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
