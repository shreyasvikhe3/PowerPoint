import { useEffect, useMemo, useState } from 'react'

type IconName =
  | 'arrow'
  | 'bolt'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'cloud'
  | 'code'
  | 'database'
  | 'key'
  | 'layers'
  | 'lock'
  | 'people'
  | 'play'
  | 'qr'
  | 'server'
  | 'spark'
  | 'ticket'
  | 'user'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    bolt: <path d="m13 2-9 12h7l-1 8 9-12h-7z"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    cloud: <path d="M7 18h10a4 4 0 0 0 .7-7.94A6 6 0 0 0 6.26 8.2 5 5 0 0 0 7 18Z"/>,
    code: <><path d="m8 9-3 3 3 3"/><path d="m16 9 3 3-3 3"/><path d="m14 5-4 14"/></>,
    database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/></>,
    key: <><circle cx="8" cy="15" r="4"/><path d="m11 12 8-8"/><path d="m15 8 2 2"/><path d="m17 6 2 2"/></>,
    layers: <><path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    people: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2"/><circle cx="17" cy="9" r="2"/><path d="M16 14a5 5 0 0 1 5 5"/></>,
    play: <path d="m9 7 8 5-8 5z"/>,
    qr: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2"/></>,
    server: <><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6h.01M7 17h.01"/></>,
    spark: <><path d="m12 2 1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/></>,
    ticket: <path d="M3 8a3 3 0 0 0 0 6v4h18v-4a3 3 0 0 0 0-6V4H3z"/>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const Label = ({ children }: { children: React.ReactNode }) => <span className="eyebrow">{children}</span>
const MiniIcon = ({ name, tone = 'violet' }: { name: IconName; tone?: string }) => <span className={`mini-icon ${tone}`}><Icon name={name} size={18}/></span>

const slides = [
  { name: 'Opening', kicker: 'QueueLess' },
  { name: 'The shift', kicker: '01 / Vision' },
  { name: 'Product map', kicker: '02 / Pages' },
  { name: 'Registration', kicker: '03 / Onboarding' },
  { name: 'Authentication', kicker: '04 / Security' },
  { name: 'Token journey', kicker: '05 / Customer' },
  { name: 'Live system', kicker: '06 / Realtime' },
  { name: 'Intelligence', kicker: '07 / Prediction' },
  { name: 'Admin', kicker: '08 / Operations' },
  { name: 'Technology', kicker: '09 / Stack' },
  { name: 'API surface', kicker: '10 / Backend' },
  { name: 'Deployment', kicker: '11 / Delivery' },
  { name: 'Finale', kicker: '12 / Impact' },
]

function Cover() {
  return <div className="slide cover">
    <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
    <div className="cover-copy">
      <Label>Project presentation · 2025</Label>
      <h1><span>Queue</span><strong>Less</strong></h1>
      <p className="hero-line">From waiting in line<br/>to living your time.</p>
      <div className="author"><span className="author-mark">SV</span><div><small>Designed & developed by</small><b>Shreyas Vikhe</b></div></div>
    </div>
    <div className="cover-visual" aria-hidden="true">
      <div className="phone">
        <div className="phone-top"><span>9:41</span><i/></div>
        <div className="phone-brand"><span className="logo-dot"/>QueueLess</div>
        <div className="live-pill"><span/> LIVE POSITION</div>
        <small>You are currently</small>
        <div className="position">03</div>
        <div className="position-copy">in the queue</div>
        <div className="phone-stats"><div><b>2</b><small>ahead</small></div><div><b>~10</b><small>minutes</small></div></div>
        <div className="phone-wave">{[1,2,3,4,5,6,7,8].map(n=><i key={n}/>)}</div>
      </div>
      <div className="float-card float-one"><MiniIcon name="bolt" tone="mint"/><span><b>Instant update</b><small>Token #24 called</small></span></div>
      <div className="float-card float-two"><MiniIcon name="clock" tone="amber"/><span><b>10 min saved</b><small>Walk freely</small></span></div>
    </div>
  </div>
}

