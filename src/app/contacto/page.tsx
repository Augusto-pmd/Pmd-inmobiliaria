import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
  InstagramIcon,
  FacebookIcon,
  LinkedInIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contactá a PMD Inmobiliaria. Teléfono, email, WhatsApp y redes. Te asesoramos en compra, venta y alquiler de propiedades.",
};

const whatsappLink = `https://wa.me/${SITE.whatsapp}`;

export default function ContactoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Estamos para ayudarte"
        title="Contacto"
        subtitle="Escribinos y un asesor de PMD se pondrá en contacto con vos. Estamos para acompañarte en cada decisión."
      />

      <section className="container-site py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Datos de contacto */}
          <div>
            <h2 className="font-display text-2xl font-bold text-ink-900">
              Datos de contacto
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Podés comunicarte por el medio que prefieras. Respondemos de lunes
              a viernes de 9 a 18 hs.
            </p>

            <ul className="mt-8 space-y-5">
              <ContactItem
                icon={<PhoneIcon className="size-5" />}
                label="Teléfono"
                value={SITE.phone}
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              />
              <ContactItem
                icon={<MailIcon className="size-5" />}
                label="Email"
                value={SITE.email}
                href={`mailto:${SITE.email}`}
              />
              <ContactItem
                icon={<WhatsAppIcon className="size-5" />}
                label="WhatsApp"
                value="Escribinos por WhatsApp"
                href={whatsappLink}
                external
              />
              <ContactItem
                icon={<MapPinIcon className="size-5" />}
                label="Dirección"
                value={SITE.address}
              />
            </ul>

            {/* Redes sociales */}
            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-500">
                Seguinos
              </p>
              <div className="flex gap-3">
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

            {/* Mapa OSM de Buenos Aires */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-ink-100 shadow-card">
              <iframe
                title="Mapa de ubicación en Buenos Aires"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-58.53%2C-34.70%2C-58.33%2C-34.53&layer=mapnik"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Formulario */}
          <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-2xl font-bold text-ink-900">
              Envianos tu consulta
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Completá el formulario y te respondemos a la brevedad.
            </p>
            <ContactForm className="mt-7" />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex items-start gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-medium text-ink-900">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <li>
        <a
          href={href}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="block rounded-xl transition-colors hover:bg-ink-50"
        >
          {content}
        </a>
      </li>
    );
  }

  return <li>{content}</li>;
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
      className="flex size-11 items-center justify-center rounded-xl border border-ink-200 text-ink-600 transition-colors hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700"
    >
      {children}
    </a>
  );
}
