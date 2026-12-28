"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import Logo from "@/components/site/Logo";
import TournamentMenu from "@/components/site/TournamentMenu";
import { hrefFromLink } from "@/lib/cms";
import { pageFromHref, type ChromeData, type HeaderPage } from "@/lib/chrome";

export type { HeaderPage };

type HeaderProps = {
  page?: HeaderPage;
  overlay?: boolean;
  chrome?: ChromeData | null;
};

const btn: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  minHeight: 44,
  boxSizing: "border-box",
  padding: "0 16px",
  borderRadius: 8,
  fontSize: 16,
  fontWeight: 600,
  textDecoration: "none",
  whiteSpace: "nowrap",
};

const menuCta: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: 48,
  borderRadius: 8,
  textDecoration: "none",
  marginTop: 8,
};

const FALLBACK_LINKS: { label: string; href: string; page?: HeaderPage }[] = [
  { label: "About the NPA", href: "/#about" },
  { label: "Leagues", href: "/league", page: "league" },
  { label: "Tournaments", href: "/tournaments", page: "tournaments" },
  { label: "Districts", href: "/districts", page: "districts" },
  { label: "Rankings", href: "/rankings", page: "rankings" },
  { label: "Membership", href: "/join#membership" },
  { label: "For facilities", href: "/facilities", page: "facilities" },
];

const chevron = (
  <svg className="ch-down" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 7.5l5 5 5-5" />
  </svg>
);

