export default function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg
      className="arrow"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {external ? <path d="M5 11 11 5M6 5h5v5" /> : <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />}
    </svg>
  );
}
