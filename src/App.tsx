import { useEffect, useRef, useState, type ReactNode } from 'react';

/* ─────────────────────────────────────────────
   Data (content preserved verbatim)
   ───────────────────────────────────────────── */

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const ACCENT = {
  signal: { text: 'text-signal-400', bar: 'bg-signal-500', hairline: 'bg-signal-500/60', hoverBorder: 'hover:border-signal-500/50' },
  pulse:  { text: 'text-pulse-400',  bar: 'bg-pulse-500',  hairline: 'bg-pulse-500/60',  hoverBorder: 'hover:border-pulse-500/50' },
} as const;

type Accent = keyof typeof ACCENT;

const RESEARCH: { title: string; desc: string; icon: ReactNode }[] = [
  {
    title: 'Autonomous Systems & Mobile Robotics',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <rect x="8" y="14" width="20" height="12" rx="2" />
        <circle cx="13" cy="30" r="3" />
        <circle cx="23" cy="30" r="3" />
        <path d="M15 14V10a3 3 0 0 1 6 0v4" />
        <circle cx="18" cy="6" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
    desc: 'My mechanical engineering background gives me an understanding of the limitations of a mobile robot system such as actuation, load paths and energy requirements. I am interested in how planning and perception algorithms interact with these hardware realities, particularly in agricultural and industrial settings where terrain and conditions are unpredictable.',
  },
  {
    title: 'Computer Vision & Sensory Perception',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <circle cx="18" cy="18" r="7" />
        <circle cx="18" cy="18" r="3" />
        <path d="M2 18c4-8 10-12 16-12s12 4 16 12c-4 8-10 12-16 12S6 26 2 18z" />
      </svg>
    ),
    desc: 'Using cameras and sensors to help machines understand their surroundings. My project on real-time motion detection using OpenCV was a starting point. I want to go deeper into object recognition, depth estimation, and how robotic systems can sense and iteract with their environment. I am drawn to problems where vision enables a mechanical system to respond to its environment like inspecting equipment, tracking objects or guiding a manipulator.',
  },
  {
    title: 'Control Systems & Industrial Automation',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <rect x="6" y="6" width="24" height="24" rx="3" />
        <rect x="12" y="12" width="12" height="12" rx="1" />
        <path d="M18 6V2M18 34v-4M6 18H2M34 18h-4M9 9L6 6M27 9l3-3M9 27l-3 3M27 27l3 3" />
      </svg>
    ),
    desc: 'Designing control architectures that run on hardware and respond in real time. My experience with Arduino programming as well as sensor integration and industrial equipment maintenance at Metso has shown me how control systems work in in practice, from vibration monitoring on slurry pumps to valve regulation in mineral processing plants. I want to develop skills in designing and implementing more advanced control systems for industrial automation.',
  },
  {
    title: 'Human-Robot Collaboration',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <circle cx="12" cy="10" r="4" />
        <path d="M4 26c0-4.4 3.6-8 8-8s8 3.6 8 8" />
        <rect x="22" y="12" width="8" height="10" rx="1.5" />
        <path d="M26 22v4M22 15h-3M30 15h3" />
      </svg>
    ),
    desc: 'Systems where robots work alongside people rather than replacing them. My interest here connects to practical applications in healthcare, agriculture and industrial settings where full autonomy is not practical or desirable and where machines must adapt to human actions and variable conditions. Working in an industrial environment like mining has made me appreciate how important and efficient it will be for humans and robots to collaborate to solve complex problems.',
  },
];

type Project = {
  index: string;
  kind: string;
  title: string;
  rows: { label: string; text: string }[];
  tags: string[];
  link?: string;
  accent: Accent;
};

