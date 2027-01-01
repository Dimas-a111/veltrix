import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, Bot, ShieldCheck, SlidersHorizontal,
  Sparkles, TerminalSquare, Zap, Check, Menu
} from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Smarter moderation", text: "Keep your community welcoming with practical moderation and protection tools." },
  { icon: SlidersHorizontal, title: "Made to fit your server", text: "Configure features around the way your community actually works." },
  { icon: Sparkles, title: "A better server experience", text: "Useful utilities and thoughtful features, all in one friendly bot." },
];

const highlights = [
  ["01", "Simple setup", "Get started with a clear, straightforward configuration experience."],
  ["02", "Flexible controls", "Choose the features that make sense for your community."],
  ["03", "Built for communities", "Spend less time managing settings and more time building your server."],
];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="/" aria-label="Veltrix home">
          <Image src="/images/veltrix-logo.png" alt="Veltrix robot logo" width={46} height={46} priority />
          <span>veltrix<span className="brand-dot">.</span></span>
        </a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="/commands">Commands</a>
          <a href="/premium">Premium</a>
          <a href="/status">Status</a>
        </div>
        <a className="nav-cta" href="/dashboard">Open Dashboard <ArrowUpRight size={16} /></a>
        <button className="mobile-menu" aria-label="Open navigation"><Menu size={22} /></button>
      </nav>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> THE NEXT LEVEL OF DISCORD</div>
          <h1>Your server.<br /><span>Upgraded.</span></h1>
          <p className="hero-text">Meet Veltrix — the all-in-one Discord bot designed to make managing your community feel effortless.</p>
          <div className="hero-actions">
            <a className="button primary" href="#invite">Add to Discord <ArrowRight size={18} /></a>
            <a className="button secondary" href="/dashboard">Explore dashboard</a>
          </div>
          <div className="hero-note"><span className="note-icon"><Check size={13} /></span> Built for communities that want more.</div>
        </div>
        <div className="hero-art">
          <div className="art-glow" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <Image className="mascot" src="/images/veltrix-mascot.png" alt="Veltrix purple robot mascot" width={900} height={900} priority />
          <div className="float-card"><span className="float-icon"><Bot size={18} /></span><span><b>Meet Veltrix</b><small>Your server companion</small></span><span className="online-dot" /></div>
        </div>
      </section>

      <section className="trust wrap">
        <div className="trust-line" />
        <span>POWERFUL TOOLS. CLEAN EXPERIENCE. ONE BOT.</span>
        <div className="trust-line" />
      </section>

      <section className="section wrap" id="features">
        <div className="section-heading">
          <div className="eyebrow">WHY VELTRIX</div>
          <h2>Everything your server needs.<br /><span>Nothing it doesn't.</span></h2>
          <p>Bring your community tools together with a bot that keeps things clear, capable, and easy to use.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text }) => (
            <article className="feature-card" key={title}>
              <div className="feature-icon"><Icon size={23} /></div>
              <h3>{title}</h3><p>{text}</p><a href="/commands">Explore features <ArrowUpRight size={15} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="showcase">
        <div className="wrap showcase-inner">
          <div className="showcase-copy">
            <div className="eyebrow">A CONTROL CENTER THAT MAKES SENSE</div>
            <h2>Your community,<br /><span>your controls.</span></h2>
            <p>Manage your server from one clean dashboard. Connect your Discord account and keep your setup organized.</p>
            <a className="button primary" href="/dashboard">Discover the dashboard <ArrowRight size={17} /></a>
          </div>
          <div className="dashboard-preview">
            <div className="preview-top"><div className="preview-brand"><Image src="/images/veltrix-logo.png" alt="" width={25} height={25} /> Veltrix</div><span className="preview-pill">PREVIEW</span></div>
            <div className="preview-body">
              <aside className="preview-side"><div className="side-active">◈ Overview</div><div>⚙ Settings</div><div>◇ Moderation</div><div>✦ Welcome</div></aside>
              <div className="preview-main"><small>SERVER OVERVIEW</small><h3>Welcome back!</h3><div className="preview-stats"><div><small>BOT STATUS</small><b><i /> Online</b></div><div><small>MODULES</small><b>Ready to configure</b></div></div><div className="preview-chart"><span>Server activity</span><div className="chart-bars">{[35,52,43,68,48,82,60,90,72,100,75,88].map((v,i)=><i key={i} style={{height:`${v}%`}} />)}</div></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap steps">
        <div className="section-heading">
          <div className="eyebrow">GET STARTED</div>
          <h2>Three steps.<br /><span>One better server.</span></h2>
        </div>
        <div className="steps-grid">{highlights.map(([n,t,d])=><article className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      <section className="cta wrap" id="invite">
        <div className="cta-glow" />
        <div className="cta-content"><div className="eyebrow">READY WHEN YOU ARE</div><h2>Give your server<br />the <span>Veltrix</span> experience.</h2><p>Your next community upgrade starts here.</p><a className="button light" href="/dashboard">Get started <ArrowRight size={17} /></a></div>
        <Image src="/images/veltrix-logo.png" alt="" width={210} height={210} className="cta-logo" />
      </section>

      <footer className="footer wrap">
        <a className="brand footer-brand" href="/"><Image src="/images/veltrix-logo.png" alt="" width={36} height={36} /><span>veltrix<span className="brand-dot">.</span></span></a>
        <span>© 2027 Veltrix. Made for communities.</span>
        <div><a href="/support">Support</a><a href="/status">Status</a></div>
      </footer>
    </main>
  );
}
