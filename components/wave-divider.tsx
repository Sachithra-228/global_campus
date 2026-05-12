type WaveDividerProps = {
  flip?: boolean;
  className?: string;
  fillClassName?: string;
};

export function WaveDivider({
  flip = false,
  className = "",
  fillClassName = "text-white"
}: WaveDividerProps) {
  return (
    <div className={`pointer-events-none relative -mb-[2px] -mt-[2px] h-16 overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block h-full w-full ${fillClassName} ${flip ? "rotate-180" : ""}`}
        fill="currentColor"
      >
        <path d="M0,48 C240,120 420,8 720,48 C1000,88 1180,120 1440,56 L1440,120 L0,120 Z" />
      </svg>
    </div>
  );
}