const PROJECTS: Project[] = [
  {
    index: '01',
    kind: 'Undergraduate Thesis · 2023',
    title: 'Design and Energy Analysis of a Micro-Hydro Power System Using Residential Rainwater Storage',
    accent: 'signal',
    rows: [
      { label: 'Problem:', text: 'Power outatages are very common in Ghana even in urban areas. I explored the feasibility of generating off-grid electricity from harvested rainwater to provide appreciable amount of power for residential use during power outages.' },
      { label: 'Approach:', text: 'I designed a micro-hydro system using a 15.4 m elevation head from a rooftop storage tank. I evaluated impulse and reaction turbine types against the available head and flow conditions and selected a Pelton wheel for its high efficiency. The work involved flow rate calculations, penstock sizing, mechanical component specification and electrical energy output analysis.' },
      { label: 'Result:', text: 'The system achieved a calculated power output of 16.33 kW, demonstrating the technical feasibility of the concept at a residential scale.' },
      { label: 'What I learned:', text: 'This project required me to combine knowledge from fluid mechanics, thermodynamics, machine design and electrical engineering into a single feasible design. I developed a lot of research skills when I undertook this project. These skills will be valuable in my future academic and professional work.' },
    ],
    tags: ['Fluid Mechanics', 'Turbine Design', 'Mechanical Sizing', 'Energy Analysis'],
  },
  {
    index: '02',
    kind: 'Personal Project',
    title: 'CLEMVIS — Real-Time Visual Motion Detection and Tracking System',
    accent: 'pulse',
    link: 'https://github.com/clementasare/clemvis',
    rows: [
      { label: 'Problem:', text: 'Real-time motion detection systems often produce false detections due to environmental changes and transient motion, making reliable object detection and tracking challenging.' },
      { label: 'Approach:', text: 'I Developed a real-time computer vision system using Python and OpenCV, integrating adaptive background subtraction, object tracking, motion filtering, direction estimation and snapshots cooldown to detect and record meaningful movement. The project runs in real time on a standard webcamera.' },
      { label: 'Significance:', text: 'This was my first practical experience with computer vision and image processing. I gained practical experience in visual sensing, motion tracking and real-time processing, strengthening my interest in computer vision for robotics and autonomous systems.' },
    ],
    tags: ['Python', 'OpenCV', 'NumPy', 'Computer Vision', 'Motion Tracking', 'Real-Time Processing'],
  },
  {
    index: '03',
    kind: 'Personal Project',
    title: 'ROBOCLEM — Hospital Delivery Robot Simulator and Intelligent Fleet Coordination',
    accent: 'signal',
    link: 'https://github.com/clementasare/roboclem',
    rows: [
      { label: 'Problem:', text: 'Hospital delivery operations involve transporting essential supplies between departments, often under changing priorities and corridor congestion. Coordinating multiple autonomous delivery robots while managing task priorities, route efficiency, energy constraints and environmental disruptions presents significant challenges in robotic navigation and fleet management.' },
      { label: 'Approach:', text: "I developed ROBOCLEM, an interactive hospital delivery robot simulator using Python, Streamlit and NetworkX. The system models an eight-department hospital environment in which operators submit delivery requests through a dashboard, with optional Gemini-powered natural-language interpretation and an offline fallback parser. I implemented graph-based path planning using Dijkstra's algorithm, priority-based task scheduling, robot mission state machines, multi-robot coordination, corridor reservation, battery budgeting and dynamic route replanning in response to corridor disruptions. I also integrated SQLite for mission logging and developed repeatable simulation experiments to evaluate scheduling and routing performance under different operating conditions." },
      { label: 'Significance:', text: 'This project strengthened my practical understanding of robotic task planning, graph-based navigation, multi-robot coordination, state-machine design and agentic AI integration. I explored how scheduling policies, congestion-aware routing and resource constraints influence robotic delivery operations through controlled simulation experiments. The project provided a foundation for further study in autonomous mobile robotics, intelligent transportation within healthcare environments and multi-agent robotic systems. The implementation is only a software simulation and has not been deployed or validated on physical robots.' },
    ],
    tags: ['Python', 'Robotics Simulation', 'Streamlit', 'NetworkX', 'Graph-Based Navigation', 'Dijkstra Algorithm', 'Task Scheduling', 'Multi-Robot Coordination', 'Agentic AI', 'Gemini API', 'State Machines', 'Path Planning', 'Fleet Management', 'SQLite', 'Plotly', 'Pandas', 'Simulation Experiments'],
  },
  {
    index: '04',
    kind: 'Personal Project',
    title: 'Closed-Loop DC Motor Speed Control — Embedded PID Control and Disturbance Rejection',
    accent: 'pulse',
    link: 'https://github.com/clementasare/dc-motor-pid-control',
    rows: [
      { label: 'Problem:', text: 'Maintaining consistent DC motor speed is challenging because changes in mechanical load cause speed fluctuations, reducing the accuracy and reliability of motor-driven systems. A feedback control system is therefore needed to regulate speed and compensate for external disturbances.' },
      { label: 'Approach:', text: 'I designed and implemented a closed-loop DC motor speed control system using an ATmega328P microcontroller, quadrature encoder feedback and a PID controller. I integrated PWM-based motor actuation through an L298N H-bridge, implementing interrupt-driven encoder measurement, anti-windup and derivative-on-measurement techniques. I Used Python for serial data acquisition, performance analysis and visualization of step responses and load disturbance rejection.' },
      { label: 'Significance:', text: 'I developed practical experience in feedback control, embedded programming, electromechanical systems, and experimental system performance evaluation. I Investigated transient response characteristics, including rise time, overshoot, settling time and disturbance recovery. This project strengthened my understanding of control engineering and its application to motor-driven mechanisms, providing a foundation for further study in robotics, automation and intelligent mechatronic systems.' },
    ],
    tags: ['C/C++', 'Arduino', 'ATmega328P', 'PID Control', 'Embedded Systems', 'DC Motor Control', 'Encoder Feedback', 'PWM', 'Python', 'NumPy', 'Matplotlib', 'System Dynamics', 'Disturbance Rejection'],
  },
];

