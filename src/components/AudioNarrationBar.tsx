import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface AudioNarrationBarProps {
  text: string;
  language: Language;
  speechRate: number;
  compact?: boolean;
  label?: string;
}

type SpeechStatus = 'idle' | 'playing' | 'paused';

export const AudioNarrationBar: React.FC<AudioNarrationBarProps> = ({
  text,
  language,
  speechRate,
  compact = false,
  label,
}) => {
  const t = TRANSLATIONS[language].details;
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [hasSpeechApi] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [captionIndex, setCaptionIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  const sentences = text
    .split(/[.،!]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearTimer();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [text, language]);

  const startCaptionProgress = () => {
    clearTimer();
    timerRef.current = window.setInterval(() => {
      setCaptionIndex((prev) => {
        if (prev + 1 >= Math.max(sentences.length, 1)) {
          return 0;
        }
        return prev + 1;
      });
    }, Math.round(3200 / speechRate));
  };

  const handlePlayOrResume = () => {
    if (status === 'paused') {
      if (hasSpeechApi) {
        window.speechSynthesis.resume();
      }
      setStatus('playing');
      startCaptionProgress();
      return;
    }

    setCaptionIndex(0);
    setStatus('playing');
    startCaptionProgress();

    if (hasSpeechApi) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language === 'ar' ? 'ar-SA' : 'en-US';
        utterance.rate = speechRate;
        const voices = window.speechSynthesis.getVoices();
        const preferred = voices.find((v) =>
          v.lang.toLowerCase().startsWith(language === 'ar' ? 'ar' : 'en')
        );
        if (preferred) {
          utterance.voice = preferred;
        }
        utterance.onend = () => {
          clearTimer();
          setStatus('idle');
          setCaptionIndex(0);
        };
        utterance.onerror = () => {
          // Keep visual synchronized caption narration alive if TTS voice fails
        };
        window.speechSynthesis.speak(utterance);
      } catch {
        // Fallback visual narration continues gracefully
      }
    }
  };

  const handlePause = () => {
    if (hasSpeechApi) {
      window.speechSynthesis.pause();
    }
    clearTimer();
    setStatus('paused');
  };

  const handleStop = () => {
    if (hasSpeechApi) {
      window.speechSynthesis.cancel();
    }
    clearTimer();
    setStatus('idle');
    setCaptionIndex(0);
  };

  const statusText =
    status === 'playing'
      ? t.ttsStatusPlaying
      : status === 'paused'
        ? t.ttsStatusPaused
        : t.ttsStatusIdle;

  return (
    <div
      className={`rounded-2xl border border-[#DED5C4] bg-white p-4 hc:bg-black hc:border-2 hc:border-white ${
        compact ? '' : 'space-y-3'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14533C]/10 text-[#14533C] hc:bg-[#FFD600] hc:text-black">
            <Volume2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-[#18211D] hc:text-white text-base">
              {label || t.ttsTitle}
            </p>
            <p className="text-xs text-[#55635C] hc:text-[#FFD600]" aria-live="polite">
              {statusText}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {status !== 'playing' ? (
            <button
              type="button"
              onClick={handlePlayOrResume}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#14533C] text-white font-semibold text-sm flex items-center gap-2 hover:bg-[#0F3F2D] transition-colors whitespace-nowrap shrink-0 hc:bg-[#FFD600] hc:text-black"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{status === 'paused' ? t.ttsResume : t.ttsPlay}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePause}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0E5A72] text-white font-semibold text-sm flex items-center gap-2 hover:bg-[#094355] transition-colors whitespace-nowrap shrink-0 hc:bg-[#00E5FF] hc:text-black"
            >
              <Pause className="h-4 w-4" aria-hidden="true" />
              <span>{t.ttsPause}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleStop}
            disabled={status === 'idle'}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-[#CFC4B0] bg-[#FAF8F4] text-[#18211D] font-semibold text-sm flex items-center gap-2 hover:bg-[#EFE9DC] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 hc:bg-black hc:text-white hc:border-white"
          >
            <Square className="h-4 w-4" aria-hidden="true" />
            <span>{t.ttsStop}</span>
          </button>
        </div>
      </div>

      {!compact && status !== 'idle' && sentences.length > 0 && (
        <div
          className="rounded-xl bg-[#FAF8F4] border border-[#E6DFD1] p-3 text-sm text-[#18211D] hc:bg-neutral-950 hc:border-[#FFD600] hc:text-white"
          aria-live="polite"
        >
          <p className="font-medium leading-relaxed">{sentences[captionIndex] || text}</p>
        </div>
      )}
    </div>
  );
};
