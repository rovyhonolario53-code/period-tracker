export default function Modal({ onClose, children }) {
  return (
    <div
      onClick={() => onClose()}
      className="fixed inset-0 z-20 flex items-end justify-center bg-ink/40"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm max-h-[85vh] overflow-y-auto p-4"
      >
        <button onClick={() => onClose()} className="card mb-2 w-full">Close</button>
        {children}
      </div>
    </div>
  );
}