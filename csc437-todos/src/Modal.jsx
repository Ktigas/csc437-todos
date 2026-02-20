import { useRef } from "react";

function Modal({ headerLabel, isOpen, onCloseRequested, children }) {
  const dialogRef = useRef(null);

  if (!isOpen) return null;

  function handleOverlayClick(e) {
    if (dialogRef.current && !dialogRef.current.contains(e.target)) {
      onCloseRequested();
    }
  }

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 bg-black bg-opacity-50
                 flex items-center justify-center z-50"
    >
      <div
        ref={dialogRef}
        className="bg-white rounded shadow-lg w-96 p-4"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold">{headerLabel}</h2>
          <button
            aria-label="Close"
            onClick={onCloseRequested}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        {children}
      </div>
    </div>
  );
}

export default Modal;