const POSITIONS = [
  {
    role: 'Applications Engineer (Graduate Trainee)',
    org: 'Metso Ghana Ltd',
    period: 'Dec 2024 – Present',
    items: [
      'Select and size Metso slurry pumps for mining operations across West Africa, matching pump specifications to process requirements.',
      'Troubleshoot, inspect, and service slurry pumps, cyclones, and control valves to minimise plant operational downtime.',
      'Install Metso Pump Condition Monitoring systems to track equipment health through vibration analysis.',
      'Prepare technical reports following field inspections and maintenance activities.',
    ],
  },
  {
    role: 'National Service Personnel',
    org: 'Metso Ghana Ltd',
    period: 'Nov 2023 – Oct 2024',
    items: [
      'Assisted in maintenance and servicing of MKIII 54-75 gyratory crusher, RTGT filter, and slurry pumps.',
      'Operated a FARO Laser Focus Scanner to scan crusher liners for engineering wear analysis.',
      'Conducted risk assessments prior to maintenance activities to ensure workplace safety compliance.',
    ],
  },
  {
    role: 'Student Intern',
    org: 'Tarkwa Municipal Hospital, Tarkwa, Ghana',
    period: 'Apr 2022 – Jun 2022',
    items: [
      'Troubleshot and repaired biomedical devices including blood pressure monitors, oxygen concentrators, and autoclaves.',
    ],
  },
];

const CERTS = [
  { name: 'Agentic AI: Build AI Agents with LangGraph, CrewAI & MCP', provider: 'Udemy', year: 'In Progress' },
  { name: 'Artificial Intelligence Fundamentals', provider: 'IBM SkillsBuild', year: '2025' },
  { name: 'Robotics and AI', provider: 'Great Learning', year: '2025' },
  { name: 'Fundamentals of Robotics & Industrial Automation', provider: 'Coursera', year: '2024' },
  { name: 'Complete Arduino Course for Beginners', provider: 'Udemy', year: '2024' },
];

const SKILL_GROUPS = [
  { category: 'Programming & Software Development', items: ['Python', 'C++', 'MATLAB', 'JavaScript', 'PHP', 'C#'] },
  { category: 'Robotics & Computer Vision', items: ['ROS 2', 'OpenCV', 'Arduino', 'Sensor Integration', 'Embedded Systems', 'Machine Learning'] },
  { category: 'AI & Data Tools', items: ['NumPy', 'Pandas', 'Matplotlib', 'LangGraph', 'Google Gemini API'] },
  { category: 'Mechanical Engineering & Design', items: ['SolidWorks', 'AutoCAD', 'Machine Design', 'Fluid Mechanics', 'Industrial Equipment Maintenance'] },
  { category: 'Databases', items: ['MySQL', 'SQLite', 'MongoDB'] },
];

const MARQUEE_TOOLS = ['Python', 'C++', 'ROS 2', 'OpenCV', 'Arduino', 'SolidWorks', 'MATLAB', 'NumPy', 'Pandas', 'LangGraph', 'AutoCAD', 'SQLite'];

/* ─────────────────────────────────────────────
   Primitives
   ───────────────────────────────────────────── */

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Corners({ color = 'border-signal-500/70' }: { color?: string }) {
  return (
    <>
      {['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'].map((pos) => (
        <span key={pos} aria-hidden="true" className={`pointer-events-none absolute h-2.5 w-2.5 ${pos} ${color}`} />
      ))}
    </>
  );
}

function Atmosphere() {
  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-0">
      <div className="bg-grid absolute inset-0" />
      <div className="glow glow-amber -top-40 -left-40 h-[34rem] w-[34rem]" />
      <div className="glow glow-teal top-1/2 -right-52 h-[30rem] w-[30rem]" />
      <div className="noise absolute inset-0" />
    </div>
  );
}

function Section({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative py-20 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">{children}</div>
    </section>
  );
}

