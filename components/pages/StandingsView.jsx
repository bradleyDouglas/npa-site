'use client';

import { Component, Fragment } from 'react';
import Link from 'next/link';
import { contact } from '@/lib/site';
import Logo from '@/components/site/Logo';

const SECTION = ['Northeast', 'Southeast', 'Central', 'West'];
const DISTRICTS = [["Omaha North", 0, 3], ["Omaha South", 0, 3], ["Norfolk", 0, 1], ["South Sioux City", 0, 1], ["Lincoln North", 1, 2], ["Lincoln South", 1, 2], ["York", 1, 1], ["Beatrice-Crete", 1, 1], ["Nebraska City-Falls City", 1, 2], ["Columbus", 2, 1], ["Grand Island", 2, 2], ["Hastings", 2, 1], ["Kearney", 2, 2], ["Lexington", 2, 1], ["Loup Valley", 2, 1], ["North Platte", 3, 2], ["McCook", 3, 1], ["Sandhills", 3, 1], ["Scottsbluff", 3, 2], ["Sidney-Kimball", 3, 1], ["Alliance-Chadron", 3, 1]];
const TEAMS = ['Kitchen Crew', 'Third Shot Club', 'Net Results', 'Baseline Company', 'The Lobbyists', 'Sideout Social', 'Paddle Theory', 'Drop Zone', 'Soft Hands', 'Crosscourt Crew', 'Rally Union', 'Court Report', 'Two Bounce Rule', 'Banger Theory', 'Stack Attack', 'Slow Rollers'];
const FIRST = ['Alex', 'Jordan', 'Casey', 'Taylor', 'Morgan', 'Riley', 'Jamie', 'Drew', 'Avery', 'Quinn', 'Reese', 'Skyler', 'Parker', 'Rowan', 'Emerson', 'Hayden', 'Kendall', 'Logan', 'Peyton', 'Sawyer'];
const DATES = ['Mar 8', 'Mar 15', 'Mar 22', 'Mar 29', 'Apr 5', 'Apr 12', 'Apr 19', 'Apr 26'];
const LEVELS = ['3.0', '3.5', '4.0', '4.5'];
const PLAYED = 5;
const maker = (seed) => { let x = (seed * 7919 + 104729) % 2147483647; return () => { x = (x * 48271) % 2147483647; return x / 2147483647; }; };
function buildLeague(dist, sex, div) {
  const rnd = maker(dist * 97 + sex * 13 + div * 31 + 5);
  for (let i = 0; i < 6; i++) rnd();
  const size = DISTRICTS[dist - 1][2] > 1 ? 8 : 6;
  const pool = TEAMS.slice(), teams = [];
  while (teams.length < size) teams.push({ name: pool.splice(Math.floor(rnd() * pool.length), 1)[0], skill: rnd(), w: 0, l: 0, lw: 0, ll: 0, diff: 0, games: [], beat: {} });
  const ring = teams.map((_, i) => i);
  for (let wk = 0; wk < 8; wk++) {
    for (let i = 0; i < size / 2; i++) {
      const a = teams[ring[i]], b = teams[ring[size - 1 - i]];
      if (wk >= PLAYED) { a.games.push({ wk, opp: b.name }); b.games.push({ wk, opp: a.name }); continue; }
      const p = 0.5 + (a.skill - b.skill) * 0.38;
      let la = 0, d = 0;
      for (let n = 0; n < 6; n++) { const win = rnd() < p, gap = 1 + Math.floor(rnd() * 12); la += win ? 1 : 0; d += win ? gap : -gap; }
      const extra = la === 3 ? (rnd() < p ? 1 : 0) : 0, lb = 6 - la;
      const sa = la + (la === 3 ? extra : 0), sb = lb + (la === 3 ? 1 - extra : 0), aw = sa > sb;
      a.w += aw ? 1 : 0; a.l += aw ? 0 : 1; b.w += aw ? 0 : 1; b.l += aw ? 1 : 0;
      a.lw += la; a.ll += lb; b.lw += lb; b.ll += la; a.diff += d; b.diff -= d;
      a.beat[b.name] = (a.beat[b.name] || 0) + (aw ? 1 : 0); b.beat[a.name] = (b.beat[a.name] || 0) + (aw ? 0 : 1);
      a.games.push({ wk, opp: b.name, us: sa, them: sb }); b.games.push({ wk, opp: a.name, us: sb, them: sa });
    }
    ring.splice(1, 0, ring.pop());
  }
  const h2h = (t) => teams.filter((o) => o !== t && o.w === t.w && o.lw === t.lw).reduce((n, o) => n + (t.beat[o.name] || 0) - (o.beat[t.name] || 0), 0);
  teams.forEach((t) => { t.h = h2h(t); });
  return teams.sort((x, y) => y.w - x.w || y.lw - x.lw || y.h - x.h || y.diff - x.diff);
}
const PEOPLE = (() => {
  const rnd = maker(2027), out = [], used = {};
  while (out.length < 90) {
    const name = FIRST[Math.floor(rnd() * FIRST.length)] + ' ' + 'ABCDEFGHKLMNPRSTVW'[Math.floor(rnd() * 18)] + '.';
    const d = Math.floor(rnd() * DISTRICTS.length);
    if (used[name]) continue;
    used[name] = 1;
    const base = Math.floor(rnd() * 4), pts = [0, 0, 0, 0], skill = 0.3 + rnd() * 0.45;
    const play = (lvl, lines) => { for (let i = 0; i < lines; i++) pts[lvl] += rnd() < skill ? 10 : 3; };
    play(base, 6 + Math.floor(rnd() * 10));
    if (rnd() < 0.35 && base < 3) play(base + 1, 3 + Math.floor(rnd() * 6));
    out.push({ name, d, pts, total: pts.reduce((x, y) => x + y, 0) });
  }
  return out;
})();
export default class StandingsView extends Component {
  state = { tab: null, dist: 2, sex: 0, div: 1, team: '', from: 0, find: '', key: 0, menu: false, w: 1440 };
  rootRef = (el) => { this.el = el; };
  componentDidMount() {
    if (!this.el) return;
    const read = () => { const w = this.el && this.el.clientWidth; if (w && w !== this.state.w) this.setState({ w }); };
    read();
    if (typeof ResizeObserver !== 'undefined') { this.ro = new ResizeObserver(read); this.ro.observe(this.el); }
  }
  componentWillUnmount() { if (this.ro) this.ro.disconnect(); }
  renderVals() {
    const s = Object.assign({}, this.state, { tab: this.state.tab ?? (this.props.startTab === 'players' ? 1 : 0) }), wide = s.w >= 1020, pre = (this.props.mode ?? 'season') === 'preseason';
    const raw = DISTRICTS[s.dist - 1], spots = raw[2], sec = SECTION[raw[1]];
    const seg = (k, i) => ({ on: s[k] === i, bg: s[k] === i ? '#2B2B2B' : 'transparent', fg: s[k] === i ? '#FFFFFF' : '#4A4641', go: () => this.setState({ [k]: i, team: '' }) });
    const tab = (i) => ({ on: s.tab === i, bg: s.tab === i ? '#FFFFFF' : '#3A3A3A', fg: s.tab === i ? '#1F1E1D' : '#F4EEE1', go: () => this.setState({ tab: i }) });
    const table = buildLeague(s.dist, s.sex, s.div), chosen = table.find((t) => t.name === s.team) || table[0];
    const rows = table.map((t, i) => ({ pos: i + 1, name: t.name, rec: t.w + '-' + t.l, lines: t.lw + '-' + t.ll, diff: (t.diff > 0 ? '+' : '') + t.diff, badge: i < spots ? '#B3122E' : '#F4EEE1', badgeFg: i < spots ? '#FFFFFF' : '#4A4641', bg: t === chosen ? '#FAF7F0' : '#FFFFFF', pick: () => this.setState({ team: t.name }) }));
    const games = chosen.games.map((g) => ({ date: DATES[g.wk], opp: g.opp, res: g.us === undefined ? 'To play' : (g.us > g.them ? 'W ' : 'L ') + g.us + '-' + g.them, bg: g.us === undefined ? 'transparent' : g.us > g.them ? '#B3122E' : '#FFFFFF', fg: g.us === undefined ? '#57534C' : g.us > g.them ? '#FFFFFF' : '#2B2B2B' }));
    const val = (p) => (s.key === 0 ? p.total : p.pts[s.key - 1]);
    const ranked = PEOPLE.filter((p) => val(p) > 0).sort((x, y) => val(y) - val(x) || (x.name < y.name ? -1 : 1));
    let last = null, place = 0;
    const placed = ranked.map((p, i) => { if (val(p) !== last) { place = i + 1; last = val(p); } return { p, place }; });
    const needle = s.find.trim().toLowerCase();
    const people = placed.filter((x) => (s.from === 0 || x.p.d === s.from - 1) && (!needle || x.p.name.toLowerCase().indexOf(needle) >= 0)).slice(0, 15).map((x) => ({ pos: x.place, name: x.p.name, district: DISTRICTS[x.p.d][0], p0: x.p.pts[0] || '', p1: x.p.pts[1] || '', p2: x.p.pts[2] || '', p3: x.p.pts[3] || '', pts: val(x.p), bg: '#FFFFFF' }));
    const days = this.props.days ?? 0;
    return {
      rootRef: this.rootRef, menu: s.menu, menuOpen: s.menu && !wide,
      toggleMenu: () => this.setState({ menu: !s.menu }), closeMenu: () => this.setState({ menu: false }),
      live: !pre, pre, days: String(days), t0: tab(0), t1: tab(1),
      showTeams: !pre && s.tab === 0, showPlayers: !pre && s.tab === 1, preTeams: pre && s.tab === 0, prePlayers: pre && s.tab === 1,
      dist: String(s.dist), setDist: (e) => this.setState({ dist: Number(e.target.value), team: '' }),
      x0: seg('sex', 0), x1: seg('sex', 1), v0: seg('div', 0), v1: seg('div', 1), v2: seg('div', 2), v3: seg('div', 3),
      title: raw[0], spotNote: 'Top ' + (spots === 1 ? 'team goes' : spots + ' go') + ' to the ' + sec + ' Sectional', rows,
      team: { name: chosen.name, sub: chosen.w + '-' + chosen.l + ', ' + (table.indexOf(chosen) + 1) + ' of ' + table.length, games },
      from: String(s.from), setFrom: (e) => this.setState({ from: Number(e.target.value) }), find: s.find, setFind: (e) => this.setState({ find: e.target.value }),
      k0: seg('key', 0), k1: seg('key', 1), k2: seg('key', 2), k3: seg('key', 3), k4: seg('key', 4),
      rankTitle: (s.from === 0 ? 'Nebraska' : DISTRICTS[s.from - 1][0]) + (s.key === 0 ? ', all levels' : ', level ' + LEVELS[s.key - 1]), ptsHead: s.key === 0 ? 'Total' : 'At ' + LEVELS[s.key - 1], people, nobody: people.length === 0,
      spots: String(spots), preNote: (spots === 1 ? 'team' : 'teams') + ' per division will go from ' + raw[0] + ' to the ' + sec + ' Sectional on May 8.'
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
                  <a className="lk" href="#standings" aria-current="page" style={{ color: "var(--npa-red)" }}>Standings</a>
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
                <Link className="lk" href="/districts" style={{ padding: "10px 0" }}>Districts</Link>
                <a className="lk" href="#standings" style={{ padding: "10px 0" }}>Standings</a>
                <Link className="lk" href="/join" style={{ padding: "10px 0" }}>Cost</Link>
                <Link className="lk" href="/facilities" style={{ padding: "10px 0" }}>For facilities</Link>
                <Link className="bp" href="/join" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "48px", borderRadius: "8px", textDecoration: "none", marginTop: "8px" }}>Join the league</Link>
              </nav>
            </>) : null}
          </div>
        </header>
        <main id="content">
          {/* HERO */}
          <section id="standings" style={{ background: "var(--npa-charcoal)", color: "var(--npa-cream)", padding: "clamp(136px, 11.4cqw, 164px) clamp(20px, 2.2cqw, 32px) 0" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 64px", justifyContent: "space-between", alignItems: "flex-end" }}>
                <h1 style={{ flex: "1 1 420px", margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(50px, 6.9cqw, 100px)", lineHeight: ".94", letterSpacing: "-.01em", textTransform: "uppercase", textWrap: "balance" }}>Standings and rankings</h1>
                {v.live ? (<>
                  <div style={{ textAlign: "left" }}>
                    <span style={{ display: "block", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "44px", lineHeight: "1" }}>Week 5 of 8</span>
                    <span style={{ color: "#C9C3B6" }}>2027 district season</span>
                  </div>
                </>) : null}
                {v.pre ? (<>
                  <div style={{ textAlign: "left" }}>
                    <span style={{ display: "block", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(90px, 9cqw, 132px)", lineHeight: ".8", color: "#E5B53C" }}>{v.days}</span>
                    <span style={{ display: "block", marginTop: "14px", fontSize: "20px" }}>days until the first matches on March 8</span>
                  </div>
                </>) : null}
              </div>
              {v.live ? (<>
                <p style={{ margin: "28px 0 0", display: "inline-block", background: "var(--npa-gold)", color: "var(--npa-ink)", borderRadius: "8px", padding: "8px 14px", fontSize: "17px", fontWeight: "600", lineHeight: "1.4" }}>Sample data. The teams, players and results here are made up to show the design.</p>
              </>) : null}
              <div role="group" aria-label="Choose a table" style={{ display: "flex", gap: "6px", marginTop: "36px" }}>
                <button type="button" onClick={v.t0.go} aria-pressed={v.t0.on} style={{ minHeight: "60px", border: "0", borderRadius: "12px 12px 0 0", padding: "0 clamp(18px, 2.4cqw, 34px)", cursor: "pointer", fontSize: "20px", fontWeight: "600", background: v.t0.bg, color: v.t0.fg }}>Team standings</button>
                <button type="button" onClick={v.t1.go} aria-pressed={v.t1.on} style={{ minHeight: "60px", border: "0", borderRadius: "12px 12px 0 0", padding: "0 clamp(18px, 2.4cqw, 34px)", cursor: "pointer", fontSize: "20px", fontWeight: "600", background: v.t1.bg, color: v.t1.fg }}>Player rankings</button>
              </div>
            </div>
          </section>
          {v.showTeams ? (<>
            {/* TEAMS */}
            <section id="teams" style={{ padding: "36px clamp(20px, 2.2cqw, 32px) clamp(72px, 7.2cqw, 104px)" }}>
              <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px 20px", alignItems: "flex-end" }}>
                  <div style={{ flex: "1 1 240px", minWidth: "0" }}>
                    <span style={{ display: "block", marginBottom: "6px", fontSize: "16px", fontWeight: "600" }}>District</span>
                    <select aria-label="District" value={v.dist} onChange={v.setDist} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 12px", border: "1px solid #CFC7B7", borderRadius: "8px", background: "#fff", fontSize: "18px", color: "var(--npa-charcoal)" }}>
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
                  </div>
                  <div style={{ flex: "1 1 220px", minWidth: "0" }}>
                    <span style={{ display: "block", marginBottom: "6px", fontSize: "16px", fontWeight: "600" }}>Division</span>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "4px", padding: "4px", borderRadius: "10px", background: "var(--npa-cream)" }}>
                      <button type="button" onClick={v.x0.go} aria-pressed={v.x0.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.x0.bg, color: v.x0.fg }}>Women's</button>
                      <button type="button" onClick={v.x1.go} aria-pressed={v.x1.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.x1.bg, color: v.x1.fg }}>Men's</button>
                    </div>
                  </div>
                  <div style={{ flex: "1 1 260px", minWidth: "0" }}>
                    <span style={{ display: "block", marginBottom: "6px", fontSize: "16px", fontWeight: "600" }}>Team DUPR</span>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "4px", padding: "4px", borderRadius: "10px", background: "var(--npa-cream)" }}>
                      <button type="button" onClick={v.v0.go} aria-pressed={v.v0.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.v0.bg, color: v.v0.fg }}>12</button>
                      <button type="button" onClick={v.v1.go} aria-pressed={v.v1.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.v1.bg, color: v.v1.fg }}>14</button>
                      <button type="button" onClick={v.v2.go} aria-pressed={v.v2.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.v2.bg, color: v.v2.fg }}>16</button>
                      <button type="button" onClick={v.v3.go} aria-pressed={v.v3.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.v3.bg, color: v.v3.fg }}>18</button>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start", marginTop: "32px" }}>
                  <div style={{ flex: "999 1 640px", minWidth: "0" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "4px 24px" }}>
                      <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1.05", color: "var(--npa-ink)" }}>{v.title}</h2>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "16px", color: "var(--npa-muted)" }}>
                        <span style={{ width: "14px", height: "14px", borderRadius: "4px", background: "var(--npa-red)" }}>
                        </span>
                        {v.spotNote}
                      </span>
                    </div>
                    <table className="t" style={{ width: "100%", marginTop: "14px", borderTop: "2px solid var(--npa-charcoal)" }}>
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: "9%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "center" }}>
                            <span aria-label="Position">#</span>
                          </th>
                          <th scope="col" style={{ width: "39%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "left" }}>Team</th>
                          <th scope="col" style={{ width: "16%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Matches</th>
                          <th scope="col" style={{ width: "16%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Lines</th>
                          <th scope="col" className="hd" style={{ width: "20%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Points +/-</th>
                        </tr>
                      </thead>
                      <tbody>
                        {v.rows.map((r, i) => (<Fragment key={i}>
                          <tr className="rw">
                            <td style={{ padding: "12px 8px", lineHeight: "1.3", textAlign: "center", background: r.bg }}>
                              <span style={{ display: "inline-grid", placeItems: "center", width: "34px", height: "34px", borderRadius: "8px", fontWeight: "700", background: r.badge, color: r.badgeFg }}>{r.pos}</span>
                            </td>
                            <th scope="row" style={{ padding: "12px 8px", lineHeight: "1.3", background: r.bg }}>
                              <button type="button" className="tn" onClick={r.pick}>{r.name}</button>
                            </th>
                            <td style={{ padding: "12px 8px", lineHeight: "1.3", textAlign: "right", background: r.bg }}>
                              <strong style={{ fontWeight: "700", fontSize: "19px" }}>{r.rec}</strong>
                            </td>
                            <td style={{ padding: "12px 8px", lineHeight: "1.3", textAlign: "right", background: r.bg }}>{r.lines}</td>
                            <td className="hd" style={{ padding: "12px 8px", lineHeight: "1.3", textAlign: "right", background: r.bg }}>{r.diff}</td>
                          </tr>
                        </Fragment>))}
                      </tbody>
                    </table>
                    <p style={{ margin: "16px 0 0", fontSize: "16px", color: "var(--npa-muted)" }}>Ties go to lines won, then head-to-head, then point differential. Pick a team to see its season.</p>
                  </div>
                  <aside aria-live="polite" style={{ flex: "1 1 340px", minWidth: "0", boxSizing: "border-box", background: "var(--npa-cream)", borderRadius: "20px", padding: "clamp(20px, 2.2cqw, 28px)" }}>
                    <h3 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "34px", lineHeight: "1.05", color: "var(--npa-ink)" }}>{v.team.name}</h3>
                    <span style={{ color: "var(--npa-muted)" }}>{v.team.sub}</span>
                    <ol style={{ listStyle: "none", margin: "16px 0 0", padding: "0" }}>
                      {v.team.games.map((g, i) => (<Fragment key={i}>
                        <li style={{ display: "grid", gridTemplateColumns: "58px minmax(0, 1fr) auto", gap: "10px", alignItems: "center", minHeight: "50px", borderTop: "1px solid #DDD3BE" }}>
                          <span style={{ fontSize: "15px", color: "var(--npa-muted)" }}>{g.date}</span>
                          <span style={{ lineHeight: "1.25" }}>{g.opp}</span>
                          <strong style={{ minWidth: "62px", boxSizing: "border-box", textAlign: "center", fontWeight: "600", fontSize: "16px", borderRadius: "6px", padding: "4px 8px", background: g.bg, color: g.fg }}>{g.res}</strong>
                        </li>
                      </Fragment>))}
                    </ol>
                  </aside>
                </div>
              </div>
            </section>
          </>) : null}
          {v.showPlayers ? (<>
            {/* PLAYERS */}
            <section id="players" style={{ padding: "36px clamp(20px, 2.2cqw, 32px) clamp(72px, 7.2cqw, 104px)" }}>
              <div style={{ maxWidth: "1216px", margin: "0 auto" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px 20px", alignItems: "flex-end" }}>
                  <div style={{ flex: "1 1 220px", minWidth: "0" }}>
                    <span style={{ display: "block", marginBottom: "6px", fontSize: "16px", fontWeight: "600" }}>Find a player</span>
                    <input type="text" aria-label="Find a player" value={v.find} onChange={v.setFind} placeholder="Name" autoComplete="off" style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", border: "1px solid #CFC7B7", borderRadius: "8px", background: "#fff", fontSize: "18px", color: "var(--npa-charcoal)", padding: "0 14px" }} />
                  </div>
                  <div style={{ flex: "1 1 220px", minWidth: "0" }}>
                    <span style={{ display: "block", marginBottom: "6px", fontSize: "16px", fontWeight: "600" }}>From</span>
                    <select aria-label="District" value={v.from} onChange={v.setFrom} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 12px", border: "1px solid #CFC7B7", borderRadius: "8px", background: "#fff", fontSize: "18px", color: "var(--npa-charcoal)" }}>
                      <option value="0">All of Nebraska</option>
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
                  </div>
                  <div style={{ flex: "1 1 340px", minWidth: "0" }}>
                    <span style={{ display: "block", marginBottom: "6px", fontSize: "16px", fontWeight: "600" }}>Ranked by</span>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "4px", padding: "4px", borderRadius: "10px", background: "var(--npa-cream)" }}>
                      <button type="button" onClick={v.k0.go} aria-pressed={v.k0.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.k0.bg, color: v.k0.fg }}>All</button>
                      <button type="button" onClick={v.k1.go} aria-pressed={v.k1.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.k1.bg, color: v.k1.fg }}>3.0</button>
                      <button type="button" onClick={v.k2.go} aria-pressed={v.k2.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.k2.bg, color: v.k2.fg }}>3.5</button>
                      <button type="button" onClick={v.k3.go} aria-pressed={v.k3.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.k3.bg, color: v.k3.fg }}>4.0</button>
                      <button type="button" onClick={v.k4.go} aria-pressed={v.k4.on} style={{ minHeight: "44px", border: "0", borderRadius: "7px", padding: "0 4px", cursor: "pointer", fontSize: "17px", fontWeight: "600", background: v.k4.bg, color: v.k4.fg }}>4.5</button>
                    </div>
                  </div>
                </div>
                <h2 style={{ margin: "32px 0 0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1.05", color: "var(--npa-ink)" }}>{v.rankTitle}</h2>
                <table className="t" style={{ width: "100%", marginTop: "14px", borderTop: "2px solid var(--npa-charcoal)" }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: "8%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "center" }}>
                        <span aria-label="Rank">#</span>
                      </th>
                      <th scope="col" style={{ width: "30%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "left" }}>Player</th>
                      <th scope="col" className="hd" style={{ width: "12%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>3.0</th>
                      <th scope="col" className="hd" style={{ width: "12%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>3.5</th>
                      <th scope="col" className="hd" style={{ width: "12%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>4.0</th>
                      <th scope="col" className="hd" style={{ width: "12%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>4.5</th>
                      <th scope="col" style={{ width: "14%", padding: "12px 8px", lineHeight: "1.3", fontSize: "15px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>{v.ptsHead}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.people.map((r, i) => (<Fragment key={i}>
                      <tr className="rw">
                        <td style={{ padding: "12px 8px", lineHeight: "1.3", textAlign: "center", background: r.bg }}>
                          <strong style={{ fontWeight: "700" }}>{r.pos}</strong>
                        </td>
                        <th scope="row" style={{ padding: "12px 8px", lineHeight: "1.3", background: r.bg }}>
                          <strong style={{ fontWeight: "600" }}>{r.name}</strong>
                          <br />
                          <span style={{ fontSize: "16px", color: "var(--npa-muted)" }}>{r.district}</span>
                        </th>
                        <td className="hd" style={{ padding: "12px 8px", lineHeight: "1.3", textAlign: "right", background: r.bg }}>{r.p0}</td>
                        <td className="hd" style={{ padding: "12px 8px", lineHeight: "1.3", textAlign: "right", background: r.bg }}>{r.p1}</td>
                        <td className="hd" style={{ padding: "12px 8px", lineHeight: "1.3", textAlign: "right", background: r.bg }}>{r.p2}</td>
                        <td className="hd" style={{ padding: "12px 8px", lineHeight: "1.3", textAlign: "right", background: r.bg }}>{r.p3}</td>
                        <td style={{ padding: "12px 8px", lineHeight: "1.3", textAlign: "right", background: r.bg }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "28px", lineHeight: "1" }}>{r.pts}</strong>
                        </td>
                      </tr>
                    </Fragment>))}
                  </tbody>
                </table>
                {v.nobody ? (<>
                  <p style={{ margin: "24px 0 0", color: "var(--npa-muted)" }}>No ranked players match. Try another name or district.</p>
                </>) : null}
                <p style={{ margin: "16px 0 0", fontSize: "16px", color: "var(--npa-muted)" }}>Showing the top 15. Points come from every line played in the last 12 months.</p>
              </div>
            </section>
          </>) : null}
          {v.preTeams ? (<>
            {/* PRESEASON TEAMS */}
            <section id="preteams" style={{ padding: "56px clamp(20px, 2.2cqw, 32px) clamp(72px, 7.2cqw, 104px)" }}>
              <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "start" }}>
                <div>
                  <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>Every team starts 0-0</h2>
                  <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Standings open after the first league night. Until then, here is what your team is playing for.</p>
                  <div style={{ marginTop: "28px", background: "var(--npa-cream)", borderRadius: "20px", padding: "clamp(20px, 2.4cqw, 32px)" }}>
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontWeight: "600", fontSize: "17px" }}>
                      Your district
                      <select value={v.dist} onChange={v.setDist} style={{ minHeight: "50px", boxSizing: "border-box", width: "100%", padding: "0 12px", border: "1px solid #CFC7B7", borderRadius: "8px", background: "#fff", fontSize: "18px", color: "var(--npa-charcoal)" }}>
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
                    <div aria-live="polite" style={{ display: "flex", alignItems: "center", gap: "20px", marginTop: "22px" }}>
                      <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "100px", lineHeight: ".8", color: "var(--npa-red)" }}>{v.spots}</strong>
                      <span style={{ fontSize: "19px", lineHeight: "1.4" }}>{v.preNote}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 style={{ margin: "0 0 18px", fontSize: "22px", fontWeight: "600", color: "var(--npa-ink)" }}>How teams will be ordered</h3>
                  <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
                    <li style={{ display: "flex", gap: "20px", borderTop: "1px solid var(--npa-line)", padding: "18px 0" }}>
                      <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1", color: "var(--npa-red)", flex: "none", width: "26px" }}>1</strong>
                      <span>
                        <strong style={{ fontWeight: "600", fontSize: "20px", color: "var(--npa-ink)" }}>Match record</strong>
                        <br />
                        <span style={{ color: "var(--npa-muted)" }}>Win the night and you move up.</span>
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "20px", borderTop: "1px solid var(--npa-line)", padding: "18px 0" }}>
                      <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1", color: "var(--npa-red)", flex: "none", width: "26px" }}>2</strong>
                      <span>
                        <strong style={{ fontWeight: "600", fontSize: "20px", color: "var(--npa-ink)" }}>Lines won</strong>
                        <br />
                        <span style={{ color: "var(--npa-muted)" }}>Every line counts, even in a match you lose.</span>
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "20px", borderTop: "1px solid var(--npa-line)", padding: "18px 0" }}>
                      <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1", color: "var(--npa-red)", flex: "none", width: "26px" }}>3</strong>
                      <span>
                        <strong style={{ fontWeight: "600", fontSize: "20px", color: "var(--npa-ink)" }}>Head-to-head</strong>
                        <br />
                        <span style={{ color: "var(--npa-muted)" }}>The result when the tied teams played each other.</span>
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "20px", borderTop: "1px solid var(--npa-line)", padding: "18px 0" }}>
                      <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "40px", lineHeight: "1", color: "var(--npa-red)", flex: "none", width: "26px" }}>4</strong>
                      <span>
                        <strong style={{ fontWeight: "600", fontSize: "20px", color: "var(--npa-ink)" }}>Point differential</strong>
                        <br />
                        <span style={{ color: "var(--npa-muted)" }}>Points won minus points lost, across all your lines.</span>
                      </span>
                    </li>
                  </ol>
                </div>
              </div>
            </section>
          </>) : null}
          {v.prePlayers ? (<>
            {/* PRESEASON PLAYERS */}
            <section id="preplayers" style={{ padding: "56px clamp(20px, 2.2cqw, 32px) clamp(72px, 7.2cqw, 104px)" }}>
              <div style={{ maxWidth: "1216px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 5cqw, 72px)", alignItems: "start" }}>
                <div>
                  <h2 style={{ margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(38px, 4.2cqw, 60px)", lineHeight: "1", textTransform: "uppercase", color: "var(--npa-ink)", textWrap: "balance" }}>One table for all of Nebraska</h2>
                  <p style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "var(--npa-muted)", textWrap: "pretty" }}>Rankings open after the first league night. Every player is on the same table, with a column for each level, so moving up never costs you points.</p>
                </div>
                <div>
                  <table className="t" style={{ width: "100%" }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ width: "56%", padding: "0 0 12px", fontSize: "16px", fontWeight: "600", color: "#6B665D" }}>Points for each line</th>
                        <th scope="col" style={{ width: "22%", padding: "0 0 12px", fontSize: "16px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Win</th>
                        <th scope="col" style={{ width: "22%", padding: "0 0 12px", fontSize: "16px", fontWeight: "600", color: "#6B665D", textAlign: "right" }}>Loss</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row" style={{ padding: "18px 0", fontWeight: "600" }}>Regular season</th>
                        <td style={{ padding: "18px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "44px", lineHeight: "1", color: "var(--npa-red)" }}>10</strong>
                        </td>
                        <td style={{ padding: "18px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "44px", lineHeight: "1", color: "#6B665D" }}>3</strong>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ padding: "18px 0", fontWeight: "600" }}>Sectionals</th>
                        <td style={{ padding: "18px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "44px", lineHeight: "1", color: "var(--npa-red)" }}>15</strong>
                        </td>
                        <td style={{ padding: "18px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "44px", lineHeight: "1", color: "#6B665D" }}>5</strong>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ padding: "18px 0", fontWeight: "600" }}>State</th>
                        <td style={{ padding: "18px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "44px", lineHeight: "1", color: "var(--npa-red)" }}>20</strong>
                        </td>
                        <td style={{ padding: "18px 0", textAlign: "right" }}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "44px", lineHeight: "1", color: "#6B665D" }}>7</strong>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <p style={{ margin: "14px 0 0", fontSize: "16px", color: "var(--npa-muted)" }}>Points count for 12 months.</p>
                </div>
              </div>
            </section>
          </>) : null}
          {/* CTA */}
          <section id="cta" style={{ background: "var(--npa-red)", color: "#fff", padding: "clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)" }}>
            <div style={{ maxWidth: "1216px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "28px 64px" }}>
              <h2 style={{ flex: "1 1 420px", margin: "0", fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "clamp(44px, 5.6cqw, 80px)", lineHeight: ".96", textTransform: "uppercase", textWrap: "balance" }}>Put your name on it</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link className="bs" href="/join" style={{ display: "inline-flex", alignItems: "center", minHeight: "54px", boxSizing: "border-box", padding: "0 24px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none" }}>Join the league</Link>
                <Link href="/league" style={{ display: "inline-flex", alignItems: "center", minHeight: "54px", boxSizing: "border-box", padding: "0 24px", borderRadius: "8px", fontSize: "18px", fontWeight: "600", textDecoration: "none", color: "#fff", boxShadow: "inset 0 0 0 1px #E79AA7" }}>How the league works</Link>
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
                <a className="fl" href="#standings">Standings</a>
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
