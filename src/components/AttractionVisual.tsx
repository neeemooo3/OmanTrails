import React, { useState } from 'react';
import { Attraction, Language } from '../types';

interface AttractionVisualProps {
  attraction: Attraction;
  language: Language;
  className?: string;
  priority?: boolean;
}

const CustomArtwork: React.FC<{
  variant: NonNullable<Attraction['illustrationVariant']>;
  title: string;
}> = ({ variant, title }) => {
  switch (variant) {
    case 'cave':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" role="img" aria-label={title}>
          <defs>
            <linearGradient id="caveBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D2A2E" />
              <stop offset="65%" stopColor="#2F454A" />
              <stop offset="100%" stopColor="#0E5A72" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#caveBg)" />
          {/* Cave cavern arch */}
          <path d="M0 0 H400 V135 C340 80 280 55 200 55 C120 55 60 85 0 140 Z" fill="#182022" />
          {/* Stalactites */}
          <path d="M55 75 L65 140 L75 70 Z" fill="#8C785B" />
          <path d="M120 55 L132 155 L144 58 Z" fill="#A68F6D" />
          <path d="M250 56 L262 145 L274 60 Z" fill="#9E8766" />
          <path d="M320 80 L330 150 L340 85 Z" fill="#847053" />
          {/* Warm lantern glow */}
          <ellipse cx="200" cy="190" rx="115" ry="65" fill="#B8862D" opacity="0.22" />
          {/* Stalagmites */}
          <path d="M85 245 L98 180 L112 245 Z" fill="#B8A280" />
          <path d="M295 245 L308 175 L322 245 Z" fill="#B8A280" />
          {/* Subterranean pool */}
          <path d="M0 242 Q100 232 200 242 T400 240 V300 H0 Z" fill="#0E5A72" />
          <path d="M40 264 Q140 256 240 265 T380 262" stroke="#7CC6D9" strokeWidth="2.5" fill="none" opacity="0.6" />
          <path d="M75 280 Q180 274 300 282" stroke="#FAF8F4" strokeWidth="2" fill="none" opacity="0.35" />
        </svg>
      );

    case 'island':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" role="img" aria-label={title}>
          <defs>
            <linearGradient id="islandSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCEEF2" />
              <stop offset="55%" stopColor="#B8DCE6" />
              <stop offset="56%" stopColor="#0E5A72" />
              <stop offset="100%" stopColor="#0A3F52" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#islandSky)" />
          <circle cx="325" cy="58" r="24" fill="#E8C77B" opacity="0.9" />
          {/* Distant island */}
          <path d="M240 168 Q285 135 340 168 Z" fill="#C9B796" />
          {/* Foreground limestone island */}
          <path d="M55 178 Q115 112 180 135 Q225 148 250 178 Z" fill="#D9C8A9" />
          <path d="M42 178 Q145 168 260 178 Q155 188 42 178 Z" fill="#FAF8F4" />
          {/* Coral lagoon reflections */}
          <ellipse cx="165" cy="222" rx="135" ry="28" fill="#188CA6" opacity="0.45" />
          <path d="M45 215 Q120 205 210 218 T360 214" stroke="#A7E3EE" strokeWidth="2.5" fill="none" opacity="0.65" />
          <path d="M85 245 Q185 236 310 248" stroke="#FAF8F4" strokeWidth="2" fill="none" opacity="0.4" />
        </svg>
      );

    case 'turtle':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" role="img" aria-label={title}>
          <defs>
            <linearGradient id="turtleDawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2A4459" />
              <stop offset="48%" stopColor="#C88B59" />
              <stop offset="100%" stopColor="#E6D2B5" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#turtleDawn)" />
          {/* Dawn sun */}
          <circle cx="290" cy="128" r="28" fill="#F6D08A" />
          {/* Arabian sea horizon */}
          <rect x="0" y="135" width="400" height="58" fill="#0E5A72" />
          {/* Sandy nesting cove */}
          <path d="M0 185 Q180 170 400 202 V300 H0 Z" fill="#DEC8A4" />
          <path d="M0 190 Q175 175 400 208" stroke="#FAF8F4" strokeWidth="4" fill="none" opacity="0.8" />
          {/* Stylized Green Sea Turtle silhouette */}
          <g transform="translate(155, 206)">
            <ellipse cx="45" cy="34" rx="34" ry="24" fill="#14533C" />
            <ellipse cx="45" cy="34" rx="25" ry="17" fill="#1E6F51" />
            <circle cx="84" cy="34" r="10" fill="#1E6F51" />
            <path d="M56 14 Q74 0 82 14" stroke="#14533C" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M56 54 Q74 68 82 54" stroke="#14533C" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M18 22 Q4 14 4 24" stroke="#14533C" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M18 46 Q4 54 4 44" stroke="#14533C" strokeWidth="6" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      );

    case 'fjord':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" role="img" aria-label={title}>
          <defs>
            <linearGradient id="fjordSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CBE4EE" />
              <stop offset="55%" stopColor="#EFF5F7" />
              <stop offset="100%" stopColor="#0E5A72" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#fjordSky)" />
          {/* Far cliffs */}
          <path d="M110 175 L180 95 L235 155 L290 105 L345 175 Z" fill="#9E8F79" opacity="0.7" />
          {/* Left & Right steep Musandam cliffs */}
          <path d="M0 45 L145 182 L0 195 Z" fill="#7D6C56" />
          <path d="M400 55 L248 182 L400 195 Z" fill="#6B5C49" />
          {/* Fjord water */}
          <rect x="0" y="180" width="400" height="120" fill="#0E5A72" />
          {/* Traditional Omani Dhow */}
          <g transform="translate(170, 198)">
            <path d="M0 24 L68 24 L54 38 L10 38 Z" fill="#6D4423" />
            <line x1="34" y1="24" x2="34" y2="-10" stroke="#4D2F18" strokeWidth="2.5" />
            <path d="M35 -8 L64 18 L35 18 Z" fill="#FAF8F4" />
          </g>
          <path d="M90 252 Q200 244 320 254" stroke="#9BD7E4" strokeWidth="2" fill="none" opacity="0.5" />
        </svg>
      );

    case 'bahla':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" role="img" aria-label={title}>
          <defs>
            <linearGradient id="bahlaSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7E7EE" />
              <stop offset="100%" stopColor="#F5ECD9" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bahlaSky)" />
          {/* Distant Hajar ridge */}
          <path d="M0 165 L85 110 L175 150 L270 105 L400 165 V300 H0 Z" fill="#C7B69B" opacity="0.55" />
          {/* Earthen Citadel */}
          <rect x="82" y="132" width="236" height="98" fill="#C8A87E" />
          <rect x="150" y="95" width="95" height="135" fill="#D5B88F" />
          {/* Fort towers & battlements */}
          <rect x="70" y="114" width="38" height="116" fill="#B9966B" />
          <rect x="292" y="118" width="38" height="112" fill="#B9966B" />
          {/* Crenelation notches */}
          <path d="M70 114 h8 v-8 h8 v8 h8 v-8 h14 v8" fill="#B9966B" />
          <path d="M150 95 h10 v-9 h10 v9 h10 v-9 h10 v9 h10 v-9 h10 v9 h10 v-9 h15 v9" fill="#D5B88F" />
          {/* Omani arched gate */}
          <path d="M185 230 V190 C185 178 210 178 210 190 V230 Z" fill="#5D4227" />
          {/* Oasis Palm Foreground */}
          <rect x="0" y="226" width="400" height="74" fill="#14533C" opacity="0.88" />
          <path d="M35 238 Q55 200 72 238" fill="#1D6A4E" />
          <path d="M325 238 Q345 198 368 238" fill="#1D6A4E" />
        </svg>
      );

    case 'museum':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" role="img" aria-label={title}>
          <rect width="400" height="300" fill="#F2ECE1" />
          {/* Contemporary Omani Limestone Facade */}
          <rect x="36" y="72" width="328" height="162" fill="#FAF8F4" stroke="#D5CBB8" strokeWidth="2" />
          {/* Grand pointed cultural arches */}
          <path d="M75 234 V138 C75 110 125 110 125 138 V234 Z" fill="#14533C" />
          <path d="M175 234 V122 C175 90 225 90 225 122 V234 Z" fill="#0E5A72" />
          <path d="M275 234 V138 C275 110 325 110 325 138 V234 Z" fill="#14533C" />
          {/* Gold heritage medallion */}
          <circle cx="200" cy="156" r="14" fill="none" stroke="#B8862D" strokeWidth="3" />
          <circle cx="200" cy="156" r="5" fill="#B8862D" />
          {/* Plaza steps */}
          <rect x="20" y="234" width="360" height="12" fill="#DFD5C3" />
          <rect x="10" y="246" width="380" height="14" fill="#CFC2AC" />
        </svg>
      );

    case 'frankincense':
    default:
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" role="img" aria-label={title}>
          <defs>
            <linearGradient id="frankSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6EFF2" />
              <stop offset="65%" stopColor="#F4E8D4" />
              <stop offset="100%" stopColor="#0E5A72" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#frankSky)" />
          <circle cx="105" cy="74" r="24" fill="#E6B85C" />
          {/* Archaeological stone columns & walls */}
          <rect x="135" y="148" width="175" height="68" fill="#D1BC9B" />
          <rect x="155" y="118" width="16" height="98" fill="#BFA682" />
          <rect x="202" y="124" width="16" height="92" fill="#BFA682" />
          <rect x="252" y="114" width="16" height="102" fill="#BFA682" />
          {/* Frankincense tree silhouette */}
          <path d="M62 222 V168 M62 182 L44 162 M62 178 L82 158" stroke="#6E5538" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="62" cy="154" rx="34" ry="18" fill="#2A6E52" />
          {/* Coastal lagoon */}
          <rect x="0" y="216" width="400" height="84" fill="#0E5A72" />
          <path d="M40 248 Q160 238 280 250 T380 246" stroke="#A6DCE8" strokeWidth="2.5" fill="none" opacity="0.6" />
        </svg>
      );
  }
};

export const AttractionVisual: React.FC<AttractionVisualProps> = ({
  attraction,
  language,
  className = '',
  priority = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const title = attraction.name[language];

  if (attraction.imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#E9E2D4] hc:bg-neutral-900 ${className}`}>
        <img
          src={attraction.imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E9E2D4] hc:bg-neutral-900 ${className}`}>
      <CustomArtwork variant={attraction.illustrationVariant || 'bahla'} title={title} />
    </div>
  );
};
