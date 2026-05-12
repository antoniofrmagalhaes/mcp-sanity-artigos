"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useSyncExternalStore } from "react";
import {
  Home,
  User,
  Briefcase,
  Newspaper,
  PenLine,
  Mail,
  Shield,
  ChevronRight,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { IoLogoLinkedin, IoLogoWhatsapp, IoMailOutline } from "react-icons/io5";
import MobileMenuToggleButton from "@/components/mobile-menu-toggle-button";

const WHATSAPP_HREF =
  "https://wa.me/553199318186?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20conversa%20inicial.";
const EMAIL_HREF = "mailto:contato@nathaliavaladares.adv.br";

type MobileNavigationDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  drawerId: string;
};

const navLinks = [
  { href: "/", label: "Início", icon: Home },
  { href: "/sobre", label: "Sobre", icon: User },
  { href: "/servicos", label: "Serviços", icon: Briefcase },
  { href: "/imprensa", label: "Imprensa", icon: Newspaper },
  { href: "/artigos", label: "Artigos", icon: PenLine },
  { href: "/contato", label: "Contato", icon: Mail },
];

const legalLinks = [
  { href: "/politica-de-privacidade", label: "Política de Privacidade" },
  { href: "/politica-de-cookies", label: "Política de Cookies" },
  { href: "/termos-de-uso", label: "Termos de Uso" },
];

