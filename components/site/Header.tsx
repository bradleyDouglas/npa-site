"use client";

import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/site/Logo";

export type HeaderPage = "home" | "league" | "join" | "facilities" | "default";

type HeaderProps = {
  page?: HeaderPage;
  overlay?: boolean;
  onHost?: () => void;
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

const menuLink: CSSProperties = { padding: "10px 0" };

const menuCta: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: 48,
  borderRadius: 8,
  textDecoration: "none",
  marginTop: 8,
};

function NavLink({
  href,
  current,
  onClick,
  children,
  style,
}: {
  href: string;
  current?: boolean;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
  style?: CSSProperties;
}) {
  const props = {
    className: "lk",
    href,
    onClick,
    style: current ? { ...style, color: "var(--npa-red)" } : style,
    "aria-current": current ? ("page" as const) : undefined,
  };
  if (href.startsWith("#")) return <a {...props}>{children}</a>;
  return <Link {...props}>{children}</Link>;
}

export default function Header({ page = "default", overlay = false, onHost }: HeaderProps) {
  const [menu, setMenu] = useState(false);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    const root = document.querySelector("[data-page]");
    if (!root) return;
    const read = () => setWide(root.clientWidth >= 1020);
    read();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(read);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const menuOpen = menu && !wide;
  const closeMenu = () => setMenu(false);
  const facilities = page === "facilities";
  const home = page === "home";

  const logo = <Logo width={52} height={24} />;
  const logoStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 12,
    color: "var(--npa-charcoal)",
    textDecoration: "none",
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
          position: overlay ? "relative" : undefined,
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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            minHeight: 48,
          }}
        >
          {home ? (
            <a href="#top" aria-label="Nebraska Pickleball Association, home" style={logoStyle}>
              {logo}
            </a>
          ) : (
            <Link href="/" aria-label="Nebraska Pickleball Association, home" style={logoStyle}>
              {logo}
            </Link>
          )}
          <div className="only-wide">
            <nav
              aria-label="Main"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              {facilities ? (
                <>
                  <NavLink href="/">Home</NavLink>
                  <NavLink href="/league">The league</NavLink>
                  <NavLink href="#facilities" current>
                    For facilities
                  </NavLink>
                  <NavLink href="#calendar">Season calendar</NavLink>
                  <NavLink href="#steps">How it works</NavLink>
                </>
              ) : (
                <>
                  {page === "league" ? (
                    <NavLink href="#league" current>
                      The league
                    </NavLink>
                  ) : (
                    <NavLink href="/league">The league</NavLink>
                  )}
                  <NavLink href="/districts">Districts</NavLink>
                  <NavLink href="/standings">Standings</NavLink>
                  {page === "join" ? (
                    <NavLink href="#cost">Cost</NavLink>
                  ) : (
                    <NavLink href="/join">Cost</NavLink>
                  )}
                  <NavLink href="/facilities">For facilities</NavLink>
                </>
              )}
            </nav>
            <div style={{ display: "flex", gap: 10 }}>
              {facilities ? (
                <>
                  <Link className="bs" href="/" style={btn}>
                    I'm a player
                  </Link>
                  <a className="bp" href="#host" style={btn}>
                    Host the league
                  </a>
                </>
              ) : (
                <>
                  {home ? (
                    <a className="bs" href="#join" onClick={onHost} style={btn}>
                      Host the league
                    </a>
                  ) : (
                    <Link className="bs" href="/facilities" style={btn}>
                      Host the league
                    </Link>
                  )}
                  {page === "join" ? (
                    <a className="bp" href="#join" style={btn}>
                      Join the league
                    </a>
                  ) : (
                    <Link className="bp" href="/join" style={btn}>
                      Join the league
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
          <div className="only-narrow">
            <button
              type="button"
              onClick={() => setMenu((open) => !open)}
              aria-label="Menu"
              aria-expanded={menu}
              aria-controls="site-menu"
              style={{
                width: 44,
                height: 44,
                border: 0,
                borderRadius: 8,
                background: "transparent",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2B2B2B"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 7h18M3 12h18M3 17h18" />
              </svg>
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav
            id="site-menu"
            aria-label="Main"
            onClick={closeMenu}
            style={{
              display: "flex",
              flexDirection: "column",
              padding: "8px 6px 8px 0",
              fontWeight: 600,
              fontSize: 18,
            }}
          >
            {facilities ? (
              <>
                <NavLink href="/" style={menuLink}>
                  Home
                </NavLink>
                <NavLink href="/league" style={menuLink}>
                  The league
                </NavLink>
                <NavLink href="#calendar" style={menuLink}>
                  Season calendar
                </NavLink>
                <NavLink href="#steps" style={menuLink}>
                  How it works
                </NavLink>
                <NavLink href="#faq" style={menuLink}>
                  Questions
                </NavLink>
                <a className="bp" href="#host" style={menuCta}>
                  Host the league
                </a>
              </>
            ) : (
              <>
                <NavLink href="/" style={menuLink}>
                  Home
                </NavLink>
                {page === "league" ? (
                  <NavLink href="#league" style={menuLink}>
                    The league
                  </NavLink>
                ) : (
                  <NavLink href="/league" style={menuLink}>
                    The league
                  </NavLink>
                )}
                <NavLink href="/districts" style={menuLink}>
                  Districts
                </NavLink>
                <NavLink href="/standings" style={menuLink}>
                  Standings
                </NavLink>
                {page === "join" ? (
                  <NavLink href="#cost" style={menuLink}>
                    Cost
                  </NavLink>
                ) : (
                  <NavLink href="/join" style={menuLink}>
                    Cost
                  </NavLink>
                )}
                <NavLink href="/facilities" style={menuLink}>
                  For facilities
                </NavLink>
                {page === "join" ? (
                  <a className="bp" href="#join" style={menuCta}>
                    Join the league
                  </a>
                ) : (
                  <Link className="bp" href="/join" style={menuCta}>
                    Join the league
                  </Link>
                )}
              </>
            )}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
