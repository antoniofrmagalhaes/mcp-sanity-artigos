import Image from "next/image";
import { Clock3, Mail, Phone } from "lucide-react";

const serviceLinks = [
  "Direito Civil",
  "Direito do Trabalho",
  "Direito do Consumidor",
  "Regularização de Imóveis",
  "Direito de Família",
  "Direito Empresarial",
];

const exploreLinks = ["Sobre nós", "Por que nos escolher?", "Blog", "Contato"];

const socialItems = ["ig", "wa", "✉"];

export default function SiteFooter() {
  return (
    <footer className="bg-[var(--color-trust)] text-[#f2ebe2]">
      <div className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 py-16 lg:grid-cols-[1.2fr_1fr_1fr_1.1fr] lg:px-10">
        <div className="max-w-[250px]">
          <Image
            src="/logo.png"
            alt="Nathalia Advocacia"
            width={324}
            height={183}
            className="mb-6 h-[183px] w-[324px] object-contain"
          />

          <p className="mb-6 text-[15px] leading-[1.75] text-[#efe3d3]">
            Soluções jurídicas de excelência, focadas em proteger seus
            interesses e garantir um futuro seguro e tranquilo.
          </p>

          <div className="flex items-center gap-3">
            {socialItems.map((item) => (
              <a
                key={item}
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-elegance)] text-[12px] uppercase text-[var(--color-elegance)] transition-opacity duration-200 hover:opacity-80"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title="Serviços">
          {serviceLinks.map((item) => (
            <a
              key={item}
              href="#"
              className="block text-[15px] text-[#f1e7db] transition-opacity duration-200 hover:opacity-80"
            >
              {item}
            </a>
          ))}
        </FooterColumn>

        <FooterColumn title="Explore">
          {exploreLinks.map((item) => (
            <a
              key={item}
              href="#"
              className="block text-[15px] text-[#f1e7db] transition-opacity duration-200 hover:opacity-80"
            >
              {item}
            </a>
          ))}
        </FooterColumn>

        <FooterColumn title="Contato">
          <div className="space-y-5">
            <ContactItem
              icon={<Clock3 className="h-[18px] w-[18px]" strokeWidth={1.8} />}
              label="Horário"
              value="Seg-Sex 08:00-18:00"
            />
            <ContactItem
              icon={<Phone className="h-[18px] w-[18px]" strokeWidth={1.8} />}
              label="Telefone"
              value="+55 12 98829-7625"
            />
            <ContactItem
              icon={<Mail className="h-[18px] w-[18px]" strokeWidth={1.8} />}
              label="Email"
              value="Bruna-larissa2@hotmail.com"
            />
          </div>
        </FooterColumn>
      </div>
    </footer>
  );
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
      <h2 className="mb-3 font-serif text-[38px] leading-none text-[#f7f1e8]">
        {title}
      </h2>
      <div className="mb-6 h-[3px] w-8 bg-[var(--color-elegance)]" />
      <div className="space-y-3">{children}</div>
    </div>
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
      <div className="mt-0.5 text-[var(--color-elegance)]">{icon}</div>
      <div>
        <p className="text-[19px] font-semibold leading-none text-[#f6ede3]">
          {label}
        </p>
        <p className="mt-2 text-[15px] leading-[1.55] text-[#efe3d3]">
          {value}
        </p>
      </div>
    </div>
  );
}
