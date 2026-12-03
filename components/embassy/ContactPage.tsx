"use client";

import {
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldAlert,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { SOCIAL_LABELS, SocialIcon, type SocialId } from "@/components/shared/BrandIcons";
import { ContactForm } from "./ContactForm";
import type { EmbassyId } from "./netlifyForm";
import { T, TBase, TbcBase, useLangBase } from "./i18n";

/** Everything that differs between embassies' contact pages. Keys refer to the embassy's own i18n files. */
export type ContactConfig = {
  /** Recorded with each contact-form message so it reaches the right embassy. */
  embassy: EmbassyId;
  /** Embassy home path, e.g. "/" or "/brussels". */
  base: string;
  /** Postal address lines, shown as written locally. */
  addressLines: string[];
  /** Building location [latitude, longitude] for the embedded map. */
  coords: [number, number];
  phone?: { display: string; tel: string };
  /** Shown highlighted, below the number if there is one, while the phone line is unconfirmed. */
  phoneTbcKey?: string;
  emails: { address: string; labelKey?: string; tbcKey?: string }[];
  hoursLabelKey: string;
  hoursKey?: string;
  /** Opening hours as a timetable: a day range per row, with its times, or no times if closed. */
  hours?: { dayKey: string; times?: string[] }[];
  /** Shown instead of times on a closed day. */
  closedKey?: string;
  hoursTbcKey?: string;
  people?: { labelKey: string; nameKey: string; roleKey?: string }[];
  socials: SocialId[];
  noteKey?: string;
  noteTbcKey?: string;
};

const ICON = { size: 22, strokeWidth: 1.8, "aria-hidden": true } as const;

function QuickCard({ Icon, title, children }: { Icon: LucideIcon; title: ReactNode; children: ReactNode }) {
  return (
    <div className="cp-card cp-quick-card">
      <span className="cp-ico">
        <Icon {...ICON} />
      </span>
      <h3>{title}</h3>
      <div className="cp-quick-body">{children}</div>
    </div>
  );
}

/**
 * OpenStreetMap embed centred on the building with a marker. OpenStreetMap sets no advertising or tracking
 * cookies, so the map can load without a consent banner (unlike a Google Maps embed).
 */
function osmEmbedUrl([lat, lon]: [number, number]) {
  const dLat = 0.0022;
  const dLon = 0.0045;
  const bbox = [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map((n) => n.toFixed(5)).join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
}

export function ContactPage({ config: c }: { config: ContactConfig }) {
  const { t } = useLangBase();
  const address = c.addressLines.join(", ");
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
  const primaryEmail = c.emails[0];

  return (
    <>
      <div className="page-hero">
        <div className="in">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href={c.base}>
              <T k="contactPage.home" />
            </a>
            <ChevronRight size={14} aria-hidden="true" className="flip-rtl" />
            <span aria-current="page">
              <T k="nav.contact" />
            </span>
          </nav>
          <h1>
            <TBase k="contact.title" />
          </h1>
          <p className="lead">
            <T k="contactPage.lead" />
          </p>
        </div>
      </div>

      <section className="cp-quick" aria-label="Contact details">
        <div className="wrap cp-quick-grid">
          <QuickCard Icon={MapPin} title={<T k="contactPage.visit" />}>
            <p dir="ltr" className="cp-addr">
              {c.addressLines.map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
            <a className="cp-link" href={directionsUrl} target="_blank" rel="noopener">
              <Navigation size={16} aria-hidden="true" />
              <T k="contactPage.directions" />
            </a>
          </QuickCard>

          <QuickCard Icon={Phone} title={<T k="contactPage.call" />}>
            {c.phone && (
              <a className="cp-big" href={`tel:${c.phone.tel}`} dir="ltr">
                {c.phone.display}
              </a>
            )}
            {c.phoneTbcKey && (
              <p className={c.phone ? "cp-small" : undefined}>
                <TbcBase k={c.phoneTbcKey} />
              </p>
            )}
          </QuickCard>

          <QuickCard Icon={Mail} title={<T k="contactPage.write" />}>
            <a className="cp-email" href={`mailto:${primaryEmail.address}`} dir="ltr">
              {primaryEmail.address}
            </a>
            {primaryEmail.tbcKey && (
              <p className="cp-small">
                <TbcBase k={primaryEmail.tbcKey} />
              </p>
            )}
          </QuickCard>

          <QuickCard Icon={Clock} title={<TBase k={c.hoursLabelKey} />}>
            {c.hoursKey && (
              <p>
                <TBase k={c.hoursKey} />
              </p>
            )}
            {c.hours && (
              <dl className="cp-hours">
                {c.hours.map((row) => (
                  <div key={row.dayKey} className={row.times?.length ? undefined : "closed"}>
                    <dt>
                      <TBase k={row.dayKey} />
                    </dt>
                    <dd>
                      {row.times?.length
                        ? row.times.map((time) => (
                            <span key={time} dir="ltr">
                              {time}
                            </span>
                          ))
                        : c.closedKey && <TBase k={c.closedKey} />}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {c.hoursTbcKey && (
              <p className={c.hoursKey || c.hours ? "cp-small" : undefined}>
                <TbcBase k={c.hoursTbcKey} />
              </p>
            )}
          </QuickCard>
        </div>
      </section>

      <section className="cp-main">
        <div className="wrap cp-main-grid">
          <div className="cp-card cp-form-card">
            <h2>
              <T k="contactPage.form.title" />
            </h2>
            <p className="cp-intro">
              <T k="contactPage.form.intro" />
            </p>
            <ContactForm embassy={c.embassy} />
          </div>

          <aside className="cp-side">
            <div className="cp-card cp-map-card">
              <iframe
                className="cp-map"
                src={osmEmbedUrl(c.coords)}
                title={`${t("contactPage.location")}: ${address}`}
                loading="lazy"
              />
              <div className="cp-map-body">
                <h3>
                  <T k="contactPage.location" />
                </h3>
                <p dir="ltr" className="cp-addr">
                  {address}
                </p>
                <div className="cp-actions">
                  <a className="cp-btn" href={directionsUrl} target="_blank" rel="noopener">
                    <Navigation size={16} aria-hidden="true" />
                    <T k="contactPage.directions" />
                  </a>
                  <a className="cp-btn ghost" href={mapsUrl} target="_blank" rel="noopener">
                    <ExternalLink size={16} aria-hidden="true" />
                    <TBase k="contact.maps" />
                  </a>
                </div>
              </div>
            </div>

            {(c.emails.length > 1 || c.people?.length) && (
              <div className="cp-card">
                <ul className="cp-people">
                  {c.people?.map((p) => (
                    <li key={p.nameKey}>
                      <span className="cp-ico sm">
                        <UserRound size={18} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span>
                        <small>
                          <TBase k={p.labelKey} />
                        </small>
                        <b>
                          <TBase k={p.nameKey} />
                        </b>
                        {p.roleKey && (
                          <span className="cp-role">
                            <TBase k={p.roleKey} />
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                  {c.emails.slice(1).map((e) => (
                    <li key={e.address}>
                      <span className="cp-ico sm">
                        <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span>
                        {e.labelKey && (
                          <small>
                            <TBase k={e.labelKey} />
                          </small>
                        )}
                        <a className="cp-email" href={`mailto:${e.address}`} dir="ltr">
                          {e.address}
                        </a>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="cp-card">
              <h3>
                <TBase k="contact.follow.title" />
              </h3>
              <p className="cp-small">
                <TBase k="contact.follow.body" />
              </p>
              <div className="cp-social">
                {c.socials.map((id) => (
                  <a key={id} href="#" className="tbc" aria-label={SOCIAL_LABELS[id]}>
                    <SocialIcon id={id} />
                    <span>{SOCIAL_LABELS[id]}</span>
                  </a>
                ))}
              </div>
              {c.noteKey && (
                <p className="cp-small cp-honorary">
                  <TBase k={c.noteKey} /> {c.noteTbcKey && <TbcBase k={c.noteTbcKey} />}
                </p>
              )}
            </div>
          </aside>
        </div>

        <div className="wrap">
          <div className="notice warn">
            <ShieldAlert className="notice-ico" size={20} strokeWidth={2} aria-hidden="true" />
            <strong>
              <T k="consular.scam.title" />
            </strong>{" "}
            <T k="consular.scam.body" />
          </div>
        </div>
      </section>
    </>
  );
}