function SectionHead({ no, label, title, intro, big = false }: { no: string; label: string; title: string; intro?: string; big?: boolean }) {
  return (
    <Reveal>
      <div className="relative mb-10 md:mb-14">
        <span aria-hidden="true" className="ghost absolute -top-10 right-0 hidden select-none font-display text-[6rem] font-bold leading-none sm:block md:text-[8rem]">
          {no}
        </span>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-signal-500">
          <span className="text-steel-500">{no} /</span> {label}
        </p>
        <h2 className={`max-w-3xl font-display font-bold leading-[1.08] tracking-tight text-steel-100 ${big ? 'text-4xl md:text-6xl' : 'text-3xl md:text-[2.6rem]'}`}>
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-steel-400">{intro}</p>}
        <div className="mt-8 flex items-center gap-3">
          <span className="h-px flex-1 bg-steel-800" />
          <span className="font-mono text-xs text-steel-600">+</span>
        </div>
      </div>
    </Reveal>
  );
}

/* ─────────────────────────────────────────────
   Navigation
   ───────────────────────────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? y / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['home', 'about', 'research', 'projects', 'experience', 'education', 'community', 'skills', 'contact'];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50">
      <div className="h-[2px] bg-steel-900">
        <div className="h-full bg-gradient-to-r from-signal-500 to-pulse-500 transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
      </div>
      <nav
        role="navigation"
        aria-label="Main navigation"
        className={`transition-all duration-300 ${scrolled || open ? 'border-b border-steel-800/80 bg-steel-950/85 backdrop-blur-md' : 'border-b border-transparent bg-transparent'}`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between px-6 md:px-10">
          <a href="#home" className="font-display text-lg font-bold tracking-tight text-steel-100 transition-colors hover:text-signal-400">
            C<span className="text-signal-500">.</span> Asare
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${isActive ? 'text-signal-400' : 'text-steel-400 hover:text-steel-100'}`}
                >
                  <span className={`mr-1.5 inline-block h-1 w-1 rounded-full align-middle ${isActive ? 'bg-signal-400' : 'bg-transparent'}`} />
                  {link.label}
                </a>
              );
            })}
          </div>

          <button
            className="p-2 -mr-2 text-steel-300 transition-colors hover:text-steel-100 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            {open ? (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 5L17 17M17 5L5 17" /></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 6h16M3 11h16M3 16h16" /></svg>
            )}
          </button>
        </div>

        {open && (
          <div className="border-b border-steel-800 bg-steel-950/95 px-6 pb-5 pt-1 backdrop-blur-md lg:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-2.5 font-mono text-sm uppercase tracking-[0.15em] text-steel-300 transition-colors hover:text-signal-400"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

/* ─────────────────────────────────────────────
   Hero
   ───────────────────────────────────────────── */

