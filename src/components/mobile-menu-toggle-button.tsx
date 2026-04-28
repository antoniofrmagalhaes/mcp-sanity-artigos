import { Menu, X } from "lucide-react";

type MobileMenuToggleButtonProps = {
  open: boolean;
  onClick: () => void;
  controls: string;
  className?: string;
  ariaLabelOpen?: string;
  ariaLabelClose?: string;
};

export default function MobileMenuToggleButton({
  open,
  onClick,
  controls,
  className = "",
  ariaLabelOpen = "Abrir menu",
  ariaLabelClose = "Fechar menu",
}: MobileMenuToggleButtonProps) {
  return (
    <button
      type="button"
      aria-label={open ? ariaLabelClose : ariaLabelOpen}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onClick}
      className={`flex h-12 w-12 items-center justify-center border border-[var(--color-elegance)] text-[var(--color-transparency)] transition-all duration-200 hover:-translate-y-px hover:opacity-80 ${className}`}
    >
      {open ? (
        <X className="h-5 w-5 transition-transform duration-200" />
      ) : (
        <Menu className="h-5 w-5 transition-transform duration-200" />
      )}
    </button>
  );
}
