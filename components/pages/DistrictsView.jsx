'use client';

import { Component, Fragment } from 'react';
import Link from 'next/link';
import FormExtras from '@/components/FormExtras';
import { sendForm } from '@/lib/forms';
import { contact } from '@/lib/site';
import { SHAPES } from '@/lib/district-map';
import Logo from '@/components/site/Logo';

const SECTIONS = [["Northeast", "#B3122E", "#fff"], ["Southeast", "#1F5FA6", "#fff"], ["Central", "#D9A21B", "#1F1E1D"], ["West", "#2F7D55", "#fff"]];
const DISTRICTS = [["Omaha North", 0, 3, 406334, ["Omaha", "Fremont", "Blair"]], ["Omaha South", 0, 3, 497875, ["Omaha", "Papillion", "Bellevue", "Gretna"]], ["Norfolk", 0, 1, 86819, ["Norfolk", "Wayne"]], ["South Sioux City", 0, 1, 33498, ["South Sioux City"]], ["Lincoln North", 1, 2, 163327, ["Lincoln"]], ["Lincoln South", 1, 2, 187299, ["Lincoln", "Seward"]], ["York", 1, 1, 34720, ["York", "Aurora"]], ["Beatrice-Crete", 1, 1, 48433, ["Beatrice", "Crete"]], ["Nebraska City-Falls City", 1, 2, 66535, ["Plattsmouth", "Nebraska City", "Auburn", "Falls City"]], ["Columbus", 2, 1, 58026, ["Columbus"]], ["Grand Island", 2, 2, 77278, ["Grand Island"]], ["Hastings", 2, 1, 44719, ["Hastings"]], ["Kearney", 2, 2, 72782, ["Kearney", "Holdrege"]], ["Lexington", 2, 1, 26362, ["Lexington"]], ["Loup Valley", 2, 1, 23216, ["Broken Bow", "Ord"]], ["North Platte", 3, 2, 50835, ["North Platte", "Ogallala"]], ["McCook", 3, 1, 22300, ["McCook"]], ["Sandhills", 3, 1, 22315, ["Valentine", "O'Neill"]], ["Scottsbluff", 3, 2, 42688, ["Scottsbluff", "Gering"]], ["Sidney-Kimball", 3, 1, 14799, ["Sidney", "Kimball"]], ["Alliance-Chadron", 3, 1, 25305, ["Alliance", "Chadron"]]];
const PLACES = [];
DISTRICTS.forEach((d, i) => d[4].forEach((city) => PLACES.push({ city, district: d[0], i: i + 1 })));
export default class DistrictsView extends Component {
  state = { dist: 2, section: 0, q: '', open: false, menu: false, sent: false, w: 1440 };
  rootRef = (el) => { this.el = el; };
  componentDidMount() {
    if (!this.el) return;
    const read = () => { const w = this.el && this.el.clientWidth; if (w && w !== this.state.w) this.setState({ w }); };
    read();
    if (typeof ResizeObserver !== 'undefined') { this.ro = new ResizeObserver(read); this.ro.observe(this.el); }
  }
  componentWillUnmount() { if (this.ro) this.ro.disconnect(); }
  renderVals() {
    const s = this.state, wide = s.w >= 1020, raw = DISTRICTS[s.dist - 1], sec = SECTIONS[raw[1]];
    const choose = (i, more) => this.setState(Object.assign({ dist: i, section: s.section === 0 || s.section === DISTRICTS[i - 1][1] + 1 ? s.section : 0, open: false }, more || {}));
    const picks = {}, op = {};
    DISTRICTS.forEach((d, i) => { picks['p' + (i + 1)] = () => choose(i + 1); op['p' + (i + 1)] = s.section === 0 || d[1] === s.section - 1 ? 1 : 0.5; });
    const key = s.q.trim().toLowerCase();
    const starts = PLACES.filter((p) => p.city.toLowerCase().indexOf(key) === 0), inside = PLACES.filter((p) => p.city.toLowerCase().indexOf(key) > 0 || (p.city.toLowerCase().indexOf(key) !== 0 && p.district.toLowerCase().indexOf(key) === 0));
    const hits = key ? starts.concat(inside).slice(0, 5).map((p) => ({ city: p.city, district: p.district, go: () => choose(p.i, { q: p.city }) })) : [];
    const seg = (i) => { const on = s.section === i, c = i ? SECTIONS[i - 1] : ['All', '#2B2B2B', '#fff']; return { on, bg: on ? c[1] : '#FFFFFF', fg: on ? c[2] : '#33302D', go: () => { const n = { section: i }; if (i && raw[1] !== i - 1) n.dist = DISTRICTS.findIndex((d) => d[1] === i - 1) + 1; this.setState(n); } }; };
    return {
      rootRef: this.rootRef, shapes: SHAPES, menu: s.menu, menuOpen: s.menu && !wide,
      toggleMenu: () => this.setState({ menu: !s.menu }), closeMenu: () => this.setState({ menu: false }),
      dist: String(s.dist), pickSelect: (e) => choose(Number(e.target.value)), picks, op,
      q: s.q, search: (e) => this.setState({ q: e.target.value, open: true }), showHits: s.open && key.length > 0, hits, noHits: hits.length === 0,
      f0: seg(0), f1: seg(1), f2: seg(2), f3: seg(3), f4: seg(4),
      d: { n: s.dist, name: raw[0], section: sec[0], color: sec[1], spots: String(raw[2]), pop: raw[3].toLocaleString('en-US'), cities: raw[4].join(', '), shape: SHAPES['p' + s.dist], host: s.dist === 2 ? 'Midwest Pickleball Club, Papillion' : 'Looking for host clubs' },
      sent: s.sent, notSent: !s.sent, submit: (e) => sendForm(this, e, { form: 'district' }, { sent: true }), reset: () => this.setState({ sent: false })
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
                  <Link className="lk" href="/league">The league</Link>
                  <a className="lk" href="#districts" aria-current="page" style={{ color: "var(--npa-red)" }}>Districts</a>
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
                <Link className="lk" href="/league" style={{ padding: "10px 0" }}>The league</Link>
                <a className="lk" href="#districts" style={{ padding: "10px 0" }}>Districts</a>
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
          <section id="districts" style={{ background: "var(--npa-cream)", padding: "clamp(136px, 11.4cqw, 164px) clamp(20px, 2.2cqw, 32px) clamp(56px, 6cqw, 88px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "32px clamp(40px, 5cqw, 72px)", alignItems: "end" }}>
                <h1 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(50px, 6.9cqw, 100px)", lineHeight: ".94", letterSpacing: "-.01em", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Where do you play?</h1>
                <div style={{ position: "relative" }}>
                  <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "18px", fontWeight: "600" }}>
                    Type your city
                    <input type="text" value={v.q} onChange={v.search} autoComplete="off" placeholder="Kearney, Papillion, Chadron" style={{ minHeight: "60px", boxSizing: "border-box", width: "100%", padding: "0 18px", border: "2px solid var(--npa-charcoal)", borderRadius: "12px", background: "#fff", fontSize: "21px", color: "var(--npa-charcoal)" }} />
                  </label>
                  {v.showHits ? (<>
                    <div style={{ position: "absolute", left: "0", right: "0", top: "100%", marginTop: "8px", zIndex: "5", background: "#fff", borderRadius: "12px", boxShadow: "0 0 0 1px #D9D2C4, 0 20px 40px -16px rgba(43,43,43,.35)", overflow: "hidden" }}>
                      {v.hits.map((h, i) => (<Fragment key={i}>
                        <button type="button" className="jl" onClick={h.go} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", width: "100%", minHeight: "52px", padding: "8px 18px", border: "0", borderRadius: "0", background: "transparent", textAlign: "left", cursor: "pointer", fontSize: "18px" }}>
                          <strong style={{ fontWeight: "600" }}>{h.city}</strong>
                          <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>
                            {h.district}{" district"}
                          </span>
                        </button>
                      </Fragment>))}
                      {v.noHits ? (<>
                        <p style={{ margin: "0", padding: "14px 18px", color: "var(--npa-muted)" }}>We don't have that town listed yet. Pick your area on the map instead.</p>
                      </>) : null}
                    </div>
                  </>) : null}
                </div>
              </div>
              <div role="group" aria-label="Show a section" style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "36px" }}>
                <button type="button" className="sg" onClick={v.f0.go} aria-pressed={v.f0.on} style={{ background: v.f0.bg, color: v.f0.fg }}>All</button>
                <button type="button" className="sg" onClick={v.f1.go} aria-pressed={v.f1.on} style={{ background: v.f1.bg, color: v.f1.fg }}>Northeast</button>
                <button type="button" className="sg" onClick={v.f2.go} aria-pressed={v.f2.on} style={{ background: v.f2.bg, color: v.f2.fg }}>Southeast</button>
                <button type="button" className="sg" onClick={v.f3.go} aria-pressed={v.f3.on} style={{ background: v.f3.bg, color: v.f3.fg }}>Central</button>
                <button type="button" className="sg" onClick={v.f4.go} aria-pressed={v.f4.on} style={{ background: v.f4.bg, color: v.f4.fg }}>West</button>
              </div>
              <svg id="map" viewBox="24 126 938 423" role="img" aria-label="Map of Nebraska divided into 21 pickleball districts in four sections" style={{ width: "100%", height: "auto", display: "block", marginTop: "16px", scrollMarginTop: "110px" }}>
                <g>
                  <path className="ds" d={v.shapes.p1} fill="#B3122E" stroke="#fff" strokeWidth="1.2" opacity={v.op.p1} onClick={v.picks.p1} />
                  <path className="ds" d={v.shapes.p2} fill="#C4465C" stroke="#fff" strokeWidth="1.2" opacity={v.op.p2} onClick={v.picks.p2} />
                  <path className="ds" d={v.shapes.p3} fill="#960F27" stroke="#fff" strokeWidth="1.2" opacity={v.op.p3} onClick={v.picks.p3} />
                  <path className="ds" d={v.shapes.p4} fill="#BB2C45" stroke="#fff" strokeWidth="1.2" opacity={v.op.p4} onClick={v.picks.p4} />
                  <path className="ds" d={v.shapes.p5} fill="#1F5FA6" stroke="#fff" strokeWidth="1.2" opacity={v.op.p5} onClick={v.picks.p5} />
                  <path className="ds" d={v.shapes.p6} fill="#5082BA" stroke="#fff" strokeWidth="1.2" opacity={v.op.p6} onClick={v.picks.p6} />
                  <path className="ds" d={v.shapes.p7} fill="#1A508B" stroke="#fff" strokeWidth="1.2" opacity={v.op.p7} onClick={v.picks.p7} />
                  <path className="ds" d={v.shapes.p8} fill="#3871B0" stroke="#fff" strokeWidth="1.2" opacity={v.op.p8} onClick={v.picks.p8} />
                  <path className="ds" d={v.shapes.p9} fill="#6792C2" stroke="#fff" strokeWidth="1.2" opacity={v.op.p9} onClick={v.picks.p9} />
                  <path className="ds" d={v.shapes.p10} fill="#D9A21B" stroke="#fff" strokeWidth="1.2" opacity={v.op.p10} onClick={v.picks.p10} />
                  <path className="ds" d={v.shapes.p11} fill="#E1B64D" stroke="#fff" strokeWidth="1.2" opacity={v.op.p11} onClick={v.picks.p11} />
                  <path className="ds" d={v.shapes.p12} fill="#B68817" stroke="#fff" strokeWidth="1.2" opacity={v.op.p12} onClick={v.picks.p12} />
                  <path className="ds" d={v.shapes.p13} fill="#DDAC34" stroke="#fff" strokeWidth="1.2" opacity={v.op.p13} onClick={v.picks.p13} />
                  <path className="ds" d={v.shapes.p14} fill="#E5C064" stroke="#fff" strokeWidth="1.2" opacity={v.op.p14} onClick={v.picks.p14} />
                  <path className="ds" d={v.shapes.p15} fill="#CA9719" stroke="#fff" strokeWidth="1.2" opacity={v.op.p15} onClick={v.picks.p15} />
                  <path className="ds" d={v.shapes.p16} fill="#2F7D55" stroke="#fff" strokeWidth="1.2" opacity={v.op.p16} onClick={v.picks.p16} />
                  <path className="ds" d={v.shapes.p17} fill="#5D9A7A" stroke="#fff" strokeWidth="1.2" opacity={v.op.p17} onClick={v.picks.p17} />
                  <path className="ds" d={v.shapes.p18} fill="#276947" stroke="#fff" strokeWidth="1.2" opacity={v.op.p18} onClick={v.picks.p18} />
                  <path className="ds" d={v.shapes.p19} fill="#468B68" stroke="#fff" strokeWidth="1.2" opacity={v.op.p19} onClick={v.picks.p19} />
                  <path className="ds" d={v.shapes.p20} fill="#72A78B" stroke="#fff" strokeWidth="1.2" opacity={v.op.p20} onClick={v.picks.p20} />
                  <path className="ds" d={v.shapes.p21} fill="#2C744F" stroke="#fff" strokeWidth="1.2" opacity={v.op.p21} onClick={v.picks.p21} />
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
                <g pointerEvents="none" className="map-text">
                  <path d="M803.9 207.7L819.0 207.7" stroke="#1F1E1D" strokeWidth="1" fill="none" />
                  <circle cx="803.9" cy="207.7" r="2.4" fill="#1F1E1D" />
                  <text x="823.0" y="211.7" fontSize="11.5" fontWeight="600" fill="#1F1E1D">South Sioux City</text>
                  <path d="M833.3 334.8L876.0 332" stroke="#1F1E1D" strokeWidth="1" fill="none" />
                  <circle cx="833.3" cy="334.8" r="2.4" fill="#1F1E1D" />
                  <text x="880.0" y="336" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Blair</text>
                  <path d="M852.7 373.7L876.0 356" stroke="#1F1E1D" strokeWidth="1" fill="none" />
                  <circle cx="852.7" cy="373.7" r="2.4" fill="#1F1E1D" />
                  <text x="880.0" y="360" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Omaha</text>
                  <path d="M841.7 387.6L876.0 374" stroke="#1F1E1D" strokeWidth="1" fill="none" />
                  <circle cx="841.7" cy="387.6" r="2.4" fill="#1F1E1D" />
                  <path transform="translate(884 373.5) scale(.62)" d="M0 -10L2.9 -3.6L9.8 -2.9L4.6 1.7L6.2 8.5L0 4.9L-6.2 8.5L-4.6 1.7L-9.8 -2.9L-2.9 -3.6Z" fill="#D9A21B" stroke="#1F1E1D" strokeWidth="1.6" />
                  <text x="893.0" y="378" fontSize="11.5" fontWeight="700" fill="#1F1E1D">Papillion</text>
                  <path d="M854.7 388.0L876.0 392" stroke="#1F1E1D" strokeWidth="1" fill="none" />
                  <circle cx="854.7" cy="388.0" r="2.4" fill="#1F1E1D" />
                  <text x="880.0" y="396" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Bellevue</text>
                  <path d="M857.9 406.8L876.0 411" stroke="#1F1E1D" strokeWidth="1" fill="none" />
                  <circle cx="857.9" cy="406.8" r="2.4" fill="#1F1E1D" />
                  <text x="880.0" y="415" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Plattsmouth</text>
                  <path d="M860.3 451.7L876.0 451.7" stroke="#1F1E1D" strokeWidth="1" fill="none" />
                  <circle cx="860.3" cy="451.7" r="2.4" fill="#1F1E1D" />
                  <text x="880.0" y="455.7" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Nebraska City</text>
                  <path d="M862.3 489.6L884.0 489.6" stroke="#1F1E1D" strokeWidth="1" fill="none" />
                  <circle cx="862.3" cy="489.6" r="2.4" fill="#1F1E1D" />
                  <text x="888.0" y="493.6" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Auburn</text>
                </g>
              </svg>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "24px", marginTop: "8px", fontSize: "15px", color: "var(--npa-muted)" }}>
                <span>Draft boundaries. Districts follow county lines.</span>
                <span className="hd" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  <svg width="18" height="18" viewBox="-11 -11 22 22" aria-hidden="true">
                    <path d="M0 -10L2.9 -3.6L9.8 -2.9L4.6 1.7L6.2 8.5L0 4.9L-6.2 8.5L-4.6 1.7L-9.8 -2.9L-2.9 -3.6Z" fill="#D9A21B" stroke="#1F1E1D" strokeWidth="1.6" />
                  </svg>City with an NPA host club</span>
              </div>
              <div aria-live="polite" style={{ marginTop: "28px", background: "var(--npa-charcoal)", color: "var(--npa-cream)", borderRadius: "24px", padding: "clamp(22px, 2.8cqw, 40px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "32px clamp(32px, 4cqw, 64px)", alignItems: "center" }}>
                <div>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", fontWeight: "600" }}>
                    <span style={{ width: "14px", height: "14px", borderRadius: "4px", background: v.d.color }}>
                    </span>
                    <span>
                      {"District "}{v.d.n}{", "}{v.d.section}
                    </span>
                  </span>
                  <h2 style={{ margin: "8px 0 0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(42px, 4.8cqw, 68px)", lineHeight: ".98", textTransform: "uppercase", textWrap: "balance" }}>{v.d.name}</h2>
                  <p style={{ margin: "12px 0 0", fontSize: "19px", color: "#D5CFC2" }}>{v.d.cities}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "24px" }}>
                    <a className="bp" href="#join" style={{ display: "inline-flex", alignItems: "center", minHeight: "50px", padding: "0 20px", borderRadius: "8px", fontSize: "17px", fontWeight: "600", textDecoration: "none" }}>Play in this district</a>
                    <Link className="bs" href="/facilities" style={{ display: "inline-flex", alignItems: "center", minHeight: "50px", padding: "0 20px", borderRadius: "8px", fontSize: "17px", fontWeight: "600", textDecoration: "none" }}>Host here</Link>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px" }}>
                  <div style={{ borderTop: "1px solid #4B4B4B", paddingTop: "14px" }}>
                    <span style={{ display: "block", fontSize: "16px", color: "#C9C3B6" }}>Sectional spots per division</span>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "38px", lineHeight: "1.1" }}>{v.d.spots}</strong>
                  </div>
                  <div style={{ borderTop: "1px solid #4B4B4B", paddingTop: "14px" }}>
                    <span style={{ display: "block", fontSize: "16px", color: "#C9C3B6" }}>Population, 2024</span>
                    <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "38px", lineHeight: "1.1" }}>{v.d.pop}</strong>
                  </div>
                  <div style={{ gridColumn: "1 / -1", borderTop: "1px solid #4B4B4B", paddingTop: "14px" }}>
                    <span style={{ display: "block", fontSize: "16px", color: "#C9C3B6" }}>Host clubs</span>
                    <strong style={{ fontWeight: "600", fontSize: "20px" }}>{v.d.host}</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* SPOTS */}
          <section id="spots" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ maxWidth: "760px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Eight spots in every section</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Each section sends eight teams per division to its Sectional. The spots are shared out by population inside the section, so a district only competes with its neighbors for them.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "32px", marginTop: "44px" }}>
                <div>
                  <h3 style={{ margin: "0 0 10px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>Northeast</h3>
                  <div style={{ display: "flex", gap: "clamp(8px, 1.2cqw, 16px)", alignItems: "flex-start" }}>
                    <div style={{ flex: "3 3 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-red)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-red)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-red)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>1</strong>
                        <span className="hd">
                          {" Omaha North"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "3 3 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-red)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-red)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-red)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>2</strong>
                        <span className="hd">
                          {" Omaha South"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-red)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>3</strong>
                        <span className="hd">
                          {" Norfolk"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-red)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>4</strong>
                        <span className="hd">
                          {" South Sioux City"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 style={{ margin: "0 0 10px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>Southeast</h3>
                  <div style={{ display: "flex", gap: "clamp(8px, 1.2cqw, 16px)", alignItems: "flex-start" }}>
                    <div style={{ flex: "2 2 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-blue)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-blue)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>5</strong>
                        <span className="hd">
                          {" Lincoln North"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "2 2 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-blue)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-blue)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>6</strong>
                        <span className="hd">
                          {" Lincoln South"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-blue)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>7</strong>
                        <span className="hd">
                          {" York"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-blue)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>8</strong>
                        <span className="hd">
                          {" Beatrice-Crete"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "2 2 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-blue)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-blue)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>9</strong>
                        <span className="hd">
                          {" Nebraska City-Falls City"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 style={{ margin: "0 0 10px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>Central</h3>
                  <div style={{ display: "flex", gap: "clamp(8px, 1.2cqw, 16px)", alignItems: "flex-start" }}>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-gold)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>10</strong>
                        <span className="hd">
                          {" Columbus"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "2 2 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-gold)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-gold)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>11</strong>
                        <span className="hd">
                          {" Grand Island"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-gold)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>12</strong>
                        <span className="hd">
                          {" Hastings"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "2 2 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-gold)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-gold)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>13</strong>
                        <span className="hd">
                          {" Kearney"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-gold)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>14</strong>
                        <span className="hd">
                          {" Lexington"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-gold)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>15</strong>
                        <span className="hd">
                          {" Loup Valley"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 style={{ margin: "0 0 10px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>West</h3>
                  <div style={{ display: "flex", gap: "clamp(8px, 1.2cqw, 16px)", alignItems: "flex-start" }}>
                    <div style={{ flex: "2 2 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-green)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-green)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>16</strong>
                        <span className="hd">
                          {" North Platte"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-green)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>17</strong>
                        <span className="hd">
                          {" McCook"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-green)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>18</strong>
                        <span className="hd">
                          {" Sandhills"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "2 2 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-green)" }}>
                        </span>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-green)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>19</strong>
                        <span className="hd">
                          {" Scottsbluff"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-green)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>20</strong>
                        <span className="hd">
                          {" Sidney-Kimball"}
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1 1 0", minWidth: "0" }}>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <span style={{ flex: "1", height: "clamp(40px, 5cqw, 64px)", borderRadius: "8px", background: "var(--npa-green)" }}>
                        </span>
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.25" }}>
                        <strong style={{ fontWeight: "700" }}>21</strong>
                        <span className="hd">
                          {" Alliance-Chadron"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p style={{ margin: "28px 0 0", fontSize: "16px", color: "var(--npa-muted)" }}>Each block is one Sectional spot in one division. Numbers match the list of districts below.</p>
            </div>
          </section>
          {/* DIRECTORY */}
          <section id="directory" style={{ background: "var(--npa-pale)", borderTop: "1px solid #EDE7DA", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ maxWidth: "760px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>All 21 districts</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Pick a district to see it on the map.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "28px", marginTop: "40px" }}>
                <div style={{ borderRadius: "20px", overflow: "hidden", background: "#fff", boxShadow: "0 0 0 1px var(--npa-line)" }}>
                  <h3 style={{ margin: "0", padding: "14px clamp(16px, 2.2cqw, 28px)", background: "var(--npa-red)", color: "#fff", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1.1" }}>Northeast</h3>
                  <div style={{ padding: "4px clamp(16px, 2.2cqw, 28px) 8px" }}>
                    <table className="t">
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: "44%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>District</th>
                          <th scope="col" className="hd" style={{ width: "16%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Population</th>
                          <th scope="col" style={{ width: "12%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Spots</th>
                          <th scope="col" style={{ width: "28%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>Host club</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p1} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>1. Omaha North</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Omaha, Fremont, Blair</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>406,334</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>3</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p2} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>2. Omaha South</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Omaha, Papillion, Bellevue, Gretna</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>497,875</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>3</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <strong style={{ fontWeight: "600" }}>Midwest Pickleball Club</strong>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p3} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>3. Norfolk</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Norfolk, Wayne</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>86,819</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p4} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>4. South Sioux City</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>South Sioux City</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>33,498</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div style={{ borderRadius: "20px", overflow: "hidden", background: "#fff", boxShadow: "0 0 0 1px var(--npa-line)" }}>
                  <h3 style={{ margin: "0", padding: "14px clamp(16px, 2.2cqw, 28px)", background: "var(--npa-blue)", color: "#fff", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1.1" }}>Southeast</h3>
                  <div style={{ padding: "4px clamp(16px, 2.2cqw, 28px) 8px" }}>
                    <table className="t">
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: "44%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>District</th>
                          <th scope="col" className="hd" style={{ width: "16%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Population</th>
                          <th scope="col" style={{ width: "12%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Spots</th>
                          <th scope="col" style={{ width: "28%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>Host club</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p5} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>5. Lincoln North</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Lincoln</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>163,327</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>2</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p6} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>6. Lincoln South</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Lincoln, Seward</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>187,299</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>2</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p7} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>7. York</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>York, Aurora</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>34,720</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p8} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>8. Beatrice-Crete</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Beatrice, Crete</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>48,433</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p9} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>9. Nebraska City-Falls City</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Plattsmouth, Nebraska City, Auburn, Falls City</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>66,535</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>2</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div style={{ borderRadius: "20px", overflow: "hidden", background: "#fff", boxShadow: "0 0 0 1px var(--npa-line)" }}>
                  <h3 style={{ margin: "0", padding: "14px clamp(16px, 2.2cqw, 28px)", background: "var(--npa-gold)", color: "var(--npa-ink)", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1.1" }}>Central</h3>
                  <div style={{ padding: "4px clamp(16px, 2.2cqw, 28px) 8px" }}>
                    <table className="t">
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: "44%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>District</th>
                          <th scope="col" className="hd" style={{ width: "16%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Population</th>
                          <th scope="col" style={{ width: "12%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Spots</th>
                          <th scope="col" style={{ width: "28%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>Host club</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p10} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>10. Columbus</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Columbus</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>58,026</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p11} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>11. Grand Island</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Grand Island</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>77,278</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>2</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p12} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>12. Hastings</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Hastings</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>44,719</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p13} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>13. Kearney</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Kearney, Holdrege</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>72,782</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>2</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p14} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>14. Lexington</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Lexington</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>26,362</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p15} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>15. Loup Valley</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Broken Bow, Ord</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>23,216</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div style={{ borderRadius: "20px", overflow: "hidden", background: "#fff", boxShadow: "0 0 0 1px var(--npa-line)" }}>
                  <h3 style={{ margin: "0", padding: "14px clamp(16px, 2.2cqw, 28px)", background: "var(--npa-green)", color: "#fff", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "32px", lineHeight: "1.1" }}>West</h3>
                  <div style={{ padding: "4px clamp(16px, 2.2cqw, 28px) 8px" }}>
                    <table className="t">
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: "44%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D" }}>District</th>
                          <th scope="col" className="hd" style={{ width: "16%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Population</th>
                          <th scope="col" style={{ width: "12%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Spots</th>
                          <th scope="col" style={{ width: "28%", padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", fontSize: "15px", fontWeight: "600", color: "#6B665D", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>Host club</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p16} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>16. North Platte</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>North Platte, Ogallala</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>50,835</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>2</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p17} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>17. McCook</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>McCook</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>22,300</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p18} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>18. Sandhills</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Valentine, O'Neill</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>22,315</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p19} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>19. Scottsbluff</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Scottsbluff, Gering</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>42,688</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>2</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p20} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>20. Sidney-Kimball</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Sidney, Kimball</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>14,799</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top" }}>
                            <a href="#map" onClick={v.picks.p21} style={{ fontWeight: "600", fontSize: "19px", color: "var(--npa-ink)" }}>21. Alliance-Chadron</a>
                            <br />
                            <span style={{ color: "var(--npa-muted)", fontSize: "16px" }}>Alliance, Chadron</span>
                          </th>
                          <td className="hd" style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right" }}>25,305</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", textAlign: "right", fontWeight: "600" }}>1</td>
                          <td style={{ padding: "14px 12px 14px 0", lineHeight: "1.35", verticalAlign: "top", paddingRight: "0", paddingLeft: "clamp(8px, 4cqw, 56px)" }}>
                            <Link href="/facilities" style={{ whiteSpace: "nowrap" }}>Host here</Link>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <p style={{ margin: "20px 0 0", fontSize: "15px", color: "#6B665D" }}>Population: U.S. Census Bureau 2024 estimates.</p>
            </div>
          </section>
          {/* HOST */}
          <section id="hostcall" style={{ background: "var(--npa-charcoal)", color: "var(--npa-cream)", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "32px 72px" }}>
              <div style={{ flex: "1 1 420px", maxWidth: "720px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-cream)", textWrap: "balance" }}>No host club near you?</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "#D5CFC2", textWrap: "pretty" }}>A district needs somewhere to play before its teams can. If you run a facility with two courts to spare, or know someone who does, start here.</p>
              </div>
              <Link className="bp" href="/facilities" style={{ display: "inline-flex", alignItems: "center", minHeight: "56px", boxSizing: "border-box", padding: "0 26px", borderRadius: "8px", fontSize: "19px", fontWeight: "600", textDecoration: "none" }}>Host the league</Link>
            </div>
          </section>
          {/* JOIN */}
          <section id="join" style={{ background: "var(--npa-red)", color: "#fff", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(48px, 6.4cqw, 92px)", lineHeight: ".94", textTransform: "uppercase", textWrap: "balance" }}>Play for your district</h2>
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
                <a className="fl" href="#districts">Districts</a>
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
