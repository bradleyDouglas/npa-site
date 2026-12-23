'use client';

import { Component } from 'react';
import Link from 'next/link';
import FormExtras from '@/components/FormExtras';
import { sendForm } from '@/lib/forms';
import { contact } from '@/lib/site';
import Logo from '@/components/site/Logo';

const NAMES = ['', "Omaha North", "Omaha South", "Norfolk", "South Sioux City", "Lincoln North", "Lincoln South", "York", "Beatrice-Crete", "Nebraska City-Falls City", "Columbus", "Grand Island", "Hastings", "Kearney", "Lexington", "Loup Valley", "North Platte", "McCook", "Sandhills", "Scottsbluff", "Sidney-Kimball", "Alliance-Chadron"];
const BLANK = { how: 'captain', team: '', size: '', div: '', fullname: '', email: '', phone: '', dist: '0', dupr: '', rating: '' };
export default class JoinView extends Component {
  state = { step: 1, reach: 0, v: Object.assign({}, BLANK), menu: false, w: 1440 };
  rootRef = (el) => { this.el = el; };
  componentDidMount() {
    if (!this.el) return;
    const read = () => { const w = this.el && this.el.clientWidth; if (w && w !== this.state.w) this.setState({ w }); };
    read();
    if (typeof ResizeObserver !== 'undefined') { this.ro = new ResizeObserver(read); this.ro.observe(this.el); }
  }
  componentWillUnmount() { if (this.ro) this.ro.disconnect(); }
  put(k, x) { this.setState({ v: Object.assign({}, this.state.v, { [k]: x }) }); }
  renderVals() {
    const s = this.state, v = s.v, wide = s.w >= 1020;
    const set = {};
    Object.keys(BLANK).forEach((k) => { set[k] = (e) => this.put(k, e.target.value); });
    const opt = (k, x) => ({ on: v[k] === x, pick: () => this.put(k, x), bg: v[k] === x ? '#FBF3F4' : '#FFFFFF', sh: v[k] === x ? 'inset 0 0 0 2px #B3122E' : 'inset 0 0 0 1px #CFC7B7' });
    const stp = (i) => ({ cur: s.step === i ? 'step' : undefined, bar: i <= s.step ? '#B3122E' : '#E3DCCE', fg: i <= s.step ? '#1F1E1D' : '#6B665D', go: () => { if (i < s.step) this.setState({ step: i }); } });
    const seg = (i) => ({ on: s.reach === i, bg: s.reach === i ? '#F4EEE1' : 'transparent', fg: s.reach === i ? '#1F1E1D' : '#F4EEE1', go: () => this.setState({ reach: i }) });
    const n = Number(v.rating), level = Math.floor(n * 2) / 2;
    const ratingNote = !v.rating || n < 2 ? 'Your NPA rating starts at this number.' : n > 5.5 ? 'Players rated above 5.5 are not eligible for NPA play.' : 'You would start at level ' + level.toFixed(1) + '.';
    const place = v.dist === '0' ? 'Your District Coordinator' : 'The ' + NAMES[Number(v.dist)] + ' District Coordinator';
    const why = v.how === 'captain' ? ' about ' + (v.team || 'your team') + ' and your next steps.' : v.how === 'player' ? ' once your team is set up.' : ' about finding you a team.';
    return {
      rootRef: this.rootRef, menu: s.menu, menuOpen: s.menu && !wide,
      toggleMenu: () => this.setState({ menu: !s.menu }), closeMenu: () => this.setState({ menu: false }),
      v, set, filling: s.step < 4, sent: s.step === 4, is1: s.step === 1, is2: s.step === 2, is3: s.step === 3, s1: stp(1), s2: stp(2), s3: stp(3),
      hCap: opt('how', 'captain'), hOn: opt('how', 'player'), hNeed: opt('how', 'need'), dW: opt('div', 'w'), dM: opt('div', 'm'), rY: opt('dupr', 'yes'), rN: opt('dupr', 'no'),
      isCap: v.how === 'captain', isOn: v.how === 'player', hasD: v.dupr === 'yes', noD: v.dupr === 'no', ratingNote,
      next: (e) => {
        if (s.step < 3) { e.preventDefault(); this.setState({ step: s.step + 1 }); return; }
        const { dist, ...answers } = v;
        sendForm(this, e, { form: 'join', ...answers, district: NAMES[Number(dist)] || 'Not sure' }, { step: 4 });
      }, back: () => this.setState({ step: Math.max(1, s.step - 1) }),
      reset: () => this.setState({ step: 1, v: Object.assign({}, BLANK) }),
      first: v.fullname.trim().split(' ')[0], doneNote: place + ' will email you' + why,
      g0: seg(0), g1: seg(1), g2: seg(2), has1: s.reach >= 1, has2: s.reach >= 2, total: '$' + (60 + 30 * s.reach)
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
                  <Link className="lk" href="/districts">Districts</Link>
                  <Link className="lk" href="/standings">Standings</Link>
                  <a className="lk" href="#cost">Cost</a>
                  <Link className="lk" href="/facilities">For facilities</Link>
                </nav>
                <div style={{ display: "flex", gap: "10px" }}>
                  <Link className="bs" href="/facilities" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", boxSizing: "border-box", padding: "0 16px", borderRadius: "8px", fontSize: "16px", fontWeight: "600", textDecoration: "none", whiteSpace: "nowrap" }}>Host the league</Link>
                  <a className="bp" href="#join" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", boxSizing: "border-box", padding: "0 16px", borderRadius: "8px", fontSize: "16px", fontWeight: "600", textDecoration: "none", whiteSpace: "nowrap" }}>Join the league</a>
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
                <a className="lk" href="#cost" style={{ padding: "10px 0" }}>Cost</a>
                <Link className="lk" href="/facilities" style={{ padding: "10px 0" }}>For facilities</Link>
                <a className="bp" href="#join" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "48px", borderRadius: "8px", textDecoration: "none", marginTop: "8px" }}>Join the league</a>
              </nav>
            </>) : null}
          </div>
        </header>
        <main id="content">
          {/* HERO */}
          <section id="join" style={{ background: "var(--npa-cream)", padding: "clamp(136px, 11.4cqw, 164px) clamp(20px, 2.2cqw, 32px) clamp(64px, 7.2cqw, 104px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <h1 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(50px, 6.9cqw, 100px)", lineHeight: ".94", letterSpacing: "-.01em", textTransform: "uppercase", color: "var(--npa-ink)" }}>Join the league</h1>
              <p style={{ margin: "20px 0 0", maxWidth: "640px", fontSize: "21px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Bring a team, or let us help you find one. Three short steps, and the first matches are the week of March 8.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start", marginTop: "40px" }}>
                <div style={{ flex: "999 1 540px", minWidth: "0", boxSizing: "border-box", background: "#fff", borderRadius: "24px", boxShadow: "0 0 0 1px #DDD5C4, 0 24px 48px -28px rgba(43,43,43,.3)", padding: "clamp(20px, 3cqw, 44px)" }}>
                  {v.filling ? (<>
                    <ol style={{ listStyle: "none", margin: "0 0 30px", padding: "0", display: "flex", gap: "10px" }}>
                      <li style={{ flex: "1", minWidth: "0" }}>
                        <button type="button" onClick={v.s1.go} aria-current={v.s1.cur} style={{ display: "block", width: "100%", minHeight: "48px", padding: "0", border: "0", background: "transparent", textAlign: "left", cursor: "pointer", fontSize: "16px", fontWeight: "600", color: v.s1.fg }}>
                          <span style={{ display: "block", height: "6px", borderRadius: "3px", marginBottom: "8px", background: v.s1.bar }}>
                          </span>Team</button>
                      </li>
                      <li style={{ flex: "1", minWidth: "0" }}>
                        <button type="button" onClick={v.s2.go} aria-current={v.s2.cur} style={{ display: "block", width: "100%", minHeight: "48px", padding: "0", border: "0", background: "transparent", textAlign: "left", cursor: "pointer", fontSize: "16px", fontWeight: "600", color: v.s2.fg }}>
                          <span style={{ display: "block", height: "6px", borderRadius: "3px", marginBottom: "8px", background: v.s2.bar }}>
                          </span>Details</button>
                      </li>
                      <li style={{ flex: "1", minWidth: "0" }}>
                        <button type="button" onClick={v.s3.go} aria-current={v.s3.cur} style={{ display: "block", width: "100%", minHeight: "48px", padding: "0", border: "0", background: "transparent", textAlign: "left", cursor: "pointer", fontSize: "16px", fontWeight: "600", color: v.s3.fg }}>
                          <span style={{ display: "block", height: "6px", borderRadius: "3px", marginBottom: "8px", background: v.s3.bar }}>
                          </span>Level</button>
                      </li>
                    </ol>
                    {v.is1 ? (<>
                      <form onSubmit={v.next} style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                        <fieldset style={{ border: "0", margin: "0", padding: "0", minWidth: "0" }}>
                          <legend style={{ padding: "0", marginBottom: "8px", fontSize: "17px", fontWeight: "600" }}>How are you joining?</legend>
                          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            <label className="ch" style={{ display: "flex", gap: "14px", alignItems: "flex-start", minHeight: "50px", boxSizing: "border-box", padding: "16px 18px", borderRadius: "12px", boxShadow: v.hCap.sh, background: v.hCap.bg, fontSize: "18px", fontWeight: "600", lineHeight: "1.4" }}>
                              <input type="radio" name="how" value="captain" checked={v.hCap.on} onChange={v.hCap.pick} style={{ width: "22px", height: "22px", margin: "2px 0 0", flex: "none", accentColor: "var(--npa-red)" }} />
                              <span>
                                I am bringing a team
                                <br />
                                <span style={{ fontWeight: "400", fontSize: "16px", color: "var(--npa-muted)" }}>You are the captain and the main contact.</span>
                              </span>
                            </label>
                            <label className="ch" style={{ display: "flex", gap: "14px", alignItems: "flex-start", minHeight: "50px", boxSizing: "border-box", padding: "16px 18px", borderRadius: "12px", boxShadow: v.hOn.sh, background: v.hOn.bg, fontSize: "18px", fontWeight: "600", lineHeight: "1.4" }}>
                              <input type="radio" name="how" value="player" checked={v.hOn.on} onChange={v.hOn.pick} style={{ width: "22px", height: "22px", margin: "2px 0 0", flex: "none", accentColor: "var(--npa-red)" }} />
                              <span>
                                I am on a team
                                <br />
                                <span style={{ fontWeight: "400", fontSize: "16px", color: "var(--npa-muted)" }}>Your captain is signing the team up.</span>
                              </span>
                            </label>
                            <label className="ch" style={{ display: "flex", gap: "14px", alignItems: "flex-start", minHeight: "50px", boxSizing: "border-box", padding: "16px 18px", borderRadius: "12px", boxShadow: v.hNeed.sh, background: v.hNeed.bg, fontSize: "18px", fontWeight: "600", lineHeight: "1.4" }}>
                              <input type="radio" name="how" value="need" checked={v.hNeed.on} onChange={v.hNeed.pick} style={{ width: "22px", height: "22px", margin: "2px 0 0", flex: "none", accentColor: "var(--npa-red)" }} />
                              <span>
                                I need a team
                                <br />
                                <span style={{ fontWeight: "400", fontSize: "16px", color: "var(--npa-muted)" }}>We will look for a team in your district.</span>
                              </span>
                            </label>
                          </div>
                        </fieldset>
                        {v.isCap ? (<>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "18px" }}>
                            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "17px", fontWeight: "600" }}>
                              <span>Team name</span>
                              <input name="team" type="text" autoComplete="off" required value={v.v.team} onChange={v.set.team} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "18px", background: "#fff", color: "var(--npa-charcoal)" }} />
                            </label>
                            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "17px", fontWeight: "600" }}>
                              <span>Players so far, including you</span>
                              <input name="size" type="number" autoComplete="off" required min="1" max="8" value={v.v.size} onChange={v.set.size} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "18px", background: "#fff", color: "var(--npa-charcoal)" }} />
                            </label>
                          </div>
                        </>) : null}
                        {v.isOn ? (<>
                          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "17px", fontWeight: "600" }}>
                            <span>Your team or captain</span>
                            <input name="team" type="text" autoComplete="off" required value={v.v.team} onChange={v.set.team} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "18px", background: "#fff", color: "var(--npa-charcoal)" }} />
                          </label>
                        </>) : null}
                        <fieldset style={{ border: "0", margin: "0", padding: "0", minWidth: "0" }}>
                          <legend style={{ padding: "0", marginBottom: "8px", fontSize: "17px", fontWeight: "600" }}>Division</legend>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                            <label className="ch" style={{ display: "flex", gap: "14px", alignItems: "center", minHeight: "50px", boxSizing: "border-box", padding: "0 16px", borderRadius: "12px", boxShadow: v.dW.sh, background: v.dW.bg, fontSize: "18px", fontWeight: "600", lineHeight: "1.4" }}>
                              <input type="radio" name="div" required value="w" checked={v.dW.on} onChange={v.dW.pick} style={{ width: "22px", height: "22px", margin: "0", flex: "none", accentColor: "var(--npa-red)" }} />
                              <span>Women's</span>
                            </label>
                            <label className="ch" style={{ display: "flex", gap: "14px", alignItems: "center", minHeight: "50px", boxSizing: "border-box", padding: "0 16px", borderRadius: "12px", boxShadow: v.dM.sh, background: v.dM.bg, fontSize: "18px", fontWeight: "600", lineHeight: "1.4" }}>
                              <input type="radio" name="div" required value="m" checked={v.dM.on} onChange={v.dM.pick} style={{ width: "22px", height: "22px", margin: "0", flex: "none", accentColor: "var(--npa-red)" }} />
                              <span>Men's</span>
                            </label>
                          </div>
                        </fieldset>
                        <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
                          <button type="submit" className="bp" style={{ flex: "1", minHeight: "52px", border: "0", borderRadius: "8px", padding: "0 20px", fontSize: "18px", fontWeight: "600", cursor: "pointer" }}>Next: your details</button>
                        </div>
                        <FormExtras error={this.state.error} />
                      </form>
                    </>) : null}
                    {v.is2 ? (<>
                      <form onSubmit={v.next} style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "17px", fontWeight: "600" }}>
                          <span>Your name</span>
                          <input name="fullname" type="text" autoComplete="name" required value={v.v.fullname} onChange={v.set.fullname} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "18px", background: "#fff", color: "var(--npa-charcoal)" }} />
                        </label>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "18px" }}>
                          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "17px", fontWeight: "600" }}>
                            <span>Email</span>
                            <input name="email" type="email" autoComplete="email" required value={v.v.email} onChange={v.set.email} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "18px", background: "#fff", color: "var(--npa-charcoal)" }} />
                          </label>
                          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "17px", fontWeight: "600" }}>
                            <span>
                              {"Phone "}
                              <span style={{ fontWeight: "400", color: "#6B665D" }}>(optional)</span>
                            </span>
                            <input name="phone" type="tel" autoComplete="tel" value={v.v.phone} onChange={v.set.phone} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "18px", background: "#fff", color: "var(--npa-charcoal)" }} />
                          </label>
                        </div>
                        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "17px", fontWeight: "600" }}>
                          <span>Your district</span>
                          <select value={v.v.dist} onChange={v.set.dist} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "18px", background: "#fff", color: "var(--npa-charcoal)" }}>
                            <option value="0">Not sure yet</option>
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
                        <p style={{ margin: "-10px 0 0", fontSize: "16px", color: "var(--npa-muted)" }}>
                          {"Not sure which one is yours? "}
                          <Link href="/districts" style={{ fontWeight: "600" }}>Find it on the map</Link>
                        </p>
                        <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
                          <button type="button" className="bs" onClick={v.back} style={{ minHeight: "52px", border: "0", borderRadius: "8px", padding: "0 20px", fontSize: "18px", fontWeight: "600", cursor: "pointer" }}>Back</button>
                          <button type="submit" className="bp" style={{ flex: "1", minHeight: "52px", border: "0", borderRadius: "8px", padding: "0 20px", fontSize: "18px", fontWeight: "600", cursor: "pointer" }}>Next: your level</button>
                        </div>
                        <FormExtras error={this.state.error} />
                      </form>
                    </>) : null}
                    {v.is3 ? (<>
                      <form onSubmit={v.next} style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                        <fieldset style={{ border: "0", margin: "0", padding: "0", minWidth: "0" }}>
                          <legend style={{ padding: "0", marginBottom: "8px", fontSize: "17px", fontWeight: "600" }}>Do you have a DUPR rating?</legend>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                            <label className="ch" style={{ display: "flex", gap: "14px", alignItems: "center", minHeight: "50px", boxSizing: "border-box", padding: "0 16px", borderRadius: "12px", boxShadow: v.rY.sh, background: v.rY.bg, fontSize: "18px", fontWeight: "600", lineHeight: "1.4" }}>
                              <input type="radio" name="dupr" required value="yes" checked={v.rY.on} onChange={v.rY.pick} style={{ width: "22px", height: "22px", margin: "0", flex: "none", accentColor: "var(--npa-red)" }} />
                              <span>Yes</span>
                            </label>
                            <label className="ch" style={{ display: "flex", gap: "14px", alignItems: "center", minHeight: "50px", boxSizing: "border-box", padding: "0 16px", borderRadius: "12px", boxShadow: v.rN.sh, background: v.rN.bg, fontSize: "18px", fontWeight: "600", lineHeight: "1.4" }}>
                              <input type="radio" name="dupr" required value="no" checked={v.rN.on} onChange={v.rN.pick} style={{ width: "22px", height: "22px", margin: "0", flex: "none", accentColor: "var(--npa-red)" }} />
                              <span>Not yet</span>
                            </label>
                          </div>
                        </fieldset>
                        {v.hasD ? (<>
                          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "17px", fontWeight: "600" }}>
                            <span>Your DUPR</span>
                            <input name="rating" type="number" autoComplete="off" required min="2" max="8" step="0.01" placeholder="3.42" value={v.v.rating} onChange={v.set.rating} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid #CFC7B7", borderRadius: "8px", fontSize: "18px", background: "#fff", color: "var(--npa-charcoal)" }} />
                          </label>
                          <p style={{ margin: "-10px 0 0", fontSize: "16px", lineHeight: "1.45", color: "var(--npa-muted)" }}>{v.ratingNote}</p>
                        </>) : null}
                        {v.noD ? (<>
                          <p style={{ margin: "0", padding: "16px 18px", borderRadius: "12px", background: "var(--npa-cream)", lineHeight: "1.45" }}>No problem. You will get an 11-question self-rating, and the NPA reviews it to set your starting number.</p>
                        </>) : null}
                        <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
                          <button type="button" className="bs" onClick={v.back} style={{ minHeight: "52px", border: "0", borderRadius: "8px", padding: "0 20px", fontSize: "18px", fontWeight: "600", cursor: "pointer" }}>Back</button>
                          <button type="submit" className="bp" style={{ flex: "1", minHeight: "52px", border: "0", borderRadius: "8px", padding: "0 20px", fontSize: "18px", fontWeight: "600", cursor: "pointer" }}>Send my sign-up</button>
                        </div>
                        <FormExtras error={this.state.error} />
                      </form>
                    </>) : null}
                  </>) : null}
                  {v.sent ? (<>
                    <div role="status" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                      <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(44px, 5cqw, 64px)", lineHeight: ".95", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>
                        {"You're on the list, "}{v.first}
                      </strong>
                      <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)" }}>{v.doneNote}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "8px" }}>
                        <Link className="bp" href="/league" style={{ display: "inline-flex", alignItems: "center", minHeight: "50px", padding: "0 20px", borderRadius: "8px", fontSize: "17px", fontWeight: "600", textDecoration: "none" }}>Learn the format</Link>
                        <button type="button" className="bs" onClick={v.reset} style={{ minHeight: "50px", border: "0", borderRadius: "8px", padding: "0 20px", fontSize: "17px", fontWeight: "600", cursor: "pointer" }}>Sign up someone else</button>
                      </div>
                    </div>
                  </>) : null}
                </div>
                <aside id="cost" aria-label="What it costs" style={{ flex: "1 1 360px", minWidth: "0", boxSizing: "border-box", background: "var(--npa-charcoal)", color: "var(--npa-cream)", borderRadius: "24px", padding: "clamp(22px, 2.4cqw, 34px)", scrollMarginTop: "100px" }}>
                  <h2 style={{ margin: "0", fontSize: "21px", fontWeight: "600", lineHeight: "1.3" }}>What you'd pay in 2027</h2>
                  <p style={{ margin: "14px 0 8px", fontSize: "16px", color: "#C9C3B6" }}>If your team plays through</p>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.2fr) minmax(0, .8fr)", gap: "4px", padding: "4px", borderRadius: "12px", background: "#3A3A3A" }}>
                    <button type="button" onClick={v.g0.go} aria-pressed={v.g0.on} style={{ minHeight: "44px", border: "0", borderRadius: "8px", padding: "0 2px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.g0.bg, color: v.g0.fg }}>Districts</button>
                    <button type="button" onClick={v.g1.go} aria-pressed={v.g1.on} style={{ minHeight: "44px", border: "0", borderRadius: "8px", padding: "0 2px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.g1.bg, color: v.g1.fg }}>Sectionals</button>
                    <button type="button" onClick={v.g2.go} aria-pressed={v.g2.on} style={{ minHeight: "44px", border: "0", borderRadius: "8px", padding: "0 2px", cursor: "pointer", fontSize: "16px", fontWeight: "600", background: v.g2.bg, color: v.g2.fg }}>State</button>
                  </div>
                  <div style={{ marginTop: "14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "14px 0", borderBottom: "1px solid #4B4B4B" }}>
                      <span style={{ lineHeight: "1.35" }}>
                        <strong style={{ fontWeight: "600" }}>NPA membership</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "#C9C3B6" }}>Good for a year</span>
                      </span>
                      <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>$15</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "14px 0", borderBottom: "1px solid #4B4B4B" }}>
                      <span style={{ lineHeight: "1.35" }}>
                        <strong style={{ fontWeight: "600" }}>League</strong>
                        <br />
                        <span style={{ fontSize: "16px", color: "#C9C3B6" }}>The 8-week district season</span>
                      </span>
                      <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>$45</strong>
                    </div>
                    {v.has1 ? (<>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "14px 0", borderBottom: "1px solid #4B4B4B" }}>
                        <span style={{ lineHeight: "1.35" }}>
                          <strong style={{ fontWeight: "600" }}>Sectionals</strong>
                          <br />
                          <span style={{ fontSize: "16px", color: "#C9C3B6" }}>May 8</span>
                        </span>
                        <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>$30</strong>
                      </div>
                    </>) : null}
                    {v.has2 ? (<>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "14px 0", borderBottom: "1px solid #4B4B4B" }}>
                        <span style={{ lineHeight: "1.35" }}>
                          <strong style={{ fontWeight: "600" }}>State Championship</strong>
                          <br />
                          <span style={{ fontSize: "16px", color: "#C9C3B6" }}>May 29</span>
                        </span>
                        <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>$30</strong>
                      </div>
                    </>) : null}
                  </div>
                  <div aria-live="polite" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingTop: "20px" }}>
                    <span style={{ fontWeight: "600" }}>Per player</span>
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "76px", lineHeight: ".85", color: "#E5B53C" }}>{v.total}</span>
                  </div>
                  <p style={{ margin: "20px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#C9C3B6" }}>Host clubs set their own court fees, which are separate. This form does not take payment.</p>
                </aside>
              </div>
            </div>
          </section>
          {/* MEMBERSHIP */}
          <section id="membership" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "40px 72px" }}>
              <div style={{ flex: "1 1 360px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>What $15 a year gets you</h2>
                <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Every league player is an NPA member. Membership runs for a year and covers more than the season.</p>
              </div>
              <ul style={{ flex: "2 1 520px", minWidth: "0", listStyle: "none", margin: "0", padding: "0" }}>
                <li style={{ display: "flex", gap: "14px", borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: "none", marginTop: "1px" }}>
                    <circle cx="12" cy="12" r="11" fill="#FBEDEF" />
                    <path d="M7.5 12.5l3 3 6-6.5" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    <strong style={{ fontWeight: "600", fontSize: "20px", color: "var(--npa-ink)" }}>League and tournament eligibility</strong>
                    <br />
                    <span style={{ color: "var(--npa-muted)" }}>Members can enter NPA leagues and tournaments.</span>
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: "none", marginTop: "1px" }}>
                    <circle cx="12" cy="12" r="11" fill="#FBEDEF" />
                    <path d="M7.5 12.5l3 3 6-6.5" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    <strong style={{ fontWeight: "600", fontSize: "20px", color: "var(--npa-ink)" }}>An NPA skill rating</strong>
                    <br />
                    <span style={{ color: "var(--npa-muted)" }}>On the same scale as DUPR, built from your league scores.</span>
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: "none", marginTop: "1px" }}>
                    <circle cx="12" cy="12" r="11" fill="#FBEDEF" />
                    <path d="M7.5 12.5l3 3 6-6.5" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    <strong style={{ fontWeight: "600", fontSize: "20px", color: "var(--npa-ink)" }}>A place in the state rankings</strong>
                    <br />
                    <span style={{ color: "var(--npa-muted)" }}>Points for every line you play, on one statewide table.</span>
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: "none", marginTop: "1px" }}>
                    <circle cx="12" cy="12" r="11" fill="#FBEDEF" />
                    <path d="M7.5 12.5l3 3 6-6.5" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    <strong style={{ fontWeight: "600", fontSize: "20px", color: "var(--npa-ink)" }}>Discounts at NPA clubs</strong>
                    <br />
                    <span style={{ color: "var(--npa-muted)" }}>For members, at participating clubs.</span>
                  </span>
                </li>
              </ul>
            </div>
          </section>
          {/* NEXT */}
          <section id="next" style={{ background: "var(--npa-charcoal)", color: "var(--npa-cream)", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-cream)", textWrap: "balance" }}>After you sign up</h2>
              <ol style={{ listStyle: "none", margin: "44px 0 0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "32px 24px" }}>
                <li style={{ borderTop: "3px solid var(--npa-gold)", paddingTop: "18px" }}>
                  <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1", color: "#E5B53C" }}>1</strong>
                  <h3 style={{ margin: "10px 0 4px", fontSize: "21px", fontWeight: "600" }}>We get in touch</h3>
                  <p style={{ margin: "0", color: "#C9C3B6" }}>Your District Coordinator follows up about your team, your division and where you will play.</p>
                </li>
                <li style={{ borderTop: "3px solid var(--npa-gold)", paddingTop: "18px" }}>
                  <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1", color: "#E5B53C" }}>2</strong>
                  <h3 style={{ margin: "10px 0 4px", fontSize: "21px", fontWeight: "600" }}>You get your rating</h3>
                  <p style={{ margin: "0", color: "#C9C3B6" }}>It starts at your DUPR, or from the self-rating if you do not have one.</p>
                </li>
                <li style={{ borderTop: "3px solid var(--npa-gold)", paddingTop: "18px" }}>
                  <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1", color: "#E5B53C" }}>3</strong>
                  <h3 style={{ margin: "10px 0 4px", fontSize: "21px", fontWeight: "600" }}>You play</h3>
                  <p style={{ margin: "0", color: "#C9C3B6" }}>The district season runs from March 8 to May 2, with one match per league night.</p>
                </li>
              </ol>
            </div>
          </section>
          {/* FAQ */}
          <section id="faq" style={{ padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "40px 72px" }}>
              <div style={{ flex: "1 1 300px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Before you sign up</h2>
              </div>
              <div style={{ flex: "999 1 560px", minWidth: "0" }}>
                <details open style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    How many players does a team need?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>Four play in each round, and a roster can go up to 8. You can change players between rounds.</p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    Which division will I be in?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>
                    {"Divisions go by the combined DUPR of a team's top four players, with a cap on each player. "}
                    <Link href="/league">Try the division finder</Link>
                    {" to see where your team lands."}
                  </p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    Is anyone too good to play?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>Players rated above 5.5 are not eligible, and the highest division has a 5.0 player cap.</p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    What are the Sectionals and State fees for?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>They are entry fees of $30 each, and you only pay them if your team advances.</p>
                </details>
                <details style={{ borderTop: "1px solid var(--npa-line)", padding: "20px 0" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", minHeight: "32px", fontSize: "20px", fontWeight: "600", color: "var(--npa-ink)" }}>
                    I run a facility. Is this the right form?
                    <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p style={{ margin: "8px 48px 0 0", color: "var(--npa-muted)" }}>
                    {"No, use the "}
                    <Link href="/facilities">facilities page</Link>. It has its own form and covers how hosting works.</p>
                </details>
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
                <a className="fl" href="#cost">Membership and fees</a>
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
