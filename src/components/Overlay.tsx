/** Dimmed full-screen backdrop that centres its child; clicking outside the child closes it. */
export function Overlay({onClose, children}: {onClose: () => void; children: React.ReactNode}) {
  return (
    <div
      className="overlay"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {children}
    </div>
  );
}
