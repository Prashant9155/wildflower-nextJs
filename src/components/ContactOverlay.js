import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import ContactUsSection from "./ContactUsSection";

const SESSION_FLAG = "contactOverlayDismissed";

export default function ContactOverlay({
  delayMs = 2500,
  oncePerSession = true,
}) {
  const [open, setOpen] = useState(false);

  // Lock body scroll when open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Auto open after delay (unless dismissed this session)
  useEffect(() => {
    if (oncePerSession && sessionStorage.getItem(SESSION_FLAG) === "1") return;
    const t = setTimeout(() => setOpen(true), delayMs);
    return () => clearTimeout(t);
  }, [delayMs, oncePerSession]);

  const close = useCallback(() => {
    if (oncePerSession) sessionStorage.setItem(SESSION_FLAG, "1");
    setOpen(false);
  }, [oncePerSession]);

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Open when other components dispatch the custom event 'openContactOverlay'
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("openContactOverlay", onOpen);
    return () => window.removeEventListener("openContactOverlay", onOpen);
  }, []);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/70"
      onClick={close}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative w-[94%] max-w-5xl rounded-[18px] bg-white shadow-[0_24px_80px_rgba(0,0,0,0.35)] max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button (matches top-right cross in Figma) */}
        <button
          aria-label="Close"
          onClick={close}
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#FF4A00] shadow-sm ring-1 ring-black/5 hover:bg-[#FFF3EC]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <ContactUsSection />
      </div>
    </div>,
    document.body
  );
}
