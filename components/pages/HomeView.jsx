'use client';

import { Component, Fragment } from 'react';
import Link from 'next/link';
import FormExtras from '@/components/FormExtras';
import { sendForm } from '@/lib/forms';
import { contact } from '@/lib/site';
import { SHAPES } from '@/lib/district-map';
import Logo from '@/components/site/Logo';

const NE = ['Northeast', '#B3122E'], SE = ['Southeast', '#1F5FA6'], CE = ['Central', '#D9A21B'], WE = ['West', '#2F7D55'];
const DISTRICTS = [
  ['Omaha North', NE, 3, 'Omaha, Fremont, Blair'],
  ['Omaha South', NE, 3, 'Omaha, Papillion, Bellevue, Gretna'],
  ['Norfolk', NE, 1, 'Norfolk, Wayne'],
  ['South Sioux City', NE, 1, 'South Sioux City'],
  ['Lincoln North', SE, 2, 'Lincoln'],
  ['Lincoln South', SE, 2, 'Lincoln, Seward'],
  ['York', SE, 1, 'York, Aurora'],
  ['Beatrice-Crete', SE, 1, 'Beatrice, Crete'],
  ['Nebraska City-Falls City', SE, 2, 'Plattsmouth, Nebraska City, Auburn, Falls City'],
  ['Columbus', CE, 1, 'Columbus'],
  ['Grand Island', CE, 2, 'Grand Island'],
  ['Hastings', CE, 1, 'Hastings'],
  ['Kearney', CE, 2, 'Kearney, Holdrege'],
  ['Lexington', CE, 1, 'Lexington'],
  ['Loup Valley', CE, 1, 'Broken Bow, Ord'],
  ['North Platte', WE, 2, 'North Platte, Ogallala'],
  ['McCook', WE, 1, 'McCook'],
  ['Sandhills', WE, 1, "Valentine, O'Neill"],
  ['Scottsbluff', WE, 2, 'Scottsbluff, Gering'],
  ['Sidney-Kimball', WE, 1, 'Sidney, Kimball'],
  ['Alliance-Chadron', WE, 1, 'Alliance, Chadron']
];
const SPOTS = [[72, 422], [172, 422], [348, 422], [448, 422]];
const LINEUPS = [[0, 1, 2, 3], [0, 2, 1, 3], [0, 2, 3, 1], [0, 1, 2, 3]];
export default class HomeView extends Component {
  state = { dist: 2, round: 0, form: 'player', menu: false, sent: false, w: 1440 };
  rootRef = (el) => { this.el = el; };
  componentDidMount() {
    if (!this.el) return;
    const read = () => { const w = this.el && this.el.clientWidth; if (w && w !== this.state.w) this.setState({ w }); };
    read();
    if (typeof ResizeObserver !== 'undefined') { this.ro = new ResizeObserver(read); this.ro.observe(this.el); }
  }
  componentWillUnmount() { if (this.ro) this.ro.disconnect(); }
  renderVals() {
    const s = this.state, wide = s.w >= 1020;
    const raw = DISTRICTS[s.dist - 1];
    const n = raw[2], color = raw[1][1];
    const white = '0 0 0 1px #D9D2C4, 0 1px 3px rgba(43,43,43,.1)';
    const round = (i) => ({ on: s.round === i, bg: s.round === i ? '#F4EEE1' : '#FFFFFF', sh: s.round === i ? 'inset 0 0 0 2px #2B2B2B' : 'inset 0 0 0 1px #E3DCCE', go: () => this.setState({ round: i }) });
    const at = (p) => { const q = SPOTS[LINEUPS[s.round][p]]; return { x: q[0], y: q[1] }; };
    const dream = s.round === 3, l = s.round * 2 + 1;
    const cols = [NE, SE, CE, WE].map((x) => x[1]);
    const picks = {};
    DISTRICTS.forEach((_, i) => { picks['p' + (i + 1)] = () => this.setState({ dist: i + 1 }); });
    const tab = (on) => ({ bg: on ? '#FFFFFF' : 'transparent', sh: on ? white : 'none' });
    return {
      rootRef: this.rootRef, shapes: SHAPES, menu: s.menu, menuOpen: s.menu && !wide,
      toggleMenu: () => this.setState({ menu: !s.menu }), closeMenu: () => this.setState({ menu: false }),
      dist: String(s.dist), pickSelect: (e) => this.setState({ dist: Number(e.target.value) }), picks,
      d: { name: raw[0], section: raw[1][0], color, cities: raw[3], open: s.dist === 18, sends: 'Sends ' + (n === 1 ? '1 team' : n + ' teams'), shape: SHAPES['p' + s.dist] || '', dots: [0, 1, 2].map((i) => ({ fill: i < n ? color : 'transparent' })) },
      r1: round(0), r2: round(1), r3: round(2), r4: round(3),
      pA: dream ? { x: 172, y: 422 } : at(0), pB: at(1), pC: at(2), pD: at(3),
      others: dream ? 0 : 1, court2: dream ? 0.18 : 1,
      cap1: dream ? 'Dreambreaker, to 21' : 'Line ' + l, cap2: dream ? '' : 'Line ' + (l + 1),
      courtLabel: dream ? 'One court set up for the singles Dreambreaker' : 'Two courts showing which teammates are paired in round ' + (s.round + 1),
      v21: DISTRICTS.map((x) => ({ c: x[1][1] })),
      v32: Array.from({ length: 32 }, (_, i) => ({ c: cols[Math.floor(i / 8)] })),
      v8: Array.from({ length: 8 }, (_, i) => ({ i })),
      isPlayer: s.form === 'player', isFacility: s.form === 'facility',
      asPlayer: () => this.setState({ form: 'player', sent: false, menu: false }), asFacility: () => this.setState({ form: 'facility', sent: false, menu: false }),
      tabP: tab(s.form === 'player'), tabF: tab(s.form === 'facility'),
      cta: s.form === 'player' ? 'Join the league' : 'Host the league',
      sent: s.sent, notSent: !s.sent, submit: (e) => sendForm(this, e, { form: 'home', type: s.form }, { sent: true }), reset: () => this.setState({ sent: false })
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div ref={v.rootRef} style={{ containerType: "inline-size", position: "relative", background: "#FFFFFF", color: "var(--npa-charcoal)", fontFamily: "var(--font-body)", fontSize: "18px", lineHeight: "1.55", WebkitFontSmoothing: "antialiased" }}>
        {/* NAV */}
        <header style={{ position: "sticky", top: "12px", zIndex: "20", padding: "12px clamp(12px, 2.2cqw, 32px) 0" }}>
          <div style={{ maxWidth: "1248px", margin: "0 auto", boxSizing: "border-box", background: "#FFFFFF", borderRadius: "16px", boxShadow: "0 0 0 1px var(--npa-line-soft), 0 4px 12px -4px rgba(43,43,43,.08)", padding: "10px 12px 10px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "48px" }}>
              <a href="#top" aria-label="Nebraska Pickleball Association, home" style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--npa-charcoal)", textDecoration: "none" }}>
                <Logo width={52} height={24} />
                <span style={{ display: "flex", flexDirection: "column", fontFamily: "var(--font-heading)", textTransform: "uppercase", lineHeight: "1" }}>
                  <span style={{ fontWeight: "700", fontSize: "20px", letterSpacing: ".01em", whiteSpace: "nowrap" }}>Nebraska Pickleball</span>
                  <span style={{ fontSize: "13px", letterSpacing: ".12em", marginTop: "2px" }}>Association</span>
                </span>
              </a>
              <div className="only-wide">
                <nav aria-label="Main" style={{ display: "flex", alignItems: "center", gap: "28px", fontSize: "16px", fontWeight: "600" }}>
                  <Link className="lk" href="/league">The league</Link>
                  <Link className="lk" href="/districts">Districts</Link>
                  <Link className="lk" href="/standings">Standings</Link>
                  <Link className="lk" href="/join">Cost</Link>
                  <Link className="lk" href="/facilities">For facilities</Link>
                </nav>
                <div style={{ display: "flex", gap: "10px" }}>
                  <a className="bs" href="#join" onClick={v.asFacility} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", boxSizing: "border-box", padding: "0 16px", borderRadius: "8px", fontSize: "16px", fontWeight: "600", textDecoration: "none", whiteSpace: "nowrap" }}>Host the league</a>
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
                <Link className="lk" href="/league" style={{ padding: "10px 0" }}>The league</Link>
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
          <div id="top" style={{ position: "relative", padding: "clamp(56px, 6.6cqw, 96px) clamp(16px, 2.2cqw, 32px) 0" }}>
            <svg aria-hidden="true" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMin slice" style={{ position: "absolute", left: "0", top: "-84px", width: "100%", height: "860px", zIndex: "0" }} fill="none" stroke="#EDE7DA" strokeWidth="2">
              <path d="M176 -10H1264V800H176Z" fill="#FCFAF5" />
              <path d="M48 -10H1392V800H48ZM48 420H176M1264 420H1392" />
            </svg>
            <div style={{ position: "relative", maxWidth: "1000px", margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <a href="#path" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "36px", boxSizing: "border-box", padding: "4px 12px 4px 4px", borderRadius: "10px", background: "#fff", boxShadow: "0 0 0 1px #D9D2C4, 0 1px 2px rgba(0,0,0,.05)", fontSize: "15px", fontWeight: "500", color: "#4A4641", textDecoration: "none" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "3px 9px", borderRadius: "7px", boxShadow: "0 0 0 1px var(--npa-line)", fontWeight: "600", color: "var(--npa-charcoal)" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--npa-red)" }}>
                  </span>2027 season</span>
                First matches March 8
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#736E65" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <h1 style={{ margin: "22px 0 0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(48px, 7.2cqw, 104px)", lineHeight: ".94", letterSpacing: "-.01em", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Bringing organized pickleball to your city</h1>
              <p style={{ margin: "24px 0 0", maxWidth: "660px", fontSize: "clamp(18px, 1.5cqw, 21px)", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Nebraska Team Pickleball is a statewide team league, sorted by skill level. Play in your district, qualify for Sectionals, and chase a State Championship.</p>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginTop: "32px" }}>
                <Link className="bp" href="/join" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", boxSizing: "border-box", padding: "0 22px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none" }}>Join the league</Link>
                <a className="bs" href="#facilities" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", boxSizing: "border-box", padding: "0 22px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none" }}>Host at your courts</a>
              </div>
            </div>
            {/* DISTRICT FINDER */}
            <section id="districts" aria-label="Find your district" style={{ position: "relative", maxWidth: "1248px", margin: "clamp(48px, 5cqw, 72px) auto 0", padding: "8px", boxSizing: "border-box", borderRadius: "28px", background: "var(--npa-cream)", boxShadow: "0 0 0 1px #DDD5C4, 0 24px 48px -20px rgba(43,43,43,.22)" }}>
              <div style={{ background: "#fff", borderRadius: "21px", boxShadow: "0 0 0 1px var(--npa-line-soft)", display: "flex", flexWrap: "wrap", overflow: "hidden" }}>
                <div style={{ flex: "999 1 640px", minWidth: "0", boxSizing: "border-box", padding: "clamp(18px, 2.2cqw, 28px)", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "4px 20px" }}>
                    <h2 style={{ margin: "0", fontSize: "20px", fontWeight: "600", lineHeight: "1.3", color: "var(--npa-ink)" }}>Find your district</h2>
                    <span style={{ fontSize: "15px", color: "#6B665D" }}>21 districts in 4 sections. Pick yours.</span>
                  </div>
                  <svg viewBox="22 128 902 423" role="img" aria-label="Map of Nebraska divided into 21 pickleball districts in four sections: West, Central, Northeast and Southeast" style={{ width: "100%", height: "auto", display: "block", margin: "auto 0" }}>
                    <g data-map="1">
                      <path className="ds" d={v.shapes.p1} fill="#B3122E" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p1} />
                      <path className="ds" d={v.shapes.p2} fill="#C4465C" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p2} />
                      <path className="ds" d={v.shapes.p3} fill="#960F27" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p3} />
                      <path className="ds" d={v.shapes.p4} fill="#BB2C45" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p4} />
                      <path className="ds" d={v.shapes.p5} fill="#1F5FA6" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p5} />
                      <path className="ds" d={v.shapes.p6} fill="#5082BA" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p6} />
                      <path className="ds" d={v.shapes.p7} fill="#1A508B" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p7} />
                      <path className="ds" d={v.shapes.p8} fill="#3871B0" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p8} />
                      <path className="ds" d={v.shapes.p9} fill="#6792C2" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p9} />
                      <path className="ds" d={v.shapes.p10} fill="#D9A21B" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p10} />
                      <path className="ds" d={v.shapes.p11} fill="#E1B64D" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p11} />
                      <path className="ds" d={v.shapes.p12} fill="#B68817" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p12} />
                      <path className="ds" d={v.shapes.p13} fill="#DDAC34" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p13} />
                      <path className="ds" d={v.shapes.p14} fill="#E5C064" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p14} />
                      <path className="ds" d={v.shapes.p15} fill="#CA9719" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p15} />
                      <path className="ds" d={v.shapes.p16} fill="#2F7D55" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p16} />
                      <path className="ds" d={v.shapes.p17} fill="#5D9A7A" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p17} />
                      <path className="ds" d={v.shapes.p18} fill="#276947" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p18} />
                      <path className="ds" d={v.shapes.p19} fill="#468B68" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p19} />
                      <path className="ds" d={v.shapes.p20} fill="#72A78B" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p20} />
                      <path className="ds" d={v.shapes.p21} fill="#2C744F" stroke="#fff" strokeWidth="1.2" onClick={v.picks.p21} />
                      <path d={v.d.shape} fill="none" stroke="#fff" strokeWidth="4.6" strokeLinejoin="round" pointerEvents="none" />
                      <path d={v.d.shape} fill="none" stroke="#1F1E1D" strokeWidth="2.4" strokeLinejoin="round" pointerEvents="none" />
                      <g pointerEvents="none" className="map-text">
                        <circle cx="821.5" cy="305.1" r="8.5" fill="#fff" />
                        <text x="821.5" y="308.9" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">1</text>
                        <circle cx="835.9" cy="397.9" r="8.5" fill="#fff" />
                        <text x="835.9" y="401.7" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">2</text>
                        <circle cx="654.5" cy="305.1" r="8.5" fill="#fff" />
                        <text x="654.5" y="308.9" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">3</text>
                        <circle cx="789.1" cy="252.5" r="8.5" fill="#fff" />
                        <text x="789.1" y="256.3" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">4</text>
                        <circle cx="767" cy="411" r="8.5" fill="#fff" />
                        <text x="767" y="414.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">5</text>
                        <circle cx="792.0" cy="463.5" r="8.5" fill="#fff" />
                        <text x="792.0" y="467.3" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">6</text>
                        <circle cx="668.9" cy="466.4" r="8.5" fill="#fff" />
                        <text x="668.9" y="470.2" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">7</text>
                        <circle cx="739.4" cy="487.1" r="8.5" fill="#fff" />
                        <text x="739.4" y="490.9" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">8</text>
                        <circle cx="833.0" cy="438.9" r="8.5" fill="#fff" />
                        <text x="833.0" y="442.7" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">9</text>
                        <circle cx="728" cy="318" r="8.5" fill="#fff" />
                        <text x="728" y="321.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">10</text>
                        <circle cx="588.2" cy="383.5" r="8.5" fill="#fff" />
                        <text x="588.2" y="387.3" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">11</text>
                        <circle cx="625.0" cy="510.6" r="8.5" fill="#fff" />
                        <text x="625.0" y="514.4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">12</text>
                        <circle cx="519.8" cy="430.3" r="8.5" fill="#fff" />
                        <text x="519.8" y="434.1" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">13</text>
                        <circle cx="430" cy="414" r="8.5" fill="#fff" />
                        <text x="430" y="417.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">14</text>
                        <circle cx="435.6" cy="316.9" r="8.5" fill="#fff" />
                        <text x="435.6" y="320.7" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">15</text>
                        <circle cx="315.4" cy="288.6" r="8.5" fill="#fff" />
                        <text x="315.4" y="292.4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">16</text>
                        <circle cx="324.0" cy="477.6" r="8.5" fill="#fff" />
                        <text x="324.0" y="481.4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">17</text>
                        <circle cx="472.3" cy="206.4" r="8.5" fill="#fff" />
                        <text x="472.3" y="210.2" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">18</text>
                        <circle cx="166.3" cy="342.0" r="8.5" fill="#fff" />
                        <text x="166.3" y="345.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">19</text>
                        <circle cx="199.4" cy="396.0" r="8.5" fill="#fff" />
                        <text x="199.4" y="399.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">20</text>
                        <circle cx="84.2" cy="186.8" r="8.5" fill="#fff" />
                        <text x="84.2" y="190.6" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">21</text>
                        <circle cx="135.1" cy="158.7" r="2.4" fill="#fff" />
                        <text x="141.1" y="162.7" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#fff">Chadron</text>
                        <circle cx="148.1" cy="258.8" r="2.4" fill="#fff" />
                        <text x="154.1" y="262.8" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#fff">Alliance</text>
                        <circle cx="383.8" cy="152.6" r="2.4" fill="#fff" />
                        <text x="389.8" y="156.6" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#fff">Valentine</text>
                        <circle cx="577.2" cy="209.9" r="2.4" fill="#fff" />
                        <text x="571.2" y="213.9" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#fff">O'Neill</text>
                        <circle cx="67.4" cy="291.0" r="2.4" fill="#fff" />
                        <text x="73.4" y="295.0" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#fff">Scottsbluff</text>
                        <circle cx="67.8" cy="376.5" r="2.4" fill="#1F1E1D" />
                        <text x="73.8" y="380.5" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Kimball</text>
                        <circle cx="137.4" cy="389.1" r="2.4" fill="#1F1E1D" />
                        <text x="143.4" y="393.1" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Sidney</text>
                        <circle cx="265.1" cy="391.1" r="2.4" fill="#fff" />
                        <text x="271.1" y="395.1" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#fff">Ogallala</text>
                        <circle cx="362.1" cy="391.6" r="2.4" fill="#fff" />
                        <text x="362.1" y="385.6" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#fff">North Platte</text>
                        <circle cx="376.3" cy="515.1" r="2.4" fill="#1F1E1D" />
                        <text x="382.3" y="519.1" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">McCook</text>
                        <circle cx="476.4" cy="354.1" r="2.4" fill="#1F1E1D" />
                        <text x="482.4" y="358.1" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Broken Bow</text>
                        <circle cx="548.8" cy="326.8" r="2.4" fill="#1F1E1D" />
                        <text x="554.8" y="330.8" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Ord</text>
                        <circle cx="466.1" cy="437.7" r="2.4" fill="#1F1E1D" />
                        <text x="466.1" y="431.7" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Lexington</text>
                        <circle cx="533.0" cy="448.7" r="2.4" fill="#1F1E1D" />
                        <text x="533.0" y="462.7" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Kearney</text>
                        <circle cx="503.7" cy="483.4" r="2.4" fill="#1F1E1D" />
                        <text x="509.7" y="487.4" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Holdrege</text>
                        <circle cx="608.1" cy="418.4" r="2.4" fill="#1F1E1D" />
                        <text x="602.1" y="416.4" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Grand</text>
                        <text x="602.1" y="427.9" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Island</text>
                        <circle cx="603.5" cy="463.9" r="2.4" fill="#1F1E1D" />
                        <text x="609.5" y="467.9" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Hastings</text>
                        <circle cx="707.0" cy="350.3" r="2.4" fill="#1F1E1D" />
                        <text x="707.0" y="344.3" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Columbus</text>
                        <circle cx="684.3" cy="426.1" r="2.4" fill="#fff" />
                        <text x="678.3" y="430.1" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#fff">York</text>
                        <circle cx="702.1" cy="268.9" r="2.4" fill="#fff" />
                        <text x="696.1" y="272.9" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#fff">Norfolk</text>
                        <circle cx="795.4" cy="349.9" r="2.4" fill="#fff" />
                        <text x="795.4" y="343.9" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#fff">Fremont</text>
                        <circle cx="778.2" cy="433.9" r="2.4" fill="#fff" />
                        <text x="778.2" y="427.9" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#fff">Lincoln</text>
                        <circle cx="770.1" cy="506.3" r="2.4" fill="#fff" />
                        <text x="764.1" y="510.3" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#fff">Beatrice</text>
                      </g>
                      <g pointerEvents="none" fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif" fontWeight="700" fontSize="25" textAnchor="middle">
                        <text x="172.8" y="221.2" fill="#fff">WEST</text>
                        <text x="506.9" y="310.9" fill="#1F1E1D">CENTRAL</text>
                        <text x="680.4" y="197.6" fill="#fff">NORTHEAST</text>
                        <text x="722.9" y="536.9" fill="#fff">SOUTHEAST</text>
                      </g>
                    </g>
                  </svg>
                  <span style={{ fontSize: "14px", color: "#6B665D" }}>Draft boundaries. Districts follow county lines.</span>
                </div>
                <div style={{ flex: "1 1 300px", minWidth: "0", boxSizing: "border-box", padding: "clamp(18px, 2.2cqw, 28px)", background: "var(--npa-pale)", boxShadow: "0 0 0 1px var(--npa-line-soft)", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600", color: "#4A4641" }}>
                    Your district
                    <select value={v.dist} onChange={v.pickSelect} style={{ width: "100%", minHeight: "46px", boxSizing: "border-box", padding: "0 12px", border: "1px solid #D9D2C4", borderRadius: "8px", background: "#fff", fontSize: "17px", fontWeight: "500", color: "var(--npa-charcoal)" }}>
                      <optgroup label="Northeast">
                        <option value="1">1. Omaha North</option>
                        <option value="2">2. Omaha South</option>
                        <option value="3">3. Norfolk</option>
                        <option value="4">4. South Sioux City</option>
                      </optgroup>
                      <optgroup label="Southeast">
                        <option value="5">5. Lincoln North</option>
                        <option value="6">6. Lincoln South</option>
                        <option value="7">7. York</option>
                        <option value="8">8. Beatrice-Crete</option>
                        <option value="9">9. Nebraska City-Falls City</option>
                      </optgroup>
                      <optgroup label="Central">
                        <option value="10">10. Columbus</option>
                        <option value="11">11. Grand Island</option>
                        <option value="12">12. Hastings</option>
                        <option value="13">13. Kearney</option>
                        <option value="14">14. Lexington</option>
                        <option value="15">15. Loup Valley</option>
                      </optgroup>
                      <optgroup label="West">
                        <option value="16">16. North Platte</option>
                        <option value="17">17. McCook</option>
                        <option value="18">18. Sandhills</option>
                        <option value="19">19. Scottsbluff</option>
                        <option value="20">20. Sidney-Kimball</option>
                        <option value="21">21. Alliance-Chadron</option>
                      </optgroup>
                    </select>
                  </label>
                  <div aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "600", color: "var(--npa-muted)" }}>
                      <span style={{ width: "12px", height: "12px", borderRadius: "3px", background: v.d.color }}>
                      </span>
                      <span>
                        {v.d.section}{" section"}
                      </span>
                    </span>
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>{v.d.name}</span>
                    <span style={{ fontSize: "17px", lineHeight: "1.45", color: "var(--npa-muted)" }}>{v.d.cities}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", paddingTop: "18px", borderTop: "1px solid var(--npa-line)" }}>
                    <div style={{ display: "flex", gap: "6px" }} aria-hidden="true">
                      {v.d.dots.map((t, i) => (<Fragment key={i}>
                        <span style={{ width: "16px", height: "16px", borderRadius: "50%", boxSizing: "border-box", border: `2px solid ${v.d.color}`, background: t.fill }}>
                        </span>
                      </Fragment>))}
                    </div>
                    <span style={{ fontSize: "17px", lineHeight: "1.45" }}>
                      <strong style={{ fontWeight: "600" }}>{v.d.sends}</strong>
                      {" per division to the "}{v.d.section}{" Sectional on May 8."}
                    </span>
                  </div>
                  <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "10px" }}>
                    {v.d.open ? (<>
                      <span style={{ fontSize: "16px", lineHeight: "1.45", color: "var(--npa-muted)" }}>No pickleball facility is mapped here yet. Know a gym with room for two courts?</span>
                    </>) : null}
                    <a className="bp" href="#join" onClick={v.asPlayer} style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "48px", borderRadius: "8px", fontSize: "17px", fontWeight: "600", textDecoration: "none", textAlign: "center" }}>Play in this district</a>
                    <a className="bs" href="#join" onClick={v.asFacility} style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "48px", borderRadius: "8px", fontSize: "17px", fontWeight: "600", textDecoration: "none", textAlign: "center" }}>Host in this district</a>
                  </div>
                </div>
              </div>
            </section>
          </div>
          {/* MATCH FORMAT */}
          <section id="league" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Everyone partners with everyone</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Four players take two courts for three rounds of doubles, with a new partner each round. That makes six games, called lines. Win four and you win the night.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "32px" }}>
                  <button type="button" onClick={v.r1.go} aria-pressed={v.r1.on} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "12px", alignItems: "center", textAlign: "left", minHeight: "60px", padding: "10px 18px", border: "0", borderRadius: "12px", cursor: "pointer", fontSize: "18px", color: "var(--npa-charcoal)", background: v.r1.bg, boxShadow: v.r1.sh }}>
                    <strong style={{ fontWeight: "600" }}>Round 1</strong>
                    <span>A + B and C + D</span>
                  </button>
                  <button type="button" onClick={v.r2.go} aria-pressed={v.r2.on} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "12px", alignItems: "center", textAlign: "left", minHeight: "60px", padding: "10px 18px", border: "0", borderRadius: "12px", cursor: "pointer", fontSize: "18px", color: "var(--npa-charcoal)", background: v.r2.bg, boxShadow: v.r2.sh }}>
                    <strong style={{ fontWeight: "600" }}>Round 2</strong>
                    <span>A + C and B + D</span>
                  </button>
                  <button type="button" onClick={v.r3.go} aria-pressed={v.r3.on} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "12px", alignItems: "center", textAlign: "left", minHeight: "60px", padding: "10px 18px", border: "0", borderRadius: "12px", cursor: "pointer", fontSize: "18px", color: "var(--npa-charcoal)", background: v.r3.bg, boxShadow: v.r3.sh }}>
                    <strong style={{ fontWeight: "600" }}>Round 3</strong>
                    <span>A + D and B + C</span>
                  </button>
                  <button type="button" onClick={v.r4.go} aria-pressed={v.r4.on} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "12px", alignItems: "center", textAlign: "left", minHeight: "60px", padding: "10px 18px", border: "0", borderRadius: "12px", cursor: "pointer", fontSize: "18px", color: "var(--npa-charcoal)", background: v.r4.bg, boxShadow: v.r4.sh }}>
                    <strong style={{ fontWeight: "600" }}>Tied 3-3?</strong>
                    <span>Singles Dreambreaker to 21</span>
                  </button>
                </div>
                <Link href="/league" style={{ marginTop: "20px", fontWeight: "600", minHeight: "44px", display: "inline-flex", alignItems: "center", alignSelf: "flex-start" }}>See the full league format</Link>
              </div>
              <div style={{ background: "var(--npa-cream)", borderRadius: "24px", padding: "clamp(18px, 2.4cqw, 32px)", display: "flex", flexDirection: "column", gap: "18px" }}>
                <svg viewBox="0 0 520 510" role="img" aria-label={v.courtLabel} style={{ width: "100%", height: "auto", display: "block" }}>
                  <g opacity="1">
                    <rect x="0" y="36" width="244" height="474" rx="10" fill="#B3122E" />
                    <rect x="22" y="195" width="200" height="156" fill="#8E0E25" />
                    <path d="M22 55H222V491H22ZM22 195H222M22 351H222M122 55V195M122 351V491" fill="none" stroke="#F4EEE1" strokeWidth="3" />
                    <path d="M8 273H236" stroke="#1F1E1D" strokeWidth="4" />
                  </g>
                  <g opacity={v.court2}>
                    <rect x="276" y="36" width="244" height="474" rx="10" fill="#B3122E" />
                    <rect x="298" y="195" width="200" height="156" fill="#8E0E25" />
                    <path d="M298 55H498V491H298ZM298 195H498M298 351H498M398 55V195M398 351V491" fill="none" stroke="#F4EEE1" strokeWidth="3" />
                    <path d="M284 273H512" stroke="#1F1E1D" strokeWidth="4" />
                  </g>
                  <text x="0" y="20" fontSize="19" fontWeight="600" fill="#2B2B2B">{v.cap1}</text>
                  <text x="276" y="20" fontSize="19" fontWeight="600" fill="#2B2B2B">{v.cap2}</text>
                  <g fill="#2B2B2B" stroke="#F4EEE1" strokeWidth="2.5">
                    <circle cx="72" cy="120" r="20" />
                    <circle cx="172" cy="120" r="20" opacity={v.others} />
                    <circle cx="348" cy="120" r="20" opacity={v.court2} />
                    <circle cx="448" cy="120" r="20" opacity={v.court2} />
                  </g>
                  <g className="pl" style={{ transform: `translate(${v.pA.x}px, ${v.pA.y}px)` }}>
                    <circle r="25" fill="#F4EEE1" />
                    <text y="9" textAnchor="middle" fontSize="25" fontWeight="700" fill="#1F1E1D">A</text>
                  </g>
                  <g className="pl" style={{ transform: `translate(${v.pB.x}px, ${v.pB.y}px)`, opacity: v.others }}>
                    <circle r="25" fill="#F4EEE1" />
                    <text y="9" textAnchor="middle" fontSize="25" fontWeight="700" fill="#1F1E1D">B</text>
                  </g>
                  <g className="pl" style={{ transform: `translate(${v.pC.x}px, ${v.pC.y}px)`, opacity: v.others }}>
                    <circle r="25" fill="#F4EEE1" />
                    <text y="9" textAnchor="middle" fontSize="25" fontWeight="700" fill="#1F1E1D">C</text>
                  </g>
                  <g className="pl" style={{ transform: `translate(${v.pD.x}px, ${v.pD.y}px)`, opacity: v.others }}>
                    <circle r="25" fill="#F4EEE1" />
                    <text y="9" textAnchor="middle" fontSize="25" fontWeight="700" fill="#1F1E1D">D</text>
                  </g>
                </svg>
              </div>
            </div>
            <dl style={{ maxWidth: "1216px", margin: "clamp(40px, 4.4cqw, 64px) auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "28px 32px", borderTop: "1px solid var(--npa-line-soft)", paddingTop: "28px" }}>
              <div>
                <dt style={{ fontWeight: "600", color: "var(--npa-ink)" }}>90 minutes, one match</dt>
                <dd style={{ margin: "4px 0 0", color: "var(--npa-muted)", fontSize: "17px" }}>Your team plays one match per league night.</dd>
              </div>
              <div>
                <dt style={{ fontWeight: "600", color: "var(--npa-ink)" }}>Room for eight</dt>
                <dd style={{ margin: "4px 0 0", color: "var(--npa-muted)", fontSize: "17px" }}>Swap players between rounds, so up to 8 can play.</dd>
              </div>
              <div>
                <dt style={{ fontWeight: "600", color: "var(--npa-ink)" }}>Rally scoring to 25</dt>
                <dd style={{ margin: "4px 0 0", color: "var(--npa-muted)", fontSize: "17px" }}>Win by 1, with a freeze at 24.</dd>
              </div>
              <div>
                <dt style={{ fontWeight: "600", color: "var(--npa-ink)" }}>Finish on your serve</dt>
                <dd style={{ margin: "4px 0 0", color: "var(--npa-muted)", fontSize: "17px" }}>The winning point has to be won on serve.</dd>
              </div>
            </dl>
          </section>
          {/* LEVELS */}
          <section id="levels" style={{ background: "var(--npa-pale)", borderTop: "1px solid #EDE7DA", borderBottom: "1px solid #EDE7DA", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "start" }}>
              <div>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Play teams at your level</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Men's and women's divisions are set by the combined DUPR of a team's top four players. A cap on each player keeps ringers out.</p>
                <div style={{ marginTop: "36px", display: "flex", flexDirection: "column", gap: "22px" }}>
                  <div style={{ borderTop: "1px solid var(--npa-line)", paddingTop: "20px" }}>
                    <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "600", color: "var(--npa-ink)" }}>Have a DUPR?</h3>
                    <p style={{ margin: "4px 0 0", color: "var(--npa-muted)" }}>Your NPA rating starts at that number.</p>
                  </div>
                  <div style={{ borderTop: "1px solid var(--npa-line)", paddingTop: "20px" }}>
                    <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "600", color: "var(--npa-ink)" }}>Never been rated?</h3>
                    <p style={{ margin: "4px 0 0", color: "var(--npa-muted)" }}>Answer 11 questions and start with a provisional rating, reviewed by the NPA.</p>
                  </div>
                  <div style={{ borderTop: "1px solid var(--npa-line)", paddingTop: "20px" }}>
                    <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "600", color: "var(--npa-ink)" }}>Getting better?</h3>
                    <p style={{ margin: "4px 0 0", color: "var(--npa-muted)" }}>Your rating holds steady all season, then updates from every league game you played.</p>
                  </div>
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: "20px", boxShadow: "0 0 0 1px var(--npa-line), 0 1px 3px rgba(43,43,43,.06)", padding: "clamp(20px, 2.4cqw, 32px)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "15px", fontWeight: "600", color: "#6B665D", paddingBottom: "14px" }}>
                  <span>Division</span>
                  <span>Team average to player cap</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "104px minmax(0, 1fr)", alignItems: "center", minHeight: "84px", borderTop: "1px solid #EDE7DA" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", whiteSpace: "nowrap" }}>DUPR 18</span>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 3fr) auto minmax(24px, 1.4fr) auto minmax(0, 0fr)", alignItems: "center", gap: "0 8px", fontWeight: "600" }}>
                    <span>
                    </span>
                    <span>4.5</span>
                    <span style={{ height: "14px", borderRadius: "7px", background: "var(--npa-red)" }}>
                    </span>
                    <span>5.0</span>
                    <span>
                    </span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "104px minmax(0, 1fr)", alignItems: "center", minHeight: "84px", borderTop: "1px solid #EDE7DA" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", whiteSpace: "nowrap" }}>DUPR 16</span>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) auto minmax(24px, 1.4fr) auto minmax(0, 1fr)", alignItems: "center", gap: "0 8px", fontWeight: "600" }}>
                    <span>
                    </span>
                    <span>4.0</span>
                    <span style={{ height: "14px", borderRadius: "7px", background: "var(--npa-red)" }}>
                    </span>
                    <span>4.5</span>
                    <span>
                    </span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "104px minmax(0, 1fr)", alignItems: "center", minHeight: "84px", borderTop: "1px solid #EDE7DA" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", whiteSpace: "nowrap" }}>DUPR 14</span>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto minmax(24px, 1.4fr) auto minmax(0, 2fr)", alignItems: "center", gap: "0 8px", fontWeight: "600" }}>
                    <span>
                    </span>
                    <span>3.5</span>
                    <span style={{ height: "14px", borderRadius: "7px", background: "var(--npa-red)" }}>
                    </span>
                    <span>4.0</span>
                    <span>
                    </span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "104px minmax(0, 1fr)", alignItems: "center", minHeight: "84px", borderTop: "1px solid #EDE7DA", borderBottom: "1px solid #EDE7DA" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", whiteSpace: "nowrap" }}>DUPR 12</span>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 0fr) auto minmax(24px, 1.4fr) auto minmax(0, 3fr)", alignItems: "center", gap: "0 8px", fontWeight: "600" }}>
                    <span>
                    </span>
                    <span>3.0</span>
                    <span style={{ height: "14px", borderRadius: "7px", background: "var(--npa-red)" }}>
                    </span>
                    <span>3.5</span>
                    <span>
                    </span>
                  </div>
                </div>
                <p style={{ margin: "18px 0 0", fontSize: "16px", lineHeight: "1.5", color: "var(--npa-muted)" }}>Example: on a DUPR 14 team the top four average 3.5, and nobody is rated above 4.0. Players rated above 5.5 are not eligible.</p>
              </div>
            </div>
          </section>
          {/* PATH TO STATE */}
          <section id="path" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ maxWidth: "760px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Twelve weeks from your home courts to State</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Every section of Nebraska sends the same number of teams to State, so a team from the Panhandle has a real shot.</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "24px", marginTop: "48px" }}>
                <div style={{ borderRadius: "20px", boxShadow: "0 0 0 1px var(--npa-line), 0 1px 3px rgba(43,43,43,.05)", padding: "28px", display: "flex", flexDirection: "column", gap: "22px" }}>
                  <div style={{ height: "104px", display: "flex", flexWrap: "wrap", gap: "8px", alignContent: "flex-end", maxWidth: "188px" }} aria-hidden="true">
                    {v.v21.map((v, i) => (<Fragment key={i}>
                      <span style={{ width: "18px", height: "18px", borderRadius: "4px", background: v.c }}>
                      </span>
                    </Fragment>))}
                  </div>
                  <div>
                    <span style={{ fontWeight: "600", color: "var(--npa-red)" }}>March 8 to May 2</span>
                    <h3 style={{ margin: "2px 0 8px", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1.05", color: "var(--npa-ink)" }}>District season</h3>
                    <p style={{ margin: "0", color: "var(--npa-muted)" }}>Eight weeks of league nights in 21 districts. The top 1 to 3 teams in each division advance, based on district population.</p>
                  </div>
                </div>
                <div style={{ borderRadius: "20px", boxShadow: "0 0 0 1px var(--npa-line), 0 1px 3px rgba(43,43,43,.05)", padding: "28px", display: "flex", flexDirection: "column", gap: "22px" }}>
                  <div style={{ height: "104px", display: "flex", flexWrap: "wrap", gap: "8px", alignContent: "flex-end", maxWidth: "210px" }} aria-hidden="true">
                    {v.v32.map((v, i) => (<Fragment key={i}>
                      <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: v.c }}>
                      </span>
                    </Fragment>))}
                  </div>
                  <div>
                    <span style={{ fontWeight: "600", color: "var(--npa-red)" }}>May 8</span>
                    <h3 style={{ margin: "2px 0 8px", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1.05", color: "var(--npa-ink)" }}>Sectionals</h3>
                    <p style={{ margin: "0", color: "var(--npa-muted)" }}>Four events, one per section, with 8 teams in each division. Both finalists go to State.</p>
                  </div>
                </div>
                <div style={{ borderRadius: "20px", background: "var(--npa-red)", color: "#fff", padding: "28px", display: "flex", flexDirection: "column", gap: "22px" }}>
                  <div style={{ height: "104px", display: "flex", flexWrap: "wrap", gap: "8px", alignContent: "flex-end", maxWidth: "210px" }} aria-hidden="true">
                    {v.v8.map((v, i) => (<Fragment key={i}>
                      <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "var(--npa-cream)" }}>
                      </span>
                    </Fragment>))}
                  </div>
                  <div>
                    <span style={{ fontWeight: "600", color: "#FBE6B4" }}>May 29</span>
                    <h3 style={{ margin: "2px 0 8px", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1.05" }}>State Championship</h3>
                    <p style={{ margin: "0", color: "#FBEDEF" }}>The last 8 teams in each division, two from every section, play for the state title.</p>
                  </div>
                </div>
              </div>
              <p style={{ margin: "20px 0 0", fontSize: "16px", color: "#6B665D" }}>Circles show the teams still playing in one division.</p>
            </div>
          </section>
          {/* FACILITIES */}
          <section id="facilities" style={{ background: "var(--npa-charcoal)", color: "var(--npa-cream)", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "center" }}>
                <div>
                  <span style={{ fontWeight: "600", color: "#E5B53C" }}>For facilities and clubs</span>
                  <h2 style={{ margin: "10px 0 0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(42px, 5cqw, 72px)", lineHeight: ".98", textTransform: "uppercase", textWrap: "balance" }}>Two courts. Booked every week.</h2>
                  <p style={{ margin: "20px 0 0", fontSize: "20px", lineHeight: "1.5", color: "#D5CFC2", textWrap: "pretty" }}>Host Nebraska Team Pickleball and fill your courts on a set schedule from March 8 to May 2. You set the court fees, and they are paid to you. We run the league.</p>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 24px", marginTop: "32px" }}>
                    <a className="bp" href="#join" onClick={v.asFacility} style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", boxSizing: "border-box", padding: "0 22px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none" }}>Host the league</a>
                    <Link className="bs" href="/facilities" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", boxSizing: "border-box", padding: "0 22px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none" }}>See the full details</Link>
                    <span style={{ flexBasis: "100%", fontSize: "17px", color: "#C9C3B6" }}>Host club: Midwest Pickleball Club, Papillion</span>
                  </div>
                </div>
                <div style={{ background: "#3A3A3A", borderRadius: "24px", padding: "8px", boxShadow: "0 0 0 1px #4B4B4B" }}>
                  <div style={{ background: "#fff", color: "var(--npa-charcoal)", borderRadius: "17px", padding: "clamp(16px, 2cqw, 24px)" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "4px 16px", alignItems: "baseline", marginBottom: "16px" }}>
                      <strong style={{ fontWeight: "600", fontSize: "19px" }}>A league night on your court sheet</strong>
                      <span style={{ fontSize: "15px", color: "#6B665D" }}>Example</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "52px repeat(4, minmax(0, 1fr))", gridTemplateRows: "32px repeat(6, 44px)", gap: "4px", fontSize: "14px", lineHeight: "1.25" }}>
                      <span style={{ gridColumn: "2", gridRow: "1", fontWeight: "600", textAlign: "center" }}>Court 1</span>
                      <span style={{ gridColumn: "3", gridRow: "1", fontWeight: "600", textAlign: "center" }}>Court 2</span>
                      <span style={{ gridColumn: "4", gridRow: "1", fontWeight: "600", textAlign: "center" }}>Court 3</span>
                      <span style={{ gridColumn: "5", gridRow: "1", fontWeight: "600", textAlign: "center" }}>Court 4</span>
                      <span style={{ gridColumn: "1", gridRow: "2", color: "#6B665D" }}>6:00</span>
                      <span style={{ gridColumn: "1", gridRow: "3", color: "#6B665D" }}>6:30</span>
                      <span style={{ gridColumn: "1", gridRow: "4", color: "#6B665D" }}>7:00</span>
                      <span style={{ gridColumn: "1", gridRow: "5", color: "#6B665D" }}>7:30</span>
                      <span style={{ gridColumn: "1", gridRow: "6", color: "#6B665D" }}>8:00</span>
                      <span style={{ gridColumn: "1", gridRow: "7", color: "#6B665D" }}>8:30</span>
                      <div style={{ gridColumn: "2 / 4", gridRow: "2 / 5", background: "var(--npa-red)", color: "#fff", borderRadius: "8px", padding: "12px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        <strong style={{ fontWeight: "600", fontSize: "16px" }}>NPA team match</strong>
                        <span>
                          Up to 16 players
                          <br />90 minutes</span>
                      </div>
                      <div style={{ gridColumn: "2 / 4", gridRow: "5 / 8", background: "var(--npa-red)", color: "#fff", borderRadius: "8px", padding: "12px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        <strong style={{ fontWeight: "600", fontSize: "16px" }}>NPA team match</strong>
                        <span>
                          Up to 16 players
                          <br />90 minutes</span>
                      </div>
                      <div style={{ gridColumn: "4 / 6", gridRow: "2 / 8", background: "var(--npa-cream)", borderRadius: "8px", padding: "12px", color: "var(--npa-muted)" }}>Yours to book as usual</div>
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "36px 40px", marginTop: "clamp(56px, 6cqw, 88px)" }}>
                <div>
                  <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>New faces through your doors</h3>
                  <p style={{ margin: "6px 0 0", color: "#C9C3B6" }}>Teams travel in from across the district, and many players will be seeing your facility for the first time.</p>
                </div>
                <div>
                  <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>Players who keep coming back</h3>
                  <p style={{ margin: "6px 0 0", color: "#C9C3B6" }}>Weekly matches and practices mean repeat visits for your pro shop, food and drink, lessons and memberships.</p>
                </div>
                <div>
                  <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>No league office to staff</h3>
                  <p style={{ margin: "6px 0 0", color: "#C9C3B6" }}>We handle rules, scheduling, score entry, standings, ratings and rankings. A District Coordinator is your contact.</p>
                </div>
              </div>
              <ol style={{ listStyle: "none", padding: "0", margin: "clamp(48px, 5cqw, 72px) 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: "28px 24px" }}>
                <li style={{ borderTop: "3px solid var(--npa-gold)", paddingTop: "16px" }}>
                  <strong style={{ display: "block", fontFamily: "var(--font-heading)", fontSize: "30px", lineHeight: "1", color: "#E5B53C" }}>1</strong>
                  <span style={{ display: "block", marginTop: "10px" }}>Sign up as an NPA facility partner.</span>
                </li>
                <li style={{ borderTop: "3px solid var(--npa-gold)", paddingTop: "16px" }}>
                  <strong style={{ display: "block", fontFamily: "var(--font-heading)", fontSize: "30px", lineHeight: "1", color: "#E5B53C" }}>2</strong>
                  <span style={{ display: "block", marginTop: "10px" }}>Set court times and fees with your District Coordinator.</span>
                </li>
                <li style={{ borderTop: "3px solid var(--npa-gold)", paddingTop: "16px" }}>
                  <strong style={{ display: "block", fontFamily: "var(--font-heading)", fontSize: "30px", lineHeight: "1", color: "#E5B53C" }}>3</strong>
                  <span style={{ display: "block", marginTop: "10px" }}>Players in your area register their teams through the NPA.</span>
                </li>
                <li style={{ borderTop: "3px solid var(--npa-gold)", paddingTop: "16px" }}>
                  <strong style={{ display: "block", fontFamily: "var(--font-heading)", fontSize: "30px", lineHeight: "1", color: "#E5B53C" }}>4</strong>
                  <span style={{ display: "block", marginTop: "10px" }}>Host league nights. Teams enter their own scores.</span>
                </li>
              </ol>
            </div>
          </section>
          {/* COST */}
          <section id="cost" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ maxWidth: "720px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>$60 gets you a full district season</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>That covers a year of NPA membership and your league fee. Host clubs set their own court fees on top.</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "24px", marginTop: "48px" }}>
                <div style={{ borderRadius: "20px", boxShadow: "0 0 0 1px var(--npa-line), 0 8px 20px -10px rgba(43,43,43,.14)", padding: "clamp(24px, 2.6cqw, 36px)", display: "flex", flexDirection: "column" }}>
                  <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", color: "var(--npa-ink)" }}>NPA membership</h3>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginTop: "10px" }}>
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "80px", lineHeight: "1", color: "var(--npa-ink)" }}>$15</span>
                    <span style={{ color: "var(--npa-muted)" }}>per year</span>
                  </div>
                  <ul style={{ listStyle: "none", margin: "24px 0 32px", padding: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
                    <li style={{ display: "flex", gap: "12px" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}>
                        <circle cx="12" cy="12" r="11" fill="#FBEDEF" />
                        <path d="M7.5 12.5l3 3 6-6.5" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>Eligibility for NPA leagues and tournaments</li>
                    <li style={{ display: "flex", gap: "12px" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}>
                        <circle cx="12" cy="12" r="11" fill="#FBEDEF" />
                        <path d="M7.5 12.5l3 3 6-6.5" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>Your own NPA skill rating</li>
                    <li style={{ display: "flex", gap: "12px" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}>
                        <circle cx="12" cy="12" r="11" fill="#FBEDEF" />
                        <path d="M7.5 12.5l3 3 6-6.5" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>A place in the statewide player rankings</li>
                    <li style={{ display: "flex", gap: "12px" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}>
                        <circle cx="12" cy="12" r="11" fill="#FBEDEF" />
                        <path d="M7.5 12.5l3 3 6-6.5" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>Discounts at NPA clubs</li>
                  </ul>
                  <Link className="bp" href="/join" style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "52px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none" }}>Join the league</Link>
                </div>
                <div style={{ borderRadius: "20px", background: "var(--npa-pale)", boxShadow: "0 0 0 1px var(--npa-line-soft)", padding: "clamp(24px, 2.6cqw, 36px)" }}>
                  <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", color: "var(--npa-ink)" }}>2027 season fees, per player</h3>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", alignItems: "center", padding: "22px 0", borderBottom: "1px solid var(--npa-line)", marginTop: "6px" }}>
                    <span>
                      <strong style={{ display: "block", fontWeight: "600" }}>League</strong>
                      <span style={{ color: "var(--npa-muted)", fontSize: "17px" }}>The 8-week district season</span>
                    </span>
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1" }}>$45</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", alignItems: "center", padding: "22px 0", borderBottom: "1px solid var(--npa-line)" }}>
                    <span>
                      <strong style={{ display: "block", fontWeight: "600" }}>Sectionals</strong>
                      <span style={{ color: "var(--npa-muted)", fontSize: "17px" }}>If your team advances</span>
                    </span>
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1" }}>$30</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", alignItems: "center", padding: "22px 0", borderBottom: "1px solid var(--npa-line)" }}>
                    <span>
                      <strong style={{ display: "block", fontWeight: "600" }}>State Championship</strong>
                      <span style={{ color: "var(--npa-muted)", fontSize: "17px" }}>If your team advances</span>
                    </span>
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1" }}>$30</span>
                  </div>
                  <p style={{ margin: "22px 0 0", fontSize: "17px", color: "var(--npa-muted)" }}>Court fees are separate. Each host club sets its own.</p>
                </div>
              </div>
            </div>
          </section>
          {/* FOUNDATION */}
          <section id="foundation" style={{ padding: "0 clamp(20px, 2.2cqw, 32px) clamp(72px, 7.2cqw, 104px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", boxSizing: "border-box", background: "var(--npa-cream)", borderRadius: "24px", padding: "clamp(28px, 4.4cqw, 64px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "40px 64px", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(34px, 3.6cqw, 52px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>The game goes further than the league</h2>
                <p style={{ margin: "18px 0 0", color: "var(--npa-muted)", textWrap: "pretty" }}>The Nebraska Pickleball Foundation is a separate nonprofit working alongside the NPA to put paddles in more hands.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div style={{ borderTop: "2px solid var(--npa-charcoal)", paddingTop: "16px" }}>
                  <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", color: "var(--npa-ink)" }}>In schools</h3>
                  <p style={{ margin: "4px 0 0", color: "var(--npa-muted)" }}>Pickleball equipment and instruction for Nebraska schools.</p>
                </div>
                <div style={{ borderTop: "2px solid var(--npa-charcoal)", paddingTop: "16px" }}>
                  <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", color: "var(--npa-ink)" }}>In prisons</h3>
                  <p style={{ margin: "4px 0 0", color: "var(--npa-muted)" }}>A pickleball program for people who are incarcerated.</p>
                </div>
              </div>
            </div>
          </section>
          {/* FAQ */}
          <section id="faq" style={{ borderTop: "1px solid #EDE7DA", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "40px 72px" }}>
              <h2 style={{ flex: "1 1 300px", margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)" }}>Good questions</h2>
              <div style={{ flex: "999 1 560px", minWidth: "0" }}>
                <details open style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    Do I need a DUPR rating to play?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>No. If you have one, your NPA rating starts there. If you don't, an 11-question self-rating gives you a provisional rating that the NPA reviews.</p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    How many players are on a team?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>Four play in each round, and rosters go up to 8. You can change players between rounds, so all 8 can play in a night.</p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    How are standings decided?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>Match record comes first. Ties go to lines won, then head-to-head, then point differential.</p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    How do the statewide rankings work?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>You earn points for every line you play: 10 for a win and 3 for a loss in the regular season, 15 and 5 at Sectionals, 20 and 7 at State. Points count for 12 months, and moving up a level never costs you any.</p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", borderBottom: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    What does a facility need to host?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>Two courts for 90 minutes per match. Your District Coordinator works out the times and fees with you, and the NPA runs the rest.</p>
                </details>
              </div>
            </div>
          </section>
          {/* JOIN */}
          <section id="join" style={{ background: "var(--npa-red)", color: "#fff", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(36px, 5cqw, 72px)", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(48px, 6.4cqw, 92px)", lineHeight: ".94", textTransform: "uppercase", textWrap: "balance" }}>Get your city on the board</h2>
                <p style={{ margin: "22px 0 0", fontSize: "20px", lineHeight: "1.5", color: "#FBEDEF", maxWidth: "480px", textWrap: "pretty" }}>Tell us where you play or where your courts are. Your District Coordinator will follow up with next steps for the 2027 season.</p>
              </div>
              <div style={{ background: "#fff", color: "var(--npa-charcoal)", borderRadius: "20px", padding: "clamp(20px, 2.6cqw, 36px)", boxShadow: "0 24px 48px -20px rgba(0,0,0,.4)" }}>
                {v.notSent ? (<>
                  <form onSubmit={v.submit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "4px", padding: "4px", borderRadius: "12px", background: "var(--npa-cream)" }}>
                      <button type="button" onClick={v.asPlayer} aria-pressed={v.isPlayer} style={{ minHeight: "44px", border: "0", borderRadius: "9px", cursor: "pointer", fontSize: "17px", fontWeight: "600", color: "var(--npa-charcoal)", background: v.tabP.bg, boxShadow: v.tabP.sh }}>I want to play</button>
                      <button type="button" onClick={v.asFacility} aria-pressed={v.isFacility} style={{ minHeight: "44px", border: "0", borderRadius: "9px", cursor: "pointer", fontSize: "17px", fontWeight: "600", color: "var(--npa-charcoal)", background: v.tabF.bg, boxShadow: v.tabF.sh }}>I have courts</button>
                    </div>
                    {v.isFacility ? (<>
                      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                        Facility name
                        <input name="facility" type="text" autoComplete="organization" required style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px" }} />
                      </label>
                    </>) : null}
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
                        <select value={v.dist} onChange={v.pickSelect} style={{ minHeight: "48px", width: "100%", boxSizing: "border-box", padding: "0 12px", border: "1px solid #CFC7B7", borderRadius: "8px", background: "#fff", fontSize: "17px", color: "var(--npa-charcoal)" }} name="district">
                          <option value="1">Omaha North</option>
                          <option value="2">Omaha South</option>
                          <option value="3">Norfolk</option>
                          <option value="4">South Sioux City</option>
                          <option value="5">Lincoln North</option>
                          <option value="6">Lincoln South</option>
                          <option value="7">York</option>
                          <option value="8">Beatrice-Crete</option>
                          <option value="9">Nebraska City-Falls City</option>
                          <option value="10">Columbus</option>
                          <option value="11">Grand Island</option>
                          <option value="12">Hastings</option>
                          <option value="13">Kearney</option>
                          <option value="14">Lexington</option>
                          <option value="15">Loup Valley</option>
                          <option value="16">North Platte</option>
                          <option value="17">McCook</option>
                          <option value="18">Sandhills</option>
                          <option value="19">Scottsbluff</option>
                          <option value="20">Sidney-Kimball</option>
                          <option value="21">Alliance-Chadron</option>
                        </select>
                      </label>
                      {v.isPlayer ? (<>
                        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                          Your level
                          <select name="level" style={{ minHeight: "48px", width: "100%", boxSizing: "border-box", padding: "0 12px", border: "1px solid #CFC7B7", borderRadius: "8px", background: "#fff", fontSize: "17px", color: "var(--npa-charcoal)" }}>
                            <option>Not sure yet</option>
                            <option>3.0</option>
                            <option>3.5</option>
                            <option>4.0</option>
                            <option>4.5 or higher</option>
                          </select>
                        </label>
                      </>) : null}
                      {v.isFacility ? (<>
                        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
                          Number of courts
                          <input name="courts" type="number" min="1" style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "17px" }} />
                        </label>
                      </>) : null}
                    </div>
                    <button className="bp" type="submit" style={{ minHeight: "52px", border: "0", borderRadius: "8px", fontSize: "18px", fontWeight: "600", cursor: "pointer" }}>{v.cta}</button>
                    <FormExtras error={this.state.error} />
                  </form>
                </>) : null}
                {v.sent ? (<>
                  <div role="status" style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "24px 0" }}>
                    <strong style={{ fontFamily: "var(--font-heading)", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>You're on the list</strong>
                    <span style={{ color: "var(--npa-muted)" }}>
                      {"We'll be in touch about the "}{v.d.name}{" district."}
                    </span>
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
                <a className="fl" href="#join" onClick={v.asFacility}>Become a partner</a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <strong style={{ fontWeight: "600", color: "var(--npa-cream)" }}>Contact</strong>
                <span>
                  {contact.email}
                </span>
                <span>
                  {contact.phone}
                </span>
                <a className="fl" href="#foundation">The Foundation</a>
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
