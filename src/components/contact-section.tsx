'use client';

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { siteContent } from "@/content/site-content";
import {
  getSectionBackgroundClassName,
  type SectionBackgroundStyle,
} from "./site-style";

const contactFormSchema = z.object({
  fullName: z.string().trim().min(3, "Informe seu nome completo."),
  phone: z
    .string()
    .trim()
    .min(10, "Informe um telefone valido com DDD.")
    .regex(/^[0-9+\-()\s]+$/, "Use apenas numeros e caracteres comuns de telefone."),
  email: z.email("Informe um e-mail valido."),
  subject: z.string().trim().min(3, "Informe o assunto."),
  message: z.string().trim().min(20, "Descreva sua mensagem com mais detalhes."),
  botcheck: z.string().trim().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;
type ViewIndex = 0 | 1 | 2;

const fieldBaseClassName =
  "w-full border bg-white text-[15px] text-[var(--color-trust)] outline-none transition-colors duration-200 placeholder:text-[rgba(36,68,62,0.38)]";

export default function ContactSection({
  backgroundStyle = "none",
}: {
  backgroundStyle?: SectionBackgroundStyle;
}) {
  const content = siteContent.pages.home.contact;
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  const [viewIndex, setViewIndex] = useState<ViewIndex>(0);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "Nathália Teste",
      phone: "(67) 99999-1234",
      email: "teste@nathaliavaladares.adv.br",
      subject: "Agendamento de consulta",
      message:
        "Gostaria de agendar uma conversa inicial para entender a melhor estratégia para o meu caso.",
      botcheck: "",
    },
    mode: "onBlur",
  });

  const resetToForm = () => {
    setViewIndex(0);
    setFeedbackMessage("");
    reset();
  };

  const onSubmit = async (values: ContactFormValues) => {
    if (!accessKey) {
      setViewIndex(2);
      setFeedbackMessage(
        "Nao foi possivel ativar o envio agora. Tente novamente em alguns instantes."
      );
      return;
    }

    const formData = new FormData();
    formData.append("access_key", accessKey);
    formData.append("from_name", "Site Nathalia Valadares");
    formData.append("subject", values.subject);
    formData.append("name", values.fullName);
    formData.append("email", values.email);
    formData.append("phone", values.phone);
    formData.append("message", values.message);
    formData.append("replyto", values.email);
    formData.append("botcheck", values.botcheck ?? "");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        setViewIndex(2);
        setFeedbackMessage(
          "Houve uma instabilidade momentanea no envio. Voce pode tentar novamente agora ou em alguns instantes."
        );
        return;
      }

      setViewIndex(1);
      setFeedbackMessage(
        "Obrigada pelo contato. Em breve retornaremos para dar continuidade ao seu atendimento."
      );
      reset();
    } catch {
      setViewIndex(2);
      setFeedbackMessage(
        "Houve uma instabilidade momentanea no envio. Voce pode tentar novamente agora ou em alguns instantes."
      );
    }
  };

  return (
    <section
      id="contato"
      className={`${getSectionBackgroundClassName(backgroundStyle)} py-24`.trim()}
    >
      {viewIndex === 0 ? (
        <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-10">
          <div className="relative max-w-[560px]">
            <div className="section-kicker-inline mb-8">
              <p className="section-kicker-inline-label">
                {content.eyebrow}
              </p>
            </div>

            <h2 className="type-section-title max-w-[560px] text-[var(--color-trust)]">
              {content.title}
            </h2>

            <div className="mt-8 max-w-[520px] border-l border-[rgba(160,128,93,0.28)] pl-5">
              <p className="type-section-body text-[rgba(36,68,62,0.82)]">
                {content.description}
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {content.infoItems.map((item) => (
                <InfoItem key={item.label} label={item.label} value={item.value} />
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-[rgba(160,128,93,0.18)] pt-6">
              <Link href="/sobre" className="action-base type-action-label action-text-warm">
                Conhecer trajetória
              </Link>
              <Link href="/servicos" className="action-base type-action-label action-text-warm">
                Ver serviços
              </Link>
              <Link href="/imprensa" className="action-base type-action-label action-text-warm">
                Ver imprensa
              </Link>
            </div>
          </div>

          <div className="card-surface-warm p-6 lg:p-8">
            <form className="grid gap-5" noValidate onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  label={content.form.fields.fullName}
                  error={errors.fullName?.message}
                  required
                >
                  <input
                    type="text"
                    placeholder={content.form.placeholders.fullName}
                    aria-invalid={Boolean(errors.fullName)}
                    {...register("fullName")}
                    className={`${fieldBaseClassName} h-14 px-4 ${
                      errors.fullName
                        ? "border-[#b85c4b]"
                        : "border-[rgba(36,68,62,0.12)] focus:border-[var(--color-humanity)]"
                    }`}
                  />
                </Field>

                <Field
                  label={content.form.fields.phone}
                  error={errors.phone?.message}
                  required
                >
                  <input
                    type="tel"
                    placeholder={content.form.placeholders.phone}
                    aria-invalid={Boolean(errors.phone)}
                    {...register("phone")}
                    className={`${fieldBaseClassName} h-14 px-4 ${
                      errors.phone
                        ? "border-[#b85c4b]"
                        : "border-[rgba(36,68,62,0.12)] focus:border-[var(--color-humanity)]"
                    }`}
                  />
                </Field>
              </div>

              <Field
                label={content.form.fields.email}
                error={errors.email?.message}
                required
              >
                <input
                  type="email"
                  placeholder={content.form.placeholders.email}
                  aria-invalid={Boolean(errors.email)}
                  {...register("email")}
                  className={`${fieldBaseClassName} h-14 px-4 ${
                    errors.email
                      ? "border-[#b85c4b]"
                      : "border-[rgba(36,68,62,0.12)] focus:border-[var(--color-humanity)]"
                  }`}
                />
              </Field>

              <Field
                label={content.form.fields.subject}
                error={errors.subject?.message}
                required
              >
                <input
                  type="text"
                  placeholder={content.form.placeholders.subject}
                  aria-invalid={Boolean(errors.subject)}
                  {...register("subject")}
                  className={`${fieldBaseClassName} h-14 px-4 ${
                    errors.subject
                      ? "border-[#b85c4b]"
                      : "border-[rgba(36,68,62,0.12)] focus:border-[var(--color-humanity)]"
                  }`}
                />
              </Field>

              <Field
                label={content.form.fields.message}
                error={errors.message?.message}
                required
              >
                <textarea
                  placeholder={content.form.placeholders.message}
                  rows={6}
                  aria-invalid={Boolean(errors.message)}
                  {...register("message")}
                  className={`${fieldBaseClassName} resize-none px-4 py-4 ${
                    errors.message
                      ? "border-[#b85c4b]"
                      : "border-[rgba(36,68,62,0.12)] focus:border-[var(--color-humanity)]"
                  }`}
                />
              </Field>

              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                {...register("botcheck")}
                className="hidden"
              />

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="action-base type-action-label cta-solid-dark min-w-[220px] cursor-pointer px-8 py-4 disabled:cursor-default disabled:opacity-70"
                >
                  {isSubmitting ? "Enviando..." : content.form.submitLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        <ContactFeedbackView
          actionLabel={viewIndex === 1 ? "Enviar nova mensagem" : "Voltar ao formulario"}
          eyebrow={viewIndex === 1 ? "Contato recebido" : "Envio indisponivel"}
          helperText={
            viewIndex === 1
              ? "Se desejar, voce pode retornar ao formulario e enviar uma nova solicitacao."
              : "Voce pode voltar ao formulario e tentar o envio novamente em alguns instantes."
          }
          message={feedbackMessage}
          onAction={resetToForm}
          title={
            viewIndex === 1
              ? "Sua mensagem foi recebida."
              : "Nao conseguimos enviar sua mensagem."
          }
          tone={viewIndex === 1 ? "success" : "error"}
        />
      )}
    </section>
  );
}

function ContactFeedbackView({
  actionLabel,
  eyebrow,
  helperText,
  message,
  onAction,
  title,
  tone,
}: Readonly<{
  actionLabel: string;
  eyebrow: string;
  helperText: string;
  message: string;
  onAction: () => void;
  title: string;
  tone: "success" | "error";
}>) {
  const isSuccess = tone === "success";

  return (
    <div className="mx-auto flex w-full max-w-[980px] justify-center px-6 lg:px-10">
      <div className="animate-fade-up relative w-full overflow-hidden border border-[rgba(36,68,62,0.08)] bg-[#f8f4ed] px-8 py-16 text-center shadow-[0_18px_40px_rgba(15,23,42,0.06)] sm:px-12 lg:px-18 lg:py-20">
        <div className="relative mx-auto max-w-[640px]">
          <div className="mx-auto flex w-fit items-center gap-4">
            <span
              className={`h-px w-12 ${
                isSuccess
                  ? "bg-[linear-gradient(90deg,rgba(36,68,62,0),var(--color-humanity))]"
                  : "bg-[linear-gradient(90deg,rgba(184,92,75,0),rgba(184,92,75,0.72))]"
              }`}
            />
            <p
              className={`text-[12px] font-medium uppercase tracking-[0.32em] ${
                isSuccess ? "text-[var(--color-humanity)]" : "text-[#b85c4b]"
              }`}
            >
              {eyebrow}
            </p>
            <span
              className={`h-px w-12 ${
                isSuccess
                  ? "bg-[linear-gradient(90deg,var(--color-humanity),rgba(36,68,62,0))]"
                  : "bg-[linear-gradient(90deg,rgba(184,92,75,0.72),rgba(184,92,75,0))]"
              }`}
            />
          </div>

          <h3 className="mt-8 font-serif text-[44px] leading-[0.96] tracking-[-0.05em] text-[var(--color-trust)] sm:text-[54px]">
            {title}
          </h3>

          <p className="mx-auto mt-6 max-w-[560px] text-[18px] leading-[1.75] text-[rgba(36,68,62,0.72)]">
            {message}
          </p>

          <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-[1.7] text-[rgba(36,68,62,0.62)]">
            {helperText}
          </p>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onAction}
              className="inline-flex min-w-[220px] cursor-pointer items-center justify-center bg-[var(--color-trust)] px-8 py-4 text-[14px] font-medium uppercase tracking-[0.08em] text-[#f7f4ef] transition-opacity duration-200 hover:opacity-90"
            >
              {actionLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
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

function InfoItem({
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
