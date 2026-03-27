'use client';

import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { siteContent } from "../content/site-content";

const TIME_SLOTS = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
] as const;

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
  "w-full border bg-white text-[15px] text-[var(--color-trust)] outline-none transition-colors duration-200 placeholder:text-[rgba(36,68,62,0.38)]";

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
      bookingFormSchema.refine(
        (values) => values.preferredDate >= today,
        {
          path: ["preferredDate"],
          message: "Escolha uma data de hoje em diante.",
        }
      )
    ),
    defaultValues: {
      fullName: "Cliente Teste",
      email: "cliente.teste@exemplo.com",
      phone: "(11) 99999-1234",
      preferredDate: today,
      preferredTime: "10:00",
      notes:
        "Gostaria de uma conversa inicial para entender a melhor orientação jurídica para o meu caso.",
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
      messageLines.join("\n")
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-[linear-gradient(180deg,#f7f4ef_0%,#ffffff_100%)] py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-10">
        <div className="max-w-[560px]">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-14 bg-[linear-gradient(90deg,var(--color-elegance),rgba(160,128,93,0))]" />
            <p className="text-[12px] font-medium uppercase tracking-[0.32em] text-[var(--color-elegance)]">
              Agendamento
            </p>
          </div>

          <h1 className="max-w-[560px] font-serif text-[52px] leading-[0.9] tracking-[-0.05em] text-[var(--color-trust)] sm:text-[60px] lg:text-[68px]">
            Solicite seu agendamento com data e horario preferenciais.
          </h1>

          <div className="mt-8 max-w-[520px] border-l border-[rgba(160,128,93,0.28)] pl-5">
            <p className="text-[21px] leading-[1.5] text-[rgba(36,68,62,0.82)]">
              Preencha seus dados, escolha a melhor data e o horario desejado. Ao
              continuar, o WhatsApp será aberto com a mensagem pronta para envio.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <BookingInfoItem
              label="Atendimento"
              value="Consultas entre 09h e 18h, de segunda a sexta."
            />
            <BookingInfoItem
              label="Canal"
              value="Solicitação enviada diretamente pelo WhatsApp."
            />
            <BookingInfoItem
              label="Resposta"
              value="Retorno inicial em até 1 dia útil."
            />
            <BookingInfoItem
              label="Telefone"
              value={officePhone}
            />
          </div>
        </div>

        <div className="border border-[rgba(36,68,62,0.08)] bg-[#f9f9f6] p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)] lg:p-8">
          <form className="grid gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-5 md:grid-cols-2">
              <BookingField label="Nome completo" error={errors.fullName?.message} required>
                <input
                  type="text"
                  placeholder="Seu nome"
                  aria-invalid={Boolean(errors.fullName)}
                  {...register("fullName")}
                  className={inputClassName(Boolean(errors.fullName))}
                />
              </BookingField>

              <BookingField label="Telefone" error={errors.phone?.message} required>
                <input
                  type="tel"
                  placeholder="(00) 00000-0000"
                  aria-invalid={Boolean(errors.phone)}
                  {...register("phone")}
                  className={inputClassName(Boolean(errors.phone))}
                />
              </BookingField>
            </div>

            <BookingField label="E-mail" error={errors.email?.message} required>
              <input
                type="email"
                placeholder="voce@exemplo.com"
                aria-invalid={Boolean(errors.email)}
                {...register("email")}
                className={inputClassName(Boolean(errors.email))}
              />
            </BookingField>

            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <BookingField
                label="Data preferencial"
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
                <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-lightness)]">
                  Horário preferencial
                  <span className="ml-1 text-[#b85c4b]">*</span>
                </span>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {TIME_SLOTS.map((slot) => {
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
                            ? "border-[var(--color-trust)] bg-[var(--color-trust)] text-[#f7f4ef]"
                            : "border-[rgba(36,68,62,0.12)] bg-white text-[var(--color-trust)] hover:border-[rgba(36,68,62,0.24)]"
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

            <BookingField label="Observações" error={errors.notes?.message}>
              <textarea
                rows={7}
                placeholder="Se desejar, informe brevemente o contexto do atendimento."
                aria-invalid={Boolean(errors.notes)}
                {...register("notes")}
                className={`${textareaClassName(Boolean(errors.notes))} resize-y`}
              />
            </BookingField>

            <div className="border border-[rgba(36,68,62,0.08)] bg-white px-5 py-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                Resumo da solicitação
              </p>
              <p className="mt-3 text-[15px] leading-[1.65] text-[rgba(36,68,62,0.72)]">
                {selectedDate
                  ? `Data selecionada: ${formatDateForMessage(selectedDate)}`
                  : "Escolha uma data para montar a mensagem de agendamento."}
                {selectedTime ? ` Horário preferencial: ${selectedTime}.` : ""}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-w-[260px] cursor-pointer items-center justify-center bg-[var(--color-trust)] px-8 py-4 text-[14px] font-medium uppercase tracking-[0.08em] text-[#f7f4ef] transition-opacity duration-200 hover:opacity-90 disabled:cursor-default disabled:opacity-70"
              >
                {isSubmitting ? "Preparando..." : "Continuar pelo WhatsApp"}
              </button>

              <p className="text-[14px] leading-[1.6] text-[rgba(36,68,62,0.58)]">
                O WhatsApp será aberto com a mensagem pronta para envio ao número
                do escritório.
              </p>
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
      : "border-[rgba(36,68,62,0.12)] focus:border-[var(--color-humanity)]"
  }`;
}

function textareaClassName(hasError: boolean) {
  return `${fieldBaseClassName} min-h-[180px] px-4 py-4 ${
    hasError
      ? "border-[#b85c4b]"
      : "border-[rgba(36,68,62,0.12)] focus:border-[var(--color-humanity)]"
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
      <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-lightness)]">
        {label}
        {required ? <span className="ml-1 text-[#b85c4b]">*</span> : null}
      </span>
      {children}
      {error ? (
        <span className="text-[13px] leading-[1.4] text-[#b85c4b]">{error}</span>
      ) : null}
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
    <div className="border-t border-[rgba(36,68,62,0.08)] pt-4">
      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-humanity)]">
        {label}
      </p>
      <p className="mt-2 text-[17px] leading-[1.45] text-[var(--color-trust)]">
        {value}
      </p>
    </div>
  );
}