export default function Header({ page = "default", overlay = false, chrome }: HeaderProps) {
  const [menu, setMenu] = useState(false);
  const [tournaments, setTournaments] = useState(false);
  const [wide, setWide] = useState(true);
  const dropdown = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  const links =
    chrome?.navigation?.items
      ?.map((item) => {
        const href = hrefFromLink(item);
        if (!item.label || !href) return null;
        return { key: item._key, label: item.label, href, page: pageFromHref(href) };
      })
      .filter((item): item is { key: string; label: string; href: string; page: HeaderPage | undefined } => item !== null) ??
    FALLBACK_LINKS.map((item) => ({ key: item.label, ...item }));

  const joinLabel = chrome?.navigation?.primaryCta?.link?.label ?? "Join the NPA";
  const partnerLabel = chrome?.navigation?.secondaryCta?.link?.label ?? "Partner with us";
  const joinPath = hrefFromLink(chrome?.navigation?.primaryCta?.link) ?? "/join";
  const partnerPath = hrefFromLink(chrome?.navigation?.secondaryCta?.link) ?? "/facilities";

  useEffect(() => {
    const root = document.querySelector("[data-page]");
    if (!root) return;
    const read = () => setWide(root.clientWidth >= 1200);
    read();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(read);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!tournaments) return;
    const outside = (event: Event) => {
      if (event.target instanceof Node && !dropdown.current?.contains(event.target)) setTournaments(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setTournaments(false);
      toggle.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [tournaments]);

  const menuOpen = menu && !wide;
  const current = (key?: HeaderPage) =>
    key && key === page ? { "aria-current": "page" as const, style: { color: "var(--npa-red)" } } : {};
  const partner = page === "facilities" ? "#host" : partnerPath;
  const joinHref = page === "join" ? "#join" : joinPath;
  const menuProps = {
    groups: chrome?.tournamentGroups ?? null,
    tournaments: chrome?.tournaments ?? [],
    today: chrome?.today ?? "",
    showPoints: chrome?.league?.showTournamentPoints,
  };

  return (
    <header
      style={
        overlay
          ? { position: "sticky", top: 12, zIndex: 20, height: 0, padding: "0 clamp(12px, 2.2cqw, 32px)" }
          : { position: "sticky", top: 12, zIndex: 20, padding: "12px clamp(12px, 2.2cqw, 32px) 0" }
      }
    >
      <div
        style={{
          position: "relative",
          top: overlay ? 12 : undefined,
          maxWidth: 1248,
          margin: "0 auto",
          boxSizing: "border-box",
          background: "#FFFFFF",
          borderRadius: 16,
          boxShadow: overlay
            ? "0 0 0 1px var(--npa-line-soft), 0 4px 12px -4px rgba(43,43,43,.2)"
            : "0 0 0 1px var(--npa-line-soft), 0 4px 12px -4px rgba(43,43,43,.08)",
          padding: "10px 12px 10px 18px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, minHeight: 48 }}>
          <Link
            href={page === "home" ? "#top" : "/"}
            aria-label="Nebraska Pickleball Association, home"
            style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--npa-charcoal)", textDecoration: "none" }}
          >
            <Logo width={52} height={24} />
          </Link>
          <div className="only-wide">
            <nav aria-label="Main" style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 16, fontWeight: 600, whiteSpace: "nowrap" }}>
              {links.map((link) =>
                link.page === "tournaments" ? (
                  <div key={link.key} ref={dropdown} style={{ position: "relative" }}>
                    <button
                      ref={toggle}
                      type="button"
                      className="lk menu-toggle"
                      aria-expanded={tournaments}
                      aria-controls="tournament-menu"
                      onClick={() => setTournaments((open) => !open)}
                      style={page === "tournaments" ? { color: "var(--npa-red)" } : undefined}
                    >
                      {link.label}
                      {chevron}
                    </button>
                    {tournaments ? (
                      <div
                        id="tournament-menu"
                        onClick={(event) => {
                          if ((event.target as Element).closest("a")) setTournaments(false);
                        }}
                        style={{
                          position: "absolute",
                          top: "calc(100% + 18px)",
                          left: -20,
                          width: 400,
                          boxSizing: "border-box",
                          padding: "8px 20px 12px",
                          background: "#fff",
                          borderRadius: 16,
                          boxShadow: "0 0 0 1px var(--npa-line-soft), 0 20px 40px -16px rgba(43,43,43,.35)",
                          whiteSpace: "normal",
                        }}
                      >
                        <TournamentMenu name="tournaments-wide" {...menuProps} />
                        <Link href="/tournaments" style={{ display: "flex", alignItems: "center", minHeight: 44, marginTop: 4 }}>
                          See all tournaments
                        </Link>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <Link key={link.key} className="lk" href={link.href} {...current(link.page)}>
                    {link.label}
                  </Link>
                ),
              )}
            </nav>
            <div style={{ display: "flex", gap: 10 }}>
              <Link className="bs" href={partner} style={btn}>
                {partnerLabel}
              </Link>
              <Link className="bp" href={joinHref} style={btn}>
                {joinLabel}
              </Link>
            </div>
          </div>
          <div className="only-narrow">
            <button
              type="button"
              onClick={() => setMenu((open) => !open)}
              aria-label="Menu"
              aria-expanded={menu}
              aria-controls="site-menu"
              style={{ width: 44, height: 44, border: 0, borderRadius: 8, background: "transparent", display: "grid", placeItems: "center", cursor: "pointer" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2B2B2B" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M3 7h18M3 12h18M3 17h18" />
              </svg>
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav
            id="site-menu"
            aria-label="Main"
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setMenu(false);
            }}
            style={{ display: "flex", flexDirection: "column", padding: "8px 6px 8px 0", fontWeight: 600, fontSize: 18, maxHeight: "calc(100dvh - 120px)", overflowY: "auto" }}
          >
            {links.map((link) => (
              <div key={link.key}>
                <Link className="lk phone-link" href={link.href} {...current(link.page)}>
                  {link.label}
                </Link>
                {link.page === "tournaments" ? (
                  <div style={{ margin: "0 0 8px", paddingLeft: 16, borderLeft: "2px solid var(--npa-line)" }}>
                    <TournamentMenu name="tournaments-phone" {...menuProps} />
                  </div>
                ) : null}
              </div>
            ))}
            <Link className="bs" href={partner} style={menuCta}>
              {partnerLabel}
            </Link>
            <Link className="bp" href={joinHref} style={menuCta}>
              {joinLabel}
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
