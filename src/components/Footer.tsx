import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const footerLinks = [
  { href: '/systems', label: 'Systems' },
  { href: '/works', label: 'Works' },
  { href: '/about', label: 'About' },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/30">
      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Left - Brand & Statement */}
          <div className="md:col-span-6 space-y-6">
            <Link 
              to="/" 
              className="font-display text-lg font-medium tracking-tight text-foreground hover:text-primary transition-colors inline-block"
            >
              <span className="text-primary font-bold">&lt;</span>
              <span className="font-bold tracking-tighter">mg</span>
              <span className="text-primary font-bold">/&gt;</span>
            </Link>
            <p className="text-muted-foreground max-w-md">
              Senior Data Engineer building orchestration platforms and production-grade data systems. 
              Open to collaboration, freelancing, and contribution.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/mohangowdatdev"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg glass-panel-hover text-muted-foreground hover:text-primary"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/mohangowdat/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg glass-panel-hover text-muted-foreground hover:text-primary"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@example.com"
                className="p-2 rounded-lg glass-panel-hover text-muted-foreground hover:text-primary"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Middle - Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Navigate
            </h3>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm group inline-flex items-center gap-1"
                >
                  {link.label}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Right - Contact */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Get in Touch
            </h3>
            <a
              href="mailto:hello@example.com"
              className="text-muted-foreground hover:text-primary transition-colors text-sm block mb-4"
            >
              hello@example.com
            </a>
            <p className="text-xs text-muted-foreground/70">
              Open for leadership roles,<br />
              technical collaborations,<br />
              and freelance projects.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} All rights reserved.</p>
          <p className="text-muted-foreground/50">
            Built with intention.
          </p>
        </div>
      </div>
    </footer>
  );
};
