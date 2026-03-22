import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Twitter, Award, GraduationCap, MapPin, Coffee, Dumbbell, BookOpen } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { Section, SectionHeader } from '@/components/Section';

const certifications = [
  { name: 'Fabric Data Engineer Associate', code: 'DP-700', status: 'active' },
  { name: 'Azure AI Engineer Associate', code: 'AI-102', status: 'active' },
  { name: 'Azure Administrator Associate', code: 'AZ-104', status: 'active' },
  { name: 'Databricks Data Engineer Professional', code: '', status: 'in-progress' },
  { name: 'Azure Solutions Architect Expert', code: 'AZ-305', status: 'in-progress' },
];

const achievements = [
  '1st place, Backslash Inter-College Coding Competition (100+ participants)',
  '2nd place, Dynapreneur Business Pitching Competition',
  'Top 3 in 4 of 10+ hackathons participated',
  'Smart India Hackathon (SIH) representative',
];

const leadership = [
  'Vice Chairperson, IEEE Student Chapter',
  'Chapter Head, NSS (National Service Scheme)',
  'Microsoft Learn Student Ambassador (Beta)',
  'GeeksForGeeks Campus Ambassador',
  'DeepLearning.AI Student Ambassador',
  'Co-founded 4 technical clubs including STIC, the largest multi-institute innovation club under VTU',
];

