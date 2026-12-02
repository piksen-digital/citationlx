import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of service — CitationLX" },
      { name: "description", content: "The terms that apply when you use CitationLX: a free, as-is citation repair tool. Verify citations against the registry; the service is not affiliated with DataCite, Crossref or any repository." },
      { property: "og:title", content: "Terms of service — CitationLX" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://citationlx.online/terms" },
    ],
    links: [{ rel: "canonical", href: "https://citationlx.online/terms" }],
  }),
  component: Terms,
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function Terms() {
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
        <h1 className="mt-3 text-4xl leading-[1.1] md:text-5xl">Terms of service</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Plain-language terms for using CitationLX. By using the site you agree to them.
        </p>

        <div className="mt-10 space-y-10 text-[15px] leading-relaxed">
          <Section title="The service">
            <p>
              CitationLX is a free web tool that helps researchers validate, repair and format citations for datasets
              and software. It fetches public metadata from registries such as DataCite and Crossref, checks it, and
              renders citations and exports in several formats. There is no account and no fee.
            </p>
          </Section>

          <Section title="No warranty; verify your citations">
            <p>
              The service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any
              kind, express or implied, including merchantability, fitness for a particular purpose and
              non-infringement. Metadata comes from third-party public registries and can be incomplete, delayed or
              wrong. Always double-check a generated citation against the record&rsquo;s landing page before you
              submit or publish it. CitationLX is a helper, not an authority.
            </p>
          </Section>

          <Section title="Not professional advice; no affiliation">
            <p>
              Output from the tool is not legal, academic or professional advice, and style guidance is offered
              without guarantee that any journal or institution will accept it. CitationLX is an independent project.
              It is not affiliated with, endorsed by or sponsored by DataCite, Crossref, ORCID, GitHub, Zenodo, Dryad,
              figshare, Google or any other named service; those names belong to their respective owners.
            </p>
          </Section>

          <Section title="Acceptable use">
            <p>
              Use the tool for genuine citation work. Don&rsquo;t attempt to disrupt the site, bypass rate limits,
              resell it as your own, or hammer the public registries through it with automated bulk requests. The
              registries&rsquo; own terms apply to the metadata they serve.
            </p>
          </Section>

          <Section title="Your content">
            <p>
              Anything you paste stays in your browser and is never uploaded (see the privacy policy). The citations
              and exports you generate are yours to use freely, for any purpose, with no attribution to CitationLX
              required.
            </p>
          </Section>

          <Section title="Availability and changes">
            <p>
              The service is offered free of charge and may change, pause or end at any time, and features may be
              added or removed. Third-party registries and APIs can also change or go down without notice, which may
              affect results. These terms may be updated from time to time; the date at the top shows the current
              version, and continued use after an update means you accept the revised terms.
            </p>
          </Section>

          <Section title="Donations">
            <p>
              Donations via the &ldquo;buy the maintainer a coffee&rdquo; link are entirely voluntary, processed by
              PayPal, and non-refundable. They do not create a customer relationship or any entitlement to support or
              features.
            </p>
          </Section>

          <Section title="Limitation of liability">
            <p>
              To the maximum extent permitted by law, the maintainer of CitationLX is not liable for any indirect,
              incidental, special or consequential damages, or for any loss of data, grades, publications, profits or
              reputation, arising from your use of or inability to use the service, even if advised of the
              possibility of such damages.
            </p>
          </Section>

          <Section title="Governing law">
            <p>
              These terms are governed by the laws of the Republic of Zimbabwe, without regard to conflict-of-law
              rules.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about these terms? Email <a className="underline underline-offset-2" href="mailto:cantrell22@hotmail.com">cantrell22@hotmail.com</a>.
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
