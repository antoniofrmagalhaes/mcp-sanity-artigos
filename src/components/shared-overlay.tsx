"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { X } from "lucide-react";

type SharedOverlayProps = {
  isOpen: boolean;
  ariaLabel: string;
  onClose: () => void;
  children: ReactNode;
  containerClassName?: string;
  panelClassName?: string;
  closeButtonLabel?: string;
};

export default function SharedOverlay({
  isOpen,
  ariaLabel,
  onClose,
  children,
  containerClassName = "max-w-[1200px]",
  panelClassName = "",
  closeButtonLabel = "Fechar",
}: Readonly<SharedOverlayProps>) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[999] bg-[rgba(8,14,13,0.82)] px-6 py-8 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-6 top-6 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/16 bg-white/8 text-white transition-colors duration-200 hover:bg-white/14"
        aria-label={closeButtonLabel}
      >
        <X className="h-5 w-5" strokeWidth={1.8} />
      </button>

      <div
        className={`mx-auto flex h-full w-full items-center justify-center ${containerClassName}`.trim()}
      >
        <div onClick={(event) => event.stopPropagation()} className={panelClassName}>
          {children}
        </div>
      </div>
    </div>
  );
}
