export const contactLimits = { name: 100, email: 254, subject: 160, message: 1600 };

export type ContactFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function readContact(source: FormData): ContactFields {
  const field = (key: keyof ContactFields) => String(source.get(key) ?? "").trim();
  return { name: field("name"), email: field("email"), subject: field("subject"), message: field("message") };
}

export function isValidContact(data: ContactFields) {
  return data.name.length >= 2 && data.name.length <= contactLimits.name
    && data.email.length <= contactLimits.email && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email)
    && data.subject.length <= contactLimits.subject && !/[\r\n]/.test(data.subject)
    && data.message.length >= 10 && data.message.length <= contactLimits.message;
}

export const emailSubject = (subject: string) => subject ? `Vivace · ${subject}` : "Contato pelo site Vivace";
export const emailBody = (data: ContactFields) => `Nome: ${data.name}\nE-mail: ${data.email}\n\n${data.message}`;
