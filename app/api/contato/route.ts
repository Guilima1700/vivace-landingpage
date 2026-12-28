import { createHash } from "node:crypto";
import { brand, siteUrl } from "@/lib/brand";
import { emailBody, emailSubject, isValidContact, readContact } from "@/lib/contact";

const limit = 16_384;
const respond = (status: number, message: string) => Response.json({ message }, { status });

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !sender) return respond(503, "O envio direto está indisponível. Use o e-mail de atendimento.");

  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" || (origin && origin !== (siteUrl ?? new URL(request.url).origin))) {
    return respond(403, "A origem da mensagem não foi autorizada.");
  }
  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) {
    return respond(415, "Formato de mensagem inválido.");
  }
  if (Number(request.headers.get("content-length")) > limit || !request.body) {
    return respond(413, "A mensagem excede o limite permitido.");
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        return respond(413, "A mensagem excede o limite permitido.");
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return respond(400, "Não foi possível ler a mensagem.");
  }

  const form = new FormData();
  for (const [key, value] of new URLSearchParams(body)) form.append(key, value);
  if (form.get("website")) return respond(400, "A mensagem não pôde ser enviada.");
  const data = readContact(form);
  if (!isValidContact(data)) return respond(422, "Confira os campos antes de enviar.");

  const payload = JSON.stringify({
    from: sender,
    to: [brand.email],
    reply_to: data.email,
    subject: emailSubject(data.subject),
    text: emailBody(data),
  });
  const idempotencyKey = createHash("sha256").update(payload).digest("hex");

  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `vivace-contact/${idempotencyKey}`,
      },
      body: payload,
      signal: AbortSignal.timeout(8000),
    });
    if (result.ok) return respond(200, "Mensagem enviada. A Vivace responderá pelo e-mail informado.");
  } catch {
    // Retain the form on provider errors so the visitor can retry.
  }
  return respond(502, "O envio falhou. Tente novamente ou escreva diretamente para a Vivace.");
}
