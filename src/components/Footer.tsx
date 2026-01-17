import { Link } from 'react-router-dom';

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/systems', label: 'Work' },
  { href: '/leadership', label: 'Leadership' },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
          {/* Left column - Signature statement */}
          <div className="space-y-6">
            <p className="font-display text-xl md:text-2xl text-foreground leading-relaxed max-w-md">
              Building systems that scale,<br />
              leading with clarity.
            </p>
            <p className="text-sm text-muted-foreground">
              Open to leadership roles, collaborations, and meaningful conversations.
            </p>
          </div>

          {/* Right column - Links and contact */}
          <div className="flex flex-col md:items-end gap-8">
            <nav className="flex flex-wrap gap-x-8 gap-y-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors link-underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="space-y-2 md:text-right">
              <a 
                href="mailto:hello@example.com"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                hello@example.com
              </a>
              <div className="flex gap-4 md:justify-end">
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} All rights reserved.</p>
          <p>Crafted with intention.</p>
        </div>
      </div>
    </footer>
  );
};
