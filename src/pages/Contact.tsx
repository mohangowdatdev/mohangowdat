import { useState, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, ArrowRight, Instagram, Linkedin, Github, Twitter, CheckCircle2, Loader2, ChevronDown, Search } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section } from '@/components/Section';

const FORMSPREE_URL = 'https://formspree.io/f/xlgpydqj';

/* ─── Countries with flag emoji ─────────────────── */
const countries = [
  { code: 'AF', name: 'Afghanistan', flag: '🇦🇫' }, { code: 'AL', name: 'Albania', flag: '🇦🇱' }, { code: 'DZ', name: 'Algeria', flag: '🇩🇿' },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷' }, { code: 'AU', name: 'Australia', flag: '🇦🇺' }, { code: 'AT', name: 'Austria', flag: '🇦🇹' },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩' }, { code: 'BE', name: 'Belgium', flag: '🇧🇪' }, { code: 'BR', name: 'Brazil', flag: '🇧🇷' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' }, { code: 'CL', name: 'Chile', flag: '🇨🇱' }, { code: 'CN', name: 'China', flag: '🇨🇳' },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴' }, { code: 'HR', name: 'Croatia', flag: '🇭🇷' }, { code: 'CZ', name: 'Czech Republic', flag: '🇨🇿' },
  { code: 'DK', name: 'Denmark', flag: '🇩🇰' }, { code: 'EG', name: 'Egypt', flag: '🇪🇬' }, { code: 'EE', name: 'Estonia', flag: '🇪🇪' },
  { code: 'ET', name: 'Ethiopia', flag: '🇪🇹' }, { code: 'FI', name: 'Finland', flag: '🇫🇮' }, { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' }, { code: 'GH', name: 'Ghana', flag: '🇬🇭' }, { code: 'GR', name: 'Greece', flag: '🇬🇷' },
  { code: 'HK', name: 'Hong Kong', flag: '🇭🇰' }, { code: 'HU', name: 'Hungary', flag: '🇭🇺' }, { code: 'IS', name: 'Iceland', flag: '🇮🇸' },
  { code: 'IN', name: 'India', flag: '🇮🇳' }, { code: 'ID', name: 'Indonesia', flag: '🇮🇩' }, { code: 'IR', name: 'Iran', flag: '🇮🇷' },
  { code: 'IQ', name: 'Iraq', flag: '🇮🇶' }, { code: 'IE', name: 'Ireland', flag: '🇮🇪' }, { code: 'IL', name: 'Israel', flag: '🇮🇱' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹' }, { code: 'JP', name: 'Japan', flag: '🇯🇵' }, { code: 'KE', name: 'Kenya', flag: '🇰🇪' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷' }, { code: 'KW', name: 'Kuwait', flag: '🇰🇼' }, { code: 'LV', name: 'Latvia', flag: '🇱🇻' },
  { code: 'LT', name: 'Lithuania', flag: '🇱🇹' }, { code: 'MY', name: 'Malaysia', flag: '🇲🇾' }, { code: 'MX', name: 'Mexico', flag: '🇲🇽' },
  { code: 'MA', name: 'Morocco', flag: '🇲🇦' }, { code: 'NL', name: 'Netherlands', flag: '🇳🇱' }, { code: 'NZ', name: 'New Zealand', flag: '🇳🇿' },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬' }, { code: 'NO', name: 'Norway', flag: '🇳🇴' }, { code: 'PK', name: 'Pakistan', flag: '🇵🇰' },
  { code: 'PE', name: 'Peru', flag: '🇵🇪' }, { code: 'PH', name: 'Philippines', flag: '🇵🇭' }, { code: 'PL', name: 'Poland', flag: '🇵🇱' },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹' }, { code: 'QA', name: 'Qatar', flag: '🇶🇦' }, { code: 'RO', name: 'Romania', flag: '🇷🇴' },
  { code: 'RU', name: 'Russia', flag: '🇷🇺' }, { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' }, { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦' }, { code: 'ES', name: 'Spain', flag: '🇪🇸' }, { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰' },
  { code: 'SE', name: 'Sweden', flag: '🇸🇪' }, { code: 'CH', name: 'Switzerland', flag: '🇨🇭' }, { code: 'TW', name: 'Taiwan', flag: '🇹🇼' },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭' }, { code: 'TR', name: 'Turkey', flag: '🇹🇷' }, { code: 'UA', name: 'Ukraine', flag: '🇺🇦' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪' }, { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' }, { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳' },
];

const socials = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/mohangowda_t', handle: '@mohangowda_t' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohangowdat/', handle: '/in/mohangowdat' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/mohangowdatdev', handle: 'mohangowdatdev' },
  { icon: Twitter, label: 'X (Twitter)', href: 'https://x.com/mohangowda_t', handle: '@mohangowda_t' },
  { icon: Mail, label: 'Email', href: 'mailto:hello@mohangowdat.com', handle: 'hello@mohangowdat.com' },
];

interface FormState {
  name: string;
  email: string;
  country: string;
  company: string;
  linkedin: string;
  subject: string;
  message: string;
}

