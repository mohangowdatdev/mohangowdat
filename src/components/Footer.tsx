import { Link, useLocation } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUpRight, ArrowUp, Twitter, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const navColumns = [
  {
    title: 'Work',
    links: [
      { href: '/systems', label: 'Systems & Case Studies' },
      { href: '/works', label: 'Indie Works' },
      { href: '/expertise', label: 'AI & Data Expertise' },
    ],
  },
  {
    title: 'About',
    links: [
      { href: '/how-i-think', label: 'How I Think' },
      { href: '/leadership', label: 'Leadership' },
      { href: '/exploring', label: "What I'm Exploring" },
      { href: '/resume', label: 'Resume' },
      { href: '/about', label: 'About Me' },
    ],
  },
];

const socials = [
  {
    href: 'https://github.com/mohangowdatdev',
    label: 'GitHub',
    icon: Github,
  },
  {
    href: 'https://www.linkedin.com/in/mohangowdat/',
    label: 'LinkedIn',
    icon: Linkedin,
  },
  {
    href: 'https://x.com/mohangowda_t',
    label: 'X / Twitter',
    icon: Twitter,
  },
  {
    href: 'https://instagram.com/mohangowda_t',
    label: 'Instagram',
    icon: Instagram,
  },
  {
    href: 'https://threads.net/@mohangowda_t',
    label: 'Threads',
    icon: Instagram,
  },
  {
    href: 'mailto:hello@mohangowdat.com',
    label: 'Email',
    icon: Mail,
  },
];

// Tiny page-specific sign-off quotes for non-home pages
const pageQuotes: Record<string, string> = {
  '/systems': 'Every system here taught me something no tutorial could.',
  '/works': 'Built on weekends. Fueled by curiosity and too much coffee.',
  '/how-i-think': 'Still learning. Still questioning. That\'s the point.',
  '/expertise': 'The stack changes. The thinking doesn\'t.',
  '/leadership': 'Leading is just teaching with higher stakes.',
  '/exploring': 'Half of these will matter in 5 years. I\'m betting on the right half.',
  '/about': 'Thanks for reading this far. Seriously.',
  '/resume': 'Same story. Better formatting. Fewer easter eggs.',
};

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const pageQuote = pageQuotes[location.pathname];

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-border bg-card/30 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-30 blur-[120px] bg-primary/20 pointer-events-none" />

      {/* Signature quote band - full quote on home, tiny sign-off on inner pages */}
      {isHomePage ? (
        <div className="relative border-b border-border/50">
          <div className="section-container py-12 md:py-16">
            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <p className="font-display text-xl md:text-2xl lg:text-3xl text-foreground leading-snug tracking-tight">
                "Tools evolve. Frameworks fade. What endures is{' '}
                <span className="text-gradient">
                  the architecture you had the discipline to get right.
                </span>{' '}
                I don't chase trends - I engineer what stays."
              </p>
              <cite className="not-italic block mt-4 text-sm text-muted-foreground font-mono">
                - Mohan Gowda T.
              </cite>
            </motion.blockquote>
          </div>
        </div>
      ) : pageQuote ? (
        <div className="relative border-b border-border/50">
          <div className="section-container py-6 md:py-8">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-sm text-muted-foreground/70 italic font-body"
            >
              "{pageQuote}"
            </motion.p>
          </div>
        </div>
      ) : null}

      {/* Main footer grid */}
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-4 space-y-5">
            <Link
              to="/"
              className="font-display text-xl font-medium tracking-tight text-foreground hover:text-primary transition-colors inline-block"
            >
              <span className="text-primary font-bold">&lt;</span>
              <span className="font-bold tracking-tighter">mg</span>
              <span className="text-primary font-bold">/&gt;</span>
            </Link>

            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Lead Data Engineer crafting orchestration platforms, production AI systems, and open-source tools. Based in India, building for the world.
            </p>

            <a
              href="mailto:hello@mohangowdat.com"
              className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors group font-mono"
            >
              hello@mohangowdat.com
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Navigation columns */}
          {navColumns.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <h3 className="text-xs font-semibold text-foreground mb-4 uppercase tracking-[0.15em] font-mono">
                {col.title}
              </h3>
              <nav className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm group inline-flex items-center gap-1"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 group-hover:opacity-60 group-hover:translate-y-0 transition-all" />
                  </Link>
                ))}
              </nav>
            </div>
          ))}

          {/* Connect column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-foreground mb-4 uppercase tracking-[0.15em] font-mono">
              Connect
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="group flex items-center gap-2.5 px-3 py-2.5 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all text-sm text-muted-foreground hover:text-foreground"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>

            <div className="mt-5 p-3 rounded-lg border border-dashed border-border/50">
              <p className="text-xs text-muted-foreground/70 leading-relaxed">
                Open for technical leadership roles, architecture consulting, freelance data & AI projects, and open-source collaboration.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/50">
        <div className="section-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground/60">
            <span>© {currentYear} Mohan Gowda T.</span>
            <span className="hidden sm:inline text-border">·</span>
            <a
              href="https://mohangowdat.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline hover:text-primary transition-colors"
            >
              mohangowdat.com
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground/40 font-mono flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-pulse" />
              systems operational
            </span>

            {/* Scroll to top */}
            <button
              onClick={scrollToTop}
              className={`p-2 rounded-lg border border-border/50 hover:border-primary/40 hover:bg-primary/5 text-muted-foreground hover:text-primary transition-all ${
                showScrollTop ? 'opacity-100' : 'opacity-40'
              }`}
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
