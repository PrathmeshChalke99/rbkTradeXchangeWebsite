"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, Building2 } from "lucide-react";
import { submitWebsiteEnquiry } from "@/lib/api";
import {
  AuthShell,
  Field,
  FormError,
  Spinner,
} from "@/components/pages/auth-shell";

const activities = ["Importer", "Exporter", "Importer and exporter", "Manufacturer", "Trader", "Service provider", "Other"];
const financingOptions = ["Import finance", "LC discounting", "Invoice discounting", "Working capital", "Supply chain finance", "Project finance", "Not sure yet"];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [activity, setActivity] = useState("");
  const [financing, setFinancing] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Enter a valid phone number with at least 10 digits.");
      setLoading(false);
      return;
    }

    try {
      await submitWebsiteEnquiry({
        fullName: name.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        business_activity: activity,
        financing,
        message: message.trim(),
      });
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "info@rbktradexchange.com",
      href: "mailto:info@rbktradexchange.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9175827909",
      href: "tel:+919175827909",
    },
    {
      icon: MapPin,
      label: "Location",
      href: "https://www.google.com/maps/dir/RBK+TECHNOLOGIES+LIMITED,+Office+No+615,+Platinum+Square,+opp.+WEIKFIELD+IT+CITI+INFO+PARK,+Sakore+Nagar,+Viman+Nagar,+Pune,+Maharashtra+411014/RBK+TECHNOLOGIES+LIMITED,+Office+No+615,+Platinum+Square,+opp.+WEIKFIELD+IT+CITI+INFO+PARK,+Sakore+Nagar,+Viman+Nagar,+Pune,+Maharashtra+411014/@18.5702931,73.924008,15z/data=!4m13!4m12!1m5!1m1!1s0x3bc2c1d98d547de5:0x4a863a4dc5fdc05f!2m2!1d73.9122837!2d18.56115!1m5!1m1!1s0x3bc2c1d98d547de5:0x4a863a4dc5fdc05f!2m2!1d73.9122837!2d18.56115?entry=ttu&g_ep=EgoyMDI2MTEwMy4wIKXMDSoASAFQAw%3D%3D",
      value:
        "Office No 615, Platinum Square, opp. WEIKFIELD IT CITI INFO PARK, Sakore Nagar, Viman Nagar, Pune, Maharashtra 411014",
    },
  ];

  return (
    <AuthShell
      title={
        <>
          Talk to the <span className="gradient-text">RBK TradeXchange</span>{" "}
          team
        </>
      }
      subtitle="Questions about the platform, plans or how finance applications work? Send us a message."
      points={[]}
      footnote=""
      extra={
        <ul className="space-y-3">
          {contacts.map((c) => {
            const body = (
              <>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-paleblue text-brand-blue">
                  <c.icon className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="block font-mono text-[10.5px] uppercase tracking-wider text-brand-slate">
                    {c.label}
                  </span>
                  <span className="text-sm font-medium text-brand-ink">
                    {c.value}
                  </span>
                </span>
              </>
            );
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    className="card card-hover flex items-center gap-3 p-3.5"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="card flex items-center gap-3 p-3.5">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      }
    >
      {success ? (
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 18 }}
            className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50"
          >
            <span className="absolute inset-0 rounded-full bg-emerald-100 motion-safe:animate-ping-soft" aria-hidden />
            <svg viewBox="0 0 52 52" className="relative h-11 w-11" aria-hidden>
              <circle cx="26" cy="26" r="23" fill="none" stroke="#10b981" strokeWidth="3" opacity="0.25" />
              <motion.path
                d="M15 27 l8 8 l15 -17"
                fill="none"
                stroke="#10b981"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.25, duration: 0.5, ease: "easeOut" }}
              />
            </svg>
          </motion.div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-600">
            Enquiry received
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-brand-ink sm:text-3xl">
            Thanks, {name.split(" ")[0] || "there"}. We&apos;ve got it.
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-sm text-brand-slate">
            Our team will reach out on the phone number or email you shared.
          </p>

          <dl className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-brand-line bg-brand-line text-left sm:grid-cols-2">
            {[
              ["Company", company],
              ["Business activity", activity],
              ["Email", email],
              ["Phone", phone],
              ...(financing ? [["Financing needed", financing]] : []),
            ].map(([k, v]) => (
              <div key={k} className="bg-white px-4 py-3">
                <dt className="font-mono text-[10.5px] uppercase tracking-wider text-brand-slate">{k}</dt>
                <dd className="mt-0.5 break-words text-sm font-medium text-brand-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <ol className="mt-7 space-y-3 text-left">
            {[
              ["We review your enquiry", "Usually within one working day."],
              ["A specialist contacts you", "To understand your trade and finance needs."],
              ["You get the right next step", "A walkthrough, or help applying for finance."],
            ].map(([t, d], i) => (
              <li key={t} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-paleblue font-mono text-xs font-semibold text-brand-blue">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-brand-ink">{t}</span>
                  <span className="block text-xs text-brand-slate">{d}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">
              Back to home
            </Link>
            <button
              onClick={() => {
                setSuccess(false);
                setName("");
                setEmail("");
                setCompany("");
                setPhone("");
                setActivity("");
                setFinancing("");
                setMessage("");
              }}
              className="btn-secondary"
            >
              Send another enquiry
            </button>
          </div>
        </div>
      ) : (
        <>
          <h1 className="text-2xl font-semibold tracking-tight text-brand-ink sm:text-3xl">
            Send a message
          </h1>
          <p className="mt-1.5 text-sm text-brand-slate">
            We usually reply by email.
          </p>
          <div className="mt-8">
            {error && <FormError message={error} />}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="name"
                  label="Name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="company"
                  label="Company name"
                  type="text"
                  required
                  autoComplete="organization"
                  icon={Building2}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Your company"
                />
                <Field
                  id="phone"
                  label="Phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  icon={Phone}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="activity" className="field-label">Business activity</label>
                  <select id="activity" required value={activity} onChange={(e) => setActivity(e.target.value)} className="field">
                    <option value="" disabled>Select activity</option>
                    {activities.map((a) => (<option key={a} value={a}>{a}</option>))}
                  </select>
                </div>
                <div>
                  <label htmlFor="financing" className="field-label">Financing needed <span className="text-brand-slate/70">(optional)</span></label>
                  <select id="financing" value={financing} onChange={(e) => setFinancing(e.target.value)} className="field">
                    <option value="">Select financing</option>
                    {financingOptions.map((f) => (<option key={f} value={f}>{f}</option>))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="field-label">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us more about your inquiry…"
                  className="field min-h-[140px] resize-y"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary btn-lg w-full"
              >
                {loading ? (
                  <>
                    <Spinner />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send message
                  </>
                )}
              </button>
            </form>
          </div>
        </>
      )}
    </AuthShell>
  );
}
