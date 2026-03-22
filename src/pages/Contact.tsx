import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, ArrowRight, Instagram, Linkedin, Github, Twitter, CheckCircle2, Loader2 } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section } from '@/components/Section';

const FORMSPREE_URL = 'https://formspree.io/f/xlgpydqj';

const socials = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/mohangowda_t', handle: '@mohangowda_t' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohangowdat/', handle: '/in/mohangowdat' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/mohangowdatdev', handle: 'mohangowdatdev' },
  { icon: Twitter, label: 'X (Twitter)', href: 'https://x.com/mohangowda_t', handle: '@mohangowda_t' },
  { icon: Mail, label: 'Email', href: 'mailto:mohangowda.t@outlook.com', handle: 'mohangowda.t@outlook.com' },
];

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: 'easeOut' },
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
              {status === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-16 space-y-4"
                >
                  <div className="p-4 rounded-full bg-primary/10">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl text-foreground">Message sent.</h3>
                  <p className="text-muted-foreground max-w-sm">
                    Thanks for reaching out. I'll get back to you as soon as I can.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 text-sm text-primary hover:underline underline-offset-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        maxLength={100}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        maxLength={255}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      required
                      maxLength={200}
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      maxLength={2000}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                      placeholder="Tell me about your project, idea, or just say hello..."
                    />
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
                    <a href="mailto:mohangowda.t@outlook.com" className="text-sm text-foreground font-medium hover:text-primary transition-colors">
                      mohangowda.t@outlook.com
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
