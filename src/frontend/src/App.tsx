import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  Check,
  ChevronRight,
  Globe,
  Headphones,
  Inbox,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Shield,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiFacebook, SiLinkedin, SiX } from "react-icons/si";
import { toast } from "sonner";

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Security", href: "#features" },
    { label: "Support", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md nav-glow"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group"
            data-ocid="nav.link"
          >
            <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center shadow-gold-sm group-hover:shadow-gold transition-all">
              <span
                className="font-serif font-bold text-sm"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                A
              </span>
            </div>
            <span className="font-serif text-xl font-semibold text-foreground">
              Aura<span className="text-gold">Mail</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-sm text-muted-foreground hover:text-gold transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="nav.link"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => scrollTo("#pricing")}
              className="btn-gold px-5 py-2 rounded-md text-sm"
              data-ocid="nav.primary_button"
            >
              Get Started
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-background/98 backdrop-blur-md"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left text-sm text-muted-foreground hover:text-gold py-2 transition-colors"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollTo("#pricing")}
                className="block w-full btn-gold px-4 py-2.5 rounded-md text-sm text-center mt-2"
                data-ocid="nav.primary_button"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Email Dashboard Mockup ───────────────────────────────────────────────────
function EmailDashboardMockup() {
  const emails = [
    {
      id: "e1",
      from: "Sarah Thompson",
      subject: "Q4 Revenue Report",
      time: "09:42",
      unread: true,
    },
    {
      id: "e2",
      from: "James Wilson",
      subject: "Partnership Proposal",
      time: "08:15",
      unread: true,
    },
    {
      id: "e3",
      from: "Marketing Team",
      subject: "Campaign Results",
      time: "Yesterday",
      unread: false,
    },
    {
      id: "e4",
      from: "David Chen",
      subject: "Board Meeting Notes",
      time: "Mon",
      unread: false,
    },
    {
      id: "e5",
      from: "Legal Dept.",
      subject: "Contract Review",
      time: "Sun",
      unread: false,
    },
  ];

  return (
    <div className="animate-float">
      <div
        className="rounded-xl border border-border shadow-2xl overflow-hidden"
        style={{
          background: "oklch(0.15 0.015 240)",
          boxShadow:
            "0 25px 80px oklch(0 0 0 / 0.6), 0 0 40px oklch(var(--gold) / 0.08)",
        }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-1.5 px-4 py-3 border-b border-border"
          style={{ background: "oklch(0.13 0.012 240)" }}
        >
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: "oklch(0.6 0.2 25)" }}
          />
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: "oklch(0.75 0.15 85)" }}
          />
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: "oklch(0.65 0.18 145)" }}
          />
          <span className="ml-2 text-xs text-muted-foreground font-mono">
            auramail.io — Inbox
          </span>
        </div>

        {/* Layout */}
        <div className="flex" style={{ height: "340px" }}>
          {/* Sidebar */}
          <div
            className="w-40 border-r border-border flex-shrink-0 p-3 space-y-1"
            style={{ background: "oklch(0.13 0.012 240)" }}
          >
            <div
              className="flex items-center gap-2 px-2 py-1.5 rounded-md"
              style={{ background: "oklch(var(--gold) / 0.12)" }}
            >
              <Inbox size={13} className="text-gold" />
              <span className="text-xs text-gold font-medium">Inbox</span>
              <span
                className="ml-auto text-xs bg-gold rounded-full px-1.5 py-0.5 font-bold"
                style={{ color: "oklch(0.14 0 0)", fontSize: "10px" }}
              >
                2
              </span>
            </div>
            {["Sent", "Drafts", "Starred", "Archive"].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-muted/50 cursor-default"
              >
                <span className="text-xs text-muted-foreground">{item}</span>
              </div>
            ))}
            <div className="pt-3 mt-3 border-t border-border">
              <button
                type="button"
                className="w-full btn-gold px-2 py-1.5 rounded-md text-xs flex items-center gap-1.5 justify-center"
              >
                <Send size={11} />
                Compose
              </button>
            </div>
          </div>

          {/* Email list */}
          <div className="flex-1 overflow-hidden">
            <div className="px-3 py-2 border-b border-border flex items-center justify-between">
              <span className="text-xs font-semibold text-foreground">
                Inbox
              </span>
              <span className="text-xs text-muted-foreground">24 messages</span>
            </div>
            {emails.map((email) => (
              <div
                key={email.id}
                className={`flex items-start gap-3 px-3 py-2.5 border-b cursor-default transition-colors hover:bg-muted/20 ${
                  email.unread ? "bg-muted/10" : ""
                }`}
                style={{ borderColor: "oklch(var(--border))" }}
              >
                <div
                  className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5"
                  style={{
                    background: email.unread
                      ? "oklch(var(--gold) / 0.2)"
                      : "oklch(var(--muted))",
                    color: email.unread
                      ? "oklch(var(--gold))"
                      : "oklch(var(--muted-foreground))",
                  }}
                >
                  {email.from[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs truncate ${email.unread ? "text-foreground font-semibold" : "text-muted-foreground"}`}
                    >
                      {email.from}
                    </span>
                    <span className="text-xs text-muted-foreground flex-shrink-0">
                      {email.time}
                    </span>
                  </div>
                  <p
                    className={`text-xs truncate mt-0.5 ${email.unread ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {email.subject}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status bar */}
        <div
          className="flex items-center gap-3 px-4 py-2 border-t border-border"
          style={{ background: "oklch(0.13 0.012 240)" }}
        >
          <div className="flex items-center gap-1.5">
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "oklch(0.65 0.18 145)" }}
            />
            <span className="text-xs text-muted-foreground">Encrypted</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield size={10} className="text-gold" />
            <span className="text-xs text-muted-foreground">AES-256</span>
          </div>
          <span className="ml-auto text-xs text-muted-foreground">
            Storage: 42GB / 100GB
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function HeroSection() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center pt-16 hero-bg hero-pattern overflow-hidden"
      id="hero"
    >
      {/* Decorative orb */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(var(--gold) / 0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 text-xs text-gold mb-6"
              style={{ background: "oklch(var(--gold) / 0.08)" }}
            >
              <Star size={12} className="fill-current" />
              Premium Business Email Platform
            </div>

            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-foreground mb-6">
              Elevate Your
              <br />
              Business
              <br />
              <span className="text-gold">AuraMail</span>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Enterprise-grade email with military-grade encryption, custom
              domains, and AI-powered productivity tools designed for the
              world’s leading businesses.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollTo("#pricing")}
                className="btn-gold px-8 py-3 rounded-md text-sm font-semibold"
                data-ocid="hero.primary_button"
              >
                Upgrade Today
              </button>
              <button
                type="button"
                onClick={() => scrollTo("#features")}
                className="btn-outline-gold px-8 py-3 rounded-md text-sm font-semibold"
                data-ocid="hero.secondary_button"
              >
                Explore Features
              </button>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-6">
              <div>
                <div className="text-2xl font-serif font-bold text-foreground">
                  12K+
                </div>
                <div className="text-xs text-muted-foreground">Businesses</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="text-2xl font-serif font-bold text-foreground">
                  99.9%
                </div>
                <div className="text-xs text-muted-foreground">Uptime SLA</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="text-2xl font-serif font-bold text-foreground">
                  256-bit
                </div>
                <div className="text-xs text-muted-foreground">Encryption</div>
              </div>
            </div>
          </motion.div>

          {/* Right column — dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <EmailDashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
function FeaturesSection() {
  const features = [
    {
      icon: Lock,
      title: "Secure Encryption",
      desc: "AES-256 end-to-end encryption ensures your communications remain completely private and protected from unauthorized access.",
    },
    {
      icon: Globe,
      title: "Custom Domains",
      desc: "Establish your brand identity with fully custom email domains. Seamlessly manage DNS records and SSL certificates.",
    },
    {
      icon: Shield,
      title: "Admin Control",
      desc: "Comprehensive admin dashboard with granular permissions, audit logs, user management, and compliance reporting.",
    },
    {
      icon: Headphones,
      title: "Priority Support",
      desc: "Dedicated account managers and 24/7 priority support with guaranteed response times under 2 hours.",
    },
  ];

  return (
    <section
      id="features"
      className="py-24"
      style={{ background: "oklch(0.13 0.012 240)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-gold uppercase tracking-widest font-semibold mb-3">
            Why AuraMail
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground">
            Our Premium Features
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Every feature engineered for enterprise excellence, designed to
            empower your team and protect your data.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-hover p-6 rounded-xl border border-border bg-card"
              data-ocid={`features.item.${i + 1}`}
            >
              <div
                className="w-12 h-12 rounded-lg border border-gold-dim flex items-center justify-center mb-5"
                style={{ background: "oklch(var(--gold) / 0.08)" }}
              >
                <f.icon size={22} className="text-gold" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────
function PricingSection() {
  const plans = [
    {
      name: "Professional",
      price: "$15",
      period: "/mo",
      desc: "Perfect for growing teams",
      features: [
        "5 users",
        "10GB storage per user",
        "Basic encryption",
        "Email support",
        "Custom domain (1)",
      ],
      popular: false,
    },
    {
      name: "Enterprise",
      price: "$29",
      period: "/mo",
      desc: "Ideal for established businesses",
      features: [
        "25 users",
        "100GB storage per user",
        "Advanced encryption",
        "Priority support",
        "Custom domains (5)",
        "Admin dashboard",
      ],
      popular: true,
    },
    {
      name: "Business+",
      price: "$49",
      period: "/mo",
      desc: "For enterprise at full scale",
      features: [
        "Unlimited users",
        "1TB storage per user",
        "Military-grade encryption",
        "24/7 dedicated support",
        "Unlimited custom domains",
        "Dedicated account manager",
      ],
      popular: false,
    },
  ];

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-gold uppercase tracking-widest font-semibold mb-3">
            Transparent Pricing
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground">
            Flexible Pricing Plans
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Choose the plan that fits your organization. All plans include a
            14-day free trial.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative card-hover p-8 rounded-xl border ${
                plan.popular ? "border-gold shadow-gold" : "border-border"
              } bg-card`}
              data-ocid={`pricing.item.${i + 1}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge
                    className="text-xs px-3 py-0.5 font-semibold"
                    style={{
                      color: "oklch(0.14 0 0)",
                      background: "oklch(var(--gold))",
                    }}
                  >
                    ✦ Popular
                  </Badge>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-serif text-xl font-bold text-foreground mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground">{plan.desc}</p>
              </div>

              <div className="flex items-end gap-1 mb-6">
                <span className="font-serif text-5xl font-bold text-gold">
                  {plan.price}
                </span>
                <span className="text-muted-foreground pb-2">
                  {plan.period} / user
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-sm text-muted-foreground"
                  >
                    <Check size={15} className="text-gold flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={scrollToContact}
                className={`w-full py-3 rounded-md text-sm font-semibold transition-all ${
                  plan.popular ? "btn-gold" : "btn-outline-gold"
                }`}
                data-ocid={`pricing.button.${i + 1}`}
              >
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "AuraMail transformed how our 200-person team communicates. The encryption and admin controls are exactly what our compliance team needed. Absolutely outstanding service.",
      name: "Alexandra Whitmore",
      title: "CTO, Meridian Capital Group",
      initials: "AW",
    },
    {
      quote:
        "Switching to AuraMail was the best decision we made this year. Custom domains set up in under an hour, zero downtime, and their priority support team is genuinely exceptional.",
      name: "Marcus Delacroix",
      title: "CEO, Luminary Ventures",
      initials: "MD",
    },
    {
      quote:
        "The enterprise dashboard is incredibly powerful. We manage 8 custom domains across 3 subsidiaries seamlessly. AuraMail is the gold standard for business email.",
      name: "Dr. Priya Nair",
      title: "Operations Director, NovaTech Solutions",
      initials: "PN",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-24"
      style={{ background: "oklch(0.13 0.012 240)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-gold uppercase tracking-widest font-semibold mb-3">
            What Clients Say
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground">
            Client Success
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Trusted by thousands of businesses who demand the very best in
            professional email.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-hover p-6 rounded-xl border border-border bg-card"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <div className="flex gap-0.5 mb-4">
                {STAR_KEYS.map((sk) => (
                  <Star key={sk} size={14} className="text-gold fill-current" />
                ))}
              </div>
              <blockquote className="text-sm text-muted-foreground leading-relaxed italic mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{
                    background: "oklch(var(--gold) / 0.15)",
                    color: "oklch(var(--gold))",
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{t.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand logos row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 pt-12 border-t border-border"
        >
          <p className="text-center text-xs text-muted-foreground uppercase tracking-widest mb-8">
            Trusted by industry leaders
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 opacity-40">
            {[
              "Meridian Capital",
              "Luminary Ventures",
              "NovaTech",
              "Apex Holdings",
              "Sterling Group",
            ].map((brand) => (
              <span
                key={brand}
                className="font-serif text-sm font-semibold text-foreground tracking-wide"
              >
                {brand}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function ContactSection() {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Service unavailable. Please try again.");
      return;
    }
    setIsSubmitting(true);
    try {
      await actor.submitLead(name, email, message);
      toast.success("Message sent! We'll reach out within 24 hours.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactItems = [
    { icon: Mail, label: "Email", value: "enterprise@auramail.io" },
    { icon: Phone, label: "Phone", value: "+1 (800) AURA-MAIL" },
    {
      icon: MapPin,
      label: "Address",
      value: "350 Fifth Avenue, Suite 4100\nNew York, NY 10118",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs text-gold uppercase tracking-widest font-semibold mb-3">
              Get In Touch
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Request a Demo
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Ready to experience AuraMail? Schedule a personalized demo with
              our enterprise team and discover how we can transform your
              business communications.
            </p>
            <div className="mt-8 space-y-2">
              {[
                "Personalized walkthrough",
                "Custom pricing options",
                "Migration assistance",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <ChevronRight size={14} className="text-gold" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Center — form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-xl border border-border bg-card space-y-4"
              data-ocid="contact.panel"
            >
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                Send Us a Message
              </h3>
              <div>
                <label
                  htmlFor="contact-name"
                  className="text-xs text-muted-foreground font-medium mb-1.5 block"
                >
                  Full Name
                </label>
                <Input
                  id="contact-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alexandra Whitmore"
                  required
                  className="bg-input border-border"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="text-xs text-muted-foreground font-medium mb-1.5 block"
                >
                  Business Email
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  required
                  autoComplete="email"
                  className="bg-input border-border"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="text-xs text-muted-foreground font-medium mb-1.5 block"
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your business needs..."
                  required
                  rows={4}
                  className="bg-input border-border resize-none"
                  data-ocid="contact.textarea"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-gold border-0 py-3"
                data-ocid="contact.submit_button"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} className="mr-2" />
                    Submit Message
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Right — contact info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Contact Information
            </h3>
            {contactItems.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 border border-gold-dim"
                  style={{ background: "oklch(var(--gold) / 0.08)" }}
                >
                  <Icon size={17} className="text-gold" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-medium mb-0.5">
                    {label}
                  </div>
                  <div className="text-sm text-foreground whitespace-pre-line">
                    {value}
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-6 border-t border-border">
              <p className="text-xs text-muted-foreground font-medium mb-3">
                Business Hours
              </p>
              <div className="space-y-1.5 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="text-foreground">8am – 8pm EST</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-foreground">10am – 4pm EST</span>
                </div>
                <div className="flex justify-between">
                  <span>Enterprise Support</span>
                  <span className="text-gold">24 / 7</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  const links = [
    "Features",
    "Pricing",
    "Security",
    "Support",
    "Privacy",
    "Terms",
  ];
  const scrollTo = (id: string) => {
    const map: Record<string, string> = {
      Features: "#features",
      Pricing: "#pricing",
      Security: "#features",
      Support: "#contact",
    };
    if (map[id])
      document.querySelector(map[id])?.scrollIntoView({ behavior: "smooth" });
  };

  const socials = [
    { Icon: SiX, label: "X (Twitter)" },
    { Icon: SiLinkedin, label: "LinkedIn" },
    { Icon: SiFacebook, label: "Facebook" },
  ];

  return (
    <footer
      className="border-t border-border"
      style={{ background: "oklch(0.10 0.010 240)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
              <span
                className="font-serif font-bold text-sm"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                A
              </span>
            </div>
            <span className="font-serif text-lg font-semibold text-foreground">
              Aura<span className="text-gold">Mail</span>
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <button
                type="button"
                key={link}
                onClick={() => scrollTo(link)}
                className="text-xs text-muted-foreground hover:text-gold transition-colors"
                data-ocid="nav.link"
              >
                {link}
              </button>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socials.map(({ Icon, label }) => (
              <button
                type="button"
                key={label}
                aria-label={label}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-gold hover:border-gold-dim transition-all"
                data-ocid="nav.link"
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © {year} AuraMail. All rights reserved. Built with ❤️ using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster richColors position="top-right" />
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
