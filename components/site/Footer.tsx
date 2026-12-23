"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/site/Logo";
import { contact } from "@/lib/site";

export type FooterPage = "home" | "join" | "facilities" | "default";

type FooterProps = {
  page?: FooterPage;
  onHost?: () => void;
};

function FooterLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
}) {
  if (href.startsWith("#")) {
    return (
      <a className="fl" href={href} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link className="fl" href={href}>
      {children}
    </Link>
  );
}

export default function Footer({ page = "default", onHost }: FooterProps) {
  const home = page === "home";
  const join = page === "join";
  const facilities = page === "facilities";

  return (
    <footer style={{ background: "var(--npa-charcoal)", color: "#C9C3B6", padding: "64px clamp(20px, 2.2cqw, 32px) 40px" }}>
      <div style={{ maxWidth: 1216, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "40px 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 340 }}>
          <Logo width={104} height={48} alt="Nebraska Pickleball Association mark" />
          <span style={{ fontSize: 17 }}>Growing the game across the state of Nebraska.</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 72px", fontSize: 17 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <strong style={{ fontWeight: 600, color: "var(--npa-cream)" }}>Players</strong>
            <FooterLink href="/league">The league</FooterLink>
            <FooterLink href="/districts">Districts</FooterLink>
            <FooterLink href="/standings">Standings</FooterLink>
            <FooterLink href="/league">Levels and ratings</FooterLink>
            <FooterLink href={join ? "#cost" : "/join"}>Membership and fees</FooterLink>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <strong style={{ fontWeight: 600, color: "var(--npa-cream)" }}>Facilities</strong>
            <FooterLink href={facilities ? "#facilities" : "/facilities"}>Why host</FooterLink>
            {home ? (
              <FooterLink href="#join" onClick={onHost}>
                Become a partner
              </FooterLink>
            ) : (
              <FooterLink href={facilities ? "#host" : "/facilities"}>Become a partner</FooterLink>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <strong style={{ fontWeight: 600, color: "var(--npa-cream)" }}>Contact</strong>
            <span>{contact.email}</span>
            <span>{contact.phone}</span>
            <FooterLink href={home ? "#foundation" : "/"}>The Foundation</FooterLink>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1216, margin: "48px auto 0", borderTop: "1px solid #474747", paddingTop: 24, fontSize: 15, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 32px" }}>
        <span>© 2026 Nebraska Pickleball Association</span>
        <span style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px" }}>
          <Link className="fl" href="/privacy">
            Privacy
          </Link>
          <Link className="fl" href="/terms">
            Terms
          </Link>
          <span>Nebraska Team Pickleball is the NPA&apos;s statewide team league.</span>
        </span>
      </div>
    </footer>
  );
}
