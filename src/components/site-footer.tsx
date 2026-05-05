import Image from "next/image";
import { Clock3, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { IoLogoLinkedin, IoLogoWhatsapp, IoMailOutline } from "react-icons/io5";
import { siteContent } from "@/content/site-content";

export default function SiteFooter() {
  const content = siteContent.layout.footer;
  const footerLogoSrc = "/images/brand/logo-letras-bege-dourado-fosco-coruja.svg";

  return (
    <footer className="site-bottom-root border-t border-[#c9a96e]/18 bg-[#0c0a08] text-[#f5f0e8]">
      <div className="mx-auto grid w-full max-w-[1336px] gap-12 px-4 py-16 sm:px-5 md:grid-cols-2 md:px-6 lg:grid-cols-3 lg:px-10 xl:grid-cols-[minmax(0,1fr)_200px_180px_291px]">
        <div className="max-w-[450px] md:col-span-2 lg:order-1 lg:col-span-3 xl:order-none xl:col-span-1 lg:max-w-[550px]">
          <Image
            src={footerLogoSrc}
            alt={content.logoAlt}
            width={401}
            height={105}
            className="mb-6 h-24 w-auto"
          />

          <p className="mb-6 text-[15px] leading-[1.75] text-[#f5f0e8]/68">{content.description}</p>

          <div className="flex items-center gap-3">
            <SocialIconLink
              ariaLabel="LinkedIn"
              href="https://www.linkedin.com/in/nath%C3%A1lia-de-campos-valadares-124462113/"
              icon={<IoLogoLinkedin className="h-4 w-4" />}
              newTab
            />
            <SocialIconLink
              ariaLabel="WhatsApp"
              href={toWhatsAppHref(
                content.contactItems.find((item) => item.label === "Telefone")?.value,
              )}
              icon={<IoLogoWhatsapp className="h-4 w-4" />}
              newTab
            />
            <SocialIconLink
              ariaLabel="E-mail"
              href={`mailto:${content.contactItems.find((item) => item.label === "Email")?.value ?? siteContent.layout.announcementBar.email}`}
              icon={<IoMailOutline className="h-4 w-4" />}
            />
          </div>
        </div>

        <div className="lg:order-2 xl:order-none">
          <FooterColumn title="Serviços">
            {content.columns.services.map((item) => (
              <a
                key={item}
                href="/servicos"
                className="block text-[15px] text-[#f5f0e8]/72 transition-colors duration-200 hover:text-[#e8d4a8]"
              >
                {item}
              </a>
            ))}
          </FooterColumn>
        </div>

        <div className="lg:order-4 xl:order-none">
          <FooterColumn title="Explore">
            {content.columns.explore.map((item) => (
              <a
                key={item}
                href={toExploreHref(item)}
                className="block text-[15px] text-[#f5f0e8]/72 transition-colors duration-200 hover:text-[#e8d4a8]"
              >
                {item}
              </a>
            ))}
          </FooterColumn>
        </div>

        <div className="md:col-span-2 lg:order-3 lg:col-span-1 xl:order-none xl:col-span-1">
          <FooterColumn title="Contato">
            <div className="space-y-5">
              {content.contactItems.map((item) => (
                <ContactItem
                  key={item.label}
                  icon={
                    item.label === "Horário" ? (
                      <Clock3 className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    ) : item.label === "Telefone" ? (
                      <Phone className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    ) : item.label === "Localização" ? (
                      <MapPin className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    ) : item.label === "Atendimento" ? (
                      <Globe2 className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    ) : (
                      <Mail className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    )
                  }
                  label={item.label}
                  value={item.value}
                />
              ))}
            </div>
          </FooterColumn>
        </div>
      </div>

      <div className="border-t border-[#c9a96e]/16 bg-black/10">
        <div className="mx-auto w-full max-w-[1336px] px-4 py-5 sm:px-5 md:px-6 lg:px-10">
          <p className="text-left text-[13px] leading-relaxed text-[#f5f0e8]/52">
            © 2026 Nathália de Campos Valadares — Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
}

function toWhatsAppHref(phone?: string) {
  if (!phone) {
    return "#";
  }

  const sanitizedPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${sanitizedPhone}`;
}

function toExploreHref(label: string) {
  const hrefByLabel: Record<string, string> = {
    Início: "/",
    Sobre: "/sobre",
    Serviços: "/servicos",
    Imprensa: "/imprensa",
    Artigos: "/artigos",
    Contato: "/contato",
    "Política de Privacidade": "/politica-de-privacidade",
  };

  return hrefByLabel[label] ?? "#";
}

function FooterColumn({
  children,
  title,
}: Readonly<{
  children: React.ReactNode;
  title: string;
}>) {
  return (
    <div>
      <h2 className="mb-3 font-serif text-[32px] leading-none text-[#f5f0e8]">{title}</h2>
      <div className="mb-6 h-[3px] w-8 bg-[#c9a96e]" />
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function SocialIconLink({
  ariaLabel,
  href,
  icon,
  newTab = false,
}: Readonly<{
  ariaLabel: string;
  href: string;
  icon: React.ReactNode;
  newTab?: boolean;
}>) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noreferrer" : undefined}
      className="flex h-8 w-8 items-center justify-center border border-[#c9a96e]/70 text-[#c9a96e] transition-colors duration-200 hover:border-[#e8d4a8] hover:text-[#e8d4a8]"
    >
      {icon}
    </a>
  );
}

function ContactItem({
  icon,
  label,
  value,
}: Readonly<{
  icon: React.ReactNode;
  label: string;
  value: string;
}>) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-[#c9a96e]">{icon}</div>
      <div>
        <p className="text-[19px] font-semibold leading-none text-[#f5f0e8]">{label}</p>
        <p className="mt-2 text-[15px] leading-[1.55] text-[#f5f0e8]/68">{value}</p>
      </div>
    </div>
  );
}
