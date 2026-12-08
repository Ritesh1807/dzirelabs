import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import './styles.css';

const Arrow = () => <span className="arrow" aria-hidden="true">→</span>;
const navItems = [['/', 'Home'], ['/services', 'What we do'], ['/work', 'Work'], ['/process', 'Process'], ['/about', 'Studio'], ['/careers', 'Careers']];

const services = [
  ['01 / Brand', 'Identity that earns attention.', 'Brand strategy, positioning, visual systems, and voice built to make a distinctive mark.'],
  ['02 / Creative', 'Content people stop for.', 'Campaigns, social, motion, and creative direction engineered for cultural pull.'],
  ['03 / Digital', 'Experiences that convert.', 'Digital products, web platforms, and commerce journeys designed to move decisions.'],
  ['04 / Growth', 'Media with a momentum loop.', 'Paid social, search, lifecycle, and analytics turned into measurable, scalable growth.'],
];

const projects = [
  ['A/L', 'coral', 'Alta Living', 'Brand platform · Digital', '+184%', 'qualified leads', 'A sharper expression of modern living that turned a considered brand relaunch into a qualified demand engine.'],
  ['Mø', 'blue', 'Motion House', 'Campaign · Social', '12.4M', 'earned views', 'A launch identity and content system designed to earn attention in the first second—and retain it long after.'],
  ['FLD', 'lime', 'Field Notes', 'E-commerce · Performance', '3.2×', 'ROAS in 90 days', 'A commerce experience and always-on performance loop built to convert curiosity into loyal customers.'],
  ['¼', 'violet', 'Quarterly', 'Launch strategy · Creative', '67k', 'waitlist signups', 'A new category story, launch platform, and waitlist campaign that made an unfamiliar product feel essential.'],
];

const steps = [
  ['01', 'Research & discovery', 'We get close to your audience, category, competitors, data, and commercial challenge—so the work starts with a real opportunity.'],
  ['02', 'Strategy & roadmap', 'We define the positioning, message, growth goals, channel mix, and decision plan that keeps the project pointed in one direction.'],
  ['03', 'Creative & design', 'We build the brand system, campaign platform, content, website, and experiences that give people a reason to care.'],
  ['04', 'Launch & media', 'We ship with the right paid social, search, creator, email, and conversion activity—plus clear tracking from day one.'],
  ['05', 'Optimise & report', 'We review performance, run experiments, share clear reports, and scale the ideas that are proving their value in market.'],
];

const quotes = [
  ['“DRIZE didn’t just make us look different. They made the value of what we do feel impossible to miss.”', 'Maya Chen', 'VP Brand, Alta Living'],
  ['“They paired conviction with commercial rigour. It changed how our entire team thinks about growth.”', 'Marcus Vale', 'Founder, Motion House'],
  ['“The work had a point of view from day one—and the results gave everyone confidence to keep pushing.”', 'Ishita Rao', 'CMO, Field Notes'],
];

