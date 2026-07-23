export default function GuardMark({ className = 'gm', color, style }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      style={{ color, ...style }}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M20 4 L34 9 V19 C34 28 27.5 34 20 37 C12.5 34 6 28 6 19 V9 Z" />
      <path d="M13.5 19.5 L18.5 24 L27 15" />
    </svg>
  )
}
