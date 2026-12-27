import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, LayoutDashboard, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function LuxuryFooter() {
  const { lang, copy, settings, navigate } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-[#D4AF37]/15 bg-gradient-to-b from-[#090909] via-[#0B0B0B] to-[#070707] pt-16 pb-[calc(2.5rem+env(safe-area-inset-bottom))] scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Private Concierge Contact Band */}
        <div className="rounded-2xl bg-[#121212] border border-[#D4AF37]/22 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-semibold tracking-wider text-[#D4AF37]">
              {copy.contact.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gold-gradient leading-snug">
              {copy.contact.title}
            </h2>
            <p className="text-sm text-[#A3A3A3] leading-relaxed">
              {copy.contact.subtitle}
            </p>
            <div className="pt-3 space-y-2 text-xs text-[#C9C6BC]">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.25} />
                <span dir="ltr">{settings.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.25} />
                <span dir="ltr">{settings.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.25} />
                <span>{settings.address[lang]}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl bg-[#0D0D0D] border border-[#D4AF37]/35 p-8 text-center"
              >
                <CheckCircle2
                  className="w-10 h-10 text-[#F3D578] mx-auto"
                  strokeWidth={1.3}
                />
                <h3 className="mt-3 text-lg font-bold text-[#F5F5F0]">
                  {copy.contact.sentTitle}
                </h3>
                <p className="mt-1 text-xs text-[#A3A3A3]">
                  {copy.contact.sentSubtitle}
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.contact.namePlaceholder}
                  className="min-h-[46px] rounded-xl bg-[#0B0B0B] border border-[#D4AF37]/20 focus:border-[#D4AF37]/65 px-4 py-3 text-sm text-[#F5F5F0] placeholder:text-[#6E6E6E] focus:outline-none transition"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.contact.emailPlaceholder}
                  className="min-h-[46px] rounded-xl bg-[#0B0B0B] border border-[#D4AF37]/20 focus:border-[#D4AF37]/65 px-4 py-3 text-sm text-[#F5F5F0] placeholder:text-[#6E6E6E] focus:outline-none transition"
                />
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.contact.messagePlaceholder}
                  className="sm:col-span-2 rounded-xl bg-[#0B0B0B] border border-[#D4AF37]/20 focus:border-[#D4AF37]/65 px-4 py-3 text-sm text-[#F5F5F0] placeholder:text-[#6E6E6E] focus:outline-none transition resize-none"
                />
                <div className="sm:col-span-2 flex justify-end">
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    className="btn-shimmer min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold-gradient text-[#090909] text-sm font-bold shadow-[0_6px_22px_rgba(212,175,55,0.25)] cursor-pointer"
                  >
                    <Send className="w-4 h-4" strokeWidth={1.7} />
                    <span>{copy.contact.submit}</span>
                  </motion.button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Signature Row */}
        <div className="mt-10 pt-6 border-t border-[#D4AF37]/12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-gold-gradient">
              {settings.storeName.ar}
            </span>
            <span className="h-5 w-px bg-[#D4AF37]/40" />
            <span className="font-luxury-en text-xs tracking-[0.26em] text-[#D4AF37]">
              {settings.storeName.en}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37]/80 hover:text-[#F3D578] transition cursor-pointer"
            >
              <LayoutDashboard className="w-3.5 h-3.5" strokeWidth={1.4} />
              <span>{copy.nav.adminPanel} (/admin)</span>
            </button>
            <span className="text-[#D4AF37]/25">|</span>
            <p className="text-xs text-[#737373]">{copy.contact.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
