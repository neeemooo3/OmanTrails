import React from 'react';

interface OmanLogoProps {
  className?: string;
  size?: number;
}

export const OmanLogo: React.FC<OmanLogoProps> = ({ className = '', size = 40 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Omani pointed arch outer frame */}
      <path
        d="M24 4C15 10.5 8 18 8 27.5V41C8 42.6569 9.34315 44 11 44H37C38.6569 44 40 42.6569 40 41V27.5C40 18 33 10.5 24 4Z"
        className="fill-[#14533C] hc:fill-[#FFD600]"
      />
      {/* Inner sandstone arch */}
      <path
        d="M24 8.5C17 13.8 11.5 19.8 11.5 27.5V40.5H36.5V27.5C36.5 19.8 31 13.8 24 8.5Z"
        className="fill-[#FAF8F4] hc:fill-black"
      />
      {/* Sun disc */}
      <circle cx="24" cy="18.5" r="3.2" className="fill-[#B8862D] hc:fill-[#FFD600]" />
      {/* Al Hajar mountain silhouette */}
      <path
        d="M11.5 34L19.5 23.5L25.5 30L30.5 25.5L36.5 34V40.5H11.5V34Z"
        className="fill-[#14533C] hc:fill-[#00E5FF]"
      />
      {/* Sea / Wadi turquoise ribbon */}
      <path
        d="M11.5 36.5C15.5 34.5 19.5 38.5 24 36.5C28.5 34.5 32.5 38.5 36.5 36.5V40.5H11.5V36.5Z"
        className="fill-[#0E5A72] hc:fill-white"
      />
    </svg>
  );
};
