interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = "h-10 w-10" }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="12" fill="#0B1F4B" />
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="10"
        stroke="#F59E0B"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {/* Stylized precision ring representing appliance drum & technical accuracy */}
      <circle
        cx="24"
        cy="24"
        r="13.5"
        stroke="#38BDF8"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <path
        d="M14.5 24A9.5 9.5 0 0 1 24 14.5"
        stroke="#FBBF24"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Precision technical wrench emblem */}
      <path
        d="M31.4 16.6a5.4 5.4 0 0 1-7.1 7.1l-6.6 6.6a1.9 1.9 0 0 1-2.7-2.7l6.6-6.6a5.4 5.4 0 0 1 7.1-7.1l-2.8 2.8 2.7 2.7 2.8-2.8Z"
        stroke="#FBBF24"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
