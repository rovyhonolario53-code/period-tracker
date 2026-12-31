export default function Modal({ onClose, children }) {
  return (
    <div
      onClick={() => onClose()}
      className="fixed inset-0 z-20 flex items-end justify-center bg-ink/40"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm max-h-[85vh] overflow-y-auto p-4 relative"
      >
        <button onClick={() => onClose()} className="absolute right-2 top-2 z-10 size-15 rounded-full text-ink">
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}
