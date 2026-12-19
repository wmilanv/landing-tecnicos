import type { BrandId } from "@/lib/site-config";

interface BrandMarkProps {
  id: BrandId;
  className?: string;
}

export function BrandMark({ id, className }: BrandMarkProps) {
  switch (id) {
    case "samsung":
      return (
        <svg
          viewBox="0 0 180 56"
          role="img"
          aria-label="Samsung"
          className={className}
        >
          <g transform="translate(90 28) rotate(-8)">
            <ellipse cx="0" cy="0" rx="76" ry="21" fill="#1428A0" />
          </g>
          <text
            x="90"
            y="34"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="var(--font-display), 'Arial Black', Arial, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="2.6"
          >
            SΛMSUNG
          </text>
        </svg>
      );

    case "lg":
      return (
        <svg
          viewBox="0 0 150 56"
          role="img"
          aria-label="LG"
          className={className}
        >
          {/* Classic LG circular red emblem */}
          <circle cx="48" cy="28" r="20" fill="#A50034" />
          <path
            d="M48 13.5 A14.5 14.5 0 1 0 62.5 28 H50.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M48 20.5 V34 H53.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="41.8" cy="22.8" r="2.2" fill="#FFFFFF" />
          <text
            x="78"
            y="38"
            fill="#4A4F55"
            fontFamily="var(--font-display), Arial, sans-serif"
            fontSize="30"
            fontWeight="800"
            letterSpacing="0.5"
          >
            LG
          </text>
        </svg>
      );

    case "mabe":
      return (
        <svg
          viewBox="0 0 160 56"
          role="img"
          aria-label="Mabe"
          className={className}
        >
          <text
            x="80"
            y="39"
            textAnchor="middle"
            fill="#0077C8"
            fontFamily="var(--font-display), Arial, sans-serif"
            fontSize="38"
            fontWeight="800"
            letterSpacing="-1.2"
          >
            mabe
          </text>
          {/* Signature subtle horizontal swoosh bar */}
          <rect x="26" y="43.5" width="108" height="3.2" rx="1.6" fill="#00A3E0" />
        </svg>
      );

    case "haceb":
      return (
        <svg
          viewBox="0 0 160 56"
          role="img"
          aria-label="Haceb"
          className={className}
        >
          <text
            x="80"
            y="39"
            textAnchor="middle"
            fill="#009640"
            fontFamily="var(--font-display), Arial, sans-serif"
            fontSize="36"
            fontWeight="800"
            letterSpacing="-0.8"
          >
            haceb
          </text>
          <circle cx="137" cy="36" r="4.2" fill="#84BD00" />
        </svg>
      );

    case "electrolux":
      return (
        <svg
          viewBox="0 0 186 56"
          role="img"
          aria-label="Electrolux"
          className={className}
        >
          {/* Electrolux geometric monogram emblem */}
          <g transform="translate(8 10)">
            <circle cx="18" cy="18" r="16.5" fill="#041E42" />
            <path
              d="M9 12 H27 M9 18 H22 M9 24 H27 M10 12 V24"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M20.5 7.5 A12.5 12.5 0 0 1 30.2 15.5"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
          <text
            x="51"
            y="35"
            fill="#041E42"
            fontFamily="var(--font-display), Arial, sans-serif"
            fontSize="23"
            fontWeight="700"
            letterSpacing="-0.4"
          >
            Electrolux
          </text>
        </svg>
      );

    case "daewoo":
      return (
        <svg
          viewBox="0 0 180 56"
          role="img"
          aria-label="Daewoo"
          className={className}
        >
          {/* Stylized Daewoo crown/shell wave above wordmark */}
          <g transform="translate(90 13)" fill="#005BAC">
            <path d="M-22 6 C-15 -6 -6 -8 -2 6 Z" />
            <path d="M-8 6 C-4 -10 4 -10 8 6 Z" />
            <path d="M2 6 C6 -8 15 -6 22 6 Z" />
          </g>
          <text
            x="90"
            y="43"
            textAnchor="middle"
            fill="#005BAC"
            fontFamily="var(--font-display), Arial, sans-serif"
            fontSize="22"
            fontWeight="900"
            letterSpacing="2.4"
          >
            DAEWOO
          </text>
        </svg>
      );

    case "bosch":
      return (
        <svg
          viewBox="0 0 176 56"
          role="img"
          aria-label="Bosch"
          className={className}
        >
          {/* Classic Bosch metallic armature-in-circle emblem */}
          <g transform="translate(10 9)">
            <circle
              cx="19"
              cy="19"
              r="16.5"
              fill="#F1F5F9"
              stroke="#64748B"
              strokeWidth="2.6"
            />
            <circle
              cx="19"
              cy="19"
              r="11.2"
              fill="none"
              stroke="#475569"
              strokeWidth="2.2"
            />
            <line
              x1="12"
              y1="9"
              x2="12"
              y2="29"
              stroke="#475569"
              strokeWidth="2.6"
            />
            <line
              x1="26"
              y1="9"
              x2="26"
              y2="29"
              stroke="#475569"
              strokeWidth="2.6"
            />
            <line
              x1="12"
              y1="14"
              x2="26"
              y2="14"
              stroke="#475569"
              strokeWidth="2.2"
            />
            <line
              x1="12"
              y1="24"
              x2="26"
              y2="24"
              stroke="#475569"
              strokeWidth="2.2"
            />
          </g>
          <text
            x="56"
            y="36.5"
            fill="#E20015"
            fontFamily="var(--font-display), 'Arial Black', Arial, sans-serif"
            fontSize="26"
            fontWeight="900"
            letterSpacing="1.2"
          >
            BOSCH
          </text>
        </svg>
      );

    case "whirlpool":
      return (
        <svg
          viewBox="0 0 180 56"
          role="img"
          aria-label="Whirlpool"
          className={className}
        >
          {/* Back arc of signature golden ring wrapping the "o" */}
          <path
            d="M 118 11 C 127 11, 134 21, 132 33 C 130 43, 121 48, 113 45"
            fill="none"
            stroke="#EEB111"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <text
            x="84"
            y="35"
            textAnchor="middle"
            fill="#1A1A1A"
            fontFamily="var(--font-display), Georgia, serif"
            fontSize="27"
            fontWeight="800"
            letterSpacing="-0.5"
          >
            Whirlpool
          </text>
          {/* Front subtle bottom swoop */}
          <path
            d="M 113 45 C 106 42, 102 33, 104 23"
            fill="none"
            stroke="#EEB111"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.85"
          />
          <circle cx="118" cy="11" r="2.2" fill="#EEB111" />
        </svg>
      );
  }
}