function Vision() {
  return <div className="slide">
    <div className="split-heading">
      <div><Label>01 · The opportunity</Label><h2>A queue should move<br/><em>people forward.</em></h2></div>
      <p>QueueLess replaces uncertainty, crowded waiting areas, and manual calling with a live digital flow.</p>
    </div>
    <div className="before-after">
      <div className="scenario old">
        <span className="scenario-label">BEFORE</span>
        <div className="crowd">{[0,1,2,3,4].map(n=><span key={n}><Icon name="user"/></span>)}</div>
        <h3>Physical waiting</h3><p>No visibility. Lost time.<br/>Overloaded counters.</p>
        <div className="metric"><strong>?</strong><span>Wait time<br/>unknown</span></div>
      </div>
      <div className="transformation"><span><Icon name="arrow" size={26}/></span><small>TRANSFORM</small></div>
      <div className="scenario new">
        <span className="scenario-label">WITH QUEUELESS</span>
        <div className="signal-rings"><i/><i/><span><Icon name="bolt" size={28}/></span></div>
        <h3>Freedom to move</h3><p>Live position. Smart estimates.<br/>Instant counter alerts.</p>
        <div className="metric"><strong>LIVE</strong><span>Every update<br/>in real time</span></div>
      </div>
    </div>
  </div>
}

function ProductMap() {
  const pages = [
    ['/', 'Landing', 'Discover the product', 'spark'],
    ['/register', 'Register', 'Create a business', 'user'],
    ['/login', 'Sign in', 'Admin or staff access', 'key'],
    ['/queue', 'Customer queue', 'Join and track token', 'ticket'],
    ['/queue/:id', 'Direct queue', 'Code-linked experience', 'qr'],
    ['/admin', 'Admin dashboard', 'Operate every queue', 'layers'],
  ] as const
  return <div className="slide">
    <Label>02 · Product landscape</Label>
    <div className="title-row"><h2>One product.<br/><em>Two experiences.</em></h2><p>Purpose-built paths for the people running a venue and the customers moving through it.</p></div>
    <div className="page-map">
      <div className="persona admin-persona"><MiniIcon name="lock"/><span><b>Business side</b><small>Protected workspace</small></span></div>
      <div className="page-grid">{pages.map(([route,title,desc,icon],i)=><div className={`page-card page-${i}`} key={route}>
        <div className="browser-bar"><i/><i/><i/><code>{route}</code></div>
        <div className="page-content"><MiniIcon name={icon}/><div><b>{title}</b><small>{desc}</small></div><Icon name="chevron" size={16}/></div>
      </div>)}</div>
      <div className="persona customer-persona"><MiniIcon name="people" tone="mint"/><span><b>Customer side</b><small>No account required</small></span></div>
    </div>
  </div>
}

function Registration() {
  const fields = ['Business name', 'Administrator name', 'Work email', 'Secure password', 'Industry']
  return <div className="slide">
    <div className="section-grid">
      <div className="section-copy"><Label>03 · Business onboarding</Label><h2>From zero to<br/><em>live in minutes.</em></h2><p>A focused setup creates the business, administrator identity, and first authenticated session in one flow.</p>
        <div className="step-list">{['Submit business profile','Validate & hash credentials','Create tenant and admin','Issue JWT and enter dashboard'].map((x,i)=><div key={x}><span>{String(i+1).padStart(2,'0')}</span><b>{x}</b><Icon name="check" size={15}/></div>)}</div>
      </div>
      <div className="form-demo">
        <div className="form-head"><span className="brand-glyph">Q</span><div><b>Create your workspace</b><small>Launch your first live queue</small></div></div>
        <div className="fake-fields">{fields.map((f,i)=><div key={f} className={i===4?'select-field':''}><small>{f}</small><span>{i===0?'Vikhe Care Center':i===1?'Shreyas Vikhe':i===2?'shreyas@business.com':i===3?'••••••••••••':'Healthcare & Clinics'}</span>{i===4&&<Icon name="chevron" size={14}/>}</div>)}</div>
        <button className="demo-button">Create business account <Icon name="arrow" size={17}/></button>
        <div className="form-status"><Icon name="lock" size={14}/> Passwords never travel or persist as plain text</div>
      </div>
    </div>
  </div>
}

