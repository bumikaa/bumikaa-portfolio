import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(PROFILE.gmailComposeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36"
    >
      <Reveal className="border-b border-hairline pb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">
          Contact
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Connect With Me
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          For software engineering internships, technical discussions, and collaborations, reach
          out through any of the links below.
        </p>
      </Reveal>

      <Reveal delay={0.08} className="mt-14 divide-y divide-hairline border-b border-hairline">
        {/* LinkedIn */}
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 py-8 transition-colors"
        >
          <div className="flex items-start gap-4">
            <Linkedin
              className="mt-1 h-5 w-5 text-subtle transition-colors group-hover:text-ink"
              strokeWidth={1.6}
            />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">
                LinkedIn
              </p>
              <p className="mt-1 font-display text-xl text-ink sm:text-2xl">
                linkedin.com/in/bumikaa
              </p>
            </div>
          </div>
          <ArrowUpRight className="h-5 w-5 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
        </a>

        {/* GitHub */}
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 py-8 transition-colors"
        >
          <div className="flex items-start gap-4">
            <Github
              className="mt-1 h-5 w-5 text-subtle transition-colors group-hover:text-ink"
              strokeWidth={1.6}
            />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">
                GitHub
              </p>
              <p className="mt-1 font-display text-xl text-ink sm:text-2xl">
                github.com/bumikaa
              </p>
            </div>
          </div>
          <ArrowUpRight className="h-5 w-5 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
        </a>

        {/* Gmail (direct web compose + mailto + copy) */}
        <div className="flex flex-col justify-between gap-5 py-8 sm:flex-row sm:items-center">
          <a
            href={PROFILE.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4"
          >
            <Mail
              className="mt-1 h-5 w-5 text-subtle transition-colors group-hover:text-ink"
              strokeWidth={1.6}
            />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">
                Gmail
              </p>
              <p className="mt-1 font-display text-xl text-ink underline-offset-4 group-hover:underline sm:text-2xl">
                {PROFILE.email}
              </p>
            </div>
          </a>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-ink px-4 py-2.5 font-mono text-xs text-[#fafafa] transition-opacity hover:opacity-85"
            >
              Compose in Gmail
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center border border-hairline bg-white px-3.5 py-2.5 font-mono text-xs text-ink transition-colors hover:border-ink"
            >
              Mail App
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy email address"
              className="inline-flex w-fit items-center gap-1.5 border border-hairline bg-white px-3.5 py-2.5 font-mono text-xs text-ink transition-colors hover:border-ink"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
