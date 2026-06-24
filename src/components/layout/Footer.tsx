import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { Logo } from "../Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "../icons";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink-900 text-ink-200">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
            {SITE.tagline} Bienes raíces con la mirada de un estudio de
            arquitectura.
          </p>
          <div className="mt-5 flex gap-3">
            <SocialLink href={SITE.social.instagram} label="Instagram">
              <InstagramIcon className="size-5" />
            </SocialLink>
            <SocialLink href={SITE.social.facebook} label="Facebook">
              <FacebookIcon className="size-5" />
            </SocialLink>
            <SocialLink href={SITE.social.linkedin} label="LinkedIn">
              <LinkedInIcon className="size-5" />
            </SocialLink>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Navegación
          </h3>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ink-300 transition-colors hover:text-gold-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Operaciones
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/propiedades?operation=VENTA" className="text-ink-300 hover:text-gold-300">
                Propiedades en venta
              </Link>
            </li>
            <li>
              <Link href="/propiedades?operation=ALQUILER" className="text-ink-300 hover:text-gold-300">
                Propiedades en alquiler
              </Link>
            </li>
            <li>
              <Link href="/tasaciones" className="text-ink-300 hover:text-gold-300">
                Tasá tu propiedad
              </Link>
            </li>
            <li>
              <Link href="/nosotros" className="text-ink-300 hover:text-gold-300">
                Sobre PMD
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Contacto
          </h3>
          <ul className="space-y-3 text-sm text-ink-300">
            <li className="flex items-center gap-2.5">
              <PhoneIcon className="size-4 shrink-0 text-gold-400" />
              {SITE.phone}
            </li>
            <li className="flex items-center gap-2.5">
              <MailIcon className="size-4 shrink-0 text-gold-400" />
              {SITE.email}
            </li>
            <li className="flex items-center gap-2.5">
              <MapPinIcon className="size-4 shrink-0 text-gold-400" />
              {SITE.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-5 text-xs text-ink-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name} — Una unidad de{" "}
            {SITE.parent}. Todos los derechos reservados.
          </p>
          <p>Buenos Aires, Argentina</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-lg bg-ink-800 text-ink-300 transition-colors hover:bg-gold-500 hover:text-ink-950"
    >
      {children}
    </a>
  );
}
