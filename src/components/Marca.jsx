/** Emblema do atlas: um crânio estilizado dentro de um círculo de gravura. */
export default function Marca() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="18.5"
        fill="none"
        stroke="var(--acento)"
        strokeWidth="1.5"
      />
      <circle
        cx="20"
        cy="20"
        r="15.5"
        fill="none"
        stroke="var(--linha)"
        strokeWidth="0.8"
      />
      <path
        d="M20 9.5c-5.6 0-9.4 4-9.4 9 0 2.9 1.3 5 3.3 6.3v3.2c0 .9.7 1.5 1.5 1.5h1.4v-2.3h1.6v2.3h3.2v-2.3h1.6v2.3h1.4c.8 0 1.5-.6 1.5-1.5v-3.2c2-1.3 3.3-3.4 3.3-6.3 0-5-3.8-9-9.4-9Z"
        fill="var(--cartao)"
        stroke="var(--tinta)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <ellipse cx="16.4" cy="19.6" rx="2.2" ry="2.5" fill="var(--tinta)" />
      <ellipse cx="23.6" cy="19.6" rx="2.2" ry="2.5" fill="var(--tinta)" />
      <path d="M20 22.3l-1.2 2.4h2.4Z" fill="var(--tinta)" />
    </svg>
  );
}