function Portrait() {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="group relative border border-steel-700/80 bg-steel-900/60 p-3">
      <Corners />
      <div className="relative overflow-hidden">
        {imgError ? (
          <div className="grid aspect-square w-full place-items-center bg-gradient-to-br from-steel-900 to-steel-800" aria-label="Portrait of Clement Asare">
            <span className="select-none font-display text-6xl font-bold text-signal-500">CA</span>
          </div>
        ) : (
          <img
            src="portrait.jpg"
            alt="Portrait of Clement Asare"
            className="aspect-square w-full object-cover object-[50%_70%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            onError={() => setImgError(true)}
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-steel-950/30 via-transparent to-steel-950/10" />
        <div className="scan" aria-hidden="true" />
      </div>
      <div className="mt-3 divide-y divide-steel-800/70 border border-steel-800 bg-steel-950/60 font-mono text-[11px]">
        {[
          ['ROLE', 'Applications Engineer (Trainee)'],
          ['ORG', 'Metso Ghana Ltd'],
          ['BASE', 'Kumasi, Ghana'],
          ['DEG', 'BSc (Hons) Mechanical Engineering'],
        ].map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 px-3 py-2">
            <span className="tracking-[0.2em] text-steel-500">{k}</span>
            <span className="text-right text-steel-200">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative pb-14 pt-32 md:pt-40">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="hero-in flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.3em] text-pulse-400" style={{ animationDelay: '0ms' }}>
              <span className="dot-pulse h-1.5 w-1.5 rounded-full bg-pulse-400" />
              Mechanical Engineer
            </p>
            <h1 className="hero-in mt-5 font-display text-[clamp(3rem,8vw,5.2rem)] font-bold leading-[1.02] tracking-tight text-steel-100" style={{ animationDelay: '90ms' }}>
              Clement<span className="block">Asare<span className="text-signal-500">_</span></span>
            </h1>
            <p className="hero-in mt-5 text-lg font-medium text-steel-300 md:text-xl" style={{ animationDelay: '180ms' }}>
              Graduate Applicant in Robotics &amp; Mechatronics
            </p>
            <p className="hero-in mt-6 max-w-xl text-base leading-relaxed text-steel-400 md:text-[17px]" style={{ animationDelay: '270ms' }}>
              Mechanical engineer with industrial experience in mining equipment maintenance and with fundamental and practical knowledge in computer vision, agentic AI, embedded systems and computer programming. Preparing for graduate study in mechatronics or robotics.
            </p>
            <div className="hero-in mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '360ms' }}>
              <a
                href="Clement_Asare_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="clip-corner inline-flex items-center gap-2 bg-signal-500 px-5 py-2.5 text-sm font-semibold text-steel-950 transition-colors hover:bg-signal-400"
              >
                View CV
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5L8.5 3.5M8.5 3.5H4.5M8.5 3.5V7.5" /></svg>
              </a>
              <a
                href="Clement_Asare_CV.pdf"
                download="Clement_Asare_CV.pdf"
                className="inline-flex items-center gap-2 border border-steel-700 px-5 py-2.5 text-sm font-medium text-steel-200 transition-colors hover:border-signal-500/60 hover:text-signal-300"
              >
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 1.5v9M4 8l3.5 3.5L11 8M2.5 13h10" /></svg>
                Download CV
              </a>
              <a
                href="https://linkedin.com/in/c-asare"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-steel-700 px-5 py-2.5 text-sm font-medium text-steel-200 transition-colors hover:border-pulse-500/60 hover:text-pulse-300"
              >
                LinkedIn
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5L8.5 3.5M8.5 3.5H4.5M8.5 3.5V7.5" /></svg>
              </a>
              <a
                href="mailto:clementasare999@gmail.com"
                className="inline-flex items-center gap-2 border border-steel-700 px-5 py-2.5 text-sm font-medium text-steel-200 transition-colors hover:border-steel-500 hover:text-steel-100"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="12" height="9" rx="1.5" /><path d="M1 4.5L7 8.5L13 4.5" /></svg>
                Email
              </a>
            </div>
          </div>

          <div className="hero-in order-first mx-auto w-full max-w-[340px] lg:order-last lg:mx-0 lg:ml-auto" style={{ animationDelay: '220ms' }}>
            <Portrait />
          </div>
        </div>

        <div className="hero-in marquee mt-16 overflow-hidden border-y border-steel-800/80 py-3" style={{ animationDelay: '450ms' }}>
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
                {MARQUEE_TOOLS.map((t) => (
                  <span key={t} className="flex items-center font-mono text-xs uppercase tracking-[0.25em] text-steel-500">
                    <span className="px-6">{t}</span>
                    <span className="text-signal-600/70">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   01 — About
   ───────────────────────────────────────────── */

function About() {
  return (
    <Section id="about" className="border-t border-steel-800/60">
      <SectionHead no="01" label="About" title="From mechanical systems to intelligent machines." />
      <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-steel-300 md:text-[17px]">
            <p>
              I studied Mechanical Engineering at the{' '}
              <strong className="font-medium text-steel-100">University of Mines and Technology (UMaT)</strong>{' '}
              in Ghana, graduating with honours in 2023. The programme covered a broad range of engineering topics such as machine design, instrumentation and control, applied electricity, mechanics of machines and computer programming. introduced me to computer programming
            </p>
            <p>
              In my final-year thesis, I designed and analysed a micro-hydro power system that would use residential rainwater storage to generate off-grid electricity. The work involved fluid mechanics calculations, turbine selection and sizing, mechanical component design and electrical energy analysis.
            </p>
            <p>
              After graduating, I joined{' '}
              <strong className="font-medium text-steel-100">Metso Ghana Ltd</strong> as a national service personnel where I assisted in the maintenance of mining equipment including crushers, slurry pumps and industrial filters. I now work with Metso as an Applications Engineer suppporting mining operations across West Africa. My role involes selecting and sizing slurry pumps, troubleshooting slurry pumps, installing condition monitoring systems and writing technical reports. This experience has given me a grounded understanding of how large mechanical systems operate, how they may fail and get maintained in demanding environments.
            </p>
            <p>
              When I am home, I spend most of my spare time developing skills in programming, robotics, electronics and AI. I gain these skills through projects and taking online certificate courses. I have built several projets which includes computer vision system for motion tracking and detection, PID motor speed controller and hospital delivery robot simulator. This direction I have taken is intentional, it has prepared me for graduate studies in robotics or mechatronics.
            </p>
            <p>
              I am therefore seeking a Master's degree in Mechatronics or Robotics to bring these experiences together and develop the expertise to contribute to research and engineering work in automation, robotics and intelligent system design.
            </p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <aside className="border-l border-steel-800 pl-6 lg:sticky lg:top-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-steel-500">Research Interests</p>
            <ul className="mt-4 space-y-3">
              {RESEARCH.map((r, i) => (
                <li key={r.title}>
                  <a href="#research" className="group flex gap-3 font-mono text-xs leading-relaxed text-steel-400 transition-colors hover:text-signal-400">
                    <span className="text-steel-600 group-hover:text-signal-600">0{i + 1}</span>
                    {r.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   02 — Research
   ───────────────────────────────────────────── */

function Research() {
  return (
    <Section id="research" className="border-t border-steel-800/60">
      <SectionHead
        no="02"
        label="Research Interests"
        title="Areas I want to explore through graduate study."
        intro="These are directions I am actively working toward but not areas where I claim expertise. Each connects to my existing experience in mechanical engineering, industrial fieldwork or programming projects."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {RESEARCH.map((item, i) => {
          const a = ACCENT[i % 2 === 0 ? 'signal' : 'pulse'];
          return (
            <Reveal key={item.title} delay={i * 90} className="h-full">
              <div className={`group relative h-full border border-steel-800 bg-steel-900/40 p-6 transition duration-300 hover:-translate-y-1 hover:bg-steel-900/70 md:p-7 ${a.hoverBorder}`}>
                <span className={`absolute inset-x-0 top-0 h-px ${a.hairline} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                <div className="flex items-start justify-between">
                  <div className={`grid h-12 w-12 place-items-center border border-steel-700 ${a.text} transition-colors group-hover:border-current`}>
                    {item.icon}
                  </div>
                  <span className="font-mono text-xs text-steel-600">R·0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-steel-100 md:text-xl">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-steel-400 transition-colors group-hover:text-steel-300">{item.desc}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   03 — Projects
   ───────────────────────────────────────────── */

function Projects() {
  return (
    <Section id="projects" className="border-t border-steel-800/60">
      <SectionHead no="03" label="Selected Projects" title="Engineering and programming work." />
      <div className="space-y-6">
        {PROJECTS.map((p, i) => {
          const a = ACCENT[p.accent];
          return (
            <Reveal key={p.index} delay={i * 60}>
              <article className="group relative border border-steel-800 bg-steel-900/40 transition-colors duration-300 hover:border-steel-600">
                <span className={`absolute left-0 top-0 h-full w-[3px] ${a.bar}`} />
                <div className="grid lg:grid-cols-[280px_1fr]">
                  <div className="flex flex-col gap-5 border-b border-steel-800 p-6 lg:border-b-0 lg:border-r lg:p-7">
                    <span className="ghost font-display text-5xl font-bold leading-none">{p.index}</span>
                    <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${a.text}`}>{p.kind}</p>
                      {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex w-fit items-center gap-2 border border-signal-500/60 bg-signal-500/10 px-3 py-2 font-mono text-xs font-semibold text-signal-400 transition-all duration-300 hover:border-signal-500 hover:bg-signal-500 hover:text-steel-950 hover:shadow-[0_0_24px_-6px_rgba(255,178,36,0.6)]"
                      >
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                        </svg>
                        View Source Code on GitHub
                        <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">↗</span>
                      </a>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((tag) => (
                        <span key={tag} className="rounded-[3px] border border-steel-700/80 bg-steel-950/60 px-2 py-0.5 font-mono text-[11px] text-steel-400 transition-colors hover:border-steel-500 hover:text-steel-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="font-display text-xl font-semibold leading-snug text-steel-100 md:text-2xl">{p.title}</h3>
                    <div className="mt-6 space-y-4">
                      {p.rows.map((row, j) => (
                        <div key={row.label} className={`grid gap-2 sm:grid-cols-[130px_1fr] sm:gap-5 ${j > 0 ? 'border-t border-steel-800/70 pt-4' : ''}`}>
                          <span className={`pt-0.5 font-mono text-xs ${a.text}`}>{row.label}</span>
                          <p className="text-[15px] leading-relaxed text-steel-300">{row.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <Reveal>
        <p className="mt-10 max-w-3xl text-sm italic text-steel-500">
          Other GitHub repositories and project reports will be linked here as they are made available. If you would like to discuss any of these projects in more detail, please feel free to get in touch.
        </p>
      </Reveal>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   04 — Experience
   ───────────────────────────────────────────── */

function Experience() {
  return (
    <Section id="experience" className="border-t border-steel-800/60">
      <SectionHead
        no="04"
        label="Professional Experience"
        title="Industrial and field engineering."
        intro="My professional experience has been centred on maintaining and supporting heavy industrial equipment in the mining sector, with earlier exposure to biomedical equipment servicing."
      />
      <div className="relative max-w-4xl">
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-signal-500/70 via-steel-700 to-pulse-500/50" />
        <div className="space-y-12">
          {POSITIONS.map((pos, i) => (
            <Reveal key={pos.role} delay={i * 80}>
              <div className="relative pl-8 md:pl-12">
                <span className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 bg-steel-950 ${i === 0 ? 'dot-pulse border-signal-500' : 'border-steel-600'}`} />
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                  <h3 className="font-display text-lg font-semibold text-steel-100 md:text-xl">{pos.role}</h3>
                  <p className="whitespace-nowrap font-mono text-xs tracking-wide text-signal-400">{pos.period}</p>
                </div>
                <p className="mt-1 font-mono text-xs text-steel-500">{pos.org}</p>
                <ul className="mt-4 space-y-2">
                  {pos.items.map((item) => (
                    <li key={item} className="relative pl-5 text-[15px] leading-relaxed text-steel-300 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-steel-500">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   05 — Education
   ───────────────────────────────────────────── */

function Education() {
  return (
    <Section id="education" className="border-t border-steel-800/60">
      <SectionHead no="05" label="Education" title="Academic foundation." />
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <div>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-xl font-semibold text-steel-100">BSc (Hons) Mechanical Engineering</h3>
              <p className="whitespace-nowrap font-mono text-xs text-signal-400">Graduated 2023</p>
            </div>
            <p className="mt-2 font-mono text-xs text-steel-500">University of Mines and Technology (UMaT), Tarkwa, Ghana</p>
            <p className="mt-4 text-sm leading-relaxed text-steel-400">
              <span className="font-medium text-steel-200">Relevant coursework:</span>{' '}
              Machine Design · Instrumentation and Control · Computer Programming · Mechanics of Machines · Applied Electricity
            </p>
            <div className="relative mt-8 border border-steel-800 bg-steel-900/50 p-6">
              <Corners />
              <span className="absolute left-0 top-0 h-full w-[3px] bg-signal-500" />
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-signal-400">Final-Year Thesis</p>
              <h4 className="mt-3 font-display text-base font-semibold leading-snug text-steel-100 md:text-lg">
                Design and Energy Analysis of a Micro-Hydro Power System Using Residential Rainwater Storage
              </h4>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <h3 className="font-display text-lg font-semibold text-steel-100">Continuing Education &amp; Certificates</h3>
            <ul className="mt-5 divide-y divide-steel-800/80 border-y border-steel-800/80">
              {CERTS.map((cert) => (
                <li key={cert.name} className="-mx-2 flex items-baseline justify-between gap-4 px-2 py-3 transition-colors hover:bg-steel-900/40">
                  <span className="text-[15px] font-medium text-steel-200">{cert.name}</span>
                  <span className="flex items-center gap-2 whitespace-nowrap font-mono text-xs text-steel-500">
                    {cert.year === 'In Progress' && <span className="dot-pulse h-1.5 w-1.5 rounded-full bg-signal-500" />}
                    {cert.provider} · {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   06 — Community
   ───────────────────────────────────────────── */

function Community() {
  const entries = [
    {
      title: 'Project Member — Enactus Ghana (UMaT Chapter)',
      period: '2022 – 2023',
      text: 'I worked with other students to design community development projects, including a water purification system for Aboso mining community in Tarkwa-Ghana. The project aimed to make community available water safe for consumption, addressing a real public health concern in the community.',
    },
    {
      title: 'Electoral Commissioner — Faculty of Engineering Students Association, UMaT',
      period: '2022',
      text: 'I organised and coordinated the voting process for the election of the Faculty of Engineering Students Association leadership. This role required planning logistics, ensuring procedural fairness and communicating with the student body.',
    },
  ];
  return (
    <Section id="community" className="border-t border-steel-800/60">
      <SectionHead no="06" label="Community & Leadership" title="Beyond academics and professional life." />
      <div className="grid gap-5 md:grid-cols-2">
        {entries.map((e, i) => (
          <Reveal key={e.title} delay={i * 90} className="h-full">
            <div className="h-full border border-steel-800 bg-steel-900/40 p-6 transition duration-300 hover:-translate-y-1 hover:border-pulse-500/40 md:p-7">
              <p className="font-mono text-xs tracking-[0.2em] text-pulse-400">{e.period}</p>
              <h3 className="mt-3 font-display text-base font-semibold leading-snug text-steel-100 md:text-lg">{e.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-steel-400">{e.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   07 — Skills
   ───────────────────────────────────────────── */

function Skills() {
  return (
    <Section id="skills" className="border-t border-steel-800/60">
      <SectionHead no="07" label="Technical Skills" title="Tools and technologies." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, i) => (
          <Reveal key={group.category} delay={i * 70} className="h-full">
            <div className="h-full border border-steel-800 bg-steel-900/40 p-6 transition-colors duration-300 hover:border-steel-600">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-300">{group.category}</h3>
                <span className="font-mono text-xs text-steel-600">{String(group.items.length).padStart(2, '0')}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="cursor-default rounded-[3px] border border-steel-700 bg-steel-950/60 px-3 py-1 text-[13px] text-steel-300 transition-colors hover:border-pulse-500/60 hover:text-pulse-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-steel-500">
          Proficiency varies across these tools. My strongest programming experience is in Python. I am developing competence in Embedded Systems(Arduino), Robotics & Computer Vision and Agentic AI develpement through online courses and personal projects.
        </p>
      </Reveal>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   08 — Contact
   ───────────────────────────────────────────── */

function Contact() {
  return (
    <Section id="contact" className="border-t border-steel-800/60">
      <SectionHead
        no="08"
        label="Contact"
        title="Get in touch."
        big
        intro="I am open to conversations about graduate programmes, research opportunities and collaborations in robotics, mechatronics and related fields. Feel free to reach out by email or connect on LinkedIn."
      />
      <div className="grid gap-5 md:grid-cols-3">
        <Reveal className="h-full">
          <a
            href="mailto:clementasare999@gmail.com"
            className="group relative block h-full border border-steel-800 bg-steel-900/40 p-6 transition duration-300 hover:-translate-y-1 hover:border-signal-500/50"
          >
            <Corners color="border-signal-500/40" />
            <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="text-signal-400">
              <rect x="1.5" y="3.5" width="15" height="11" rx="2" />
              <path d="M1.5 5.5L9 10.5L16.5 5.5" />
            </svg>
            <p className="mt-4 break-all text-[15px] font-medium text-steel-100 transition-colors group-hover:text-signal-300">clementasare999@gmail.com</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-steel-500">Email</p>
          </a>
        </Reveal>
        <Reveal delay={90} className="h-full">
          <a
            href="https://linkedin.com/in/c-asare"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block h-full border border-steel-800 bg-steel-900/40 p-6 transition duration-300 hover:-translate-y-1 hover:border-pulse-500/50"
          >
            <Corners color="border-pulse-500/40" />
            <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" className="text-pulse-400">
              <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
            </svg>
            <p className="mt-4 break-all text-[15px] font-medium text-steel-100 transition-colors group-hover:text-pulse-300">linkedin.com/in/c-asare</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-steel-500">LinkedIn</p>
          </a>
        </Reveal>
        <Reveal delay={180} className="h-full">
          <div className="relative h-full border border-steel-800 bg-steel-900/40 p-6">
            <Corners color="border-steel-600" />
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="text-steel-400">
              <path d="M8 1C4.7 1 2 3.5 2 6.5c0 4.5 6 8.5 6 8.5s6-4 6-8.5C14 3.5 11.3 1 8 1z" />
              <circle cx="8" cy="6.5" r="2" />
            </svg>
            <p className="mt-4 text-[15px] font-medium text-steel-100">Kumasi, Ghana</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-steel-500">Location</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   Footer
   ───────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="border-t border-steel-800/70 py-10">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col items-center justify-between gap-4 px-6 sm:flex-row md:px-10">
        <p className="font-mono text-xs text-steel-500">© {new Date().getFullYear()} Clement Asare</p>
        <div className="flex items-center gap-6">
          <a href="mailto:clementasare999@gmail.com" className="font-mono text-xs text-steel-400 transition-colors hover:text-signal-400">Email</a>
          <a href="https://linkedin.com/in/c-asare" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-steel-400 transition-colors hover:text-signal-400">LinkedIn</a>
          <a href="Clement_Asare_CV.pdf" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-steel-400 transition-colors hover:text-signal-400">CV</a>
          <a href="#home" aria-label="Back to top" className="font-mono text-xs text-steel-500 transition-colors hover:text-pulse-400">↑</a>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   App
   ───────────────────────────────────────────── */

export default function App() {
  return (
    <div className="relative min-h-screen font-sans">
      <Atmosphere />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Research />
          <Projects />
          <Experience />
          <Education />
          <Community />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}