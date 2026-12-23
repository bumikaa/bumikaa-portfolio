import { ArrowUpRight } from 'lucide-react';
import { CREDENTIALS } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function CredentialsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
      <Reveal className="border-b border-hairline pb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">
          Credentials
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Credentials
        </h1>
      </Reveal>

      {/* Clean consistent-dimension certificate gallery */}
      <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
        {CREDENTIALS.map((credential, idx) => (
          <Reveal key={credential.id} delay={idx * 0.04}>
            <article className="group flex h-full flex-col">
              {/* Consistent 4:3 framed certificate/badge image */}
              <a
                href={credential.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${credential.title}`}
                className="block border border-hairline bg-white p-3 transition-colors duration-300 group-hover:border-ink/40"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                  <img
                    src={credential.imageSrc}
                    alt={credential.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </div>
              </a>

              {/* Title, issuer, issue date, credential ID & verification link */}
              <div className="mt-5 flex flex-1 flex-col">
                <h2 className="font-display text-xl font-medium leading-snug tracking-tight text-ink">
                  {credential.title}
                </h2>

                <div className="mt-2.5 space-y-1 text-sm text-muted">
                  <p>{credential.issuer}</p>
                  {credential.issued ? (
                    <p className="font-mono text-xs text-subtle">Issued {credential.issued}</p>
                  ) : null}
                  {credential.credentialId ? (
                    <p className="font-mono text-[11px] text-subtle">
                      Credential ID: {credential.credentialId}
                    </p>
                  ) : null}
                </div>

                {credential.verificationUrl ? (
                  <div className="mt-5 pt-1">
                    <a
                      href={credential.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border-b border-ink pb-0.5 font-mono text-xs text-ink transition-opacity hover:opacity-70"
                    >
                      Verify Credential
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
