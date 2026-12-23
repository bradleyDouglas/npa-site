'use client';

import { Component, Fragment } from 'react';
import Link from 'next/link';
import FormExtras from '@/components/FormExtras';
import { sendForm } from '@/lib/forms';
import { contact } from '@/lib/site';
import Logo from '@/components/site/Logo';

const WEEKS = [['Mar', 8], ['Mar', 15], ['Mar', 22], ['Mar', 29], ['Apr', 5], ['Apr', 12], ['Apr', 19], ['Apr', 26]];
export default class FacilitiesView extends Component {
  state = { matches: 4, rate: 20, menu: false, sent: false, w: 1440 };
  rootRef = (el) => { this.el = el; };
  componentDidMount() {
    if (!this.el) return;
    const read = () => { const w = this.el && this.el.clientWidth; if (w && w !== this.state.w) this.setState({ w }); };
    read();
    if (typeof ResizeObserver !== 'undefined') { this.ro = new ResizeObserver(read); this.ro.observe(this.el); }
  }
  componentWillUnmount() { if (this.ro) this.ro.disconnect(); }
  renderVals() {
    const s = this.state, wide = s.w >= 1020, m = s.matches;
    const hours = m * 8 * 3;
    return {
      rootRef: this.rootRef, menu: s.menu, menuOpen: s.menu && !wide,
      toggleMenu: () => this.setState({ menu: !s.menu }), closeMenu: () => this.setState({ menu: false }),
      matches: m, rate: s.rate, rateText: '$' + s.rate,
      setMatches: (e) => this.setState({ matches: Number(e.target.value) }), setRate: (e) => this.setState({ rate: Number(e.target.value) }),
      fewer: () => this.setState({ matches: Math.max(1, m - 1) }), more: () => this.setState({ matches: Math.min(8, m + 1) }),
      total: '$' + (hours * s.rate).toLocaleString('en-US'), hours: String(hours), visits: (m * 8 * 16).toLocaleString('en-US'),
      perWeek: m === 1 ? '1 match each week' : m + ' matches each week',
      weeks: WEEKS.map((x) => ({ month: x[0], day: x[1], blocks: Array.from({ length: 8 }, (_, i) => (i >= 8 - m ? { bg: '#B3122E', line: '#B3122E' } : { bg: '#FFFFFF', line: '#E3DCCE' })) })),
      sent: s.sent, notSent: !s.sent, submit: (e) => sendForm(this, e, { form: 'facility' }, { sent: true }), reset: () => this.setState({ sent: false })
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div ref={v.rootRef} style={{ containerType: "inline-size", position: "relative", background: "#FFFFFF", color: "var(--npa-charcoal)", fontFamily: "var(--font-body)", fontSize: "18px", lineHeight: "1.55", WebkitFontSmoothing: "antialiased" }}>
        {/* NAV */}
        <header style={{ position: "sticky", top: "12px", zIndex: "20", height: "0", padding: "0 clamp(12px, 2.2cqw, 32px)" }}>
          <div style={{ position: "relative", top: "12px", maxWidth: "1248px", margin: "0 auto", boxSizing: "border-box", background: "#FFFFFF", borderRadius: "16px", boxShadow: "0 0 0 1px var(--npa-line-soft), 0 4px 12px -4px rgba(43,43,43,.2)", padding: "10px 12px 10px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "48px" }}>
              <Link href="/" aria-label="Nebraska Pickleball Association, home" style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--npa-charcoal)", textDecoration: "none" }}>
                <Logo width={52} height={24} />
                <span style={{ display: "flex", flexDirection: "column", fontFamily: "var(--font-heading)", textTransform: "uppercase", lineHeight: "1" }}>
                  <span style={{ fontWeight: "700", fontSize: "20px", letterSpacing: ".01em", whiteSpace: "nowrap" }}>Nebraska Pickleball</span>
                  <span style={{ fontSize: "13px", letterSpacing: ".12em", marginTop: "2px" }}>Association</span>
                </span>
              </Link>
              <div className="only-wide">
                <nav aria-label="Main" style={{ display: "flex", alignItems: "center", gap: "28px", fontSize: "16px", fontWeight: "600" }}>
                  <Link className="lk" href="/">Home</Link>
                  <Link className="lk" href="/league">The league</Link>
                  <a className="lk" href="#facilities" aria-current="page" style={{ color: "var(--npa-red)" }}>For facilities</a>
                  <a className="lk" href="#calendar">Season calendar</a>
                  <a className="lk" href="#steps">How it works</a>
                </nav>
                <div style={{ display: "flex", gap: "10px" }}>
                  <Link className="bs" href="/" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", boxSizing: "border-box", padding: "0 16px", borderRadius: "8px", fontSize: "16px", fontWeight: "600", textDecoration: "none", whiteSpace: "nowrap" }}>I'm a player</Link>
                  <a className="bp" href="#host" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", boxSizing: "border-box", padding: "0 16px", borderRadius: "8px", fontSize: "16px", fontWeight: "600", textDecoration: "none", whiteSpace: "nowrap" }}>Host the league</a>
                </div>
              </div>
              <div className="only-narrow">
                <button type="button" onClick={v.toggleMenu} aria-label="Menu" aria-expanded={v.menu} style={{ width: "44px", height: "44px", border: "0", borderRadius: "8px", background: "transparent", display: "grid", placeItems: "center", cursor: "pointer" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2B2B2B" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M3 7h18M3 12h18M3 17h18" />
                  </svg>
                </button>
              </div>
            </div>
            {v.menuOpen ? (<>
              <nav aria-label="Main" onClick={v.closeMenu} style={{ display: "flex", flexDirection: "column", padding: "8px 6px 8px 0", fontWeight: "600", fontSize: "18px" }}>
                <Link className="lk" href="/" style={{ padding: "10px 0" }}>Home</Link>
                <Link className="lk" href="/league" style={{ padding: "10px 0" }}>The league</Link>
                <a className="lk" href="#calendar" style={{ padding: "10px 0" }}>Season calendar</a>
                <a className="lk" href="#steps" style={{ padding: "10px 0" }}>How it works</a>
                <a className="lk" href="#faq" style={{ padding: "10px 0" }}>Questions</a>
                <a className="bp" href="#host" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "48px", borderRadius: "8px", textDecoration: "none", marginTop: "8px" }}>Host the league</a>
              </nav>
            </>) : null}
          </div>
        </header>
        <main id="content">
          {/* HERO */}
          <section id="facilities" style={{ position: "relative", overflow: "hidden", background: "var(--npa-charcoal)", color: "var(--npa-cream)", padding: "clamp(136px, 12.4cqw, 178px) clamp(20px, 2.2cqw, 32px) clamp(64px, 7.2cqw, 104px)" }}>
            <svg aria-hidden="true" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }} fill="none" stroke="#383838" strokeWidth="2">
              <path d="M48 -10H1392V760H48Z" />
            </svg>
            <div style={{ position: "relative", maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(44px, 6cqw, 88px)", alignItems: "center" }}>
              <div>
                <h1 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(50px, 6.6cqw, 96px)", lineHeight: ".94", letterSpacing: "-.01em", textTransform: "uppercase", textWrap: "balance" }}>Host the NPA league at your courts</h1>
                <p style={{ margin: "24px 0 0", fontSize: "21px", lineHeight: "1.5", color: "#D5CFC2", maxWidth: "540px", textWrap: "pretty" }}>Give us two courts and a 90-minute window. We bring organized team matches to your facility every week from March 8 to May 2, and the court fees go to you.</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}>
                  <a className="bp" href="#host" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", boxSizing: "border-box", padding: "0 22px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none" }}>Host the league</a>
                  <a className="bs" href="#steps" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", boxSizing: "border-box", padding: "0 22px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none" }}>See how it works</a>
                </div>
                <p style={{ margin: "28px 0 0", fontSize: "17px", color: "#C9C3B6" }}>
                  {"Host club: "}
                  <strong style={{ fontWeight: "600", color: "var(--npa-cream)" }}>Midwest Pickleball Club</strong>, Papillion</p>
              </div>
              <div style={{ background: "#3A3A3A", borderRadius: "28px", padding: "8px", boxShadow: "0 0 0 1px #4B4B4B" }}>
                <div style={{ background: "#fff", color: "var(--npa-charcoal)", borderRadius: "21px", padding: "clamp(20px, 2.4cqw, 32px)", display: "flex", flexDirection: "column", gap: "22px" }}>
                  <h2 style={{ margin: "0", fontSize: "21px", fontWeight: "600", lineHeight: "1.3", color: "var(--npa-ink)" }}>What a season could mean for you</h2>
                  <label style={{ display: "flex", flexDirection: "column", gap: "4px", fontWeight: "600" }}>
                    <span style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
                      <span>Matches you host each week</span>
                      <span>
                        {v.matches}
                      </span>
                    </span>
                    <input type="range" min="1" max="8" step="1" value={v.matches} onChange={v.setMatches} />
                  </label>
                  <label style={{ display: "flex", flexDirection: "column", gap: "4px", fontWeight: "600" }}>
                    <span style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
                      <span>Your fee per court, per hour</span>
                      <span>
                        {v.rateText}
                      </span>
                    </span>
                    <input type="range" min="5" max="60" step="1" value={v.rate} onChange={v.setRate} />
                  </label>
                  <div aria-live="polite" style={{ background: "var(--npa-cream)", borderRadius: "14px", padding: "22px" }}>
                    <span style={{ display: "block", fontWeight: "600", color: "var(--npa-muted)" }}>Court fees over 8 weeks</span>
                    <span style={{ display: "block", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "84px", lineHeight: "1", color: "var(--npa-red)" }}>{v.total}</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
                    <div style={{ borderTop: "1px solid var(--npa-line)", paddingTop: "14px" }}>
                      <strong style={{ display: "block", fontFamily: "var(--font-heading)", fontSize: "36px", lineHeight: "1" }}>{v.hours}</strong>
                      <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>court hours booked</span>
                    </div>
                    <div style={{ borderTop: "1px solid var(--npa-line)", paddingTop: "14px" }}>
                      <strong style={{ display: "block", fontFamily: "var(--font-heading)", fontSize: "36px", lineHeight: "1" }}>{v.visits}</strong>
                      <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>player visits, at most</span>
                    </div>
                  </div>
                  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#6B665D" }}>An estimate from your numbers. Each match uses 2 courts for 90 minutes and brings up to 16 players.</p>
                </div>
              </div>
            </div>
          </section>
          {/* CALENDAR */}
          <section id="calendar" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ maxWidth: "720px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Eight weeks you can plan around</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>The schedule is set before the season starts. Add or drop matches to see how your weeks would fill.</p>
              </div>
              <div style={{ marginTop: "44px", borderRadius: "20px", background: "var(--npa-pale)", boxShadow: "0 0 0 1px var(--npa-line-soft)", padding: "clamp(16px, 2.6cqw, 36px)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px 24px" }}>
                  <span style={{ fontWeight: "600" }}>{v.perWeek}</span>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button type="button" className="bs" onClick={v.fewer} aria-label="One fewer match each week" style={{ width: "44px", height: "44px", border: "0", borderRadius: "8px", cursor: "pointer", display: "grid", placeItems: "center" }}>
                      <svg width="20" height="20" viewBox="0 0 20 20" stroke="#2B2B2B" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d="M4 10h12" />
                      </svg>
                    </button>
                    <button type="button" className="bs" onClick={v.more} aria-label="One more match each week" style={{ width: "44px", height: "44px", border: "0", borderRadius: "8px", cursor: "pointer", display: "grid", placeItems: "center" }}>
                      <svg width="20" height="20" viewBox="0 0 20 20" stroke="#2B2B2B" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d="M4 10h12M10 4v12" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(8, minmax(0, 1fr))", gap: "clamp(5px, 1cqw, 14px)", marginTop: "24px" }}>
                  {v.weeks.map((wk, i) => (<Fragment key={i}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      <div style={{ height: "236px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "5px", borderBottom: "2px solid var(--npa-charcoal)", paddingBottom: "5px" }} aria-hidden="true">
                        {wk.blocks.map((b, i) => (<Fragment key={i}>
                          <span style={{ height: "24px", boxSizing: "border-box", borderRadius: "5px", background: b.bg, border: `1px solid ${b.line}` }}>
                          </span>
                        </Fragment>))}
                      </div>
                      <span style={{ textAlign: "center", lineHeight: "1.2" }}>
                        <span style={{ display: "block", fontSize: "15px", color: "#6B665D" }}>{wk.month}</span>
                        <strong style={{ fontWeight: "600", fontSize: "20px" }}>{wk.day}</strong>
                      </span>
                    </div>
                  </Fragment>))}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "24px 40px", marginTop: "32px" }}>
                <div>
                  <strong style={{ fontWeight: "600", color: "var(--npa-ink)" }}>Weeks begin on Mondays</strong>
                  <p style={{ margin: "4px 0 0", color: "var(--npa-muted)", fontSize: "17px" }}>Your District Coordinator sets the actual nights and times with you.</p>
                </div>
                <div>
                  <strong style={{ fontWeight: "600", color: "var(--npa-ink)" }}>Sectionals: May 8</strong>
                  <p style={{ margin: "4px 0 0", color: "var(--npa-muted)", fontSize: "17px" }}>One event in each of the four sections.</p>
                </div>
                <div>
                  <strong style={{ fontWeight: "600", color: "var(--npa-ink)" }}>State Championship: May 29</strong>
                  <p style={{ margin: "4px 0 0", color: "var(--npa-muted)", fontSize: "17px" }}>The best teams from all four sections.</p>
                </div>
              </div>
            </div>
          </section>
          {/* WHO DOES WHAT */}
          <section id="split" style={{ padding: "0 clamp(20px, 2.2cqw, 32px) clamp(72px, 7.2cqw, 104px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>You keep the courts. We run the league.</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", marginTop: "44px" }}>
                <div style={{ flex: "1 1 320px", boxSizing: "border-box", borderRadius: "20px", boxShadow: "0 0 0 1px var(--npa-line), 0 1px 3px rgba(43,43,43,.05)", padding: "clamp(24px, 2.6cqw, 36px)" }}>
                  <h3 style={{ margin: "0 0 14px", fontSize: "22px", fontWeight: "600", color: "var(--npa-ink)" }}>Your part</h3>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
                    <li style={{ borderTop: "1px solid var(--npa-line-soft)", padding: "14px 0" }}>Two courts for each match</li>
                    <li style={{ borderTop: "1px solid var(--npa-line-soft)", padding: "14px 0" }}>A 90-minute window</li>
                    <li style={{ borderTop: "1px solid var(--npa-line-soft)", padding: "14px 0 0" }}>Your own court fees</li>
                  </ul>
                </div>
                <div style={{ flex: "2 1 480px", boxSizing: "border-box", minWidth: "0", borderRadius: "20px", background: "var(--npa-charcoal)", color: "var(--npa-cream)", padding: "clamp(24px, 2.6cqw, 36px)" }}>
                  <h3 style={{ margin: "0 0 14px", fontSize: "22px", fontWeight: "600" }}>Our part</h3>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "0 36px" }}>
                    <li style={{ borderTop: "1px solid #4B4B4B", padding: "14px 0" }}>Team registration</li>
                    <li style={{ borderTop: "1px solid #4B4B4B", padding: "14px 0" }}>Match scheduling</li>
                    <li style={{ borderTop: "1px solid #4B4B4B", padding: "14px 0" }}>Rules</li>
                    <li style={{ borderTop: "1px solid #4B4B4B", padding: "14px 0" }}>Score entry in the NPA app</li>
                    <li style={{ borderTop: "1px solid #4B4B4B", padding: "14px 0" }}>Standings</li>
                    <li style={{ borderTop: "1px solid #4B4B4B", padding: "14px 0" }}>Player ratings and rankings</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
          {/* EXPOSURE */}
          <section id="found" style={{ background: "var(--npa-cream)", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Put your club on the map</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Partner facilities are listed on our Find a Facility page and district map, where players across Nebraska look for a place to play.</p>
                <div style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div style={{ borderTop: "1px solid #D5CBB6", paddingTop: "18px" }}>
                    <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>New faces</h3>
                    <p style={{ margin: "4px 0 0", color: "var(--npa-muted)" }}>Visiting teams come from across your district, many of them for the first time.</p>
                  </div>
                  <div style={{ borderTop: "1px solid #D5CBB6", paddingTop: "18px" }}>
                    <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>Repeat visits</h3>
                    <p style={{ margin: "4px 0 0", color: "var(--npa-muted)" }}>Teams that play and practice every week also use your pro shop, food and drink, lessons and memberships.</p>
                  </div>
                  <div style={{ borderTop: "1px solid #D5CBB6", paddingTop: "18px" }}>
                    <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>A team for your regulars</h3>
                    <p style={{ margin: "4px 0 0", color: "var(--npa-muted)" }}>Men's and women's divisions start at the 3.0 level.</p>
                  </div>
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: "24px", boxShadow: "0 0 0 1px #DDD5C4, 0 24px 48px -24px rgba(43,43,43,.25)", padding: "clamp(18px, 2.2cqw, 28px)", display: "flex", flexDirection: "column", gap: "18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline" }}>
                  <strong style={{ fontWeight: "600", fontSize: "20px", color: "var(--npa-ink)" }}>Find a facility</strong>
                  <span style={{ fontSize: "15px", color: "#6B665D" }}>Preview</span>
                </div>
                <svg viewBox="22 118 902 433" role="img" aria-label="Nebraska district map with a pin on Papillion" style={{ width: "100%", height: "auto", display: "block" }}>
                  <g data-map="1">
                    <path d="M743.7 261.3L744.4 265.1L744.0 307.4L754.4 308.1L755.6 309.8L755.3 345.8L756.2 362.3L756.5 370.7L755.8 372.6L755.1 403.1L786.7 402.5L796.5 403.9L799.0 402.5L800.2 403.6L800.7 406.8L802.1 406.9L803.5 406.5L807.7 401.1L810.9 401.8L812.3 400.4L814.9 399.6L814.0 383.1L805.3 382.3L804.1 380.6L804.1 376.4L805.3 374.7L810.9 374.5L847.8 374.7L849.9 376.6L855.5 375.7L856.5 371.2L855.8 367.5L853.4 366.0L853.4 350.0L847.8 339.1L839.0 339.1L836.5 334.4L837.2 313.1L839.0 311.2L840.0 301.3L835.8 297.5L833.4 293.2L833.7 277.5L826.0 271.3L819.0 267.3L816.2 270.6L792.7 270.6L791.4 268.9L791.1 262.3L789.8 260.6L763.9 259.6L745.3 260.1Z" fill="#B3122E" stroke="#fff" strokeWidth="1.6" />
                    <path d="M804.1 376.4L804.1 380.6L805.3 382.3L814.0 383.1L814.9 399.6L816.9 400.6L819.7 405.8L826.0 409.5L829.2 409.0L832.7 406.2L834.3 402.7L836.2 401.1L841.4 400.6L845.0 397.8L851.6 401.5L860.4 400.1L861.8 388.1L855.5 385.3L855.5 375.7L849.9 376.6L847.8 374.7L810.9 374.5L805.3 374.7Z" fill="#C4465C" stroke="#fff" strokeWidth="1.6" />
                    <path d="M612.8 152.4L613.1 158.7L614.2 160.6L613.1 163.5L613.1 197.2L611.0 201.5L613.1 206.3L613.3 210.1L614.9 212.1L613.8 216.4L613.8 260.7L614.5 342.4L615.3 344.0L633.3 344.1L641.0 339.4L659.6 338.0L661.6 334.9L661.6 310.3L663.1 307.7L744.0 307.4L744.4 265.1L743.7 261.3L745.3 260.1L763.9 259.6L764.1 240.8L763.5 236.0L762.5 234.8L756.9 232.9L752.6 232.9L749.1 235.8L745.6 236.2L744.4 234.6L744.4 202.9L743.3 200.1L744.4 193.8L744.7 175.5L744.0 171.7L658.2 167.4L638.2 167.4L627.0 157.7Z" fill="#960F27" stroke="#fff" strokeWidth="1.6" />
                    <path d="M744.0 171.7L744.7 175.5L744.4 193.8L743.3 200.1L744.4 202.9L744.4 234.6L745.6 236.2L749.1 235.8L752.6 232.9L756.9 232.9L762.5 234.8L763.5 236.0L764.1 240.8L763.9 259.6L789.8 260.6L791.1 262.3L791.4 268.9L792.7 270.6L816.2 270.6L819.0 267.3L818.6 263.7L815.8 256.1L813.7 253.2L813.7 239.3L812.3 236.0L810.6 234.6L809.5 230.7L805.6 226.9L805.6 214.5L808.1 210.6L807.0 206.8L781.1 205.3L780.7 199.6L777.9 199.1L777.9 194.8L774.8 190.0L774.8 185.2L773.4 181.3L764.9 176.0L757.9 173.1Z" fill="#BB2C45" stroke="#fff" strokeWidth="1.6" />
                    <path d="M800.2 403.6L799.0 402.5L796.5 403.9L786.7 402.5L755.1 403.1L754.9 414.4L758.8 419.0L759.1 421.3L758.8 424.6L754.9 430.1L755.5 434.5L800.0 435.0L800.7 406.8Z" fill="#1F5FA6" stroke="#fff" strokeWidth="1.6" />
                    <path d="M709.0 403.8L708.6 417.1L706.8 419.9L708.6 423.6L709.1 450.2L753.3 450.0L755.1 450.9L756.7 452.3L754.9 458.3L754.9 471.7L756.9 473.7L800.1 474.0L800.0 435.0L755.5 434.5L754.9 430.1L758.8 424.6L759.1 421.3L758.8 419.0L754.9 414.4L755.1 403.1Z" fill="#5082BA" stroke="#fff" strokeWidth="1.6" />
                    <path d="M708.2 357.1L706.3 356.6L685.1 364.0L663.1 384.6L655.8 394.0L642.4 400.6L617.5 425.0L615.8 427.3L615.6 449.5L661.4 450.7L662.3 452.8L662.6 496.6L707.7 496.3L708.6 494.7L709.1 450.2L708.6 423.6L706.8 419.9L708.6 417.1L709.0 403.8Z" fill="#1A508B" stroke="#fff" strokeWidth="1.6" />
                    <path d="M662.6 496.6L662.6 541.9L823.7 541.9L824.1 519.5L823.4 515.3L817.2 512.3L812.7 512.3L804.9 506.9L802.5 506.4L801.3 504.3L800.1 474.0L756.9 473.7L754.9 471.7L754.9 458.3L756.7 452.3L755.1 450.9L753.3 450.0L709.1 450.2L708.6 494.7L707.7 496.3Z" fill="#3871B0" stroke="#fff" strokeWidth="1.6" />
                    <path d="M800.7 406.8L800.0 435.0L800.1 474.0L801.3 504.3L802.5 506.4L804.9 506.9L812.7 512.3L817.2 512.3L823.4 515.3L824.1 519.5L823.7 541.9L916.2 541.9L910.6 533.7L902.9 532.7L902.9 521.7L895.8 511.2L892.3 509.4L892.3 505.2L885.0 497.9L882.5 491.9L878.6 491.0L878.6 477.7L880.7 474.4L879.0 472.6L872.7 472.6L872.3 463.4L868.5 456.5L861.1 454.1L861.1 439.8L865.0 426.4L864.3 413.9L860.4 410.7L860.4 400.1L851.6 401.5L845.0 397.8L841.4 400.6L836.2 401.1L834.3 402.7L832.7 406.2L829.2 409.0L826.0 409.5L819.7 405.8L816.9 400.6L814.9 399.6L812.3 400.4L810.9 401.8L807.7 401.1L803.5 406.5L802.1 406.9Z" fill="#6792C2" stroke="#fff" strokeWidth="1.6" />
                    <path d="M614.7 346.2L614.4 355.7L615.4 358.0L615.9 371.2L617.5 373.8L633.7 373.8L640.0 369.6L672.6 367.7L674.2 365.6L674.6 357.5L675.8 355.9L684.4 356.8L685.1 364.0L706.3 356.6L708.2 357.1L709.0 403.8L755.1 403.1L755.8 372.6L756.5 370.7L756.2 362.3L755.3 345.8L755.6 309.8L754.4 308.1L744.0 307.4L663.1 307.7L661.6 310.3L661.6 334.9L659.6 338.0L641.0 339.4L633.3 344.1L615.3 344.0Z" fill="#D9A21B" stroke="#fff" strokeWidth="1.6" />
                    <path d="M572.2 449.2L574.0 450.2L615.6 449.5L615.8 427.3L617.5 425.0L642.4 400.6L655.8 394.0L663.1 384.6L685.1 364.0L684.4 356.8L675.8 355.9L674.6 357.5L674.2 365.6L672.6 367.7L640.0 369.6L633.7 373.8L617.5 373.8L615.9 371.2L615.4 358.0L614.4 355.7L569.8 355.9L568.6 357.5L568.3 402.6L570.3 404.1L573.1 410.9L570.7 416.7L570.7 438.4Z" fill="#E1B64D" stroke="#fff" strokeWidth="1.6" />
                    <path d="M570.8 450.9L570.3 541.9L662.6 541.9L662.6 496.6L662.3 452.8L661.4 450.7L615.6 449.5L574.0 450.2L572.2 449.2Z" fill="#B68817" stroke="#fff" strokeWidth="1.6" />
                    <path d="M570.3 404.1L568.3 402.6L567.0 403.6L500.6 403.6L499.1 404.6L499.3 452.9L478.5 452.1L477.1 453.7L477.1 493.3L477.0 496.5L478.4 498.3L478.7 541.9L570.3 541.9L570.8 450.9L572.2 449.2L570.7 438.4L570.7 416.7L573.1 410.9Z" fill="#DDAC34" stroke="#fff" strokeWidth="1.6" />
                    <path d="M418.0 403.8L418.2 449.2L419.9 450.2L441.3 450.2L442.6 451.8L442.6 483.2L440.6 485.3L431.7 485.7L431.0 495.1L432.2 496.7L477.0 496.5L477.1 493.3L477.1 453.7L478.5 452.1L499.3 452.9L499.1 404.6L497.8 403.6Z" fill="#E5C064" stroke="#fff" strokeWidth="1.6" />
                    <path d="M413.1 261.6L413.8 307.0L415.2 310.3L415.2 354.2L416.6 357.5L416.6 401.8L418.0 403.8L497.8 403.6L499.1 404.6L500.6 403.6L567.0 403.6L568.3 402.6L568.6 357.5L569.8 355.9L614.4 355.7L614.7 346.2L615.3 344.0L614.5 342.4L613.8 260.7Z" fill="#CA9719" stroke="#fff" strokeWidth="1.6" />
                    <path d="M413.1 261.6L295.5 260.8L295.5 306.5L294.3 308.1L240.2 307.9L238.7 309.0L238.6 354.2L237.4 355.9L232.8 355.9L231.6 357.5L231.8 377.8L231.1 379.7L230.4 382.0L229.9 383.9L231.6 386.7L231.6 408.3L232.8 408.3L231.4 496.7L302.7 496.7L303.9 495.1L303.9 451.8L305.1 450.2L412.5 450.2L418.2 449.2L418.0 403.8L416.6 401.8L416.6 357.5L415.2 354.2L415.2 310.3L413.8 307.0Z" fill="#2F7D55" stroke="#fff" strokeWidth="1.6" />
                    <path d="M478.4 498.3L477.0 496.5L432.2 496.7L431.0 495.1L431.7 485.7L440.6 485.3L442.6 483.2L442.6 451.8L441.3 450.2L419.9 450.2L418.2 449.2L412.5 450.2L305.1 450.2L303.9 451.8L303.9 495.1L302.7 496.7L231.4 496.7L231.4 541.9L478.7 541.9Z" fill="#5D9A7A" stroke="#fff" strokeWidth="1.6" />
                    <path d="M228.8 135.0L230.2 208.7L229.2 212.5L231.6 215.9L232.8 219.3L232.8 222.6L233.5 228.4L233.0 257.5L234.2 259.2L285.5 259.9L295.5 260.8L413.1 261.6L613.8 260.7L613.8 216.4L614.9 212.1L613.3 210.1L613.1 206.3L611.0 201.5L613.1 197.2L613.1 163.5L614.2 160.6L613.1 158.7L612.8 152.4L596.5 142.7L592.6 135.0Z" fill="#276947" stroke="#fff" strokeWidth="1.6" />
                    <path d="M238.7 309.0L231.4 308.1L230.2 306.5L230.2 273.2L229.0 271.5L28.2 272.5L28.2 356.4L95.6 355.9L98.4 350.2L171.1 349.8L173.2 351.9L174.8 356.1L174.8 378.3L177.5 382.3L182.7 379.4L214.9 379.4L219.1 384.2L221.9 383.7L226.2 385.1L229.9 383.9L230.4 382.0L231.1 379.7L231.8 377.8L231.6 357.5L232.8 355.9L237.4 355.9L238.6 354.2Z" fill="#468B68" stroke="#fff" strokeWidth="1.6" />
                    <path d="M231.6 386.7L229.9 383.9L226.2 385.1L221.9 383.7L219.1 384.2L214.9 379.4L182.7 379.4L177.5 382.3L174.8 378.3L174.8 356.1L173.2 351.9L171.1 349.8L98.4 350.2L95.6 355.9L28.2 356.4L28.2 408.3L231.6 408.3Z" fill="#72A78B" stroke="#fff" strokeWidth="1.6" />
                    <path d="M28.2 135.0L28.2 272.5L229.0 271.5L230.2 273.2L230.2 306.5L231.4 308.1L238.7 309.0L240.2 307.9L294.3 308.1L295.5 306.5L295.5 260.8L285.5 259.9L234.2 259.2L233.0 257.5L233.5 228.4L232.8 222.6L232.8 219.3L231.6 215.9L229.2 212.5L230.2 208.7L228.8 135.0Z" fill="#2C744F" stroke="#fff" strokeWidth="1.6" />
                    <g transform="translate(841.7 387.6)">
                      <path d="M0 0C-26 -34 -34 -46 -34 -64A34 34 0 0 1 34 -64C34 -46 26 -34 0 0Z" fill="#1F1E1D" stroke="#fff" strokeWidth="5" />
                      <circle cy="-64" r="13" fill="#F4EEE1" />
                    </g>
                  </g>
                </svg>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", padding: "16px 18px", borderRadius: "12px", boxShadow: "0 0 0 1px var(--npa-line)" }}>
                  <span>
                    <strong style={{ display: "block", fontWeight: "600" }}>Midwest Pickleball Club</strong>
                    <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Papillion, Omaha South district</span>
                  </span>
                  <span style={{ flex: "none", fontSize: "15px", fontWeight: "600", color: "var(--npa-red-dark)", background: "#FBEDEF", borderRadius: "8px", padding: "4px 10px" }}>Host club</span>
                </div>
                <a href="#host" style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "58px", boxSizing: "border-box", padding: "12px 18px", borderRadius: "12px", border: "2px dashed #CFC2A6", fontWeight: "600", textDecoration: "none" }}>
                  <svg width="22" height="22" viewBox="0 0 20 20" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                    <path d="M4 10h12M10 4v12" />
                  </svg>Your facility here</a>
              </div>
            </div>
          </section>
          {/* STEPS */}
          <section id="steps" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)" }}>From sign-up to first serve</h2>
              <ol style={{ listStyle: "none", padding: "0", margin: "44px 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "32px 24px" }}>
                <li style={{ borderTop: "3px solid var(--npa-red)", paddingTop: "18px" }}>
                  <strong style={{ fontFamily: "var(--font-heading)", fontSize: "40px", lineHeight: "1", color: "var(--npa-red)" }}>1</strong>
                  <h3 style={{ margin: "10px 0 4px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>Sign up</h3>
                  <p style={{ margin: "0", color: "var(--npa-muted)" }}>Fill in the form below to become an NPA facility partner.</p>
                </li>
                <li style={{ borderTop: "3px solid var(--npa-red)", paddingTop: "18px" }}>
                  <strong style={{ fontFamily: "var(--font-heading)", fontSize: "40px", lineHeight: "1", color: "var(--npa-red)" }}>2</strong>
                  <h3 style={{ margin: "10px 0 4px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>Set your times</h3>
                  <p style={{ margin: "0", color: "var(--npa-muted)" }}>Agree on court times and fees with your District Coordinator.</p>
                </li>
                <li style={{ borderTop: "3px solid var(--npa-red)", paddingTop: "18px" }}>
                  <strong style={{ fontFamily: "var(--font-heading)", fontSize: "40px", lineHeight: "1", color: "var(--npa-red)" }}>3</strong>
                  <h3 style={{ margin: "10px 0 4px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>Teams register</h3>
                  <p style={{ margin: "0", color: "var(--npa-muted)" }}>Players in your area sign up their teams through the NPA.</p>
                </li>
                <li style={{ borderTop: "3px solid var(--npa-red)", paddingTop: "18px" }}>
                  <strong style={{ fontFamily: "var(--font-heading)", fontSize: "40px", lineHeight: "1", color: "var(--npa-red)" }}>4</strong>
                  <h3 style={{ margin: "10px 0 4px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>Open the doors</h3>
                  <p style={{ margin: "0", color: "var(--npa-muted)" }}>Host league nights. Teams enter their scores in the NPA app.</p>
                </li>
              </ol>
            </div>
          </section>
          {/* FAQ */}
          <section id="faq" style={{ borderTop: "1px solid #EDE7DA", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "40px 72px" }}>
              <h2 style={{ flex: "1 1 300px", margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)" }}>What owners ask</h2>
              <div style={{ flex: "999 1 560px", minWidth: "0" }}>
                <details open style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    Who sets the court fees?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>You do, and they are paid to you. They are separate from the NPA membership and league fees that players pay us.</p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    How many courts do I need?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>Two for each match. With four you could run two matches side by side, or keep the other two open.</p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    How many people will be in the building?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>Up to 16 players per match. Eight are on court at a time, and each team can bring up to 8.</p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", borderBottom: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    Who do I call when something comes up?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>Your District Coordinator, who works with you on the schedule and the details.</p>
                </details>
              </div>
            </div>
          </section>
          {/* FORM */}
          <section id="host" style={{ background: "var(--npa-red)", color: "#fff", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(36px, 5cqw, 72px)", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(48px, 6.4cqw, 92px)", lineHeight: ".94", textTransform: "uppercase", textWrap: "balance" }}>Bring the league to your courts</h2>
                <p style={{ margin: "22px 0 0", fontSize: "20px", lineHeight: "1.5", color: "#FBEDEF", maxWidth: "480px", textWrap: "pretty" }}>Tell us about your facility. Your District Coordinator will follow up to talk through times and fees for 2027.</p>
                <p style={{ margin: "22px 0 0", color: "#FBEDEF" }}>
                  {"Rather talk? "}{contact.name}{", "}{contact.phone}
                </p>
              </div>
              <div style={{ background: "#fff", color: "var(--npa-charcoal)", borderRadius: "20px", padding: "clamp(20px, 2.6cqw, 36px)", boxShadow: "0 24px 48px -20px rgba(0,0,0,.4)" }}>
                {v.notSent ? (<>
                  <form onSubmit={v.submit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                      Facility name
                      <input name="facility" type="text" autoComplete="organization" required style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px" }} />
                    </label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "18px" }}>
                      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                        District
                        <select name="district" style={{ minHeight: "48px", width: "100%", boxSizing: "border-box", padding: "0 12px", border: "1px solid #CFC7B7", borderRadius: "8px", background: "#fff", fontSize: "17px", color: "var(--npa-charcoal)" }}>
                          <option>Not sure</option>
                          <option>Omaha North</option>
                          <option>Omaha South</option>
                          <option>Norfolk</option>
                          <option>South Sioux City</option>
                          <option>Lincoln North</option>
                          <option>Lincoln South</option>
                          <option>York</option>
                          <option>Beatrice-Crete</option>
                          <option>Nebraska City-Falls City</option>
                          <option>Columbus</option>
                          <option>Grand Island</option>
                          <option>Hastings</option>
                          <option>Kearney</option>
                          <option>Lexington</option>
                          <option>Loup Valley</option>
                          <option>North Platte</option>
                          <option>McCook</option>
                          <option>Sandhills</option>
                          <option>Scottsbluff</option>
                          <option>Sidney-Kimball</option>
                          <option>Alliance-Chadron</option>
                        </select>
                      </label>
                      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                        Number of courts
                        <input name="courts" type="number" min="1" required style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px" }} />
                      </label>
                    </div>
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                      Your name
                      <input name="fullname" type="text" autoComplete="name" required style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px" }} />
                    </label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "18px" }}>
                      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                        Email
                        <input name="email" type="email" autoComplete="email" required style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px" }} />
                      </label>
                      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                        <span>
                          {"Phone "}
                          <span style={{ fontWeight: "400", color: "#6B665D" }}>(optional)</span>
                        </span>
                        <input name="phone" type="tel" autoComplete="tel" style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px" }} />
                      </label>
                    </div>
                    <button className="bp" type="submit" style={{ minHeight: "52px", border: "0", borderRadius: "8px", fontSize: "18px", fontWeight: "600", cursor: "pointer" }}>Host the league</button>
                    <FormExtras error={this.state.error} />
                  </form>
                </>) : null}
                {v.sent ? (<>
                  <div role="status" style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "24px 0" }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>Thanks for stepping up</strong>
                    <span style={{ color: "var(--npa-muted)" }}>Your District Coordinator will be in touch about court times.</span>
                    <button type="button" className="bs" onClick={v.reset} style={{ alignSelf: "flex-start", minHeight: "44px", border: "0", borderRadius: "8px", padding: "0 16px", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>Add another facility</button>
                  </div>
                </>) : null}
              </div>
            </div>
          </section>
          {/* FOOTER */}
        </main>
        <footer style={{ background: "var(--npa-charcoal)", color: "#C9C3B6", padding: "64px clamp(20px, 2.2cqw, 32px) 40px" }}>
          <div style={{ maxWidth: "1216px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "40px 64px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "340px" }}>
              <Logo width={104} height={48} alt="Nebraska Pickleball Association mark" />
              <span style={{ fontFamily: "var(--font-heading)", textTransform: "uppercase", lineHeight: "1", color: "var(--npa-cream)" }}>
                <span style={{ display: "block", fontWeight: "700", fontSize: "28px" }}>Nebraska Pickleball</span>
                <span style={{ display: "block", fontSize: "18px", letterSpacing: ".12em", marginTop: "4px" }}>Association</span>
              </span>
              <span style={{ fontSize: "17px" }}>Growing the game across the state of Nebraska.</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 72px", fontSize: "17px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <strong style={{ fontWeight: "600", color: "var(--npa-cream)" }}>Players</strong>
                <Link className="fl" href="/league">The league</Link>
                <Link className="fl" href="/districts">Districts</Link>
                <Link className="fl" href="/standings">Standings</Link>
                <Link className="fl" href="/league">Levels and ratings</Link>
                <Link className="fl" href="/join">Membership and fees</Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <strong style={{ fontWeight: "600", color: "var(--npa-cream)" }}>Facilities</strong>
                <a className="fl" href="#facilities">Why host</a>
                <a className="fl" href="#host">Become a partner</a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <strong style={{ fontWeight: "600", color: "var(--npa-cream)" }}>Contact</strong>
                <span>
                  {contact.email}
                </span>
                <span>
                  {contact.phone}
                </span>
                <Link className="fl" href="/">The Foundation</Link>
              </div>
            </div>
          </div>
          <div style={{ maxWidth: "1216px", margin: "48px auto 0", borderTop: "1px solid #474747", paddingTop: "24px", fontSize: "15px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 32px" }}>
            <span>© 2026 Nebraska Pickleball Association</span>
            <span>Nebraska Team Pickleball is the NPA's statewide team league.</span>
          </div>
        </footer>
      </div>
    );
  }
}
