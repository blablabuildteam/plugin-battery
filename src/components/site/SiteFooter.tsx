import Link from "next/link";
import { SITE } from "@/lib/site";
import { BRANDS } from "@/lib/data/brands";
import { MODELS, MODEL_COUNT } from "@/lib/data/models";
import { USE_CASE_LIST } from "@/lib/data/usecases";
import { urls } from "@/lib/links";

const ucLabel = (eyebrow: string) => eyebrow.split("·").pop()?.trim() ?? eyebrow;

export function SiteFooter() {
  return (
    <footer className="mt-16 md:mt-24 border-t border-[color:var(--line-strong)] bg-ink text-paper grain">
      <div className="shell py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-8">
        <div className="sm:col-span-2 md:col-span-2">
          <div className="display text-3xl md:text-4xl leading-[1] mb-3 md:mb-4">
            {SITE.name}.
          </div>
          <p className="text-paper/70 text-sm max-w-sm">
            Onafhankelijk keuzeplatform voor plug-in thuisbatterijen. Wij testen,
            vergelijken en rangschikken — zodat jij niet 40 tabbladen open hoeft
            te hebben.
          </p>
          <div className="mt-5 md:mt-6 flex gap-2 flex-wrap">
            <span className="text-[11px] tracking-[0.16em] uppercase rounded-full border border-paper/30 px-3 py-1">
              Onafhankelijk
            </span>
            <span className="text-[11px] tracking-[0.16em] uppercase rounded-full border border-paper/30 px-3 py-1">
              {MODEL_COUNT} modellen getest
            </span>
            <span className="text-[11px] tracking-[0.16em] uppercase rounded-full border border-accent text-accent px-3 py-1">
              Onafhankelijk getest
            </span>
          </div>
        </div>

        <FooterCol title="Ranglijsten">
          <FooterLink href={urls.bestList()}>Beste plug-in batterij</FooterLink>
          {USE_CASE_LIST.map((uc) => (
            <FooterLink key={uc.slug} href={`/${uc.slug}`}>
              Beste voor {ucLabel(uc.eyebrow).toLowerCase()}
            </FooterLink>
          ))}
          <FooterLink href={urls.compareHub()}>Vergelijker</FooterLink>
        </FooterCol>

        <FooterCol title="Merken">
          {BRANDS.map((b) => (
            <FooterLink key={b.slug} href={urls.brand(b.slug)}>
              {b.name}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Modellen">
          {MODELS.slice(0, 6).map((m) => (
            <FooterLink key={m.slug} href={urls.product(m.brandSlug, m.slug)}>
              {m.name}
            </FooterLink>
          ))}
          <FooterLink href={urls.allProducts()}>Alle modellen →</FooterLink>
        </FooterCol>
      </div>

      <div className="border-t border-paper/15">
        <div className="shell py-5 md:py-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-xs text-paper/55">
          <div className="flex flex-wrap gap-x-5 gap-y-2 md:gap-6">
            <Link href="/over" className="hover:text-paper">
              Over ons
            </Link>
            <Link href={urls.guide()} className="hover:text-paper">
              Koopgids
            </Link>
            <Link href="/woordenlijst" className="hover:text-paper">
              Woordenlijst
            </Link>
            <Link href={urls.blog()} className="hover:text-paper">
              Blog
            </Link>
            <a href="/llms.txt" className="hover:text-paper">
              llms.txt
            </a>
            <Link href="/redactiecode" className="hover:text-paper">
              Redactiecode
            </Link>
            <Link href="/affiliate-beleid" className="hover:text-paper">
              Affiliate-beleid
            </Link>
            <Link href="/privacy" className="hover:text-paper">
              Privacy
            </Link>
          </div>
          <div>
            © {new Date().getFullYear()} {SITE.name}. Prijzen bijgewerkt per 14
            dagen.
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[11px] tracking-[0.18em] uppercase text-paper/50 mb-4">
        {title}
      </div>
      <ul className="flex flex-col gap-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link href={href} className="text-paper/80 hover:text-accent">
        {children}
      </Link>
    </li>
  );
}
