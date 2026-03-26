import { siteContent } from "../content/site-content";

export default function ContactSection() {
  const content = siteContent.pages.home.contact;

  return (
    <section id="contato" className="bg-white py-24">
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-10">
        <div className="max-w-[520px]">
          <p className="text-[14px] font-medium uppercase tracking-[0.3em] text-[var(--color-humanity)]">
            {content.eyebrow}
          </p>

          <h2 className="mt-4 font-serif text-[62px] leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)]">
            {content.title}
          </h2>

          <p className="mt-6 text-[18px] leading-[1.65] text-[rgba(36,68,62,0.72)]">
            {content.description}
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {content.infoItems.map((item) => (
              <InfoItem key={item.label} label={item.label} value={item.value} />
            ))}
          </div>
        </div>

        <div className="border border-[rgba(36,68,62,0.08)] bg-[#f9f9f6] p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)] lg:p-8">
          <form className="grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label={content.form.fields.fullName}>
                <input
                  type="text"
                  placeholder={content.form.placeholders.fullName}
                  className="h-14 w-full border border-[rgba(36,68,62,0.12)] bg-white px-4 text-[15px] text-[var(--color-trust)] outline-none transition-colors duration-200 placeholder:text-[rgba(36,68,62,0.38)] focus:border-[var(--color-humanity)]"
                />
              </Field>

              <Field label={content.form.fields.phone}>
                <input
                  type="tel"
                  placeholder={content.form.placeholders.phone}
                  className="h-14 w-full border border-[rgba(36,68,62,0.12)] bg-white px-4 text-[15px] text-[var(--color-trust)] outline-none transition-colors duration-200 placeholder:text-[rgba(36,68,62,0.38)] focus:border-[var(--color-humanity)]"
                />
              </Field>
            </div>

            <Field label={content.form.fields.email}>
              <input
                type="email"
                placeholder={content.form.placeholders.email}
                className="h-14 w-full border border-[rgba(36,68,62,0.12)] bg-white px-4 text-[15px] text-[var(--color-trust)] outline-none transition-colors duration-200 placeholder:text-[rgba(36,68,62,0.38)] focus:border-[var(--color-humanity)]"
              />
            </Field>

            <Field label={content.form.fields.subject}>
              <input
                type="text"
                placeholder={content.form.placeholders.subject}
                className="h-14 w-full border border-[rgba(36,68,62,0.12)] bg-white px-4 text-[15px] text-[var(--color-trust)] outline-none transition-colors duration-200 placeholder:text-[rgba(36,68,62,0.38)] focus:border-[var(--color-humanity)]"
              />
            </Field>

            <Field label={content.form.fields.message}>
              <textarea
                placeholder={content.form.placeholders.message}
                rows={6}
                className="w-full resize-none border border-[rgba(36,68,62,0.12)] bg-white px-4 py-4 text-[15px] text-[var(--color-trust)] outline-none transition-colors duration-200 placeholder:text-[rgba(36,68,62,0.38)] focus:border-[var(--color-humanity)]"
              />
            </Field>

            <div className="flex gap-4">
              <button
                type="submit"
                className="inline-flex min-w-[220px] items-center justify-center bg-[var(--color-trust)] px-8 py-4 text-[14px] font-medium uppercase tracking-[0.08em] text-[#f7f4ef] transition-opacity duration-200 hover:opacity-90"
              >
                {content.form.submitLabel}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  children,
  label,
}: Readonly<{
  children: React.ReactNode;
  label: string;
}>) {
  return (
    <label className="grid gap-2">
      <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-lightness)]">
        {label}
      </span>
      {children}
    </label>
  );
}

function InfoItem({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div>
      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-humanity)]">
        {label}
      </p>
      <p className="mt-2 text-[17px] leading-[1.45] text-[var(--color-trust)]">
        {value}
      </p>
    </div>
  );
}
