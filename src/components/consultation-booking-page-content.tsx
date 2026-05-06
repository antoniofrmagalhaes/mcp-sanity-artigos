"use client";

import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { siteContent } from "@/content/site-content";

const bookingFormSchema = z.object({
  fullName: z.string().trim().min(3, "Informe seu nome completo."),
  email: z.email("Informe um e-mail valido."),
  phone: z
    .string()
    .trim()
    .min(10, "Informe um telefone valido com DDD.")
    .regex(/^[0-9+\-()\s]+$/, "Use apenas numeros e caracteres comuns de telefone."),
  preferredDate: z.string().min(1, "Escolha uma data preferencial."),
  preferredTime: z.string().min(1, "Selecione um horario preferencial."),
  notes: z.string().trim().optional(),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

const fieldBaseClassName =
  "w-full border bg-[var(--color-background)] text-[15px] text-[var(--color-noir)] outline-none transition-colors duration-200 placeholder:text-[rgba(12,10,8,0.38)]";

function formatDateForMessage(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

function normalizePhone(phone: string) {
  return phone.replace(/\D/g, "");
}

export default function ConsultationBookingPageContent() {
  const content = siteContent.pages.consultationBooking;
  const officePhone = siteContent.layout.announcementBar.phone;
  const whatsappPhone = normalizePhone(officePhone);
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(
      bookingFormSchema.refine((values) => values.preferredDate >= today, {
        path: ["preferredDate"],
        message: "Escolha uma data de hoje em diante.",
      }),
    ),
    defaultValues: {
      fullName: content.form.defaultValues.fullName,
      email: content.form.defaultValues.email,
      phone: content.form.defaultValues.phone,
      preferredDate: today,
      preferredTime: content.form.defaultValues.preferredTime,
      notes: content.form.defaultValues.notes,
    },
    mode: "onBlur",
  });

  const selectedTime = useWatch({ control, name: "preferredTime" });
  const selectedDate = useWatch({ control, name: "preferredDate" });

  const onSubmit = async (values: BookingFormValues) => {
    const messageLines = [
      "Olá, gostaria de solicitar um agendamento de consulta.",
      "",
      `Nome: ${values.fullName}`,
      `E-mail: ${values.email}`,
      `Telefone: ${values.phone}`,
      `Data preferencial: ${formatDateForMessage(values.preferredDate)}`,
      `Horário preferencial: ${values.preferredTime}`,
    ];

    if (values.notes?.trim()) {
      messageLines.push(`Observações: ${values.notes.trim()}`);
    }

    const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
      messageLines.join("\n"),
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-[var(--color-background)] pb-16 pt-[calc(84px+4rem)] sm:pb-18 sm:pt-[calc(84px+4.5rem)] md:pb-20 md:pt-[calc(84px+5rem)] lg:pb-24 lg:pt-[calc(84px+6rem)]">
      <div className="mx-auto grid w-full max-w-[1336px] gap-10 px-4 sm:px-5 md:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-10">
        <div className="max-w-[560px]">
          <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">
            {content.eyebrow}
          </p>

          <h1 className="type-section-title mt-4 max-w-[560px] text-[var(--color-noir)]">
            {content.title}
          </h1>

          <div className="mt-5 max-w-[520px] border-l border-[rgba(160,128,93,0.24)] pl-5">
            <p className="type-section-body text-[rgba(12,10,8,0.74)]">{content.description}</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {content.infoItems.map((item) => (
              <BookingInfoItem
                key={item.label}
                label={item.label}
                value={item.label === "Telefone" ? officePhone : item.value}
              />
            ))}
          </div>
        </div>

        <div className="card-surface-warm card-shadow-md p-6 lg:p-8">
          <form className="grid gap-5" noValidate onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-5 md:grid-cols-2">
              <BookingField
                label={content.form.fields.fullName}
                error={errors.fullName?.message}
                required
              >
                <input
                  type="text"
                  placeholder={content.form.placeholders.fullName}
                  aria-invalid={Boolean(errors.fullName)}
                  {...register("fullName")}
                  className={inputClassName(Boolean(errors.fullName))}
                />
              </BookingField>

              <BookingField
                label={content.form.fields.phone}
                error={errors.phone?.message}
                required
              >
                <input
                  type="tel"
                  placeholder={content.form.placeholders.phone}
                  aria-invalid={Boolean(errors.phone)}
                  {...register("phone")}
                  className={inputClassName(Boolean(errors.phone))}
                />
              </BookingField>
            </div>

            <BookingField label={content.form.fields.email} error={errors.email?.message} required>
              <input
                type="email"
                placeholder={content.form.placeholders.email}
                aria-invalid={Boolean(errors.email)}
                {...register("email")}
                className={inputClassName(Boolean(errors.email))}
              />
            </BookingField>

            <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <BookingField
                label={content.form.fields.preferredDate}
                error={errors.preferredDate?.message}
                required
              >
                <input
                  type="date"
                  min={today}
                  aria-invalid={Boolean(errors.preferredDate)}
                  {...register("preferredDate")}
                  className={inputClassName(Boolean(errors.preferredDate))}
                />
              </BookingField>

              <div className="grid gap-2">
                <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-kicker-contrast)]">
                  {content.form.fields.preferredTime}
                  <span className="ml-1 text-[#b85c4b]">*</span>
                </span>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {content.timeSlots.map((slot) => {
                    const isSelected = selectedTime === slot;

                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() =>
                          setValue("preferredTime", slot, {
                            shouldDirty: true,
                            shouldTouch: true,
                            shouldValidate: true,
                          })
                        }
                        className={`cursor-pointer border px-4 py-3 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 ${
                          isSelected
                            ? "border-[var(--color-noir)] bg-[var(--color-noir)] text-[var(--color-parchment)]"
                            : "border-[rgba(12,10,8,0.12)] bg-[var(--color-background)] text-[var(--color-noir)] hover:border-[rgba(12,10,8,0.24)]"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                {errors.preferredTime ? (
                  <span className="text-[13px] leading-[1.4] text-[#b85c4b]">
                    {errors.preferredTime.message}
                  </span>
                ) : null}
              </div>
            </div>

            <BookingField label={content.form.fields.notes} error={errors.notes?.message}>
              <textarea
                rows={7}
                placeholder={content.form.placeholders.notes}
                aria-invalid={Boolean(errors.notes)}
                {...register("notes")}
                className={`${textareaClassName(Boolean(errors.notes))} resize-y`}
              />
            </BookingField>

            <div className="border border-[rgba(160,128,93,0.18)] bg-[rgba(245,240,232,0.64)] px-5 py-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-kicker-contrast)]">
                {content.form.summaryTitle}
              </p>
              <p className="mt-3 text-[15px] leading-[1.65] text-[rgba(12,10,8,0.72)]">
                {selectedDate
                  ? `${content.form.summaryPrefix} ${formatDateForMessage(selectedDate)}`
                  : content.form.summaryFallback}
                {selectedTime ? ` Horário preferencial: ${selectedTime}.` : ""}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="action-base type-action-label cta-solid-dark button-shadow-pressable min-w-[260px] cursor-pointer px-8 py-4 disabled:cursor-default disabled:opacity-70"
              >
                {isSubmitting ? content.form.submittingLabel : content.form.submitLabel}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function inputClassName(hasError: boolean) {
  return `${fieldBaseClassName} h-14 px-4 ${
    hasError
      ? "border-[#b85c4b]"
      : "border-[rgba(12,10,8,0.12)] focus:border-[var(--color-muted-gold)]"
  }`;
}

function textareaClassName(hasError: boolean) {
  return `${fieldBaseClassName} min-h-[180px] px-4 py-4 ${
    hasError
      ? "border-[#b85c4b]"
      : "border-[rgba(12,10,8,0.12)] focus:border-[var(--color-muted-gold)]"
  }`;
}

function BookingField({
  children,
  error,
  label,
  required = false,
}: Readonly<{
  children: React.ReactNode;
  error?: string;
  label: string;
  required?: boolean;
}>) {
  return (
    <label className="grid gap-2">
      <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-kicker-contrast)]">
        {label}
        {required ? <span className="ml-1 text-[#b85c4b]">*</span> : null}
      </span>
      {children}
      {error ? <span className="text-[13px] leading-[1.4] text-[#b85c4b]">{error}</span> : null}
    </label>
  );
}

function BookingInfoItem({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div className="border-t border-[rgba(160,128,93,0.18)] pt-4">
      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-kicker-contrast)]">
        {label}
      </p>
      <p className="mt-2 text-[17px] leading-[1.45] text-[var(--color-noir)]">{value}</p>
    </div>
  );
}
