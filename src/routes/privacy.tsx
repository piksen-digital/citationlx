import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — CitationLX" },
      { name: "description", content: "How CitationLX handles your data: nothing you paste is stored, metadata is fetched from public registries by your own browser, and analytics and advertising are disclosed in full." },
      { property: "og:title", content: "Privacy policy — CitationLX" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://citationlx.online/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://citationlx.online/privacy" }],
  }),
  component: PrivacyPolicy,
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function PrivacyPolicy() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <a href="/" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl italic">CitationLX</span>
          <span className="eyebrow">dataset citation repair</span>
        </a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="/" className="btn-ghost">Open the tool</a>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 pb-10 pt-8">
        <p className="eyebrow">Legal · Updated December 2026</p>
        <h1 className="mt-3 text-4xl leading-[1.1] md:text-5xl">Privacy policy</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          The short version: CitationLX has no accounts, no database and no server-side storage. Everything you paste
          stays in your browser. This page explains the few things that do leave your device, in plain language.
        </p>

        <div className="mt-10 space-y-10 text-[15px] leading-relaxed">
          <Section title="What we never collect">
            <p>
              We do not collect, transmit, store or see the citations, DOIs, reference lists, .bib files or any other
              content you paste into the tool. All parsing, validation and formatting happens locally in your browser.
              There is no upload, no account, no form submission and no database to breach.
            </p>
            <p>
              Repair reports shared with the &ldquo;Copy share link&rdquo; button are encoded entirely in the URL
              fragment (the part after <span className="font-mono text-sm">#</span>). Browsers never send URL fragments
              to any server, not even ours, so a shared report travels only between people you give the link to.
            </p>
          </Section>

          <Section title="Requests to public registries">
            <p>
              When you fetch a DOI, your browser queries public registries directly: DataCite, Crossref, Europe PMC and,
              for software repositories, the GitHub and ORCID public APIs. Those requests come from your device, so the
              registries see your IP address under their own privacy policies. The CitationLX server is never in the
              middle and never sees what you looked up.
            </p>
          </Section>

          <Section title="Analytics">
            <p>
              We use Google Analytics 4 to understand aggregate traffic: which pages are viewed, which buttons are
              clicked, device and browser type, and approximate location. Google may set cookies for this purpose. We
              do not use analytics data to identify individual visitors and there is very little to identify anyway,
              since the tool itself sends us nothing.
            </p>
            <p>
              You can opt out with Google&rsquo;s official browser add-on (tools.google.com/dlpage/gaoptout) or by
              blocking cookies in your browser; the tool works fully without them.
            </p>
          </Section>

          <Section title="Advertising">
            <p>
              CitationLX is free and shows ads served through Google AdSense to cover hosting costs. Google and its
              partners may use cookies or similar technologies to serve and measure ads, including personalised ads
              where permitted. You can review or change ad personalisation for your Google account at
              adssettings.google.com, and opt out of third-party vendor cookies at aboutads.info.
            </p>
          </Section>

          <Section title="Local storage">
            <p>
              Your light or dark theme preference is saved in your browser&rsquo;s local storage so the site looks
              right when you return. It never leaves your device and you can clear it any time from your browser
              settings.
            </p>
          </Section>

          <Section title="Hosting">
            <p>
              The site is served by Netlify, which processes standard server data (such as IP addresses in request
              logs) as part of delivering pages, under Netlify&rsquo;s own privacy policy.
            </p>
          </Section>

          <Section title="Donations">
            <p>
              If you buy the maintainer a coffee, the payment is handled entirely by PayPal. We never see your payment
              details; we only receive PayPal&rsquo;s standard notification that a donation was made.
            </p>
          </Section>

          <Section title="Children">
            <p>
              CitationLX is a research tool and is not directed at children under 13. We do not knowingly collect
              personal information from children.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              If this policy changes, the updated date at the top will change with it. Material changes (for example,
              to advertising or analytics) will be reflected on this page before they take effect.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about this policy? Email <a className="underline underline-offset-2" href="mailto:cantrell22@hotmail.com">cantrell22@hotmail.com</a>.
            </p>
          </Section>
        </div>
      </article>

      <footer className="border-t py-8 text-center text-xs text-muted-foreground">
        <p className="mb-2">
          <a className="transition hover:text-foreground" href="/privacy">Privacy</a>
          {" · "}
          <a className="transition hover:text-foreground" href="/terms">Terms</a>
        </p>
        <p>Metadata from DataCite &amp; Crossref public APIs. CitationLX runs entirely in your browser — nothing is stored.</p>
      </footer>
    </div>
  );
}
