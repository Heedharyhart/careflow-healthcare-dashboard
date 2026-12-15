import type { ReactNode } from "react";
import { X } from "lucide-react";

type ModalProps = {
  title: string;
  desc: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({ title, desc, open, onClose, children }: ModalProps) {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div>
            <h2>{title}</h2>
            <p>{desc}</p>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
