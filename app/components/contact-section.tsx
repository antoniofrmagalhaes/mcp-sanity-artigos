'use client';

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { siteContent } from "../content/site-content";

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
type SubmitState = "idle" | "success" | "error";

const fieldBaseClassName =
  "w-full border bg-white text-[15px] text-[var(--color-trust)] outline-none transition-colors duration-200 placeholder:text-[rgba(36,68,62,0.38)]";

export default function ContactSection() {
  const content = siteContent.pages.home.contact;
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submitMessage, setSubmitMessage] = useState("");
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

  const onSubmit = async (values: ContactFormValues) => {
    if (!accessKey) {
      setSubmitState("error");
      setSubmitMessage(
        "Nao foi possivel ativar o envio agora. Tente novamente em alguns instantes."
      );
      return;
    }

    setSubmitState("idle");
    setSubmitMessage("");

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
        setSubmitState("error");
        setSubmitMessage(
          "Nao conseguimos enviar sua mensagem agora. Revise os dados e tente novamente."
        );
        return;
      }

      setSubmitState("success");
      setSubmitMessage(
        "Mensagem enviada com sucesso. Em breve entraremos em contato."
      );
      reset();
    } catch {
      setSubmitState("error");
      setSubmitMessage(
        "O envio nao foi concluido por uma instabilidade momentanea. Tente novamente."
      );
    }
  };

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
                className="inline-flex min-w-[220px] cursor-pointer items-center justify-center bg-[var(--color-trust)] px-8 py-4 text-[14px] font-medium uppercase tracking-[0.08em] text-[#f7f4ef] transition-opacity duration-200 hover:opacity-90 disabled:cursor-default disabled:opacity-70"
              >
                {isSubmitting ? "Enviando..." : content.form.submitLabel}
              </button>
            </div>

            {submitState !== "idle" ? (
              <StatusMessage message={submitMessage} state={submitState} />
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

function StatusMessage({
  message,
  state,
}: Readonly<{
  message: string;
  state: Exclude<SubmitState, "idle">;
}>) {
  const isSuccess = state === "success";

  return (
    <div
      className={`border px-4 py-4 ${
        isSuccess
          ? "border-[rgba(36,68,62,0.12)] bg-[rgba(36,68,62,0.04)]"
          : "border-[rgba(184,92,75,0.18)] bg-[rgba(184,92,75,0.06)]"
      }`}
    >
      <p
        className={`text-[12px] font-medium uppercase tracking-[0.18em] ${
          isSuccess ? "text-[var(--color-lightness)]" : "text-[#b85c4b]"
        }`}
      >
        {isSuccess ? "Mensagem enviada" : "Falha no envio"}
      </p>
      <p
        className={`mt-2 text-[14px] leading-[1.6] ${
          isSuccess ? "text-[rgba(36,68,62,0.82)]" : "text-[rgba(122,48,37,0.9)]"
        }`}
      >
        {message}
      </p>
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