const AboutPage = () => {
  return (
    <>
      <SEOHead
        title="About & Contact"
        description="Senior Data Engineer based in Bangalore. Building enterprise data platforms, AI systems, and open-source tools. Open to collaboration and leadership opportunities."
        path="/about"
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <span className="inline-block text-xs font-medium tracking-widest uppercase text-primary mb-6">
                About Me
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-8">
                The person behind<br />the systems
              </h1>

              <div className="space-y-5 text-muted-foreground">
                <p>
                  I'm Mohan Gowda T — a Senior Data Engineer at Sail Analytics in Bangalore. I lead a team of 5 engineers building an enterprise-scale data platform for a FTSE-listed global conglomerate. We process 80M+ rows per ETL cycle across 15+ operating companies in Europe and Africa.
                </p>
                <p>
                  But honestly? That's the LinkedIn version. Here's the real one:
                </p>
                <p>
                  I'm someone who genuinely enjoys building things that work well. Not flashy demos, not proof-of-concepts that live in a slide deck — actual systems that people rely on every day. The kind of stuff where if it breaks at 3am, you're the one getting the call. I've been that person. It changes how you build.
                </p>
                <p>
                  I went from intern to leading a team of 5 in about 18 months. Not because I had a plan, but because I kept showing up, kept taking ownership, and kept saying "I'll figure it out" when nobody else wanted to. Turns out that's most of engineering leadership — being the person who steps into the ambiguity.
                </p>
                <p>
                  Outside work, I'm building indie tools that scratch my own itches. PipelineIQ started because I was tired of manually reading through failure logs. QueryMind started because I watched a PM struggle to write SQL for 30 minutes. I build things because problems bug me, and building is how I process the world.
                </p>
              </div>

              <div className="flex items-center gap-2 mt-6 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary/70" />
                <span>Bangalore, India</span>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="sticky top-32 space-y-6">
                {/* Outside the Terminal */}
                <div className="p-6 rounded-xl border border-border bg-card/50">
                  <h2 className="font-display text-lg text-foreground mb-4 flex items-center gap-2">
                    <Coffee className="w-4 h-4 text-primary" />
                    Outside the Terminal
                  </h2>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2.5">
                      <Dumbbell className="w-4 h-4 text-primary/60 mt-0.5 shrink-0" />
                      <span>Regular gym sessions — discipline in one area tends to leak into everything else</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <BookOpen className="w-4 h-4 text-primary/60 mt-0.5 shrink-0" />
                      <span>Reading about systems thinking, startups, and occasionally philosophy I barely understand</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Coffee className="w-4 h-4 text-primary/60 mt-0.5 shrink-0" />
                      <span>Unhealthy relationship with filter coffee and late-night coding sessions</span>
                    </li>
                  </ul>
                </div>

                {/* Values */}
                <div className="p-6 rounded-xl border border-border bg-card/50">
                  <h2 className="font-display text-lg text-foreground mb-4">
                    What I care about
                  </h2>
                  <ul className="space-y-3">
                    {[
                      { title: 'Ownership', desc: 'I own outcomes, not tickets.' },
                      { title: 'Clarity', desc: 'If I can\'t explain it simply, I don\'t understand it yet.' },
                      { title: 'Depth', desc: 'I\'d rather know 5 things deeply than 50 things loosely.' },
                      { title: 'Craft', desc: 'Code is temporary. The thinking behind it isn\'t.' },
                      { title: 'Honesty', desc: 'I\'ll tell you what I don\'t know. That\'s a feature.' },
                    ].map((v) => (
                      <li key={v.title} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span><span className="font-medium text-foreground">{v.title}</span> <span className="text-muted-foreground">— {v.desc}</span></span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Education */}
                <div className="p-6 rounded-xl border border-border bg-card/50">
                  <h2 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    Education
                  </h2>
                  <p className="text-sm text-foreground font-medium">B.E. in Computer Science</p>
                  <p className="text-sm text-muted-foreground">Visvesvaraya Technological University (VTU)</p>
                  <p className="text-xs text-muted-foreground mt-1">Aug 2021 - May 2025 · GPA: 9.00 / 10</p>
                  <p className="text-xs text-muted-foreground/60 mt-2 italic">
                    (Yes, I maintained a 9.0 while co-founding 4 clubs and doing 10+ hackathons. Sleep was... optional.)
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Personal Note */}
      <Section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <blockquote className="border-l-2 border-primary/30 pl-6 py-2">
            <p className="text-muted-foreground italic leading-relaxed">
              "I think the best engineers are the ones who remember what it felt like to not understand something. That empathy — for the confused, the stuck, the overwhelmed — is what makes technical leadership actually work. I try to stay close to that feeling."
            </p>
          </blockquote>
        </motion.div>
      </Section>

      {/* Certifications */}
      <Section muted>
        <SectionHeader label="Credentials" title="Certifications" description="Proof I also do the structured learning thing." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="p-5 rounded-xl border border-border bg-card/50 flex items-start gap-3"
            >
              <Award className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">{cert.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  {cert.code && <span className="text-xs font-mono text-muted-foreground">{cert.code}</span>}
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${cert.status === 'active' ? 'status-active' : 'status-beta'}`}>
                    {cert.status === 'active' ? 'Active' : 'In Progress'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Achievements & Leadership */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display text-xl text-foreground mb-2">Academic Highlights</h3>
            <p className="text-xs text-muted-foreground/60 mb-5 italic">The competitive streak that turned into engineering discipline</p>
            <ul className="space-y-3">
              {achievements.map((a, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                  <span className="text-muted-foreground">{a}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl text-foreground mb-2">Leadership & Community</h3>
            <p className="text-xs text-muted-foreground/60 mb-5 italic">Because building things is more fun when others are building too</p>
            <ul className="space-y-3">
              {leadership.map((l, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary/60 shrink-0" />
                  <span className="text-muted-foreground">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section muted>
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeader
            centered
            label="Get in Touch"
            title="Say hi. I mean it."
            description="Whether it's a role, a project, an open-source idea, or just to say something I wrote resonated — I'd love to hear from you."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <a
              href="mailto:hello@mohangowdat.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors shadow-medium hover:shadow-lift"
            >
              <Mail className="w-5 h-5" />
              <span className="font-medium">hello@mohangowdat.com</span>
            </a>

            <div className="flex justify-center gap-5">
              {[
                { href: 'https://www.linkedin.com/in/mohangowdat/', icon: Linkedin, label: 'LinkedIn' },
                { href: 'https://github.com/mohangowdatdev', icon: Github, label: 'GitHub' },
                { href: 'https://x.com/mohangowda_t', icon: Twitter, label: 'X / Twitter' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  <s.icon className="w-4 h-4" />
                  <span>{s.label}</span>
                </a>
              ))}
            </div>

            <p className="text-xs text-muted-foreground/50 mt-4 italic">
              P.S. — If you've read this far, we'd probably get along. Just saying.
            </p>
          </motion.div>
        </div>
      </Section>
    </>
  );
};

export default AboutPage;