function Authentication() {
  return <div className="slide">
    <Label>04 · Authentication & authorization</Label>
    <div className="title-row"><h2>A small token.<br/><em>A strong boundary.</em></h2><p>JWT-based identity protects the control plane while keeping the customer queue frictionless.</p></div>
    <div className="auth-flow">
      <div className="auth-node"><MiniIcon name="user"/><span><small>STEP 01</small><b>Admin or staff signs in</b><code>email · password · role</code></span></div>
      <div className="flow-arrow"><i/><Icon name="chevron"/></div>
      <div className="auth-node active"><MiniIcon name="server" tone="mint"/><span><small>STEP 02</small><b>API verifies identity</b><code>POST /auth/login</code></span></div>
      <div className="flow-arrow"><i/><Icon name="chevron"/></div>
      <div className="jwt-card"><div className="jwt-title"><Icon name="key" size={18}/><b>JSON WEB TOKEN</b></div><div className="jwt-parts"><span>HEADER</span><span>PAYLOAD</span><span>SIGNATURE</span></div><code>eyJhbGciOiJIUzI1NiJ9...</code></div>
      <div className="flow-arrow"><i/><Icon name="chevron"/></div>
      <div className="auth-node"><MiniIcon name="lock" tone="amber"/><span><small>STEP 04</small><b>Protected requests</b><code>Bearer &lt;token&gt;</code></span></div>
    </div>
    <div className="auth-details">
      <div><span>01</span><b>Stored locally</b><p><code>queueless_token</code> maintains the browser session.</p></div>
      <div><span>02</span><b>Validated on load</b><p><code>GET /auth/me</code> restores trusted user context.</p></div>
      <div><span>03</span><b>Role enforced</b><p>Admin routes reject missing, expired, or wrong-role tokens.</p></div>
      <div><span>04</span><b>Clean logout</b><p>Local token and identity state are removed together.</p></div>
    </div>
  </div>
}

function TokenJourney() {
  const stages = [
    ['Scan / code', 'QR', 'qr'],
    ['Join queue', 'NAME + CONTACT', 'user'],
    ['Token issued', '#024', 'ticket'],
    ['Track live', '3RD · ~10 MIN', 'clock'],
    ['Called', 'COUNTER READY', 'bolt'],
  ] as const
  return <div className="slide">
    <Label>05 · Customer token system</Label>
    <div className="title-row"><h2>Five moments.<br/><em>Zero app installs.</em></h2><p>The browser becomes a live ticket: portable, persistent, and always synchronized.</p></div>
    <div className="journey">
      <div className="journey-line"/>
      {stages.map(([title,value,icon],i)=><div className="journey-stage" key={title}>
        <span className="stage-number">0{i+1}</span><div className={`stage-orb s${i}`}><Icon name={icon} size={26}/></div>
        <h3>{title}</h3><code>{value}</code>
      </div>)}
    </div>
    <div className="token-anatomy">
      <div className="ticket-shape"><span className="ticket-brand">QUEUELESS</span><div><small>YOUR TOKEN</small><strong>024</strong></div><span className="ticket-code">QL-CLINI-7B42</span></div>
      <div className="token-points"><div><Icon name="database"/><span><b>Collision-safe numbering</b><small>Atomic database operations keep every token unique.</small></span></div><div><Icon name="cloud"/><span><b>Session continuity</b><small>Ticket ID is remembered so customers can return.</small></span></div></div>
    </div>
  </div>
}

