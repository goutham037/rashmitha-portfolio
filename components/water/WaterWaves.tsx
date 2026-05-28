"use client";

type WaterWavesProps = {
  className?: string;
  subtle?: boolean;
};

export function WaterWaves({ className = "", subtle = false }: WaterWavesProps) {
  const opacity = subtle ? 0.5 : 1;

  return (
    <div
      className={`water-waves pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden ${className}`}
      style={{ opacity }}
      aria-hidden
    >
      <svg
        className="water-waves__layer water-waves__layer--back"
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
      >
        <path
          fill="rgba(29, 158, 117, 0.07)"
          d="M0,42 C200,68 400,18 600,44 C800,70 1000,24 1200,48 L1200,80 L0,80 Z"
        />
      </svg>
      <svg
        className="water-waves__layer water-waves__layer--mid"
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
      >
        <path
          fill="rgba(42, 157, 143, 0.1)"
          d="M0,50 C180,28 360,62 540,40 C720,18 900,58 1200,36 L1200,80 L0,80 Z"
        />
      </svg>
      <svg
        className="water-waves__layer water-waves__layer--front"
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
      >
        <path
          fill="rgba(224, 245, 238, 0.65)"
          d="M0,56 C150,36 350,72 550,50 C750,28 950,64 1200,44 L1200,80 L0,80 Z"
        />
      </svg>
    </div>
  );
}