const openings = [
  ['Senior Brand Strategist', 'New York / Hybrid', 'Strategy', 'Own the thinking that moves a brand from a good brief to a category-defining decision.'],
  ['Creative Director', 'London / Hybrid', 'Creative', 'Lead multidisciplinary creative teams from a first thought through the work people remember.'],
  ['Growth Marketing Lead', 'Mumbai / Hybrid', 'Growth', 'Turn media, measurement, and market insight into the next repeatable growth loop.'],
  ['Senior Product Designer', 'Remote / GMT ±4', 'Digital', 'Design digital experiences that make beautiful, practical commercial sense.'],
];

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.1 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function AmbientCanvas() {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    let animationId;
    let previousFrame = 0;
    let points = [];
    const paint = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      el.width = width * dpr; el.height = 840 * dpr;
      el.style.width = `${width}px`; el.style.height = '840px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      points = Array.from({ length: Math.min(72, Math.floor(width / 18)) }, (_, index) => ({
        x: Math.random() * width, y: Math.random() * 840, radius: Math.random() * 1.4 + 0.25,
        speed: Math.random() * 0.16 + 0.04, color: index % 7 === 0 ? '214,255,78' : '183,192,255',
      }));
    };
    const draw = (time) => {
      if (time - previousFrame < 33) { animationId = requestAnimationFrame(draw); return; }
      previousFrame = time;
      ctx.clearRect(0, 0, window.innerWidth, 840);
      points.forEach((point) => {
        point.y -= point.speed;
        if (point.y < -4) { point.y = 844; point.x = Math.random() * window.innerWidth; }
        ctx.beginPath(); ctx.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${point.color}, .52)`; ctx.fill();
      });
      animationId = requestAnimationFrame(draw);
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    paint(); animationId = requestAnimationFrame(draw); window.addEventListener('resize', paint);
    return () => { cancelAnimationFrame(animationId); window.removeEventListener('resize', paint); };
  }, []);
  return <canvas ref={canvas} className="ambient-canvas" aria-hidden="true" />;
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="nav"><div className="shell nav-inner">
    <Link className="brand" to="/" onClick={close} aria-label="DRIZE home">DR<i>I</i>ZE</Link>
    <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
      {navItems.map(([to, label]) => <NavLink to={to} end={to === '/'} onClick={close} key={to}>{label}</NavLink>)}
    </nav>
    <Link className="nav-cta" to="/contact">Start a project ↗</Link>
    <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? '×' : '☰'}</button>
  </div></header>;
}

function Hero() {
  return <section className="hero"><AmbientCanvas /><div className="shell hero-grid">
    <div className="hero-copy reveal visible"><span className="eyebrow">Independent growth studio · est. 2019</span>
      <h1>Make your brand <span>impossible to ignore.</span></h1>
      <p>We blend sharp strategy, restless creativity, and performance media to turn ambitious brands into category leaders.</p>
      <div className="hero-actions"><Link to="/contact" className="button button-primary">Let’s build momentum <Arrow /></Link><Link to="/services" className="button button-ghost">See what we do</Link></div>
      <div className="hero-proof"><div className="faces"><i /><i /><i /><i /></div><div><strong>Trusted by 120+ ambitious teams</strong><small>from first spark to global scale</small></div></div>
    </div>
    <div className="hero-art" aria-label="Abstract 3D growth visualization"><div className="orbital-ring" /><div className="sphere" />
      <div className="glass performance-card"><small>Growth velocity</small><b>+184<span>%</span></b><div className="bar-chart">{[25, 48, 42, 75, 62, 100].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div></div>
      <div className="glass project-card"><div className="thumb" /><div><strong>Alta Living</strong><span>Brand world</span></div></div><div className="hero-tag">✦ Demand, elevated</div>
    </div>
  </div><div className="scroll-cue"><i /> Scroll to discover <i /></div></section>;
}

function LogoStrip() {
  return <div className="logo-strip"><div className="shell logo-track"><span>Clarity</span><span>lūma</span><span>FOLIO</span><span>OBLIQ</span><span>northstar</span><span>canvas&co</span></div></div>;
}

function PageHero({ eyebrow, title, copy, stamp }) {
  return <section className="page-hero"><AmbientCanvas /><div className="shell page-hero-content reveal visible"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{copy}</p>{stamp && <span className="page-stamp">✦ {stamp}</span>}</div></section>;
}

function ServicesGrid() {
  return <div className="services-grid">
    {services.map(([number, title, text], index) => <article className="service reveal" key={title}><span>{number}</span><div className={`service-art art-${index + 1}`}><i /><i /></div><h3>{title}</h3><p>{text}</p><Link to="/contact" aria-label={`Talk about ${title}`}>↗</Link></article>)}
  </div>;
}

function ServiceMenu() {
  const offerings = [['Brand strategy', 'Positioning, messaging, naming & identity'], ['Social media marketing', 'Always-on social, creator partnerships & community'], ['Paid advertising', 'Meta, Google, TikTok, LinkedIn & programmatic media'], ['SEO & content', 'Technical SEO, search content & editorial strategy'], ['Websites & landing pages', 'UX, UI, development, commerce & conversion rate optimisation'], ['Email & CRM', 'Lifecycle journeys, automation, retention & reactivation'], ['Analytics & reporting', 'Dashboards, attribution, experiments & clear decision-making'], ['Launch campaigns', 'Go-to-market, campaign platforms, rollout & momentum plans']];
  return <section className="service-menu"><div className="shell"><div className="section-top reveal"><div><span className="eyebrow">Everything in scope</span><h2>A complete digital <em>marketing toolkit.</em></h2></div><p>Choose a focused engagement or bring us in across the whole journey.</p></div><div className="offering-grid">{offerings.map(([title, text], index) => <article className="offering reveal" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p><Link to="/contact">Let’s talk <Arrow /></Link></article>)}</div></div></section>;
}

function ServicesSection() {
  return <section className="services shell"><div className="section-top reveal"><div><span className="eyebrow">Our edge</span><h2>The whole picture. <em>Moved forward.</em></h2></div><Link to="/services" className="button button-ghost">Explore capabilities <Arrow /></Link></div><ServicesGrid /></section>;
}

function Work() {
  const [selected, setSelected] = useState(null);
  const activeProject = selected === null ? null : projects[selected];
  useEffect(() => {
    const close = (event) => event.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return <section className="work"><div className="shell"><div className="section-top reveal"><div><span className="eyebrow">Selected momentum</span><h2>Making brands feel <em>inevitable.</em></h2><p>From early-stage disruptors to established names with a new ambition, our work creates a clear shift in how brands show up.</p></div></div><div className="project-list reveal">
    {projects.map(([mark, tone, name, type, result, label], index) => <button className="case-study" type="button" onClick={() => setSelected(index)} key={name} aria-label={`Read ${name} case study`}><div className="case-brand"><span className={`mark ${tone}`}>{mark}</span>{name}</div><div className="case-type">{type}</div><div className="case-result"><strong>{result}</strong>{label}</div><span className="case-arrow">↗</span></button>)}
  </div><div className="work-foot"><p>Great work is not decoration. It’s a growth system with better taste.</p><Link to="/contact" className="button button-dark">View all work <Arrow /></Link></div></div>
  {activeProject && <div className="case-overlay" role="dialog" aria-modal="true" aria-labelledby="case-title"><button className="case-backdrop" type="button" onClick={() => setSelected(null)} aria-label="Close case study" /><article className="case-panel"><button className="case-close" type="button" onClick={() => setSelected(null)} aria-label="Dismiss case study">×</button><span className={`mark ${activeProject[1]}`}>{activeProject[0]}</span><small>{activeProject[3]}</small><h3 id="case-title">{activeProject[2]}</h3><p>{activeProject[6]}</p><div className="case-panel-metric"><b>{activeProject[4]}</b><span>{activeProject[5]}</span></div><Link to="/contact" className="button button-dark" onClick={() => setSelected(null)}>Build your next case study <Arrow /></Link></article></div>}
  </section>;
}

function Impact() {
  const metrics = [['Revenue driven for partners', '$84m'], ['Average audience growth', '+142%'], ['Performance campaigns shipped', '430']];
  return <section className="impact shell"><div className="impact-layout"><div className="reveal"><span className="eyebrow">Performance, clearly</span><h2>Every bright idea needs a <em>bottom line.</em></h2><p>Our creative and media teams work as one. That means more relevance up front, more learning in market, and more impact on the metrics that matter.</p><Link to="/contact" className="button button-primary">See how we think <Arrow /></Link></div><div className="reveal"><div className="stat-ring"><div><b>3.8×</b><span>Average return on spend</span></div></div><div className="metric-list">{metrics.map(([label, value]) => <div className="metric" key={label}><span>{label}</span><b>{value}</b></div>)}</div></div></div></section>;
}

function Process() {
  return <section className="process shell"><div className="section-top reveal"><div><span className="eyebrow">How we move</span><h2>No black box. <em>Just momentum.</em></h2></div><p>A senior, focused team with a simple operating model: get close to the real problem, make the right thing, then amplify what works.</p></div>{steps.map(([number, title, text]) => <div className="process-row reveal" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p><i>↘</i></div>)}</section>;
}

function ChannelSystem() {
  const channels = [['Paid Social', 'Meta · TikTok · LinkedIn', '1.9×'], ['Search & Shopping', 'Google · Amazon · YouTube', '42%'], ['Lifecycle', 'Email · CRM · Retention', '+31%'], ['Content & SEO', 'Editorial · Creator · Organic', '3.4×']];
  return <section className="channel-system"><div className="shell channel-layout"><div className="reveal"><span className="eyebrow">Where growth happens</span><h2>Every channel, <em>pulling together.</em></h2><p>We connect brand building and demand capture—so the work in one channel makes the next one work harder.</p><Link to="/services" className="button button-ghost">See our growth services <Arrow /></Link></div><div className="channel-board reveal"><div className="channel-board-head"><span>Live channel mix</span><b>Q3 / 2026</b></div>{channels.map(([name, stack, result], index) => <div className="channel-row" key={name}><span className={`channel-dot dot-${index}`} /><div><b>{name}</b><small>{stack}</small></div><strong>{result}</strong><i style={{ width: `${44 + index * 12}%` }} /></div>)}<div className="channel-board-foot"><span>Attribution health</span><b>94 / 100</b></div></div></div></section>;
}

function GrowthEngine() {
  return <section className="growth-engine shell"><div className="section-top reveal"><div><span className="eyebrow">The DRIZE growth engine</span><h2>More signal. Less <em>spray-and-pray.</em></h2></div><p>Your media should create a compounding system—not a monthly reset. We make sure every campaign leaves the next one smarter.</p></div><div className="engine-grid"><article className="engine-card reveal"><span>01</span><div className="engine-icon audience-icon">◎</div><h3>Find the right people.</h3><p>Audience research, segmentation, and channel strategy that locate the highest-intent opportunities.</p></article><article className="engine-card reveal"><span>02</span><div className="engine-icon creative-icon">✦</div><h3>Give them a reason.</h3><p>High-velocity creative systems that keep the message fresh, relevant, and native to every platform.</p></article><article className="engine-card reveal"><span>03</span><div className="engine-icon loop-icon">↗</div><h3>Keep learning in market.</h3><p>Always-on measurement, experimentation, and reporting that turn activity into momentum.</p></article></div></section>;
}

function Insights() {
  const insights = [['PLAYBOOK / 01', 'The attention audit', 'A practical way to find the friction between what your brand says and what customers hear.'], ['FIELD NOTE / 07', 'Why performance needs better brand', 'The strongest conversion ideas are usually built long before the click.'], ['SIGNAL / 14', 'The 2026 paid social reset', 'The media habits, formats, and creative principles shaping the next wave of demand.']];
  return <section className="insights"><div className="shell"><div className="section-top reveal"><div><span className="eyebrow">Signals & thinking</span><h2>Useful ideas for <em>ambitious teams.</em></h2></div><Link to="/contact" className="button button-ghost">Get the monthly signal <Arrow /></Link></div><div className="insight-grid">{insights.map(([type, title, text], index) => <article className={`insight-card insight-${index + 1} reveal`} key={title}><span>{type}</span><div className="insight-art" /><h3>{title}</h3><p>{text}</p><Link to="/contact" aria-label={`Ask about ${title}`}>Read the signal ↗</Link></article>)}</div></div></section>;
}

function FAQ() {
  const questions = [['What kind of companies do you work with?', 'We partner with ambitious brands at every stage—from venture-backed launches to established businesses ready to create their next chapter. The shared thread is a meaningful goal and a willingness to move.'], ['Can you work with our in-house marketing team?', 'Absolutely. We are built to extend your best people, whether that means leading a full transformation, making a campaign, or embedding into the existing growth rhythm.'], ['How quickly can we start?', 'Most projects begin with a focused working session within two weeks. For time-sensitive launches, tell us the date and we will shape the right first move together.'], ['Do you handle media buying as well as creative?', 'Yes. Our creative, growth, and analytics teams work side by side—from channel planning and campaign setup to optimisation and reporting.']];
  return <section className="faq shell"><div className="faq-intro reveal"><span className="eyebrow">Good questions</span><h2>Before we start, <em>some clarity.</em></h2><p>Everything worth building starts with a better conversation.</p><Link to="/contact" className="text-link">Ask us anything <Arrow /></Link></div><div className="faq-list reveal">{questions.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></section>;
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [quote, name, role] = quotes[index];
  const cycle = (direction) => setIndex((current) => (current + direction + quotes.length) % quotes.length);
  return <section className="quotes"><div className="shell quote-layout"><div className="reveal"><span className="eyebrow">Partner notes</span><h2>The kind of <em>feedback</em> we keep.</h2><div className="quote-nav"><button onClick={() => cycle(-1)} aria-label="Previous quote">←</button><button onClick={() => cycle(1)} aria-label="Next quote">→</button></div></div><blockquote className="quote reveal" key={index}>{quote}<cite><i /><span><strong>{name}</strong><br />{role}</span></cite></blockquote></div></section>;
}

function AboutPreview() {
  return <section className="about shell"><div className="about-grid"><div className="about-card reveal"><b>Small by design.<br />Global in our thinking.</b><p>Strategy-led, creatively obsessed, and completely invested in the work.</p><span>Based everywhere · working anywhere</span></div><div className="about-copy reveal"><span className="eyebrow">The studio</span><h2>Not a vendor. Your <em>unfair advantage.</em></h2><p>We’re a collective of strategists, designers, filmmakers, writers, and growth thinkers who believe the best work happens when nobody is too far from the decision.</p><div>{[['Senior by default','The people you meet are the people doing the work.'],['Built for partnership','We care about your P&L as much as the pitch deck.'],['Global perspective','A borderless team with local cultural instinct.'],['Always in motion','We test, learn, and iterate while the market moves.']].map(([title, text]) => <article key={title}><b>{title}</b><span>{text}</span></article>)}</div><Link className="text-link" to="/about">Meet the studio <Arrow /></Link></div></div></section>;
}

function TeamSection() {
  const team = [['AR', 'Aanya Rao', 'Strategy & partnerships'], ['MK', 'Milo Kane', 'Creative direction'], ['SJ', 'Sana Javed', 'Growth & media'], ['EL', 'Eli Lawson', 'Digital experience']];
  return <section className="team-section"><div className="shell"><div className="section-top reveal"><div><span className="eyebrow">The people behind the pixels</span><h2>Different disciplines. <em>One direction.</em></h2></div><p>Our senior team gets close to the brief, the audience, and the result.</p></div><div className="team-grid">{team.map(([initials, name, role], index) => <article className={`team-card team-${index + 1} reveal`} key={name}><div className="team-avatar">{initials}</div><b>{name}</b><span>{role}</span></article>)}</div></div></section>;
}

function StudioFootprint() {
  const locations = [['New York', 'Strategy & partnerships', 'Brooklyn, USA'], ['London', 'Creative & culture', 'Shoreditch, UK'], ['Mumbai', 'Growth & production', 'Mahalaxmi, India']];
  const reasons = [['Senior people, hands-on.', 'The people who shape the thinking stay close through delivery, launch, and learning.'], ['One connected team.', 'Brand, creative, media, digital, and analytics work as one team—not a chain of handoffs.'], ['Built around outcomes.', 'We care about the metrics your business needs to move, not just the work that looks good in a deck.']];
  return <section className="studio-footprint"><div className="shell"><div className="section-top reveal"><div><span className="eyebrow">A global studio, close to the work</span><h2>Local perspective. <em>Borderless delivery.</em></h2></div><p>DRIZE teams work across time zones, but always in one shared rhythm with your business.</p></div><div className="location-grid">{locations.map(([city, focus, address]) => <article className="location-card reveal" key={city}><span>DRIZE / {city}</span><h3>{city}</h3><p>{focus}</p><small>{address}</small></article>)}</div><div className="reason-grid">{reasons.map(([title, text], index) => <article className="reveal" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}

function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('No decks required. Just a good starting point.');
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    setStatus('sending'); setMessage('Sending your note…');
    try {
      if (endpoint) {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!response.ok) throw new Error('Contact request failed');
      }
      form.reset(); setStatus('sent'); setMessage('Thanks — your note is on its way. We’ll be in touch shortly.');
    } catch {
      setStatus('error'); setMessage('That didn’t send. Please try again or email hello@drize.studio.');
    }
  }
  return <form className="contact-form reveal" onSubmit={submit}><input name="name" required autoComplete="name" placeholder="Your name" aria-label="Your name" /><input name="email" type="email" required autoComplete="email" placeholder="Work email" aria-label="Work email" /><input name="project" required placeholder="What are you looking to move?" aria-label="Project details" /><button className="button button-dark" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : <>Start the conversation <Arrow /></>}</button><small className={status} aria-live="polite">{message}</small></form>;
}

function ContactSection() {
  return <section className="contact"><div className="shell contact-grid"><div className="reveal"><span className="eyebrow">Your next chapter</span><h2>Ready when you are. <em>Let’s make it matter.</em></h2><p>Tell us what’s changing, what’s stuck, or what you want to make happen. We’ll bring a sharp point of view.</p></div><ContactForm /></div></section>;
}

function ContactBriefs() {
  return <section className="contact-briefs"><div className="shell"><span className="eyebrow reveal">A useful starting point</span><div className="brief-grid"><article className="reveal"><span>01</span><h3>We’re launching.</h3><p>You need a brand, campaign, landing page, and launch plan that makes a strong first impression.</p><Link to="/contact">Plan a launch <Arrow /></Link></article><article className="reveal"><span>02</span><h3>We need more demand.</h3><p>You want the right creative, media, and conversion system working together to generate qualified leads.</p><Link to="/contact">Build demand <Arrow /></Link></article><article className="reveal"><span>03</span><h3>We’re ready to reset.</h3><p>You have outgrown the current story and need a sharper way to show up in a changing category.</p><Link to="/contact">Start the reset <Arrow /></Link></article></div></div></section>;
}

function ResultsBand() {
  return <section className="results-band"><div className="shell"><div className="results-title reveal"><span className="eyebrow">What success looks like</span><h2>Results beyond the <em>reporting deck.</em></h2></div><div className="result-grid">{[['+184%', 'qualified lead growth'], ['3.8×', 'average return on ad spend'], ['12.4m', 'earned campaign views'], ['+24%', 'landing-page conversion rate']].map(([number, label]) => <article className="reveal" key={label}><b>{number}</b><span>{label}</span></article>)}</div></div></section>;
}

function ServicesPage() {
  return <><PageHero eyebrow="Services / 01—04" title="Built to move the whole brand forward." copy="We connect the thinking, making, and media that turns a good business into a brand people actively choose." stamp="One senior team, across the full picture" /><section className="services shell service-page"><div className="section-top reveal"><div><span className="eyebrow">Capabilities</span><h2>Make every move <em>add up.</em></h2></div><p>Strategy gives the work a point of view. Creative gives it a pulse. Performance keeps it honest.</p></div><ServicesGrid /></section><ServiceMenu /><Process /><section className="service-signal"><div className="shell signal-layout"><div className="reveal"><span className="eyebrow">One operating system</span><h2>Ideas built to travel further.</h2></div><div className="signal-list reveal"><div><b>Strategy</b><span>Positioning · audience intelligence · go-to-market</span></div><div><b>Creative</b><span>Campaigns · social systems · film · content</span></div><div><b>Digital</b><span>Web · commerce · product · experience design</span></div><div><b>Growth</b><span>Paid media · lifecycle · analytics · optimisation</span></div></div></div></section><ContactSection /></>;
}

function AboutPage() {
  return <><PageHero eyebrow="The DRIZE story" title="A little closer to the work. A lot closer to the outcome." copy="We are a strategy, creative, and growth studio built for the moments when a brand needs to mean more and move faster." stamp="Independent since 2019" /><AboutPreview /><TeamSection /><StudioFootprint /><section className="principles"><div className="shell"><div className="section-top reveal"><div><span className="eyebrow">What we believe</span><h2>Better questions create <em>better momentum.</em></h2></div></div><div className="principle-grid"><article className="reveal"><span>01</span><h3>Proximity matters.</h3><p>The shortest path between an insight and an action is a team that stays close to both.</p></article><article className="reveal"><span>02</span><h3>Taste has a job.</h3><p>Distinctive work earns attention, but only when it makes the decision feel easier.</p></article><article className="reveal"><span>03</span><h3>Progress is a practice.</h3><p>We create, measure, learn, and improve—because the market rarely waits for perfect.</p></article></div></div></section><Testimonials /><ContactSection /></>;
}

function CareersPage() {
  const [active, setActive] = useState(0);
  const job = openings[active];
  return <><PageHero eyebrow="Careers at DRIZE" title="Bring your sharpest point of view." copy="We are building a home for generous, curious people who want to make category-shaping work with equally ambitious partners." stamp="Open roles across New York, London & Mumbai" /><section className="careers shell"><div className="career-copy reveal"><span className="eyebrow">Why DRIZE</span><h2>Big ambition. <em>No spectators.</em></h2><p>We make space for people to own a point of view, grow in public, and do work that feels as good as it performs.</p><div className="career-perks"><span>✦ Flexible hybrid rhythm</span><span>✦ Learning budget & mentorship</span><span>✦ Global studio exchanges</span><span>✦ Four-week work from anywhere</span></div></div><div className="career-orbit reveal"><span>Make<br />your<br /><b>mark.</b></span></div></section><section className="openings"><div className="shell"><div className="section-top reveal"><div><span className="eyebrow">Open positions</span><h2>Find your next <em>good problem.</em></h2></div><p>Don’t see the exact role? We are always interested in meeting exceptional people.</p></div><div className="openings-layout"><div className="opening-list reveal">{openings.map(([title, location, team], index) => <button type="button" className={active === index ? 'opening active' : 'opening'} onClick={() => setActive(index)} key={title}><span>{team}</span><b>{title}</b><small>{location}</small><i>↗</i></button>)}</div><article className="role-detail reveal"><span className="eyebrow">{job[2]} · {job[1]}</span><h3>{job[0]}</h3><p>{job[3]}</p><div><b>What you’ll bring</b><ul><li>A clear point of view and the generosity to make it better together.</li><li>Strong craft, commercial curiosity, and a low-ego approach.</li><li>The confidence to turn ambiguity into forward movement.</li></ul></div><a className="button button-primary" href={`mailto:careers@drize.studio?subject=${encodeURIComponent(`Application: ${job[0]}`)}`}>Apply for this role <Arrow /></a></article></div></div></section><section className="talent-note"><div className="shell"><span className="eyebrow">No exact match?</span><h2>Still think we should meet?</h2><a className="button button-ghost" href="mailto:careers@drize.studio">Send us a note <Arrow /></a></div></section></>;
}

function ContactPage() {
  return <><PageHero eyebrow="Contact DRIZE" title="A good conversation can change the whole brief." copy="Have a launch, a shift, a question, or an uncomfortably big ambition? We would love to hear about it." stamp="We typically reply within two working days" /><ContactBriefs /><ContactSection /><section className="contact-details"><div className="shell detail-grid"><article className="reveal"><span className="eyebrow">New York</span><p>180 Franklin Street<br />Brooklyn, NY 11222</p><a href="mailto:hello@drize.studio">hello@drize.studio</a></article><article className="reveal"><span className="eyebrow">London</span><p>89 Rivington Street<br />London EC2A 3AY</p><a href="tel:+442071234567">+44 20 7123 4567</a></article><article className="reveal"><span className="eyebrow">Mumbai</span><p>18 Dr. E Moses Road<br />Mahalaxmi, Mumbai 400011</p><a href="tel:+912249600101">+91 22 4960 0101</a></article></div></section></>;
}

function WorkPage() {
  return <><PageHero eyebrow="Selected work" title="Creative work that earns its keep." copy="Every case study begins with a different business problem. The common thread is work that creates more attention, more relevance, and more momentum." stamp="Brand, creative, digital & growth" /><Work /><ResultsBand /><ChannelSystem /><Testimonials /><ContactSection /></>;
}

function ProcessPage() {
  return <><PageHero eyebrow="The DRIZE process" title="A clear way from ambition to impact." copy="Our process brings strategy, creativity, and performance into the same room—so the work moves faster and gets better in market." stamp="Built for clarity, momentum & measurable progress" /><Process /><GrowthEngine /><section className="process-proof"><div className="shell proof-grid"><div className="reveal"><span className="eyebrow">What it looks like</span><h2>Senior thinking, <em>close to the decision.</em></h2></div><div className="reveal"><p>From the first working session to the weekly optimisation loop, your core DRIZE team stays connected to the context and accountable for the outcome.</p><div><span><b>1</b> Shared growth brief</span><span><b>2</b> Weekly signals & decisions</span><span><b>3</b> Monthly momentum review</span></div></div></div></section><ContactSection /></>;
}

function HomePage() { return <><Hero /><LogoStrip /><ServicesSection /><ChannelSystem /><Work /><Impact /><GrowthEngine /><Process /><Testimonials /><Insights /><AboutPreview /><FAQ /><ContactSection /></>; }

function Footer() {
  return <footer><div className="shell"><div className="footer-top"><div><Link className="brand" to="/">DR<i>I</i>ZE</Link><p>A creative growth studio for brands with somewhere meaningful to go.</p></div><div className="footer-links"><div><b>Explore</b><Link to="/services">What we do</Link><Link to="/work">Selected work</Link><Link to="/process">Our process</Link><Link to="/about">Our studio</Link></div><div><b>Elsewhere</b><Link to="/contact">Instagram ↗</Link><Link to="/contact">LinkedIn ↗</Link><a href="mailto:hello@drize.studio">hello@drize.studio</a></div><div><b>Visit</b><Link to="/contact">New York</Link><Link to="/contact">London</Link><Link to="/contact">Mumbai</Link></div></div></div><div className="footer-bottom"><span>© 2026 DRIZE Studio. All signal, no noise.</span><Link to="/">Back to home ↑</Link></div></div></footer>;
}

function App() {
  useReveal();
  return <><Header /><main><Routes><Route path="/" element={<HomePage />} /><Route path="/services" element={<ServicesPage />} /><Route path="/work" element={<WorkPage />} /><Route path="/process" element={<ProcessPage />} /><Route path="/about" element={<AboutPage />} /><Route path="/careers" element={<CareersPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="*" element={<HomePage />} /></Routes></main><Footer /></>;
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename="/dzirelabs">
    <App />
  </BrowserRouter>
);
