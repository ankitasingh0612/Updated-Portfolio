import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Copy, Check } from "lucide-react";
import { pm, bm } from "../portfolioData";

export default function Contact({ onNotify }) {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject || `Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${bm.email}?subject=${subject}&body=${body}`;
    onNotify?.("Opening your email app...");
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const subjectPresets = [
    "Full-Time Developer Role",
    "Internship Opportunity",
    "Web Development Project",
    "Collaboration"
  ];

  const handleCopyMessage = () => {
    const summary = `To: ${pm.email}\nSubject: ${formData.subject || "Portfolio Inquiry"}\nFrom: ${formData.name || "-"} (${formData.email || "-"})\n\n${formData.message || ""}`;
    navigator.clipboard.writeText(summary);
    onNotify?.("Message details copied to clipboard!");
  };

  return (
    <section id="contact" className="py-20 border-t border-surface-600/10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-eyebrow mb-3">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-100 tracking-tight mb-3">
            Let's Collaborate on Something Great!
          </h2>
          <p className="text-text-400 text-sm">
            Feel free to reach out for software development roles, internships, or project collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Quick contact cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border-surface-500/20 flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-xl bg-primary/10 text-primary">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-500 uppercase tracking-wider mb-1">Email Me</h4>
                  <a
                    href={`mailto:${bm.email}`}
                    className="text-sm sm:text-base font-bold text-text-100 hover:text-primary transition-colors break-all"
                  >
                    {pm.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(pm.email);
                  setCopiedEmail(true);
                  onNotify?.("Email copied to clipboard!");
                  setTimeout(() => setCopiedEmail(false), 2000);
                }}
                className="p-2 rounded-xl glass border-surface-500/20 text-text-300 hover:text-primary transition-all duration-200 cursor-pointer flex-shrink-0"
                title="Copy Email"
              >
                {copiedEmail ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
            </div>

            <div className="glass-card p-6 sm:p-8 rounded-2xl border-surface-500/20 flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-xl bg-violet/10 text-violet">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-500 uppercase tracking-wider mb-1">Call Me</h4>
                  <a
                    href={`tel:${bm.phone}`}
                    className="text-sm sm:text-base font-bold text-text-100 hover:text-primary transition-colors"
                  >
                    {pm.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(pm.phone);
                  setCopiedPhone(true);
                  onNotify?.("Phone number copied to clipboard!");
                  setTimeout(() => setCopiedPhone(false), 2000);
                }}
                className="p-2 rounded-xl glass border-surface-500/20 text-text-300 hover:text-primary transition-all duration-200 cursor-pointer flex-shrink-0"
                title="Copy Phone"
              >
                {copiedPhone ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
            </div>

            <div className="glass-card p-6 sm:p-8 rounded-2xl border-surface-500/20 flex items-start gap-4">
              <div className="p-3.5 rounded-xl bg-emerald-400/10 text-emerald-400">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-text-500 uppercase tracking-wider mb-1">Location</h4>
                <p className="text-base font-bold text-text-100">{pm.location}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border-surface-500/20 h-full">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-surface-600/10">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <MessageSquare size={18} />
                </div>
                <h3 className="text-lg font-bold text-text-100">Send Me a Message</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-text-400 uppercase tracking-wider">Your Name</label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ankita Singh"
                      className="w-full px-4 py-2.5 rounded-lg border border-surface-600/30 bg-surface-800/40 text-text-100 placeholder-text-500 focus:outline-none focus:border-primary text-sm transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-text-400 uppercase tracking-wider">Your Email</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@gmail.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-surface-600/30 bg-surface-800/40 text-text-100 placeholder-text-500 focus:outline-none focus:border-primary text-sm transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-text-400 uppercase tracking-wider block">Subject</label>
                  <div className="flex flex-wrap gap-1.5">
                    {subjectPresets.map((preset) => {
                      const active = formData.subject === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setFormData({ ...formData, subject: preset })}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                            active
                              ? "bg-primary/15 border-primary/40 text-primary"
                              : "bg-surface-800/50 border-surface-600/30 text-text-400 hover:text-text-100 hover:border-primary/30"
                          }`}
                        >
                          {preset}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    required
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Inquiry for developer position"
                    className="w-full px-4 py-2.5 rounded-lg border border-surface-600/30 bg-surface-800/40 text-text-100 placeholder-text-500 focus:outline-none focus:border-primary text-sm transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-text-400 uppercase tracking-wider">Your Message</label>
                  <textarea
                    required
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi Ankita, I saw your portfolio..."
                    className="w-full px-4 py-2.5 rounded-lg border border-surface-600/30 bg-surface-800/40 text-text-100 placeholder-text-500 focus:outline-none focus:border-primary text-sm transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={submitted}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary-light transition-all duration-200 shadow-md disabled:opacity-50 cursor-pointer"
                  >
                    {submitted ? (
                      "Opening Your Email App — Thank You!"
                    ) : (
                      <>
                        Send Message <Send size={15} />
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg glass border-surface-500/25 text-text-200 hover:text-primary hover:border-primary/40 text-sm font-semibold transition-all duration-200 cursor-pointer"
                    title="Copy formatted message if mail app is not configured"
                  >
                    <Copy size={15} /> Copy Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
