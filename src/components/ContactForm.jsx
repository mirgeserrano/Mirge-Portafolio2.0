"use client";

import emailjs from "@emailjs/browser";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import * as yup from "yup";
import { contactContent } from "@/content/siteContent";

const EMAILJS_SERVICE_ID = "service_cbg6v1g";
const EMAILJS_TEMPLATE_ID = "template_u8pegsk";
const EMAILJS_PUBLIC_KEY = "thHjxFqLVfRKmOQNe";

const schema = yup.object().shape({
  from_name: yup.string().required("El nombre es requerido"),
  to_name: yup.string().email("Email inválido").required("El email es requerido"),
  message: yup
    .string()
    .required("El mensaje es requerido")
    .min(10, "El mensaje debe tener al menos 10 caracteres"),
});

const showToast = (title, icon) => {
  Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
  }).fire({ icon, title });
};

const inputClass =
  "rounded-xl border border-line-strong bg-blush px-3.5 py-3 text-[15px] font-normal text-ink outline-none transition-colors focus:border-accent";

function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-1 basis-[200px] flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label} *
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-700">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data) => {
    setIsSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { ...data, from_email: data.to_name, reply_to: data.to_name },
        EMAILJS_PUBLIC_KEY,
      );
      showToast("¡Tu mensaje fue enviado! Gracias por escribirme.", "success");
      reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      showToast(
        error?.status === 412
          ? "La conexión de Gmail necesita reconectarse en EmailJS."
          : "Error al enviar el mensaje. Inténtalo de nuevo más tarde.",
        "error",
      );
    } finally {
      setIsSending(false);
    }
  };

  const describedBy = (name) => (errors[name] ? `${name}-error` : undefined);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex min-w-0 flex-[1_1_520px] flex-col gap-[18px] rounded-3xl border border-line bg-white p-6 sm:p-8"
    >
      <div className="flex flex-wrap gap-[18px]">
        <Field id="from_name" label="Nombre" error={errors.from_name}>
          <input
            id="from_name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.from_name}
            aria-describedby={describedBy("from_name")}
            className={inputClass}
            {...register("from_name")}
          />
        </Field>
        <Field id="to_name" label="Email" error={errors.to_name}>
          <input
            id="to_name"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.to_name}
            aria-describedby={describedBy("to_name")}
            className={inputClass}
            {...register("to_name")}
          />
        </Field>
      </div>
      <Field id="message" label="Mensaje" error={errors.message}>
        <textarea
          id="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          className={`${inputClass} resize-y`}
          {...register("message")}
        />
      </Field>
      <button
        type="submit"
        disabled={isSending}
        className="min-h-12 cursor-pointer self-start rounded-full bg-accent px-6 font-semibold text-white transition-colors hover:bg-accent-dark disabled:cursor-wait disabled:opacity-70"
      >
        {isSending ? contactContent.submitting : contactContent.submit} <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