const emptyForm: FormState = { name: '', email: '', country: '', company: '', linkedin: '', subject: '', message: '' };

const inputClass = "w-full px-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all";
const labelClass = "block text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2";

/* ─── Country Dropdown ──────────────────────────── */

const CountrySelect = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () => countries.filter((c) => c.name.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const selected = countries.find((c) => c.code === value);

  // Close on outside click
  const handleBlur = (e: React.FocusEvent) => {
    if (ref.current && !ref.current.contains(e.relatedTarget as Node)) {
      setOpen(false);
      setSearch('');
    }
  };

  return (
    <div ref={ref} className="relative" onBlur={handleBlur}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`${inputClass} flex items-center justify-between gap-2 text-left`}
      >
        {selected ? (
          <span className="flex items-center gap-2">
            <span className="text-base leading-none">{selected.flag}</span>
            <span>{selected.name}</span>
          </span>
        ) : (
          <span className="text-muted-foreground/50">Select country</span>
        )}
        <ChevronDown className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute z-50 mt-1 w-full max-h-60 rounded-lg border border-border bg-card shadow-xl overflow-hidden">
          <div className="p-2 border-b border-border/50">
            <div className="flex items-center gap-2 px-2">
              <Search className="w-3.5 h-3.5 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search countries..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 outline-none"
                autoFocus
              />
            </div>
          </div>
          <div className="overflow-y-auto max-h-48">
            {filtered.length === 0 && (
              <p className="px-4 py-3 text-xs text-muted-foreground">No countries found</p>
            )}
            {filtered.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => { onChange(c.code); setOpen(false); setSearch(''); }}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-muted/60 transition-colors text-left ${
                  value === c.code ? 'bg-primary/10 text-primary' : 'text-foreground'
                }`}
              >
                <span className="text-base leading-none">{c.flag}</span>
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ─── Progress Bar ──────────────────────────────── */

const ProgressBar = ({ form }: { form: FormState }) => {
  const requiredFields: (keyof FormState)[] = ['name', 'email', 'country', 'subject', 'message'];
  const optionalFields: (keyof FormState)[] = ['company', 'linkedin'];

  const requiredFilled = requiredFields.filter((k) => form[k].trim().length > 0).length;
  const optionalFilled = optionalFields.filter((k) => form[k].trim().length > 0).length;

  // Required fields = 80% weight, optional = 20%
  const progress = Math.round(
    (requiredFilled / requiredFields.length) * 80 +
    (optionalFilled / optionalFields.length) * 20
  );

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Form Progress</span>
        <span className="text-[10px] font-mono text-primary">{progress}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted/60 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
      <p className="text-[10px] text-muted-foreground/60">
        {progress < 80 ? `${requiredFields.length - requiredFilled} required field${requiredFields.length - requiredFilled !== 1 ? 's' : ''} remaining` :
         progress < 100 ? 'All required fields done! Optional fields add detail.' :
         'All set — ready to send! 🚀'}
      </p>
    </div>
  );
};

/* ─── Page ──────────────────────────────────────── */

const ContactPage = () => {
  const [form, setForm] = useState<FormState>({ ...emptyForm });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    const selectedCountry = countries.find((c) => c.code === form.country);

    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('email', form.email);
    formData.append('country', selectedCountry ? `${selectedCountry.flag} ${selectedCountry.name}` : '');
    formData.append('company', form.company || '(not provided)');
    formData.append('linkedin', form.linkedin || '(not provided)');
    formData.append('subject', form.subject);
    formData.append('message', form.message);

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      // Minimum 2s sending animation for satisfying feel
      await new Promise(resolve => setTimeout(resolve, 2000));

      if (res.ok) {
        setStatus('sent');
        setForm({ ...emptyForm });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 } as const,
    animate: { opacity: 1, y: 0 } as const,
    transition: { duration: 0.5, delay, ease: 'easeOut' as const },
  });

  return (
    <>
      <SEOHead
        title="Contact — Mohan Gowda T."
        description="Get in touch with Mohan Gowda T. — for collaborations, consulting, or just a good conversation about systems."
      />

      {/* Hero */}
      <Section className="pt-32 sm:pt-40 pb-8">
        <div className="max-w-3xl">
          <motion.p {...fadeUp(0)} className="text-xs font-mono text-primary uppercase tracking-widest mb-4">
            Get In Touch
          </motion.p>
          <motion.h1 {...fadeUp(0.1)} className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground leading-[1.1] mb-6">
            Let's build something{' '}
            <span className="text-primary">worth building.</span>
          </motion.h1>
          <motion.p {...fadeUp(0.2)} className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
            Whether it's a complex data system, a collaboration idea, or just a conversation about
            engineering craft — I'm always open to connecting with people who care about the work.
          </motion.p>
        </div>
      </Section>

      {/* Form + Sidebar */}
      <Section className="pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* Form */}
          <motion.div {...fadeUp(0.25)} className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card/60 backdrop-blur-sm">
              {status === 'sending' ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center text-center py-20 space-y-6"
                >
                  {/* Animated rings */}
                  <div className="relative w-20 h-20">
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-primary/30"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                    />
                    <motion.div
                      className="absolute inset-2 rounded-full border-2 border-primary/40"
                      animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.1, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
                    />
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    >
                      <Send className="w-6 h-6 text-primary" />
                    </motion.div>
                  </div>
                  <div>
                    <p className="font-display text-lg text-foreground">Sending your message...</p>
                    <motion.p
                      className="text-sm text-muted-foreground mt-1"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      Reaching out across the internet
                    </motion.p>
                  </div>
                  {/* Fake progress bar */}
                  <div className="w-48 h-1 rounded-full bg-muted/60 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                      initial={{ width: '0%' }}
                      animate={{ width: '90%' }}
                      transition={{ duration: 2, ease: 'easeOut' }}
                    />
                  </div>
                </motion.div>
              ) : status === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                  className="flex flex-col items-center justify-center text-center py-16 space-y-5"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 12 }}
                    className="p-5 rounded-full bg-primary/10"
                  >
                    <CheckCircle2 className="w-12 h-12 text-primary" />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <h3 className="font-display text-2xl text-foreground">Message delivered! 🎉</h3>
                    <p className="text-muted-foreground mt-2 max-w-sm">
                      Thanks for reaching out. I'll get back to you within 24 hours — usually sooner.
                    </p>
                  </motion.div>
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    onClick={() => setStatus('idle')}
                    className="mt-2 text-sm text-primary hover:underline underline-offset-4"
                  >
                    Send another message
                  </motion.button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Progress */}
                  <ProgressBar form={form} />

                  <div className="h-px bg-border/50" />

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className={labelClass}>Name *</label>
                      <input id="name" type="text" required maxLength={100} value={form.name} onChange={set('name')} className={inputClass} placeholder="Your name" />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>Email *</label>
                      <input id="email" type="email" required maxLength={255} value={form.email} onChange={set('email')} className={inputClass} placeholder="you@example.com" />
                    </div>
                  </div>

                  {/* Country */}
                  <div>
                    <label className={labelClass}>Country *</label>
                    <CountrySelect value={form.country} onChange={(v) => setForm({ ...form, country: v })} />
                  </div>

                  {/* Company + LinkedIn (optional) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="company" className={labelClass}>Company <span className="text-muted-foreground/40">(optional)</span></label>
                      <input id="company" type="text" maxLength={150} value={form.company} onChange={set('company')} className={inputClass} placeholder="Where you work" />
                    </div>
                    <div>
                      <label htmlFor="linkedin" className={labelClass}>LinkedIn <span className="text-muted-foreground/40">(optional)</span></label>
                      <input id="linkedin" type="url" maxLength={300} value={form.linkedin} onChange={set('linkedin')} className={inputClass} placeholder="https://linkedin.com/in/..." />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className={labelClass}>Subject *</label>
                    <input id="subject" type="text" required maxLength={200} value={form.subject} onChange={set('subject')} className={inputClass} placeholder="What's this about?" />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className={labelClass}>Message *</label>
                    <textarea id="message" required rows={5} maxLength={2000} value={form.message} onChange={set('message')} className={`${inputClass} resize-none`} placeholder="Tell me about your project, idea, or just say hello..." />
                  </div>

                  {status === 'error' && (
                    <p className="text-destructive text-sm">Something went wrong. Please try again or reach out directly via email.</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:brightness-110 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div {...fadeUp(0.35)} className="lg:col-span-5 space-y-8">

            {/* Quick info */}
            <div className="p-6 rounded-xl border border-border bg-card/40 space-y-5">
              <h3 className="text-xs font-mono text-primary uppercase tracking-wider">Quick Info</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-foreground font-medium">Bangalore, India</p>
                    <p className="text-xs text-muted-foreground">Open to remote & global work</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <a href="mailto:hello@mohangowdat.com" className="text-sm text-foreground font-medium hover:text-primary transition-colors">
                      hello@mohangowdat.com
                    </a>
                    <p className="text-xs text-muted-foreground">Usually responds within 24h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="p-6 rounded-xl border border-border bg-card/40 space-y-4">
              <h3 className="text-xs font-mono text-primary uppercase tracking-wider">Connect Elsewhere</h3>
              <div className="space-y-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-3 -mx-3 rounded-lg hover:bg-muted/40 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-muted/50 text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                      <s.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground font-medium">{s.label}</p>
                      <p className="text-xs text-muted-foreground truncate">{s.handle}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </div>

            {/* Note */}
            <div className="p-5 rounded-xl bg-primary/5 border border-primary/15">
              <p className="text-xs sm:text-sm text-foreground/80 italic leading-relaxed">
                "I value thoughtful conversations over transactional emails. If you're working on something
                interesting in data, AI, or systems engineering — I'd genuinely love to hear about it."
              </p>
            </div>
          </motion.div>
        </div>
      </Section>
    </>
  );
};

export default ContactPage;
