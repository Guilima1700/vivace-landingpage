"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { type FormEvent, useState } from "react";
import { contactLimits, emailBody, emailSubject, isValidContact, readContact } from "@/lib/contact";

export function ContactForm({ subject, email, canSend }: { subject: string; email: string; canSend: boolean }) {
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; error: boolean; link?: string }>();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = readContact(formData);

    if (!isValidContact(data)) {
      setFeedback({ message: "Confira o nome, o e-mail e a mensagem de pelo menos 10 caracteres.", error: true });
      return;
    }
    if (!canSend) {
      const link = `mailto:${email}?subject=${encodeURIComponent(emailSubject(data.subject))}&body=${encodeURIComponent(emailBody(data))}`;
      setFeedback({ message: "Conclua o envio no seu aplicativo de e-mail.", error: false, link });
      window.location.href = link;
      return;
    }
    setPending(true);
    setFeedback(undefined);
    try {
      const body = new URLSearchParams();
      for (const [key, value] of formData) body.append(key, String(value));
      const response = await fetch("/api/contato", { method: "POST", body, signal: AbortSignal.timeout(12_000) });
      const result: { message: string } = await response.json();
      setFeedback({ message: result.message, error: !response.ok });
      if (response.ok) form.reset();
    } catch {
      setFeedback({ message: "Não foi possível enviar. Tente novamente ou escreva diretamente para a Vivace.", error: true });
    } finally {
      setPending(false);
    }
  }

  return <form className="contact-form" onSubmit={onSubmit} action={canSend ? "/api/contato" : `mailto:${email}`}
    method="post" aria-busy={pending}>
    <h2>Escreva para <em>a Vivace.</em></h2>
    <label htmlFor="contact-name">Nome</label>
    <input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={contactLimits.name} />
    <label htmlFor="contact-email">E-mail</label>
    <input id="contact-email" name="email" autoComplete="email" type="email" required maxLength={contactLimits.email} />
    <label htmlFor="contact-subject">Assunto <span>(opcional)</span></label>
    <input id="contact-subject" name="subject" defaultValue={subject} maxLength={contactLimits.subject} />
    <label htmlFor="contact-message">Como podemos ajudar?</label>
    <textarea id="contact-message" name="message" rows={5} required minLength={10} maxLength={contactLimits.message} />
    <div hidden><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <p className="form-note">Usamos seus dados para responder à sua mensagem. <Link href="/privacidade">Política de privacidade</Link>.</p>
    <button className="action action--solid" type="submit" disabled={pending}>
      {pending ? "Enviando…" : canSend ? "Enviar mensagem" : "Abrir no e-mail"}
      {canSend ? <ArrowRight size={17} aria-hidden /> : <Mail size={17} aria-hidden />}
    </button>
    {feedback && <div className={`form-feedback ${feedback.error ? "form-feedback--error" : ""}`} role={feedback.error ? "alert" : "status"}>
      {feedback.message} {feedback.link && <a href={feedback.link}>Abrir novamente</a>}
    </div>}
  </form>;
}
