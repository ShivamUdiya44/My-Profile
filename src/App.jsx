import React, { useEffect, useRef, useState } from "react";
import {
  Phone,
  Mail,
  // Linkedin,
  Code2,
  Globe,
  Wrench,
  FolderGit2,
  CheckCircle2,
  Trophy,
  Award,
  Compass,
} from "lucide-react";

/* ---------------------------------------------------------
   DATA
--------------------------------------------------------- */

const skillGroups = [
  { category: "Programming", icon: Code2, items: ["C", "C++", "Python", "JavaScript"] },
  { category: "Web Development", icon: Globe, items: ["React", "HTML", "CSS"] },
  { category: "Tools", icon: Wrench, items: ["Git", "Arduino IDE", "Firebase"] },
];

const education = {
  degree: "B.Tech, Civil Engineering",
  college: "Indian Institute of Technology, Kharagpur",
  year: "2028",
  cgpa: "7.63 / 10",
};

const experience = [
  {
    org: "Tharun Speaks Organization",
    role: "Mentor — JEE Students",
    duration: "1 Year",
    points: [
      "Mentored JEE aspirants by guiding them in academic planning, study strategies, and effective time management.",
      "Provided subject-related support and helped students overcome learning challenges through regular interactions.",
      "Motivated and encouraged students to stay consistent and focused on their preparation goals.",
      "Developed communication, leadership, and interpersonal skills while working closely with students from diverse backgrounds.",
    ],
  },
];

const projects = [
  {
    code: "P-01",
    title: "Smart Intruder Alert & Locker Security System",
    tech: ["Arduino", "Python", "Firebase", "ESP Module", "Email Integration"],
    description:
      "An Arduino-based smart locker with password authentication, buzzer alerts, and enhanced security mechanisms. Captures images of nearby intruders and uploads them to Firebase, triggering real-time email notifications.",
    outcomes: [
      "Demonstrated integration of hardware and cloud services",
      "Enabled remote monitoring through automated alerts",
      "Improved understanding of IoT systems, sensors, and security applications",
    ],
  },
  {
    code: "P-02",
    title: "Voice-Based Jarvis Assistant",
    tech: ["Python", "Speech Recognition", "Wikipedia API", "OpenAI GPT API"],
    description:
      "A voice-controlled virtual assistant that understands spoken queries, retrieves information from Wikipedia, engages in conversational interactions, and generates responses using GPT integration.",
    outcomes: [
      "Gained hands-on experience in NLP and API integration",
      "Implemented speech-to-text and conversational AI functionalities",
      "Enhanced knowledge of building interactive AI applications",
    ],
  },
  {
    code: "P-03",
    title: "Personal Finance & Math Games Website",
    tech: ["HTML", "CSS", "JavaScript"],
    description:
      "A web application that calculates potential earnings based on a user's daily savings habits, paired with interactive mathematical games to promote engagement and learning.",
    outcomes: [
      "Strengthened front-end development skills",
      "Applied JavaScript to build practical calculators and interactive features",
      "Improved understanding of user-focused web design",
    ],
  },
  {
    code: "P-04",
    title: "Personalized Auto-Reply Chatbot",
    tech: ["Python"],
    description:
      "A chatbot capable of analyzing incoming text messages and generating context-based responses, adapting its replies according to user-defined communication styles and preferences.",
    outcomes: [
      "Explored text processing and response generation techniques",
      "Implemented customizable conversational behaviour",
      "Improved problem-solving and logic-building skills in Python",
    ],
  },
  {
    code: "P-05",
    title: "Mini Games & Utility Applications Collection",
    tech: ["Python", "HTML", "CSS", "JavaScript"],
    description:
      "Multiple applications and games — including Ludo, Tic-Tac-Toe, Rock-Paper-Scissors, and Calculator projects — built as part of continuous learning and experimentation with programming concepts.",
    outcomes: [
      "Built a strong foundation in programming logic and application development",
      "Practised implementing algorithms and game mechanics",
      "Enhanced debugging, UI design, and software development skills",
    ],
  },
];