function LiveSystem() {
  return <div className="slide">
    <Label>06 · Real-time architecture</Label>
    <div className="title-row"><h2>One action.<br/><em>Every screen reacts.</em></h2><p>Socket.IO rooms turn admin operations into immediate, coordinated updates across the entire queue.</p></div>
    <div className="realtime-map">
      <div className="rt-card admin-terminal"><span className="terminal-head"><i/><i/><i/> ADMIN</span><Icon name="bolt" size={30}/><b>Call next</b><small>POST /queues/:id/next</small></div>
      <div className="socket-core"><div className="pulse p1"/><div className="pulse p2"/><span><Icon name="bolt" size={30}/></span><b>SOCKET.IO</b><small>persistent rooms</small></div>
      <div className="event-stream">{['queue:updated','ticket:updated','queue:state'].map((x,i)=><code key={x} style={{animationDelay:`${i*.35}s`}}>{x}</code>)}</div>
      <div className="rt-receivers"><div><MiniIcon name="ticket" tone="mint"/><span><b>Customer</b><small>Position shifts · alert sounds</small></span></div><div><MiniIcon name="layers"/><span><b>Admin dashboard</b><small>Counts and states refresh</small></span></div><div><MiniIcon name="people" tone="amber"/><span><b>Everyone waiting</b><small>Estimates recalculate</small></span></div></div>
    </div>
    <div className="latency-note"><span>NO MANUAL REFRESH</span><i/><b>Server event</b><Icon name="arrow"/><b>Room broadcast</b><Icon name="arrow"/><b>Instant UI update</b></div>
  </div>
}

function Intelligence() {
  return <div className="slide">
    <Label>07 · Wait-time intelligence</Label>
    <div className="intelligence-grid">
      <div><h2>Prediction,<br/><em>without the mystery.</em></h2><p>The deployed product currently uses a transparent dynamic estimator—not a trained ML model.</p>
        <div className="formula"><span>estimated wait</span><strong>people ahead</strong><i>×</i><strong>avg. service time</strong><b>=</b><em>10 min</em></div>
        <div className="truth-note"><Icon name="check"/><span><b>Accurate project story</b><small>The engine updates continuously as queue depth and service pace change.</small></span></div>
      </div>
      <div className="ml-roadmap">
        <div className="roadmap-head"><span><Icon name="spark"/></span><div><small>ML EVOLUTION PATH</small><b>From estimator to learning system</b></div></div>
        <div className="roadmap-axis"/>
        {[
          ['Now','Deterministic baseline','Queue depth × configured pace'],
          ['Next','Feature collection','Time, venue, staffing, no-shows'],
          ['Learn','Regression model','Train on completed service records'],
          ['Scale','Adaptive predictions','Monitor error and retrain safely'],
        ].map((x,i)=><div className="roadmap-row" key={x[0]}><span>{x[0]}</span><i className={i===0?'current':''}/><div><b>{x[1]}</b><small>{x[2]}</small></div></div>)}
      </div>
    </div>
  </div>
}