export default function MobileNavigationDrawer({
  isOpen,
  onClose,
  pathname,
  drawerId,
}: MobileNavigationDrawerProps) {
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const portalTarget = typeof document === "undefined" ? null : document.body;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isMounted || !portalTarget) {
    return null;
  }

  return createPortal(
    <div
      className={`lg:hidden ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Fechar menu"
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
        className={`fixed inset-0 z-[120] bg-[rgba(12,10,8,0.72)] backdrop-blur-[2px] transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />

      <div
        id={drawerId}
        role="dialog"
        aria-modal="true"
        aria-label="Navegação principal"
        className={`fixed top-0 right-0 z-[130] flex h-dvh w-[min(88vw,360px)] flex-col bg-[var(--color-noir)] text-[var(--color-parchment)] shadow-[-18px_0_42px_rgba(12,10,8,0.36)] transition-all duration-300 ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
      >
        <div className="flex flex-1 flex-col overflow-y-auto">
          {/* Header */}
          <div className="flex items-start justify-between px-6 pt-6 pb-5 border-b border-[rgba(245,240,232,0.1)]">
            <div>
              <p className="font-serif text-[22px] leading-none tracking-[0.04em] text-[var(--color-parchment)]">
                Nathália Valadares
              </p>
              <p className="mt-1.5 text-[10px] font-medium tracking-[0.2em] text-[var(--color-muted-gold)] uppercase">
                Advocacia · Família e Sucessões
              </p>
            </div>

            <MobileMenuToggleButton
              open
              controls={drawerId}
              onClick={onClose}
              className="h-10 w-10 shrink-0 border-[rgba(245,240,232,0.24)] text-[var(--color-parchment)] hover:border-[var(--color-parchment)] hover:bg-[rgba(245,240,232,0.08)] hover:opacity-100"
              ariaLabelClose="Fechar menu"
            />
          </div>

          {/* Navegação */}
          <div className="px-6 pt-6">
            <p className="mb-3 text-[10px] font-medium tracking-[0.2em] text-[var(--color-muted-gold)] uppercase">
              Navegação
            </p>
            <nav className="flex flex-col">
              {navLinks.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={label}
                    href={href}
                    onClick={onClose}
                    tabIndex={isOpen ? 0 : -1}
                    className={`group flex items-center gap-3 border-b border-[rgba(245,240,232,0.08)] py-3.5 transition-colors duration-200 ${isActive ? "text-[var(--color-gold-highlight)]" : "text-[rgba(245,240,232,0.78)] hover:text-[var(--color-parchment)]"}`}
                  >
                    <Icon
                      className={`h-[17px] w-[17px] shrink-0 transition-colors duration-200 ${isActive ? "text-[var(--color-muted-gold)]" : "text-[rgba(201,169,110,0.6)] group-hover:text-[var(--color-muted-gold)]"}`}
                      strokeWidth={1.6}
                    />
                    <span className="flex-1 text-[13px] font-medium tracking-[0.04em]">
                      {label}
                    </span>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-[rgba(245,240,232,0.28)] transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Informações */}
          <div className="px-6 pt-6">
            <p className="mb-3 text-[10px] font-medium tracking-[0.2em] text-[var(--color-muted-gold)] uppercase">
              Informações
            </p>
            <div className="flex flex-col">
              {legalLinks.map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={onClose}
                  tabIndex={isOpen ? 0 : -1}
                  className="group flex items-center gap-3 border-b border-[rgba(245,240,232,0.08)] py-3.5 text-[rgba(245,240,232,0.6)] transition-colors duration-200 hover:text-[rgba(245,240,232,0.88)]"
                >
                  <Shield
                    className="h-[17px] w-[17px] shrink-0 text-[rgba(201,169,110,0.5)] transition-colors duration-200 group-hover:text-[var(--color-muted-gold)]"
                    strokeWidth={1.6}
                  />
                  <span className="flex-1 text-[13px] font-medium tracking-[0.04em]">{label}</span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-[rgba(245,240,232,0.2)] transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Atendimento */}
          <div className="px-6 pt-6 pb-6">
            <p className="mb-3 text-[10px] font-medium tracking-[0.2em] text-[var(--color-muted-gold)] uppercase">
              Atendimento
            </p>
            <div className="flex items-start gap-3 mb-5">
              <Headphones
                className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[var(--color-muted-gold)]"
                strokeWidth={1.6}
              />
              <div>
                <p className="text-[13px] font-medium tracking-[0.04em] text-[var(--color-parchment)]">
                  Atendimento humanizado
                </p>
                <p className="mt-0.5 text-[12px] leading-[1.5] text-[rgba(245,240,232,0.55)]">
                  Presencial e online em todo o Brasil
                </p>
              </div>
            </div>

            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              tabIndex={isOpen ? 0 : -1}
              className="group flex w-full items-center justify-between border border-[rgba(201,169,110,0.5)] px-5 py-3.5 text-[11px] font-medium tracking-[0.14em] text-[var(--color-muted-gold)] uppercase transition-colors duration-200 hover:border-[var(--color-muted-gold)] hover:bg-[rgba(201,169,110,0.06)]"
            >
              <span>Agendar conversa inicial</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>

        {/* Social footer */}
        <div className="flex items-center gap-3 border-t border-[rgba(245,240,232,0.1)] px-6 py-5">
          <a
            href="https://www.linkedin.com/in/nath%C3%A1lia-de-campos-valadares-124462113/"
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
            tabIndex={isOpen ? 0 : -1}
            className="flex h-8 w-8 items-center justify-center border border-[rgba(201,169,110,0.5)] text-[var(--color-muted-gold)] transition-colors duration-200 hover:border-[var(--color-muted-gold)] hover:text-[var(--color-gold-highlight)]"
          >
            <IoLogoLinkedin className="h-4 w-4" />
          </a>
          <a
            href={EMAIL_HREF}
            aria-label="E-mail"
            tabIndex={isOpen ? 0 : -1}
            className="flex h-8 w-8 items-center justify-center border border-[rgba(201,169,110,0.5)] text-[var(--color-muted-gold)] transition-colors duration-200 hover:border-[var(--color-muted-gold)] hover:text-[var(--color-gold-highlight)]"
          >
            <IoMailOutline className="h-4 w-4" />
          </a>
          <a
            href={WHATSAPP_HREF}
            aria-label="WhatsApp"
            target="_blank"
            rel="noreferrer"
            tabIndex={isOpen ? 0 : -1}
            className="flex h-8 w-8 items-center justify-center border border-[rgba(201,169,110,0.5)] text-[var(--color-muted-gold)] transition-colors duration-200 hover:border-[var(--color-muted-gold)] hover:text-[var(--color-gold-highlight)]"
          >
            <IoLogoWhatsapp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>,
    portalTarget,
  );
}