const achievements = [
  { value: "1000", label: "Codeforces Rating", note: "COMPETITIVE PROGRAMMING" },
];

const extracurricular = [
  {
    org: "Space Technology Students' Society (spAts)",
    role: "Senior Executive Member",
    duration: "Present",
    points: [
      "Contribute to the planning and execution of technical events, workshops, and outreach initiatives related to space technology.",
      "Collaborate with cross-functional teams to promote innovation and student engagement.",
      "Support the society's activities through coordination, communication, and event management.",
    ],
  },
  {
    org: "National Students' Space Challenge (NSSC)",
    role: "Head of Sponsorship & Marketing Team",
    duration: "Present",
    points: [
      "Lead sponsorship and marketing initiatives to secure partnerships and support for large-scale events.",
      "Coordinate with organizations, sponsors, and stakeholders to build professional relationships.",
      "Develop promotional strategies and oversee outreach efforts to enhance event visibility and participation.",
      "Manage and guide team members to ensure timely execution of responsibilities and achievement of targets.",
    ],
  },
];

const navItems = [
  { num: "01", label: "Objective", href: "#objective" },
  { num: "02", label: "Education", href: "#education" },
  { num: "03", label: "Skills", href: "#skills" },
  { num: "04", label: "Experience", href: "#experience" },
  { num: "05", label: "Projects", href: "#projects" },
  { num: "06", label: "Achievements", href: "#achievements" },
  { num: "07", label: "Activities", href: "#activities" },
];

/* ---------------------------------------------------------
   SMALL HELPERS
--------------------------------------------------------- */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function CornerMarks() {
  const base = "pointer-events-none absolute h-3 w-3 border-[#2B4C7E]/35";
  return (
    <>
      <span className={`${base} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${base} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${base} left-0 bottom-0 border-l-2 border-b-2`} />
      <span className={`${base} right-0 bottom-0 border-r-2 border-b-2`} />
    </>
  );
}

function MetaCell({ label, value }) {
  return (
    <div className="bg-[#F5F1E6] px-4 py-2.5 min-w-[120px]">
      <div className="ff-mono text-[10px] tracking-[0.2em] text-[#2B4C7E]/60">{label}</div>
      <div className="ff-display text-sm font-semibold text-[#20262E] mt-0.5">{value}</div>
    </div>
  );
}