function Admin() {
  return <div className="slide">
    <Label>08 · Admin command center</Label>
    <div className="title-row"><h2>Operate the line.<br/><em>Not the chaos.</em></h2><p>A single protected workspace to create queues, control status, dispatch customers, and monitor flow.</p></div>
    <div className="dashboard">
      <div className="dash-side"><span className="dash-logo">Q</span>{['Overview','Active queues','Customers','Settings'].map((x,i)=><div className={i===0?'selected':''} key={x}><i/><small>{x}</small></div>)}</div>
      <div className="dash-main">
        <div className="dash-top"><div><small>MONDAY · LIVE OPERATIONS</small><b>Good morning, Shreyas</b></div><button>+ Create queue</button></div>
        <div className="dash-kpis">{[['12','Waiting'],['024','Now serving'],['04','Completed'],['18m','Est. total']].map((x,i)=><div key={x[1]}><span className={`kpi-dot k${i}`}/><strong>{x[0]}</strong><small>{x[1]}</small><i style={{height:`${32+i*7}%`}}/></div>)}</div>
        <div className="dash-panels"><div className="waiting-list"><span><b>Waiting customers</b><small>LIVE</small></span>{[['025','Aarav Shah','4 min'],['026','Meera Joshi','8 min'],['027','Rohan Patil','12 min']].map(x=><div key={x[0]}><strong>#{x[0]}</strong><b>{x[1]}</b><small>{x[2]}</small></div>)}</div><div className="dispatch"><small>CURRENTLY ATTENDING</small><strong>#024</strong><b>Ananya Rao</b><button>Complete service</button><button className="secondary">Skip ticket</button></div></div>
      </div>
    </div>
  </div>
}

function Technology() {
  const groups = [
    ['Frontend','React + Vite','Tailwind CSS','React Router','Lucide icons'],
    ['Backend','Node.js','Express REST API','Socket.IO','JWT middleware'],
    ['Data','MongoDB','Mongoose ODM','Atomic counters','Compound indexes'],
    ['Experience','Responsive UI','QR generation','Canvas export','Audio alerts'],
  ]
  return <div className="slide">
    <Label>09 · Technology stack</Label>
    <div className="title-row"><h2>Modern by design.<br/><em>Practical by choice.</em></h2><p>Each layer has a clear responsibility—from fast rendering to durable state and low-latency events.</p></div>
    <div className="stack-grid">{groups.map((g,i)=><div className={`stack-card stack-${i}`} key={g[0]}><span className="stack-index">0{i+1}</span><MiniIcon name={(['code','server','database','spark'] as IconName[])[i]} tone={i===2?'mint':i===3?'amber':'violet'}/><h3>{g[0]}</h3>{g.slice(1).map((x,j)=><div className="tech-row" key={x}><i/>{x}{j===0&&<span>CORE</span>}</div>)}</div>)}</div>
    <div className="stack-footer"><Icon name="layers"/><span><b>Multi-tenant foundation</b><small>Business-scoped users, queues, tickets, and real-time rooms.</small></span><code>CLIENT → API → DATA → EVENTS</code></div>
  </div>
}

function ApiSurface() {
  const endpoints = [
    ['AUTH','POST','/auth/register','Create tenant + session'],
    ['AUTH','POST','/auth/login','Issue signed JWT'],
    ['PUBLIC','POST','/public/queues/:code/join','Create customer token'],
    ['QUEUE','POST','/queues/:id/next','Dispatch next ticket'],
    ['TICKET','PATCH','/tickets/:id/complete','Finish service'],
    ['TICKET','PATCH','/tickets/:id/skip','Move past a ticket'],
  ]
  return <div className="slide">
    <Label>10 · Backend surface</Label>
    <div className="title-row"><h2>Clear contracts.<br/><em>Predictable actions.</em></h2><p>REST handles durable commands and reads; Socket.IO carries the resulting state changes.</p></div>
    <div className="api-layout">
      <div className="api-table"><div className="api-header"><span>SCOPE</span><span>METHOD</span><span>ENDPOINT</span><span>RESPONSIBILITY</span></div>{endpoints.map((e,i)=><div className="api-row" key={e[2]}><span className={`scope sc${i}`}>{e[0]}</span><b className={e[1]==='PATCH'?'patch':''}>{e[1]}</b><code>{e[2]}</code><small>{e[3]}</small></div>)}</div>
      <div className="backend-principles"><h3>Backend guarantees</h3><div><MiniIcon name="lock"/><span><b>Role-aware access</b><small>Protected operations require a valid bearer token.</small></span></div><div><MiniIcon name="database" tone="mint"/><span><b>State-machine validation</b><small>Waiting, serving, skipped, and completed stay consistent.</small></span></div><div><MiniIcon name="bolt" tone="amber"/><span><b>Event after mutation</b><small>Clients receive authoritative state after every action.</small></span></div></div>
    </div>
  </div>
}

function Deployment() {
  return <div className="slide">
    <Label>11 · Deployment architecture</Label>
    <div className="title-row"><h2>Built locally.<br/><em>Available everywhere.</em></h2><p>A clean split keeps the frontend fast, the API independently scalable, and data durable.</p></div>
    <div className="deploy-map">
      <div className="deploy-line"/>
      <div className="deploy-node users"><span><Icon name="people" size={28}/></span><b>Customers & staff</b><small>Any modern browser</small></div>
      <div className="deploy-node vercel"><span className="triangle"/><b>Vercel</b><small>React production build</small><code>queue-less-nine.vercel.app</code></div>
      <div className="deploy-node render"><span><Icon name="server" size={28}/></span><b>Render</b><small>Node + Express + Socket.IO</small><code>queueless-h16j.onrender.com</code></div>
      <div className="deploy-node mongo"><span><Icon name="database" size={28}/></span><b>MongoDB</b><small>Cloud document database</small><code>businesses · users · queues · tickets</code></div>
    </div>
    <div className="deploy-checks">{[['cloud','HTTPS delivery','Encrypted browser-to-cloud traffic'],['bolt','Independent scaling','Frontend and backend deploy separately'],['database','Persistent records','Queue state survives deployments'],['check','Production ready','Environment-based API configuration']].map((x,i)=><div key={x[1]}><MiniIcon name={x[0] as IconName} tone={i===1?'amber':i===2?'mint':'violet'}/><span><b>{x[1]}</b><small>{x[2]}</small></span></div>)}</div>
  </div>
}

function Finale() {
  return <div className="slide finale">
    <div className="final-rings"><i/><i/><i/><span>Q</span></div>
    <Label>QueueLess · Final thought</Label>
    <h2>The best queue<br/>is the one you <em>don’t feel.</em></h2>
    <p>One connected system for simpler operations,<br/>calmer customers, and time returned.</p>
    <div className="final-stats"><div><strong>6</strong><small>PRODUCT ROUTES</small></div><div><strong>2</strong><small>LIVE EXPERIENCES</small></div><div><strong>1</strong><small>REAL-TIME SYSTEM</small></div></div>
    <div className="signature"><span>Presented by</span><b>Shreyas Vikhe</b><i/></div>
  </div>
}

const scenes = [<Cover/>, <Vision/>, <ProductMap/>, <Registration/>, <Authentication/>, <TokenJourney/>, <LiveSystem/>, <Intelligence/>, <Admin/>, <Technology/>, <ApiSurface/>, <Deployment/>, <Finale/>]

export default function App() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [playing, setPlaying] = useState(false)
  const go = (next: number) => {
    const safe = (next + scenes.length) % scenes.length
    setDirection(next >= current ? 1 : -1)
    setCurrent(safe)
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowRight','ArrowDown',' ','PageDown'].includes(e.key)) { e.preventDefault(); go(current + 1) }
      if (['ArrowLeft','ArrowUp','PageUp'].includes(e.key)) { e.preventDefault(); go(current - 1) }
      if (e.key === 'Home') go(0)
      if (e.key === 'End') go(scenes.length - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current])
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => go(current + 1), 8000)
    return () => window.clearInterval(timer)
  }, [playing, current])
  const progress = useMemo(() => ((current + 1) / scenes.length) * 100, [current])
  return <main className="deck-shell">
    <div className="ambient a1"/><div className="ambient a2"/>
    <header className="deck-header">
      <button className="wordmark" onClick={()=>go(0)} aria-label="Go to title"><span>Q</span>QUEUELESS</button>
      <div className="chapter"><span>{slides[current].kicker}</span><b>{slides[current].name}</b></div>
      <button className={`autoplay ${playing?'is-playing':''}`} onClick={()=>setPlaying(v=>!v)}><Icon name={playing?'bolt':'play'} size={14}/>{playing?'Playing':'Auto play'}</button>
    </header>
    <section className={`stage direction-${direction}`} key={current}>{scenes[current]}</section>
    <footer className="deck-footer">
      <div className="progress-track"><i style={{width:`${progress}%`}}/></div>
      <div className="slide-dots">{slides.map((s,i)=><button key={s.name} onClick={()=>go(i)} className={i===current?'active':''} aria-label={`Go to ${s.name}`}><span>{String(i+1).padStart(2,'0')}</span></button>)}</div>
      <div className="controls"><span><b>{String(current+1).padStart(2,'0')}</b> / {String(scenes.length).padStart(2,'0')}</span><button onClick={()=>go(current-1)} aria-label="Previous slide"><Icon name="chevron"/></button><button onClick={()=>go(current+1)} aria-label="Next slide"><Icon name="chevron"/></button></div>
    </footer>
  </main>
}
