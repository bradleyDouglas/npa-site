'use client';

import { Component } from 'react';
import Link from 'next/link';
import FormExtras from '@/components/FormExtras';
import { sendForm } from '@/lib/forms';
import { contact } from '@/lib/site';
import Logo from '@/components/site/Logo';

const DIVS = [[12, 3.5], [14, 4], [16, 4.5], [18, 5]];
export default class LeagueView extends Component {
  state = { lines: [1, 1, 0, 1, 0, null, null], r: [3.7, 3.6, 3.4, 3.2], menu: false, sent: false, w: 1440 };
  rootRef = (el) => { this.el = el; };
  componentDidMount() {
    if (!this.el) return;
    const read = () => { const w = this.el && this.el.clientWidth; if (w && w !== this.state.w) this.setState({ w }); };
    read();
    if (typeof ResizeObserver !== 'undefined') { this.ro = new ResizeObserver(read); this.ro.observe(this.el); }
  }
  componentWillUnmount() { if (this.ro) this.ro.disconnect(); }
  renderVals() {
    const s = this.state, wide = s.w >= 1020, L = s.lines;
    const mark = (i, v) => () => { const n = L.slice(); n[i] = n[i] === v ? null : v; if (i < 6) n[6] = null; this.setState({ lines: n }); };
    const line = (i) => ({ w: L[i] === 1, x: L[i] === 0, win: mark(i, 1), lose: mark(i, 0), wb: L[i] === 1 ? '#B3122E' : '#F4EEE1', wc: L[i] === 1 ? '#FFFFFF' : '#4A4641', lb: L[i] === 0 ? '#2B2B2B' : '#F4EEE1', lc: L[i] === 0 ? '#FFFFFF' : '#4A4641' });
    const six = L.slice(0, 6), won = six.filter((v) => v === 1).length, lost = six.filter((v) => v === 0).length, left = 6 - won - lost;
    const tied = won === 3 && lost === 3, a = won + (tied && L[6] === 1 ? 1 : 0), b = lost + (tied && L[6] === 0 ? 1 : 0);
    const verdict = a >= 4 ? 'You win the match' : b >= 4 ? 'They win the match' : tied ? 'All square. Play the Dreambreaker.' : left === 1 ? 'One line to play' : left + ' lines to play';
    const total = Math.round(s.r.reduce((x, y) => x + y, 0) * 100) / 100, top = Math.max.apply(null, s.r);
    const bySum = DIVS.find((d) => total <= d[0]), pick = DIVS.find((d) => total <= d[0] && top <= d[1]);
    let fit = '';
    if (!pick) fit = total > 18 ? 'That is over 18, the highest division we run.' : 'A ' + top.toFixed(2) + ' is over the 5.0 player cap in our highest division.';
    else if (pick !== bySum) fit = 'You would play in DUPR ' + pick[0] + '. Your total fits DUPR ' + bySum[0] + ', but a ' + top.toFixed(2) + ' is over its ' + bySum[1].toFixed(1) + ' player cap.';
    else fit = 'You would play in DUPR ' + pick[0] + '. Your top player is under the ' + pick[1].toFixed(1) + ' cap.';
    if (pick && pick === bySum && top === pick[1]) fit = 'You would play in DUPR ' + pick[0] + '. Your top player is right at the ' + pick[1].toFixed(1) + ' cap.';
    const div = (n) => (pick && pick[0] === n ? { bg: '#B3122E', fg: '#FFFFFF', sh: '0 10px 24px -12px rgba(142,14,37,.6)' } : { bg: '#FFFFFF', fg: '#2B2B2B', sh: '0 0 0 1px #E3DCCE' });
    const player = (i) => ({ v: s.r[i], t: s.r[i].toFixed(2), set: (e) => { const n = s.r.slice(); n[i] = Number(e.target.value); this.setState({ r: n }); } });
    return {
      rootRef: this.rootRef, menu: s.menu, menuOpen: s.menu && !wide,
      toggleMenu: () => this.setState({ menu: !s.menu }), closeMenu: () => this.setState({ menu: false }),
      l1: line(0), l2: line(1), l3: line(2), l4: line(3), l5: line(4), l6: line(5), l7: line(6), tied, verdict, score: a + '-' + b,
      ptsA: [0, 2, 4].reduce((t, i) => t + (L[i] === 1 ? 10 : L[i] === 0 ? 3 : 0), 0),
      q1: player(0), q2: player(1), q3: player(2), q4: player(3), sum: total.toFixed(2), fit,
      d12: div(12), d14: div(14), d16: div(16), d18: div(18),
      sent: s.sent, notSent: !s.sent, submit: (e) => sendForm(this, e, { form: 'league' }, { sent: true }), reset: () => this.setState({ sent: false })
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
                  <a className="lk" href="#league" aria-current="page" style={{ color: "var(--npa-red)" }}>The league</a>
                  <Link className="lk" href="/districts">Districts</Link>
                  <Link className="lk" href="/standings">Standings</Link>
                  <Link className="lk" href="/join">Cost</Link>
                  <Link className="lk" href="/facilities">For facilities</Link>
                </nav>
                <div style={{ display: "flex", gap: "10px" }}>
                  <Link className="bs" href="/facilities" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", boxSizing: "border-box", padding: "0 16px", borderRadius: "8px", fontSize: "16px", fontWeight: "600", textDecoration: "none", whiteSpace: "nowrap" }}>Host the league</Link>
                  <Link className="bp" href="/join" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", boxSizing: "border-box", padding: "0 16px", borderRadius: "8px", fontSize: "16px", fontWeight: "600", textDecoration: "none", whiteSpace: "nowrap" }}>Join the league</Link>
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
                <a className="lk" href="#league" style={{ padding: "10px 0" }}>The league</a>
                <Link className="lk" href="/districts" style={{ padding: "10px 0" }}>Districts</Link>
                <Link className="lk" href="/standings" style={{ padding: "10px 0" }}>Standings</Link>
                <Link className="lk" href="/join" style={{ padding: "10px 0" }}>Cost</Link>
                <Link className="lk" href="/facilities" style={{ padding: "10px 0" }}>For facilities</Link>
                <Link className="bp" href="/join" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "48px", borderRadius: "8px", textDecoration: "none", marginTop: "8px" }}>Join the league</Link>
              </nav>
            </>) : null}
          </div>
        </header>
        <main id="content">
          {/* HERO */}
          <section id="league" style={{ position: "relative", overflow: "hidden", background: "var(--npa-red)", color: "#fff", padding: "clamp(136px, 12.4cqw, 178px) clamp(20px, 2.2cqw, 32px) clamp(64px, 7.2cqw, 104px)" }}>
            <svg aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
              <path d="M48 -10H1392V850H48Z" fill="#A81029" stroke="#C64257" strokeWidth="3" />
            </svg>
            <div style={{ position: "relative", maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "center" }}>
              <div>
                <h1 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(50px, 6.9cqw, 100px)", lineHeight: ".94", letterSpacing: "-.01em", textTransform: "uppercase", textWrap: "balance" }}>Nebraska Team Pickleball</h1>
                <p style={{ margin: "24px 0 0", fontSize: "21px", lineHeight: "1.5", color: "#FBEDEF", maxWidth: "520px", textWrap: "pretty" }}>Build a team of up to eight, play your level, and compete every week from March 8. Six lines decide each match. Score one yourself.</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}>
                  <Link className="bs" href="/join" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", boxSizing: "border-box", padding: "0 22px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none" }}>Join the league</Link>
                  <a href="#divisions" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", boxSizing: "border-box", padding: "0 22px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none", color: "#fff", boxShadow: "inset 0 0 0 1px #E79AA7" }}>Find your division</a>
                </div>
              </div>
              <div style={{ background: "var(--npa-red-dark)", borderRadius: "28px", padding: "8px" }}>
                <div style={{ background: "#fff", color: "var(--npa-charcoal)", borderRadius: "21px", padding: "clamp(18px, 2.2cqw, 28px)" }}>
                  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", paddingBottom: "16px" }}>
                    <div aria-live="polite">
                      <h2 style={{ margin: "0", fontSize: "20px", fontWeight: "600", lineHeight: "1.3", color: "var(--npa-ink)" }}>Your scorecard</h2>
                      <span style={{ color: "var(--npa-muted)", fontSize: "17px" }}>{v.verdict}</span>
                    </div>
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "72px", lineHeight: ".85", color: "var(--npa-red)", whiteSpace: "nowrap" }}>{v.score}</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 76px 76px", gap: "6px", alignItems: "center", padding: "6px 0", borderTop: "1px solid #EDE7DA" }}>
                    <span style={{ fontWeight: "600", lineHeight: "1.25" }}>
                      {"Line 1 "}
                      <span style={{ fontWeight: "400", color: "var(--npa-muted)", whiteSpace: "nowrap" }}>A + B</span>
                    </span>
                    <button type="button" onClick={v.l1.win} aria-pressed={v.l1.w} aria-label="Line 1: we won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l1.wb, color: v.l1.wc }}>Us</button>
                    <button type="button" onClick={v.l1.lose} aria-pressed={v.l1.x} aria-label="Line 1: they won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l1.lb, color: v.l1.lc }}>Them</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 76px 76px", gap: "6px", alignItems: "center", padding: "6px 0", borderTop: "1px solid #EDE7DA" }}>
                    <span style={{ fontWeight: "600", lineHeight: "1.25" }}>
                      {"Line 2 "}
                      <span style={{ fontWeight: "400", color: "var(--npa-muted)", whiteSpace: "nowrap" }}>C + D</span>
                    </span>
                    <button type="button" onClick={v.l2.win} aria-pressed={v.l2.w} aria-label="Line 2: we won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l2.wb, color: v.l2.wc }}>Us</button>
                    <button type="button" onClick={v.l2.lose} aria-pressed={v.l2.x} aria-label="Line 2: they won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l2.lb, color: v.l2.lc }}>Them</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 76px 76px", gap: "6px", alignItems: "center", padding: "6px 0", borderTop: "1px solid #EDE7DA" }}>
                    <span style={{ fontWeight: "600", lineHeight: "1.25" }}>
                      {"Line 3 "}
                      <span style={{ fontWeight: "400", color: "var(--npa-muted)", whiteSpace: "nowrap" }}>A + C</span>
                    </span>
                    <button type="button" onClick={v.l3.win} aria-pressed={v.l3.w} aria-label="Line 3: we won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l3.wb, color: v.l3.wc }}>Us</button>
                    <button type="button" onClick={v.l3.lose} aria-pressed={v.l3.x} aria-label="Line 3: they won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l3.lb, color: v.l3.lc }}>Them</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 76px 76px", gap: "6px", alignItems: "center", padding: "6px 0", borderTop: "1px solid #EDE7DA" }}>
                    <span style={{ fontWeight: "600", lineHeight: "1.25" }}>
                      {"Line 4 "}
                      <span style={{ fontWeight: "400", color: "var(--npa-muted)", whiteSpace: "nowrap" }}>B + D</span>
                    </span>
                    <button type="button" onClick={v.l4.win} aria-pressed={v.l4.w} aria-label="Line 4: we won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l4.wb, color: v.l4.wc }}>Us</button>
                    <button type="button" onClick={v.l4.lose} aria-pressed={v.l4.x} aria-label="Line 4: they won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l4.lb, color: v.l4.lc }}>Them</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 76px 76px", gap: "6px", alignItems: "center", padding: "6px 0", borderTop: "1px solid #EDE7DA" }}>
                    <span style={{ fontWeight: "600", lineHeight: "1.25" }}>
                      {"Line 5 "}
                      <span style={{ fontWeight: "400", color: "var(--npa-muted)", whiteSpace: "nowrap" }}>A + D</span>
                    </span>
                    <button type="button" onClick={v.l5.win} aria-pressed={v.l5.w} aria-label="Line 5: we won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l5.wb, color: v.l5.wc }}>Us</button>
                    <button type="button" onClick={v.l5.lose} aria-pressed={v.l5.x} aria-label="Line 5: they won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l5.lb, color: v.l5.lc }}>Them</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 76px 76px", gap: "6px", alignItems: "center", padding: "6px 0", borderTop: "1px solid #EDE7DA" }}>
                    <span style={{ fontWeight: "600", lineHeight: "1.25" }}>
                      {"Line 6 "}
                      <span style={{ fontWeight: "400", color: "var(--npa-muted)", whiteSpace: "nowrap" }}>B + C</span>
                    </span>
                    <button type="button" onClick={v.l6.win} aria-pressed={v.l6.w} aria-label="Line 6: we won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l6.wb, color: v.l6.wc }}>Us</button>
                    <button type="button" onClick={v.l6.lose} aria-pressed={v.l6.x} aria-label="Line 6: they won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l6.lb, color: v.l6.lc }}>Them</button>
                  </div>
                  {v.tied ? (<>
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 76px 76px", gap: "6px", alignItems: "center", padding: "6px 0", borderTop: "1px solid #EDE7DA" }}>
                      <span style={{ fontWeight: "600", lineHeight: "1.25" }}>
                        {"Dreambreaker "}
                        <span style={{ fontWeight: "400", color: "var(--npa-muted)", whiteSpace: "nowrap" }}>to 21</span>
                      </span>
                      <button type="button" onClick={v.l7.win} aria-pressed={v.l7.w} aria-label="Dreambreaker: we won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l7.wb, color: v.l7.wc }}>Us</button>
                      <button type="button" onClick={v.l7.lose} aria-pressed={v.l7.x} aria-label="Dreambreaker: they won" style={{ minHeight: "44px", border: "0", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.l7.lb, color: v.l7.lc }}>Them</button>
                    </div>
                  </>) : null}
                </div>
              </div>
            </div>
          </section>
          <nav aria-label="On this page" style={{ borderBottom: "1px solid #EDE7DA", padding: "10px clamp(12px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px", fontSize: "16px", fontWeight: "600" }}>
              <a className="jl" href="#match" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 16px" }}>Match night</a>
              <a className="jl" href="#scoring" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 16px" }}>Scoring</a>
              <a className="jl" href="#divisions" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 16px" }}>Divisions</a>
              <a className="jl" href="#ratings" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 16px" }}>Ratings</a>
              <a className="jl" href="#path" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 16px" }}>Path to State</a>
              <a className="jl" href="#rankings" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 16px" }}>Rankings</a>
            </div>
          </nav>
          {/* MATCH NIGHT */}
          <section id="match" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Three rounds, three partners</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Every match runs the same way: two courts, 90 minutes, two lines per round. By the end of the night you have played alongside each of the other three.</p>
                <div style={{ marginTop: "28px", borderTop: "1px solid var(--npa-line)", paddingTop: "20px" }}>
                  <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>More than four on your roster?</h3>
                  <p style={{ margin: "4px 0 0", color: "var(--npa-muted)" }}>A, B, C and D are spots, not people. Change who fills them between rounds, and up to 8 can play in a night.</p>
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: "20px", boxShadow: "0 0 0 1px var(--npa-line), 0 1px 3px rgba(43,43,43,.06)", padding: "clamp(8px, 1.4cqw, 18px) clamp(14px, 2.2cqw, 28px)" }}>
                <table className="t">
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: "25%", padding: "18px 8px", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>Player</th>
                      <th scope="col" style={{ width: "25%", padding: "18px 8px", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>Round 1</th>
                      <th scope="col" style={{ width: "25%", padding: "18px 8px", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>Round 2</th>
                      <th scope="col" style={{ width: "25%", padding: "18px 8px", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>Round 3</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" style={{ padding: "18px 8px" }}>
                        <span style={{ display: "inline-grid", placeItems: "center", width: "44px", height: "44px", borderRadius: "50%", background: "var(--npa-red)", color: "#fff", fontWeight: "700", fontSize: "21px" }}>A</span>
                      </th>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with B</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 1</span>
                      </td>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with C</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 3</span>
                      </td>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with D</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 5</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ padding: "18px 8px" }}>
                        <span style={{ display: "inline-grid", placeItems: "center", width: "44px", height: "44px", borderRadius: "50%", background: "var(--npa-red)", color: "#fff", fontWeight: "700", fontSize: "21px" }}>B</span>
                      </th>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with A</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 1</span>
                      </td>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with D</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 4</span>
                      </td>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with C</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 6</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ padding: "18px 8px" }}>
                        <span style={{ display: "inline-grid", placeItems: "center", width: "44px", height: "44px", borderRadius: "50%", background: "var(--npa-red)", color: "#fff", fontWeight: "700", fontSize: "21px" }}>C</span>
                      </th>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with D</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 2</span>
                      </td>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with A</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 3</span>
                      </td>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with B</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 6</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ padding: "18px 8px" }}>
                        <span style={{ display: "inline-grid", placeItems: "center", width: "44px", height: "44px", borderRadius: "50%", background: "var(--npa-red)", color: "#fff", fontWeight: "700", fontSize: "21px" }}>D</span>
                      </th>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with C</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 2</span>
                      </td>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with B</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 4</span>
                      </td>
                      <td style={{ padding: "18px 8px", lineHeight: "1.3" }}>
                        <strong style={{ fontWeight: "600" }}>with A</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>Line 5</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
          {/* SCORING */}
          <section id="scoring" style={{ background: "var(--npa-charcoal)", color: "var(--npa-cream)", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 72px", alignItems: "flex-end", justifyContent: "space-between" }}>
                <div style={{ flex: "1 1 380px", maxWidth: "620px" }}>
                  <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-cream)", textWrap: "balance" }}>At 24, you have to serve it out</h2>
                  <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "#D5CFC2", textWrap: "pretty" }}>Each line is one game to 25, win by 1. Once you reach 24 your score is frozen, and the last point only counts on your own serve.</p>
                </div>
                <div role="img" aria-label="Scoreboard showing 24 to 23" style={{ display: "flex", gap: "12px", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(110px, 13cqw, 190px)", lineHeight: "1" }}>
                  <span style={{ background: "var(--npa-red)", color: "#fff", borderRadius: "18px", padding: "6px 22px 14px" }}>24</span>
                  <span style={{ background: "#3A3A3A", borderRadius: "18px", padding: "6px 22px 14px" }}>23</span>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "28px 40px", marginTop: "56px" }}>
                <div style={{ borderTop: "1px solid #4B4B4B", paddingTop: "18px" }}>
                  <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>Rally scoring</h3>
                  <p style={{ margin: "4px 0 0", color: "#C9C3B6" }}>Every rally is worth a point, whoever is serving.</p>
                </div>
                <div style={{ borderTop: "1px solid #4B4B4B", paddingTop: "18px" }}>
                  <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>Four lines wins the match</h3>
                  <p style={{ margin: "4px 0 0", color: "#C9C3B6" }}>There are six lines in a match, and each one counts the same.</p>
                </div>
                <div style={{ borderTop: "1px solid #4B4B4B", paddingTop: "18px" }}>
                  <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>Tied 3-3? Dreambreaker</h3>
                  <p style={{ margin: "4px 0 0", color: "#C9C3B6" }}>One singles game to 21. The winner takes the match 4-3.</p>
                </div>
              </div>
            </div>
          </section>
          {/* DIVISIONS */}
          <section id="divisions" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ maxWidth: "760px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Which division is your team?</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Add up the DUPR ratings of your top four. Nobody on the team can be rated more than 0.5 above the division average. Men's and women's divisions work the same way.</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "24px", marginTop: "44px" }}>
                <div style={{ background: "var(--npa-pale)", borderRadius: "20px", boxShadow: "0 0 0 1px var(--npa-line-soft)", padding: "clamp(20px, 2.6cqw, 36px)", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ margin: "0 0 6px", fontSize: "21px", fontWeight: "600", color: "var(--npa-ink)" }}>Your top four</h3>
                  <label style={{ display: "grid", gridTemplateColumns: "84px minmax(0, 1fr) 48px", gap: "14px", alignItems: "center", minHeight: "48px", fontWeight: "600" }}>
                    <span>Player 1</span>
                    <input type="range" min="2" max="5.5" step="0.05" value={v.q1.v} onChange={v.q1.set} />
                    <span style={{ textAlign: "right" }}>{v.q1.t}</span>
                  </label>
                  <label style={{ display: "grid", gridTemplateColumns: "84px minmax(0, 1fr) 48px", gap: "14px", alignItems: "center", minHeight: "48px", fontWeight: "600" }}>
                    <span>Player 2</span>
                    <input type="range" min="2" max="5.5" step="0.05" value={v.q2.v} onChange={v.q2.set} />
                    <span style={{ textAlign: "right" }}>{v.q2.t}</span>
                  </label>
                  <label style={{ display: "grid", gridTemplateColumns: "84px minmax(0, 1fr) 48px", gap: "14px", alignItems: "center", minHeight: "48px", fontWeight: "600" }}>
                    <span>Player 3</span>
                    <input type="range" min="2" max="5.5" step="0.05" value={v.q3.v} onChange={v.q3.set} />
                    <span style={{ textAlign: "right" }}>{v.q3.t}</span>
                  </label>
                  <label style={{ display: "grid", gridTemplateColumns: "84px minmax(0, 1fr) 48px", gap: "14px", alignItems: "center", minHeight: "48px", fontWeight: "600" }}>
                    <span>Player 4</span>
                    <input type="range" min="2" max="5.5" step="0.05" value={v.q4.v} onChange={v.q4.set} />
                    <span style={{ textAlign: "right" }}>{v.q4.t}</span>
                  </label>
                  <div aria-live="polite" style={{ borderTop: "1px solid var(--npa-line)", marginTop: "12px", paddingTop: "20px" }}>
                    <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px" }}>
                      <span style={{ fontWeight: "600" }}>Combined DUPR</span>
                      <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "52px", lineHeight: "1", color: "var(--npa-red)" }}>{v.sum}</span>
                    </span>
                    <p style={{ margin: "10px 0 0", color: "var(--npa-muted)", minHeight: "56px" }}>{v.fit}</p>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px" }}>
                  <div style={{ flex: "1 1 auto", display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto auto", gap: "8px 28px", alignItems: "center", padding: "18px 22px", borderRadius: "14px", background: v.d18.bg, color: v.d18.fg, boxShadow: v.d18.sh }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1" }}>DUPR 18</strong>
                    <span style={{ fontSize: "16px", lineHeight: "1.3" }}>
                      Average
                      <br />
                      <strong style={{ fontWeight: "600", fontSize: "19px" }}>4.5</strong>
                    </span>
                    <span style={{ fontSize: "16px", lineHeight: "1.3" }}>
                      Player cap
                      <br />
                      <strong style={{ fontWeight: "600", fontSize: "19px" }}>5.0</strong>
                    </span>
                  </div>
                  <div style={{ flex: "1 1 auto", display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto auto", gap: "8px 28px", alignItems: "center", padding: "18px 22px", borderRadius: "14px", background: v.d16.bg, color: v.d16.fg, boxShadow: v.d16.sh }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1" }}>DUPR 16</strong>
                    <span style={{ fontSize: "16px", lineHeight: "1.3" }}>
                      Average
                      <br />
                      <strong style={{ fontWeight: "600", fontSize: "19px" }}>4.0</strong>
                    </span>
                    <span style={{ fontSize: "16px", lineHeight: "1.3" }}>
                      Player cap
                      <br />
                      <strong style={{ fontWeight: "600", fontSize: "19px" }}>4.5</strong>
                    </span>
                  </div>
                  <div style={{ flex: "1 1 auto", display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto auto", gap: "8px 28px", alignItems: "center", padding: "18px 22px", borderRadius: "14px", background: v.d14.bg, color: v.d14.fg, boxShadow: v.d14.sh }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1" }}>DUPR 14</strong>
                    <span style={{ fontSize: "16px", lineHeight: "1.3" }}>
                      Average
                      <br />
                      <strong style={{ fontWeight: "600", fontSize: "19px" }}>3.5</strong>
                    </span>
                    <span style={{ fontSize: "16px", lineHeight: "1.3" }}>
                      Player cap
                      <br />
                      <strong style={{ fontWeight: "600", fontSize: "19px" }}>4.0</strong>
                    </span>
                  </div>
                  <div style={{ flex: "1 1 auto", display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto auto", gap: "8px 28px", alignItems: "center", padding: "18px 22px", borderRadius: "14px", background: v.d12.bg, color: v.d12.fg, boxShadow: v.d12.sh }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1" }}>DUPR 12</strong>
                    <span style={{ fontSize: "16px", lineHeight: "1.3" }}>
                      Average
                      <br />
                      <strong style={{ fontWeight: "600", fontSize: "19px" }}>3.0</strong>
                    </span>
                    <span style={{ fontSize: "16px", lineHeight: "1.3" }}>
                      Player cap
                      <br />
                      <strong style={{ fontWeight: "600", fontSize: "19px" }}>3.5</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* RATINGS */}
          <section id="ratings" style={{ background: "var(--npa-cream)", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ maxWidth: "760px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Every member gets a rating</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>The NPA rating uses the same scale as DUPR, and the scores of every league game feed into it. Your level is your rating rounded down to the nearest 0.5, so a 3.74 plays as a 3.5.</p>
              </div>
              <div role="img" aria-label="Rating scale from 2.0 to 6.0. Players above 5.5 are not eligible." style={{ marginTop: "48px" }}>
                <div style={{ display: "flex", gap: "3px", borderRadius: "10px", overflow: "hidden" }}>
                  <span style={{ flex: "1", height: "28px", background: "#4A4A4A" }}>
                  </span>
                  <span style={{ flex: "1", height: "28px", background: "#626970" }}>
                  </span>
                  <span style={{ flex: "1", height: "28px", background: "#878D99" }}>
                  </span>
                  <span style={{ flex: "1", height: "28px", background: "#B4BAC1" }}>
                  </span>
                  <span style={{ flex: "1", height: "28px", background: "var(--npa-gold)" }}>
                  </span>
                  <span style={{ flex: "1", height: "28px", background: "#C85A22" }}>
                  </span>
                  <span style={{ flex: "1", height: "28px", background: "var(--npa-red)" }}>
                  </span>
                  <span style={{ flex: "1", height: "28px", background: "#7F0E1E" }}>
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(17px, 1.8cqw, 24px)" }}>
                  <span>2.0</span>
                  <span>2.5</span>
                  <span>3.0</span>
                  <span>3.5</span>
                  <span>4.0</span>
                  <span>4.5</span>
                  <span>5.0</span>
                  <span>5.5</span>
                  <span>6.0</span>
                </div>
              </div>
              <p style={{ margin: "10px 0 0", fontSize: "16px", color: "var(--npa-muted)" }}>Players rated above 5.5 are not eligible for NPA play.</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "32px 40px", marginTop: "44px" }}>
                <div style={{ borderTop: "1px solid #D5CBB6", paddingTop: "18px" }}>
                  <span style={{ fontWeight: "600", color: "var(--npa-red-dark)" }}>Before the season</span>
                  <h3 style={{ margin: "2px 0 4px", fontSize: "21px", fontWeight: "600", color: "var(--npa-ink)" }}>Start with a number</h3>
                  <p style={{ margin: "0", color: "var(--npa-muted)" }}>Your DUPR if you have one. If not, 11 questions give you a provisional rating that the NPA reviews.</p>
                </div>
                <div style={{ borderTop: "1px solid #D5CBB6", paddingTop: "18px" }}>
                  <span style={{ fontWeight: "600", color: "var(--npa-red-dark)" }}>During the season</span>
                  <h3 style={{ margin: "2px 0 4px", fontSize: "21px", fontWeight: "600", color: "var(--npa-ink)" }}>Your rating stays put</h3>
                  <p style={{ margin: "0", color: "var(--npa-muted)" }}>A live rating moves a little with each game, based on your share of the points against what was expected.</p>
                </div>
                <div style={{ borderTop: "1px solid #D5CBB6", paddingTop: "18px" }}>
                  <span style={{ fontWeight: "600", color: "var(--npa-red-dark)" }}>Season end</span>
                  <h3 style={{ margin: "2px 0 4px", fontSize: "21px", fontWeight: "600", color: "var(--npa-ink)" }}>Your new rating lands</h3>
                  <p style={{ margin: "0", color: "var(--npa-muted)" }}>The live rating becomes your rating for next season. Self-rated players move the most early on.</p>
                </div>
              </div>
            </div>
          </section>
          {/* PATH */}
          <section id="path" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ maxWidth: "760px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Your record gets you to Sectionals</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>There are no district playoffs. After eight weeks the top teams in each division go straight through, and the biggest districts in each section send the most.</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "32px 24px", marginTop: "44px" }}>
                <div style={{ borderTop: "3px solid var(--npa-red)", paddingTop: "16px" }}>
                  <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1", color: "var(--npa-ink)" }}>March 8 to May 2</strong>
                  <h3 style={{ margin: "8px 0 4px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>District season</h3>
                  <p style={{ margin: "0", color: "var(--npa-muted)" }}>Weekly matches against teams from your own district.</p>
                </div>
                <div style={{ borderTop: "3px solid var(--npa-red)", paddingTop: "16px" }}>
                  <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1", color: "var(--npa-ink)" }}>May 8</strong>
                  <h3 style={{ margin: "8px 0 4px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>Sectionals</h3>
                  <p style={{ margin: "0", color: "var(--npa-muted)" }}>Eight teams per division in each section. Both finalists move on.</p>
                </div>
                <div style={{ borderTop: "3px solid var(--npa-red)", paddingTop: "16px" }}>
                  <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1", color: "var(--npa-ink)" }}>May 29</strong>
                  <h3 style={{ margin: "8px 0 4px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>State Championship</h3>
                  <p style={{ margin: "0", color: "var(--npa-muted)" }}>Eight teams per division, two from each section, play for the title.</p>
                </div>
              </div>
              <h3 style={{ margin: "64px 0 20px", fontSize: "22px", fontWeight: "600", color: "var(--npa-ink)" }}>Sectional spots by district, per division</h3>
              <p style={{ margin: "-10px 0 20px" }}>
                <Link href="/districts" style={{ fontWeight: "600" }}>See the district map</Link>
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))", gap: "20px", alignItems: "start" }}>
                <div style={{ borderRadius: "18px", overflow: "hidden", boxShadow: "0 0 0 1px var(--npa-line)" }}>
                  <h3 style={{ margin: "0", padding: "12px 20px", background: "var(--npa-red)", color: "#fff", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>Northeast</h3>
                  <div style={{ padding: "6px 20px 10px" }}>
                    <table className="t">
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: "74%", padding: "11px 0", lineHeight: "1.35", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>District</th>
                          <th scope="col" style={{ width: "26%", padding: "11px 0", lineHeight: "1.35", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Spots</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Omaha North</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>3</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Omaha South</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>3</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Norfolk</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>South Sioux City</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div style={{ borderRadius: "18px", overflow: "hidden", boxShadow: "0 0 0 1px var(--npa-line)" }}>
                  <h3 style={{ margin: "0", padding: "12px 20px", background: "var(--npa-blue)", color: "#fff", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>Southeast</h3>
                  <div style={{ padding: "6px 20px 10px" }}>
                    <table className="t">
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: "74%", padding: "11px 0", lineHeight: "1.35", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>District</th>
                          <th scope="col" style={{ width: "26%", padding: "11px 0", lineHeight: "1.35", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Spots</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Lincoln North</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>2</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Lincoln South</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>2</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>York</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Beatrice-Crete</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Nebraska City-Falls City</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>2</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div style={{ borderRadius: "18px", overflow: "hidden", boxShadow: "0 0 0 1px var(--npa-line)" }}>
                  <h3 style={{ margin: "0", padding: "12px 20px", background: "var(--npa-gold)", color: "var(--npa-ink)", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>Central</h3>
                  <div style={{ padding: "6px 20px 10px" }}>
                    <table className="t">
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: "74%", padding: "11px 0", lineHeight: "1.35", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>District</th>
                          <th scope="col" style={{ width: "26%", padding: "11px 0", lineHeight: "1.35", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Spots</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Columbus</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Grand Island</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>2</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Hastings</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Kearney</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>2</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Lexington</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Loup Valley</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div style={{ borderRadius: "18px", overflow: "hidden", boxShadow: "0 0 0 1px var(--npa-line)" }}>
                  <h3 style={{ margin: "0", padding: "12px 20px", background: "var(--npa-green)", color: "#fff", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>West</h3>
                  <div style={{ padding: "6px 20px 10px" }}>
                    <table className="t">
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: "74%", padding: "11px 0", lineHeight: "1.35", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>District</th>
                          <th scope="col" style={{ width: "26%", padding: "11px 0", lineHeight: "1.35", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Spots</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>North Platte</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>2</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>McCook</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Sandhills</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Scottsbluff</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>2</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Sidney-Kimball</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "11px 0", lineHeight: "1.35" }}>Alliance-Chadron</th>
                          <td style={{ padding: "11px 0", lineHeight: "1.35", fontWeight: "600", textAlign: "right" }}>1</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* STANDINGS AND RANKINGS */}
          <section id="rankings" style={{ background: "var(--npa-pale)", borderTop: "1px solid #EDE7DA", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "start" }}>
              <div>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Team standings</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Your match record comes first. If teams are level, we go down this list until one is ahead.</p>
                <ol style={{ listStyle: "none", margin: "28px 0 0", padding: "0" }}>
                  <li style={{ display: "flex", alignItems: "center", gap: "18px", borderTop: "1px solid var(--npa-line)", padding: "14px 0" }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1", color: "var(--npa-red)", width: "24px" }}>1</strong>
                    <span style={{ fontSize: "20px", fontWeight: "600" }}>Match record</span>
                  </li>
                  <li style={{ display: "flex", alignItems: "center", gap: "18px", borderTop: "1px solid var(--npa-line)", padding: "14px 0" }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1", color: "var(--npa-red)", width: "24px" }}>2</strong>
                    <span style={{ fontSize: "20px", fontWeight: "600" }}>Lines won</span>
                  </li>
                  <li style={{ display: "flex", alignItems: "center", gap: "18px", borderTop: "1px solid var(--npa-line)", padding: "14px 0" }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1", color: "var(--npa-red)", width: "24px" }}>3</strong>
                    <span style={{ fontSize: "20px", fontWeight: "600" }}>Head-to-head</span>
                  </li>
                  <li style={{ display: "flex", alignItems: "center", gap: "18px", borderTop: "1px solid var(--npa-line)", padding: "14px 0" }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1", color: "var(--npa-red)", width: "24px" }}>4</strong>
                    <span style={{ fontSize: "20px", fontWeight: "600" }}>Point differential</span>
                  </li>
                </ol>
              </div>
              <div>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Player rankings</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Everyone is on one statewide table, with a column for each level. Points last 12 months, and moving up never costs you any.</p>
                <div style={{ background: "#fff", borderRadius: "20px", boxShadow: "0 0 0 1px var(--npa-line), 0 1px 3px rgba(43,43,43,.06)", padding: "10px clamp(18px, 2.2cqw, 28px) clamp(18px, 2.2cqw, 28px)", marginTop: "28px" }}>
                  <table className="t">
                    <thead>
                      <tr>
                        <th scope="col" style={{ width: "52%", padding: "14px 0", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>Points per line</th>
                        <th scope="col" style={{ width: "24%", padding: "14px 0", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Win</th>
                        <th scope="col" style={{ width: "24%", padding: "14px 0", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Loss</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row" style={{ padding: "14px 0", fontWeight: "600" }}>Regular season</th>
                        <td style={{ padding: "14px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1" }}>10</strong>
                        </td>
                        <td style={{ padding: "14px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1", color: "#6B665D" }}>3</strong>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ padding: "14px 0", fontWeight: "600" }}>Sectionals</th>
                        <td style={{ padding: "14px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1" }}>15</strong>
                        </td>
                        <td style={{ padding: "14px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1", color: "#6B665D" }}>5</strong>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ padding: "14px 0", fontWeight: "600" }}>State</th>
                        <td style={{ padding: "14px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1" }}>20</strong>
                        </td>
                        <td style={{ padding: "14px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1", color: "#6B665D" }}>7</strong>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div aria-live="polite" style={{ background: "var(--npa-cream)", borderRadius: "12px", padding: "16px 18px", marginTop: "10px", lineHeight: "1.45" }}>
                    {"On your scorecard above, Player A has earned "}
                    <strong style={{ fontWeight: "700", color: "var(--npa-red-dark)" }}>
                      {v.ptsA}{" points"}
                    </strong>
                    {" from lines 1, 3 and 5."}
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* JOIN */}
          <section id="join" style={{ background: "var(--npa-red)", color: "#fff", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(48px, 6.4cqw, 92px)", lineHeight: ".94", textTransform: "uppercase", textWrap: "balance" }}>Get on a team</h2>
                <p style={{ margin: "22px 0 0", fontSize: "20px", lineHeight: "1.5", color: "#FBEDEF", maxWidth: "480px", textWrap: "pretty" }}>Sign up with your team or on your own. Your District Coordinator will follow up with next steps for the 2027 season.</p>
                <p style={{ margin: "18px 0 0", color: "#FBEDEF", maxWidth: "480px" }}>$15 a year for NPA membership, plus $45 for the league season. Host clubs set their own court fees.</p>
              </div>
              <div style={{ background: "#fff", color: "var(--npa-charcoal)", borderRadius: "20px", padding: "clamp(20px, 2.6cqw, 36px)", boxShadow: "0 24px 48px -20px rgba(0,0,0,.4)" }}>
                {v.notSent ? (<>
                  <form onSubmit={v.submit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                    <fieldset style={{ border: "0", margin: "0", padding: "0", minWidth: "0" }}>
                      <legend style={{ padding: "0", marginBottom: "6px", fontSize: "16px", fontWeight: "600" }}>Do you have a team?</legend>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "10px" }}>
                        <label style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px", fontWeight: "500", cursor: "pointer" }}>
                          <input type="radio" name="team" value="yes" defaultChecked style={{ width: "20px", height: "20px", margin: "0", accentColor: "var(--npa-red)" }} />Yes, I have a team</label>
                        <label style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px", fontWeight: "500", cursor: "pointer" }}>
                          <input type="radio" name="team" value="no" style={{ width: "20px", height: "20px", margin: "0", accentColor: "var(--npa-red)" }} />I need a team</label>
                      </div>
                    </fieldset>
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                      Your name
                      <input name="fullname" type="text" autoComplete="name" required style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px" }} />
                    </label>
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                      Email
                      <input name="email" type="email" autoComplete="email" required style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px" }} />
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
                        Your level
                        <select name="level" style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px", background: "#fff", color: "var(--npa-charcoal)" }}>
                          <option>Not sure yet</option>
                          <option>3.0</option>
                          <option>3.5</option>
                          <option>4.0</option>
                          <option>4.5 or higher</option>
                        </select>
                      </label>
                    </div>
                    <button className="bp" type="submit" style={{ minHeight: "52px", border: "0", borderRadius: "8px", fontSize: "18px", fontWeight: "600", cursor: "pointer" }}>Join the league</button>
                    <FormExtras error={this.state.error} />
                  </form>
                </>) : null}
                {v.sent ? (<>
                  <div role="status" style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "24px 0" }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>You're on the list</strong>
                    <span style={{ color: "var(--npa-muted)" }}>Your District Coordinator will be in touch.</span>
                    <button type="button" className="bs" onClick={v.reset} style={{ alignSelf: "flex-start", minHeight: "44px", border: "0", borderRadius: "8px", padding: "0 16px", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>Add someone else</button>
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
                <Link className="fl" href="/facilities">Why host</Link>
                <Link className="fl" href="/facilities">Become a partner</Link>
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