function ContactItem({ icon: Icon, label, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-2 text-[#4A5568] hover:text-[#2B4C7E] transition-colors"
    >
      {Icon && (
        <Icon size={14} className="text-[#2B4C7E]" />
      )}

      <span className="border-b border-transparent group-hover:border-[#2B4C7E]">
        {label}
      </span>
    </a>
  );
}

function Section({ id, num, title, eyebrow, children, tint = false }) {
  return (
    <section id={id} className={`scroll-mt-20 relative ${tint ? "bg-[#ECE4D2]/40" : ""}`}>
      <div className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <Reveal>
          <div className="mb-8 flex items-baseline gap-4">
            <span className="ff-mono text-sm tracking-[0.25em] text-[#2B4C7E]/70">SEC. {num}</span>
            <div className="h-px flex-1 bg-[#2B4C7E]/15" />
            <span className="ff-mono text-[11px] tracking-[0.25em] text-[#4A5568]/60 hidden sm:inline">
              {eyebrow}
            </span>
          </div>
          <h2 className="ff-display text-3xl md:text-4xl font-semibold text-[#20262E] mb-8 tracking-tight">
            {title}
          </h2>
          {children}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   LAYOUT PIECES
--------------------------------------------------------- */

function RulerStrip() {
  return (
    <div
      className="h-1.5 w-full"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, #2B4C7E 0, #2B4C7E 1px, transparent 1px, transparent 9px)",
        opacity: 0.35,
      }}
    />
  );
}

function Nav() {
  return (
    <nav className="sticky top-0 z-20 border-b border-[#2B4C7E]/15 bg-[#F5F1E6]/85 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-6 py-3 flex items-center justify-between gap-6 overflow-x-auto">
        <span className="ff-display font-semibold text-sm text-[#20262E] whitespace-nowrap">
          SHIVAM UDIYA
        </span>
        <div className="flex gap-5">
          {navItems.map((it) => (
            <a
              key={it.num}
              href={it.href}
              className="ff-mono text-[11px] tracking-[0.2em] text-[#4A5568] hover:text-[#2B4C7E] transition-colors whitespace-nowrap"
            >
              <span className="text-[#2B4C7E]/50">{it.num}</span> {it.label.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Header() {
  return (
    <header className="mx-auto max-w-5xl px-6 pt-10 pb-4 md:pt-14">
      <div className="relative border border-[#2B4C7E]/25 bg-white/40 p-6 md:p-10">
        <CornerMarks />

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Identity */}
          <div className="fade-up flex items-center gap-4" style={{ animationDelay: "0.05s" }}>
            <div className="flex h-14 w-14 flex-none items-center justify-center border border-[#2B4C7E]/40 ff-display text-lg font-bold text-[#2B4C7E]">
              SU
            </div>
            <div>
              <h1 className="ff-display text-3xl md:text-5xl font-bold tracking-tight text-[#20262E]">
                Shivam Udiya
              </h1>
              <p className="mt-1 ff-mono text-[11px] md:text-xs tracking-[0.25em] text-[#2B4C7E]">
                B.TECH CIVIL ENGINEERING · IIT KHARAGPUR
              </p>
            </div>
          </div>

          {/* Title-block meta */}
          <div
            className="fade-up grid grid-cols-2 gap-px border border-[#2B4C7E]/25 self-start"
            style={{ animationDelay: "0.15s" }}
          >
            <MetaCell label="SHEET" value="01 / 07" />
            <MetaCell label="STATUS" value="IN PROGRESS" />
            <MetaCell label="CLASS OF" value="2028" />
            <MetaCell label="CGPA" value="7.63" />
          </div>
        </div>

        <div className="my-6 h-px bg-[#2B4C7E]/15" />

        {/* Contact strip */}
        <div
          className="fade-up flex flex-wrap gap-x-8 gap-y-3 ff-mono text-xs sm:text-sm"
          style={{ animationDelay: "0.25s" }}
        >
          <ContactItem icon={Phone} label="9754558271" href="tel:+919754558271" />
          <ContactItem icon={Mail} label="udiyashivam01@gmail.com" href="mailto:udiyashivam01@gmail.com" />
          <ContactItem
            // icon={Linkedin}
            label="linkedin.com/in/shivam-udiya-23b385313"
            href="https://www.linkedin.com/in/shivam-udiya-23b385313"
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 py-12 border-t border-dashed border-[#2B4C7E]/20 mt-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 ff-mono text-[11px] tracking-[0.2em] text-[#4A5568]">
        <span>© 2026 SHIVAM UDIYA — END OF SHEET 07 / 07</span>
        <div className="flex gap-6">
          <a href="mailto:udiyashivam01@gmail.com" className="hover:text-[#2B4C7E] transition-colors">
            EMAIL
          </a>
          <a
            href="https://www.linkedin.com/in/shivam-udiya-23b385313"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#2B4C7E] transition-colors"
          >
            LINKEDIN
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------
   APP
--------------------------------------------------------- */

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F1E6] text-[#20262E]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

        html { scroll-behavior: smooth; }

        .ff-display { font-family: 'Space Grotesk', sans-serif; }
        .ff-mono { font-family: 'IBM Plex Mono', monospace; }

        .blueprint-grid {
          background-image:
            linear-gradient(rgba(43,76,126,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(43,76,126,0.07) 1px, transparent 1px);
          background-size: 32px 32px;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.7s ease-out both; }

        a:focus-visible, button:focus-visible {
          outline: 2px solid #2B4C7E;
          outline-offset: 2px;
        }

        @media (prefers-reduced-motion: reduce) {
          .fade-up { animation: none; }
          *, *::before, *::after { transition: none !important; }
        }
      `}</style>

      <div className="fixed inset-0 -z-10 blueprint-grid" />

      <RulerStrip />
      <Nav />
      <Header />

      <main>
        {/* 01 — OBJECTIVE */}
        <Section id="objective" num="01" title="Professional Objective" eyebrow="OBJECTIVE">
          <div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-start">
            <Compass
              size={40}
              strokeWidth={1.5}
              className="text-[#2B4C7E] transition-transform duration-500 hover:rotate-45"
            />
            <p className="text-lg leading-relaxed text-[#20262E]/90 max-w-2xl">
              Motivated engineering student seeking opportunities to apply problem-solving and technical
              skills in real-world projects. Passionate about software development and emerging
              technologies, with hands-on experience in building projects and working in teams. Eager to
              learn, contribute, and grow while creating meaningful impact through innovation.
            </p>
          </div>
        </Section>

        {/* 02 — EDUCATION */}
        <Section id="education" num="02" title="Education" eyebrow="ACADEMIC RECORD" tint>
          <div className="border border-[#2B4C7E]/20">
            <div className="grid grid-cols-1 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#2B4C7E]/15">
              <div className="p-5 bg-white/40">
                <div className="ff-mono text-[10px] tracking-[0.2em] text-[#2B4C7E]/60 mb-2">
                  DEGREE &amp; BRANCH
                </div>
                <div className="ff-display text-lg font-semibold">{education.degree}</div>
              </div>
              <div className="p-5 bg-white/40">
                <div className="ff-mono text-[10px] tracking-[0.2em] text-[#2B4C7E]/60 mb-2">INSTITUTION</div>
                <div className="ff-display text-lg font-semibold">{education.college}</div>
              </div>
              <div className="p-5 bg-white/40">
                <div className="ff-mono text-[10px] tracking-[0.2em] text-[#2B4C7E]/60 mb-2">GRADUATION</div>
                <div className="ff-display text-lg font-semibold">{education.year}</div>
              </div>
              <div className="p-5 bg-white/40">
                <div className="ff-mono text-[10px] tracking-[0.2em] text-[#2B4C7E]/60 mb-2">CGPA</div>
                <div className="ff-display text-lg font-semibold">{education.cgpa}</div>
              </div>
            </div>
          </div>
        </Section>

        {/* 03 — SKILLS */}
        <Section id="skills" num="03" title="Skills" eyebrow="LEGEND">
          <div className="grid sm:grid-cols-3 gap-6">
            {skillGroups.map((group) => (
              <div key={group.category} className="border border-[#2B4C7E]/15 bg-white/40 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <group.icon size={16} className="text-[#2B4C7E]" />
                  <h3 className="ff-mono text-xs tracking-[0.2em] text-[#2B4C7E]">
                    {group.category.toUpperCase()}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 border border-[#2B4C7E]/20 bg-[#F5F1E6] px-2.5 py-1 text-sm"
                    >
                      <span className="h-1.5 w-1.5 bg-[#2B4C7E]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* 04 — EXPERIENCE */}
        <Section id="experience" num="04" title="Experience" eyebrow="ROLES & CONTRIBUTIONS" tint>
          <div className="space-y-6">
            {experience.map((exp, i) => (
              <div key={i} className="relative border border-[#2B4C7E]/15 bg-white/40 p-6">
                <CornerMarks />
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="ff-display text-xl font-semibold">{exp.role}</h3>
                  <span className="ff-mono text-xs text-[#2B4C7E]">{exp.duration}</span>
                </div>
                <p className="ff-mono text-[11px] tracking-[0.2em] text-[#4A5568] mb-4">
                  {exp.org.toUpperCase()}
                </p>
                <ul className="space-y-2">
                  {exp.points.map((pt, j) => (
                    <li key={j} className="flex gap-3 text-sm leading-relaxed text-[#20262E]/85">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-none bg-[#2B4C7E]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* 05 — PROJECTS */}
        <Section id="projects" num="05" title="Projects" eyebrow="BUILD LOG">
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <div
                key={p.code}
                className="relative flex flex-col border border-[#2B4C7E]/15 bg-white/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2B4C7E]/40 hover:shadow-[0_10px_30px_rgba(43,76,126,0.12)]"
              >
                <CornerMarks />
                <div className="flex items-center justify-between mb-3">
                  <span className="ff-mono text-xs tracking-[0.2em] text-[#2B4C7E]">{p.code}</span>
                  <FolderGit2 size={16} className="text-[#2B4C7E]/50" />
                </div>
                <h3 className="ff-display text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-[#20262E]/80 leading-relaxed mb-3">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="ff-mono text-[10px] tracking-wide border border-[#2B4C7E]/20 px-2 py-0.5 text-[#2B4C7E]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-3 border-t border-dashed border-[#2B4C7E]/15">
                  <div className="ff-mono text-[10px] tracking-[0.2em] text-[#4A5568]/70 mb-2">OUTCOMES</div>
                  <ul className="space-y-1.5">
                    {p.outcomes.map((o, i) => (
                      <li key={i} className="flex gap-2 text-xs text-[#20262E]/75">
                        <CheckCircle2 size={13} className="mt-0.5 flex-none text-[#2B4C7E]/60" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* 06 — ACHIEVEMENTS & CERTIFICATIONS */}
        <Section id="achievements" num="06" title="Achievements & Certifications" eyebrow="RECOGNITION" tint>
          <div className="flex flex-wrap gap-6 items-stretch">
            {achievements.map((a, i) => (
              <div
                key={i}
                className="relative inline-flex flex-col items-center justify-center gap-1 border-2 border-[#C1453D]/70 px-7 py-5 -rotate-2 text-[#C1453D] transition-transform duration-300 hover:rotate-0"
              >
                <Trophy size={20} />
                <span className="ff-display text-xl font-bold tracking-wide">{a.value}</span>
                <span className="ff-mono text-[10px] tracking-[0.2em]">{a.label.toUpperCase()}</span>
                <span className="ff-mono text-[9px] tracking-[0.2em] text-[#C1453D]/70">{a.note}</span>
              </div>
            ))}
            <div className="flex items-center gap-3 border border-dashed border-[#2B4C7E]/25 px-6 py-5 text-sm text-[#4A5568]">
              <Award size={18} className="text-[#2B4C7E]/50 flex-none" />
              <span>Certifications and additional competition results — to be added soon.</span>
            </div>
          </div>
        </Section>

        {/* 07 — EXTRACURRICULAR */}
        <Section id="activities" num="07" title="Extracurricular Activities" eyebrow="CLUBS & SOCIETIES">
          <div className="grid md:grid-cols-2 gap-6">
            {extracurricular.map((ex, i) => (
              <div key={i} className="relative border border-[#2B4C7E]/15 bg-white/40 p-6">
                <CornerMarks />
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="ff-display text-lg font-semibold leading-snug">{ex.org}</h3>
                  <span className="ff-mono text-[10px] tracking-[0.2em] text-[#2B4C7E] border border-[#2B4C7E]/30 px-2 py-0.5 self-start whitespace-nowrap">
                    {ex.duration.toUpperCase()}
                  </span>
                </div>
                <p className="ff-mono text-[11px] tracking-[0.2em] text-[#4A5568] mb-4">
                  {ex.role.toUpperCase()}
                </p>
                <ul className="space-y-2">
                  {ex.points.map((pt, j) => (
                    <li key={j} className="flex gap-3 text-sm leading-relaxed text-[#20262E]/85">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-none bg-[#2B4C7E]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
