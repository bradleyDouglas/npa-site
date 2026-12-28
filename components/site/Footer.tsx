import type { ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/site/Logo";
import { SiteLink } from "@/components/cms/SiteLink";
import type { ChromeData } from "@/lib/chrome";
import { contact } from "@/lib/site";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <strong style={{ fontWeight: 600, color: "var(--npa-cream)" }}>{title}</strong>
      {children}
    </div>
  );
}

export default function Footer({ chrome }: { chrome?: ChromeData | null }) {
  const blurb = chrome?.footer?.blurb ?? "Growing the game across the state of Nebraska.";
  const columns = chrome?.footer?.columns;
  const legalLinks = chrome?.footer?.legalLinks;
  const leagueNote = chrome?.footer?.leagueNote ?? "Nebraska Team Pickleball is a league run by the NPA.";
  const email = chrome?.settings?.email ?? contact.email;
  const phone = chrome?.settings?.phone ?? contact.phone;

  return (
    <footer style={{ background: "var(--npa-charcoal)", color: "#C9C3B6", padding: "64px clamp(20px, 2.2cqw, 32px) 40px" }}>
      <div style={{ maxWidth: 1216, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "40px 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 340 }}>
          <Logo width={104} height={48} alt="Nebraska Pickleball Association mark" />
          <span style={{ fontSize: 17 }}>{blurb}</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 72px", fontSize: 17 }}>
          {columns?.length ? (
            columns.map((column) => (
              <Column key={column._key} title={column.title ?? ""}>
                {(column.links ?? []).map((link) => (
                  <SiteLink key={link._key} className="fl" link={link} />
                ))}
                {column.title === "Contact" ? <span>{phone}</span> : null}
              </Column>
            ))
          ) : (
            <>
              <Column title="Play">
                <Link className="fl" href="/league">Nebraska Team Pickleball</Link>
                <Link className="fl" href="/tournaments">Tournaments</Link>
                <Link className="fl" href="/districts">Districts</Link>
                <Link className="fl" href="/standings">Team standings</Link>
                <Link className="fl" href="/rankings">Player rankings</Link>
              </Column>
              <Column title="The NPA">
                <Link className="fl" href="/#about">About the NPA</Link>
                <Link className="fl" href="/join#membership">Membership</Link>
                <Link className="fl" href="/league#ratings">Ratings</Link>
                <Link className="fl" href="/facilities">For facilities</Link>
              </Column>
              <Column title="Contact">
                <a className="fl" href={`mailto:${email}`} style={{ overflowWrap: "anywhere" }}>{email}</a>
                <span>{phone}</span>
              </Column>
            </>
          )}
        </div>
      </div>
      <div style={{ maxWidth: 1216, margin: "48px auto 0", borderTop: "1px solid #474747", paddingTop: 24, fontSize: 15, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 32px" }}>
        <span>© 2026 Nebraska Pickleball Association</span>
        <span style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px" }}>
          {legalLinks?.length ? (
            legalLinks.map((link) => <SiteLink key={link._key} className="fl" link={link} />)
          ) : (
            <>
              <Link className="fl" href="/privacy">Privacy</Link>
              <Link className="fl" href="/terms">Terms</Link>
            </>
          )}
          <span>{leagueNote}</span>
        </span>
      </div>
    </footer>
  );
}
