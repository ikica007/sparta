import { useState, FormEvent } from 'react';
import { AlertCircle, Mail, MessageCircle } from 'lucide-react';
import { whatsAppUrl } from '../data/spartaData';

interface ContactFormProps {
  defaultTopic?: string;
  compact?: boolean;
  /** Telefon organizacije (tel:+382...) na čiji WhatsApp stižu poruke. */
  phoneHref: string;
  email: string;
  extraTopics?: string[];
}

const BASE_TOPICS = [
  'Opšti upit',
  'Potrebna mi je pomoć',
  'Prijava za volontiranje',
  'Obuka iz prve pomoći',
];

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactForm({
  defaultTopic = 'Opšti upit',
  compact = false,
  phoneHref,
  email: orgEmail,
  extraTopics = [],
}: ContactFormProps) {
  const topicOptions = Array.from(
    new Set([...BASE_TOPICS, ...extraTopics.filter(Boolean), defaultTopic].filter(Boolean))
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(defaultTopic);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Unesite ime i prezime.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.trim() && !emailRegex.test(email.trim())) {
      nextErrors.email = 'Unesite ispravnu email adresu.';
    }
    if (phone.trim() && !/^[+\d\s()-]{6,20}$/.test(phone.trim())) {
      nextErrors.phone = 'Broj telefona nije u ispravnom formatu.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Poruka mora imati najmanje 10 karaktera.';
    }
    return nextErrors;
  };

  const text = [
    `Tema: ${topic}`,
    `Ime i prezime: ${name.trim()}`,
    ...(phone.trim() ? [`Telefon: ${phone.trim()}`] : []),
    ...(email.trim() ? [`Email: ${email.trim()}`] : []),
    '',
    message.trim(),
  ].join('\n');
  const mailtoHref = `mailto:${orgEmail}?subject=${encodeURIComponent(
    `${topic} — ${name.trim()}`
  )}&body=${encodeURIComponent(text)}`;
  const chatUrl = whatsAppUrl(phoneHref);
  // Ako broj u adminu nije ispravan za WhatsApp, poruka ide mailom da se ne izgubi.
  const sendHref = chatUrl.startsWith('https://')
    ? `${chatUrl}?text=${encodeURIComponent(text)}`
    : mailtoHref;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      window.open(sendHref, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setTopic(defaultTopic);
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-zinc-200 p-8 sm:p-10">
        <div className="flex items-start gap-4">
          <MessageCircle className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-xl uppercase text-[#0B0B0C]">Još jedan korak</h3>
            <p className="mt-2 text-sm sm:text-base text-zinc-600 leading-relaxed">
              Vaša poruka je upisana u WhatsApp. Pritisnite „Pošalji“ u WhatsAppu da bi stigla do
              nas. Ako se WhatsApp nije otvorio, otvorite ga ovdje ili nam pošaljite mail.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={sendHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Otvori WhatsApp</span>
              </a>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-300 text-[#0B0B0C] text-xs font-medium hover:bg-zinc-100 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Pošalji mailom</span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-zinc-300 text-[#0B0B0C] text-xs font-medium hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                Nova poruka
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white rounded-2xl border border-zinc-200 ${compact ? 'p-6 sm:p-8' : 'p-7 sm:p-10'}`}
    >
      <h3 className="font-display text-xl sm:text-2xl uppercase text-[#0B0B0C] mb-6">
        Kontakt forma
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#0B0B0C] mb-1.5">
            Ime i prezime
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Marko Marković"
            aria-invalid={Boolean(errors.name)}
            className={`w-full px-4 py-2.5 rounded-lg bg-[#F7F7F6] border text-[#0B0B0C] text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] ${
              errors.name ? 'border-red-600' : 'border-zinc-200'
            }`}
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#0B0B0C] mb-1.5">
            Email adresa (opciono)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="vas.email@primjer.me"
            aria-invalid={Boolean(errors.email)}
            className={`w-full px-4 py-2.5 rounded-lg bg-[#F7F7F6] border text-[#0B0B0C] text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] ${
              errors.email ? 'border-red-600' : 'border-zinc-200'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-[#0B0B0C] mb-1.5">
            Telefon (opciono)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="+382 68 ..."
            aria-invalid={Boolean(errors.phone)}
            className={`w-full px-4 py-2.5 rounded-lg bg-[#F7F7F6] border text-[#0B0B0C] text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] ${
              errors.phone ? 'border-red-600' : 'border-zinc-200'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-sm font-medium text-[#0B0B0C] mb-1.5">
            Tema
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-[#F7F7F6] border border-zinc-200 text-[#0B0B0C] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B0B0C]"
          >
            {topicOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#0B0B0C] mb-1.5">
          Poruka
        </label>
        <textarea
          id="contact-message"
          rows={compact ? 4 : 5}
          maxLength={1500}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Napišite vašu poruku..."
          aria-invalid={Boolean(errors.message)}
          className={`w-full px-4 py-2.5 rounded-lg bg-[#F7F7F6] border text-[#0B0B0C] text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] resize-y ${
            errors.message ? 'border-red-600' : 'border-zinc-200'
          }`}
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <span>Pošalji na WhatsApp</span>
          <MessageCircle className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
