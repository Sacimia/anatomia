/** Silhueta decorativa usada no topo da página inicial. */
export default function BodyIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      stroke="#fff"
      strokeWidth="3"
    >
      <circle cx="100" cy="34" r="20" />
      <path d="M100 54v70M70 70l30 14 30-14M60 120l40 4 40-4M100 124l-24 56M100 124l24 56" />
      <path d="M84 90c8 6 24 6 32 0M84 104c8 6 24 6 32 0" />
    </svg>
  );
}
