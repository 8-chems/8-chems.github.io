import React, { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";

const DetailModal = ({ isOpen, onClose, title, subtitle, link, linkLabel = "Open Resource", children }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal fade show d-block portfolio-modal-backdrop"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 shadow-lg rounded-3 overflow-hidden">
          <div className="modal-header portfolio-modal-header">
            <div>
              <h5 className="modal-title fw-bold mb-0">{title}</h5>
              {subtitle && <div className="small text-muted mt-1">{subtitle}</div>}
            </div>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle p-2 d-flex align-items-center justify-content-center"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          <div className="modal-body p-4">{children}</div>

          <div className="modal-footer bg-light border-top-0 px-4 py-3 d-flex justify-content-between">
            <div>
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm d-inline-flex align-items-center gap-2"
                >
                  <ExternalLink size={15} />
                  <span>{linkLabel}</span>
                </a>
              )}
            </div>
            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
