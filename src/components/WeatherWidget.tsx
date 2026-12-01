import React, { useCallback, useEffect, useState } from 'react';
import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  RefreshCw,
  Sun,
  Wind,
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface WeatherWidgetProps {
  lat: number;
  lng: number;
  language: Language;
}

interface CurrentWeather {
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
}

interface DailyForecastItem {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
}

interface WeatherData {
  current: CurrentWeather;
  daily: DailyForecastItem[];
}

function getWeatherConditionInfo(code: number, language: Language) {
  if (code === 0) {
    return {
      Icon: Sun,
      label: language === 'ar' ? 'سماء صافية' : 'Clear Sky',
    };
  }
  if (code >= 1 && code <= 3) {
    return {
      Icon: CloudSun,
      label: language === 'ar' ? 'غائم جزئياً' : 'Partly Cloudy',
    };
  }
  if (code === 45 || code === 48) {
    return {
      Icon: CloudFog,
      label: language === 'ar' ? 'ضباب خفيف' : 'Mist & Fog',
    };
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return {
      Icon: CloudRain,
      label: language === 'ar' ? 'أمطار متفرقة' : 'Rain Showers',
    };
  }
  if (code >= 95) {
    return {
      Icon: CloudLightning,
      label: language === 'ar' ? 'عواصف رعدية' : 'Thunderstorms',
    };
  }
  return {
    Icon: Cloud,
    label: language === 'ar' ? 'غائم' : 'Cloudy',
  };
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ lat, lng, language }) => {
  const t = TRANSLATIONS[language].weather;
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchWeather = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true);
      setError(false);
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FMuscat&forecast_days=4`;
        const response = await fetch(url, { signal });
        if (!response.ok) {
          throw new Error('Weather API request failed');
        }
        const json = await response.json();
        const dailyTimes: string[] = json.daily?.time || [];
        const dailyCodes: number[] = json.daily?.weather_code || [];
        const dailyMax: number[] = json.daily?.temperature_2m_max || [];
        const dailyMin: number[] = json.daily?.temperature_2m_min || [];

        const daily: DailyForecastItem[] = dailyTimes.map((date, idx) => ({
          date,
          weatherCode: dailyCodes[idx] ?? 0,
          tempMax: Math.round(dailyMax[idx] ?? 0),
          tempMin: Math.round(dailyMin[idx] ?? 0),
        }));

        setData({
          current: {
            temperature: Math.round(json.current?.temperature_2m ?? 0),
            humidity: Math.round(json.current?.relative_humidity_2m ?? 0),
            windSpeed: Math.round(json.current?.wind_speed_10m ?? 0),
            weatherCode: json.current?.weather_code ?? 0,
          },
          daily,
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError(true);
        }
      } finally {
        setLoading(false);
      }
    },
    [lat, lng]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchWeather(controller.signal);
    return () => controller.abort();
  }, [fetchWeather]);

  const formatDayName = (dateStr: string, index: number) => {
    if (index === 0) return t.today;
    const date = new Date(`${dateStr}T12:00:00`);
    return new Intl.DateTimeFormat(language === 'ar' ? 'ar-OM' : 'en-US', {
      weekday: 'short',
    }).format(date);
  };

  return (
    <section
      aria-label={t.title}
      className="rounded-3xl border border-[#DED5C4] bg-white p-6 space-y-5 hc:bg-black hc:border-2 hc:border-white"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold text-[#18211D] hc:text-white">
          {t.title}
        </h2>
        <button
          type="button"
          onClick={() => fetchWeather()}
          disabled={loading}
          aria-label={t.refresh}
          className="min-h-[44px] min-w-[44px] rounded-xl border border-[#DED5C4] bg-[#FAF8F4] text-[#18211D] flex items-center justify-center hover:bg-[#EFE9DC] disabled:opacity-50 transition-colors hc:bg-black hc:text-white hc:border-white"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
        </button>
      </div>

      {loading && (
        <div className="space-y-4 animate-pulse" aria-live="polite">
          <div className="h-16 rounded-2xl bg-[#EFE9DC] hc:bg-neutral-800" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="h-20 rounded-xl bg-[#F2ECE1] hc:bg-neutral-900" />
            <div className="h-20 rounded-xl bg-[#F2ECE1] hc:bg-neutral-900" />
            <div className="h-20 rounded-xl bg-[#F2ECE1] hc:bg-neutral-900" />
            <div className="h-20 rounded-xl bg-[#F2ECE1] hc:bg-neutral-900" />
          </div>
          <p className="text-xs text-[#55635C] hc:text-neutral-300">{t.loading}</p>
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl bg-[#FAF8F4] border border-[#E6DFD1] p-4 text-center space-y-3 hc:bg-neutral-950 hc:border-white">
          <p className="text-sm font-medium text-[#45534C] hc:text-white">{t.error}</p>
          <button
            type="button"
            onClick={() => fetchWeather()}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#14533C] text-white text-xs font-bold hover:bg-[#0F3F2D] hc:bg-[#FFD600] hc:text-black"
          >
            {t.retry}
          </button>
        </div>
      )}

      {!loading && !error && data && (
        <div className="space-y-5">
          {/* Current Weather Overview */}
          {(() => {
            const cond = getWeatherConditionInfo(data.current.weatherCode, language);
            const CondIcon = cond.Icon;
            return (
              <div className="rounded-2xl bg-[#FAF8F4] border border-[#E6DFD1] p-4 flex flex-wrap items-center justify-between gap-4 hc:bg-neutral-950 hc:border-[#FFD600]">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0E5A72]/10 text-[#0E5A72] hc:bg-[#FFD600] hc:text-black">
                    <CondIcon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-3xl font-bold text-[#18211D] hc:text-white tabular-nums leading-none">
                      {data.current.temperature}°C
                    </p>
                    <p className="text-sm font-semibold text-[#14533C] hc:text-[#FFD600] mt-1">
                      {cond.label}
                    </p>
                  </div>
                </div>

                {/* Unboxed climate details */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#45534C] hc:text-neutral-200 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Droplets className="h-4 w-4 text-[#0E5A72] hc:text-[#00E5FF]" aria-hidden="true" />
                    <span>
                      {t.humidity}: {data.current.humidity}%
                    </span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Wind className="h-4 w-4 text-[#14533C] hc:text-[#FFD600]" aria-hidden="true" />
                    <span>
                      {t.wind}: {data.current.windSpeed} {t.kmh}
                    </span>
                  </span>
                </div>
              </div>
            );
          })()}

          {/* 4-Day Forecast */}
          <div className="space-y-2.5">
            <p className="text-xs font-bold text-[#45534C] hc:text-[#00E5FF]">{t.forecastTitle}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {data.daily.map((day, idx) => {
                const cond = getWeatherConditionInfo(day.weatherCode, language);
                const DayIcon = cond.Icon;
                return (
                  <div
                    key={day.date}
                    className="rounded-xl border border-[#E6DFD1] bg-[#FAF8F4]/70 p-3 flex flex-col items-center text-center gap-1.5 hc:bg-neutral-950 hc:border-white"
                  >
                    <span className="text-xs font-bold text-[#18211D] hc:text-white">
                      {formatDayName(day.date, idx)}
                    </span>
                    <DayIcon
                      className="h-5 w-5 text-[#0E5A72] hc:text-[#FFD600]"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] text-[#55635C] hc:text-neutral-300 leading-tight">
                      {cond.label}
                    </span>
                    <span className="text-xs font-bold text-[#18211D] hc:text-[#00E5FF] tabular-nums">
                      {day.tempMax}° / {day.tempMin}°
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
