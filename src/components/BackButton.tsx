/** "← Zpět" link-style button. */
export default function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="self-start text-lg font-semibold focus-visible:outline-4 focus-visible:outline-carrot"
    >
      ← Zpět
    </button>
  );
}
