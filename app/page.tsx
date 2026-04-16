"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import DecryptedText from "@/components/DecryptedText";
import BorderGlow from "@/components/BorderGlow";
import DotGrid from "@/components/DotGrid";
import LogoLoop from "@/components/LogoLoop";
import SplitText from "@/components/SplitText";
import StarBorder from "@/components/StarBorder";
import SpotlightCard from "@/components/SpotlightCard";
import TrueFocus from "@/components/TrueFocus";
import Image from "next/image";
import type { CSSProperties, MouseEvent } from "react";
import {
  SiCplusplus,
  SiCss,
  SiFigma,
  SiGithub,
  SiHtml5,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { useEffect, useState } from "react";

const heroImportLine = "importing developer from portfolio...";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact Me", href: "#contact" },
];

type ProjectItem = {
  title: string;
  eyebrow: string;
  description: string;
  stack: string[];
  liveUrl: string;
  secondaryLiveUrl?: string;
  accent: string;
  previewTitle: string;
  previewImage?: string;
  previewAlt?: string;
};

const projectItems: ProjectItem[] = [
  {
    title: "Poornima Institute of Engineering and Technology Official Website",
    eyebrow: "Full Stack",
    description:
      "A live full-stack website for PIET with responsive pages, structured college information, admissions content, and a polished public experience.",
    stack: ["Full Stack", "React", "Responsive UI", "Live Deployment"],
    liveUrl: "https://www.poornimainstitute.edu.in/",
    accent: "from-[#fe4e00]/34 via-[#ff8a52]/12 to-white/[0.03]",
    previewTitle: "PIET Official Website",
    previewImage: "/projects/piet.png",
    previewAlt:
      "Preview of the Poornima Institute of Engineering and Technology website",
  },
  {
    title: "Cricket League",
    eyebrow: "WordPress & Full Stack",
    description:
      "A cricket league website built with WordPress and PHP, featuring a registration system, a conversion-focused landing page, and a blog section for news and updates.",
    stack: ["WordPress", "MySQL", "PHP", "Registration System"],
    liveUrl: "#projects",
    accent: "from-[#ffd247]/20 via-[#181818]/84 to-[#ff9f1a]/10",
    previewTitle: "Cricket League Demo",
    previewImage: "/projects/cricket-league.png",
    previewAlt: "Preview of the Cricket League registration website homepage",
  },
  {
    title: "Portfolio Experience",
    eyebrow: "Personal Brand",
    description:
      "A modern portfolio experience built around motion, clean sections, responsive layouts, and a strong visual identity.",
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "#home",
    accent: "from-[#ffcfb8]/24 via-[#fe4e00]/12 to-white/[0.03]",
    previewTitle: "ShivamBuilds",
  },
  {
    title: "NovusSphere & SwiftLanding",
    eyebrow: "Frontend Landing Pages",
    description:
      "A combined showcase of two marketing landing pages I built around 3 years ago, focused on clean business layouts, strong hero sections, and responsive front-end structure for startup-style brands.",
    stack: ["HTML", "CSS", "Bootstrap", "Sass"],
    liveUrl: "https://novussphere.netlify.app/",
    secondaryLiveUrl: "https://swiftlanding.netlify.app/",
    accent: "from-[#1f6bff]/24 via-[#090f1d]/78 to-[#f1c53c]/12",
    previewTitle: "NovusSphere x SwiftLanding",
  },
];

const aboutStats = [
  { value: "2+", label: "years in web development" },
  { value: "500+", label: "LeetCode problems solved" },
  {
    value: "B.Tech",
    label: "Poornima Institute of Engineering and Technology",
    sublabel: "9.3 CGPA",
  },
];

const aboutCards = [
  {
    title: "Modern Web Development",
    description:
      "With over 2 years of experience, I specialize in building modern, responsive websites that deliver clean and engaging user experiences.",
  },
  {
    title: "Problem Solving",
    description:
      "I have solved 500+ problems on LeetCode, which keeps my data structures, algorithms, and logical thinking sharp.",
  },
  {
    title: "Education",
    description:
      "I am pursuing B.Tech at Poornima Institute of Engineering and Technology with a 9.3 CGPA, where I continue strengthening my engineering fundamentals.",
  },
];

const skillGroups = [
  {
    title: "Programming Languages",
    caption:
      "Core coding languages across problem-solving, web, and backend work.",
    items: [
      "C",
      "C++",
      "Java (Basic)",
      "Python",
      "JavaScript",
      "PHP",
      "Linux (Basic)",
    ],
  },
  {
    title: "Frontend Technologies",
    caption:
      "Interfaces focused on responsiveness, speed, and practical UI structure.",
    items: ["HTML", "CSS", "Bootstrap", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend Technologies",
    caption:
      "Server-side development for apps, APIs, and MVC-based project structure.",
    items: ["Node.js", "Express.js", "PHP (CodeIgniter)"],
  },
  {
    title: "Databases",
    caption:
      "Data modeling and storage across relational and document systems.",
    items: ["MySQL", "MongoDB"],
  },
  {
    title: "Tools & Platforms",
    caption:
      "Daily tools I use for building, shipping, designing, and collaborating.",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Chrome Extensions API",
      "Netlify",
      "Canva",
    ],
  },
  {
    title: "Concepts",
    caption:
      "Engineering fundamentals that shape how I structure and ship products.",
    items: [
      "Object-Oriented Programming (OOPs)",
      "Data Structures & Algorithms",
      "RESTful APIs",
      "MVC Architecture",
      "Basic System Design",
    ],
  },
];

const experienceItems = [
  {
    company: "Freelance Web Developer",
    period: "Sep 2022 - Dec 2025",
    role: "Self Employed",
    location: "Hybrid",
    accent: "from-[#fe4e00]/18 via-[#ff8a52]/8 to-transparent",
    content:
      "Delivered full-stack web solutions for multiple clients using Node.js, PHP (CodeIgniter), and MySQL. Independently handled backend architecture, API development, database design, deployment, and direct client communication from requirement gathering to final delivery.",
    tags: ["Node.js", "PHP", "MySQL", "Client Delivery"],
  },
  {
    company: "Software Technology Parks of India",
    period: "Jun 2025 - Aug 2025",
    role: "Full Stack Developer",
    location: "Jaipur",
    accent: "from-[#ffb347]/16 via-[#fe4e00]/8 to-transparent",
    content:
      "Worked on migrating the official college website from a legacy system to a MERN-based architecture, helping improve page load speed by around 35%. Built responsive interfaces for 10+ dynamic pages and developed scalable RESTful APIs for authentication, content management, and application modules while optimizing frontend-backend communication.",
    tags: ["MERN", "REST APIs", "Responsive UI", "Performance"],
  },
  {
    company: "Celebal Technologies",
    period: "Aug 2025 - Oct 2025",
    role: "Node.js Developer Intern",
    location: "Remote",
    accent: "from-[#38bdf8]/16 via-[#0ea5e9]/8 to-transparent",
    content:
      "Engineered backend services using Node.js and Express.js with modular, clean coding practices. Planned and implemented RESTful APIs with efficient asynchronous handling, while strengthening debugging, API testing, and version control workflows using Git.",
    tags: ["Node.js", "Express.js", "Async APIs", "Git"],
  },
];

const techLogos = [
  {
    node: <SiNextdotjs />,
    title: "Next.js",
    href: "https://nextjs.org",
  },
  {
    node: <SiReact />,
    title: "React",
    href: "https://react.dev",
  },
  {
    node: <SiTypescript />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  {
    node: <SiHtml5 />,
    title: "HTML5",
    href: "https://developer.mozilla.org/docs/Web/HTML",
  },
  {
    node: <SiCss />,
    title: "CSS3",
    href: "https://developer.mozilla.org/docs/Web/CSS",
  },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
  {
    node: <SiCplusplus />,
    title: "C++",
    href: "https://isocpp.org",
  },
  {
    node: <SiGithub />,
    title: "GitHub",
    href: "https://github.com",
  },
  {
    node: <SiFigma />,
    title: "UI Design",
    href: "https://figma.com",
  },
  {
    node: <SiVercel />,
    title: "Vercel",
    href: "https://vercel.com",
  },
];

export default function Home() {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navPinned, setNavPinned] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setNavPinned(window.scrollY > 72);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="hero-shell relative isolate text-foreground">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <DotGrid
          dotSize={4}
          gap={18}
          baseColor="#fe8a52"
          activeColor="#fe4e00"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
          sparkle={true}
          className="opacity-70"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(254,78,0,0.08),transparent_22%),linear-gradient(180deg,rgba(0,0,0,0.28)_0%,rgba(0,0,0,0.52)_55%,rgba(0,0,0,0.72)_100%)]" />
      </div>

      <AnimatePresence>
        {navPinned ? (
          <motion.div
            initial={{ opacity: 0, y: -22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.97 }}
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 26,
              mass: 0.9,
            }}
            className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6 lg:px-8"
          >
            <SiteHeader
              hoveredNav={hoveredNav}
              setHoveredNav={setHoveredNav}
              menuOpen={menuOpen}
              toggleMenu={() => setMenuOpen((open) => !open)}
              closeMenu={() => setMenuOpen(false)}
              pinned={true}
              showMobileMenu={navPinned}
              navHighlightId="nav-hover-sticky"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <section
        id="home"
        className="hero-glow relative mx-auto flex min-h-screen w-full max-w-[1120px] flex-col overflow-hidden px-4 pb-12 pt-4 sm:px-6 sm:pb-16 sm:pt-6 lg:px-8"
      >
        <div className="relative z-30 mx-auto w-full max-w-[960px]">
          <SiteHeader
            hoveredNav={hoveredNav}
            setHoveredNav={setHoveredNav}
            menuOpen={menuOpen}
            toggleMenu={() => setMenuOpen((open) => !open)}
            closeMenu={() => setMenuOpen(false)}
            pinned={false}
            showMobileMenu={!navPinned}
            navHighlightId="nav-hover-static"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full flex-1 flex-col items-center justify-center pb-10 pt-20 text-center sm:pb-10 sm:pt-28 lg:pt-20">
          <HeroImportText text={heroImportLine} />

          <p className="max-w-[18rem] text-center text-[0.82rem] font-semibold uppercase tracking-[0.24em] text-[#fe4e00]/84 sm:max-w-none sm:text-[1.08rem] sm:tracking-[0.28em]">
            Welcome to My Portfolio
          </p>

          <div className="mt-5 w-full max-w-[20rem] px-2 text-center sm:hidden">
            <p className="text-[1.15rem] font-semibold tracking-[-0.03em] text-white/82">
              I am
            </p>
            <div className="mt-1 text-[2.35rem] font-extrabold leading-[0.98] tracking-[-0.055em] text-white">
              <DecryptedText
                text="Shivam Kushwah"
                speed={100}
                maxIterations={10}
                characters="PIET23CS151"
                className="text-white"
                parentClassName="inline-block"
                encryptedClassName="text-white/40"
                animateOn="view"
                revealDirection="start"
                sequential
                useOriginalCharsOnly={false}
              />
            </div>
          </div>

          <div className="mt-6 hidden text-center text-[2.8rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-white sm:block lg:text-[3.4rem]">
            <DecryptedText
              text="I am Shivam Kushwah"
              speed={100}
              maxIterations={10}
              characters="PIET23CS151"
              className="text-white"
              parentClassName="inline-block"
              encryptedClassName="text-white/40"
              animateOn="view"
              revealDirection="start"
              sequential
              useOriginalCharsOnly={false}
            />
          </div>

          <p className="mt-5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[1rem] font-bold tracking-[-0.02em] text-white shadow-[0_12px_24px_rgba(0,0,0,0.18)] sm:mt-8 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:text-[1.35rem] sm:tracking-[-0.03em] sm:shadow-none">
            Software Engineer
          </p>

          <div className="mt-8 hidden sm:block">
            <TrueFocus
              sentence="Software Engineer"
              manualMode={true}
              blurAmount={5}
              borderColor="#fe4e00"
              glowColor="rgba(254, 78, 0, 0.35)"
              animationDuration={0.5}
              pauseBetweenAnimations={1}
            />
          </div>

          <p className="mt-5 max-w-[22rem] px-2 text-balance text-[0.96rem] leading-7 text-white/72 sm:mt-8 sm:max-w-[740px] sm:px-0 sm:text-lg sm:leading-8 sm:text-white/64">
            Crafting digital experiences that blend creativity with
            functionality. I build modern, responsive websites focused on
            performance and user experience.
          </p>

          <div className="mt-8 flex w-full max-w-[22rem] flex-col items-stretch gap-4 px-1 sm:mt-12 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-5 sm:px-0">
            <motion.div
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <StarBorder
                as="a"
                href="#projects"
                color="#fe4e00"
                speed="5s"
                className="w-full shadow-[0_16px_40px_rgba(0,0,0,0.34)] sm:w-auto"
              >
                <span className="flex w-full items-center justify-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fe4e00]/14 text-[#ff8a52]">
                    <motion.svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      animate={{ x: [0, 3, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.8,
                        ease: "easeInOut",
                      }}
                    >
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  </span>
                  <span className="text-[1rem] font-semibold tracking-[-0.02em]">
                    See My Work
                  </span>
                </span>
              </StarBorder>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <StarBorder
                as="a"
                href="/resume.pdf"
                color="#ffcfb8"
                speed="5.8s"
                className="w-full shadow-[0_16px_40px_rgba(0,0,0,0.28)] sm:w-auto"
              >
                <span className="flex w-full items-center justify-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/8 text-white">
                    <motion.svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      animate={{ y: [0, 2, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.8,
                        ease: "easeInOut",
                      }}
                    >
                      <path
                        d="M12 3v11m0 0 4-4m-4 4-4-4M5 19h14"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  </span>
                  <span className="text-[1rem] font-semibold tracking-[-0.02em]">
                    Resume
                  </span>
                </span>
              </StarBorder>
            </motion.div>
          </div>

          <div className="relative left-1/2 mt-10 w-screen -translate-x-1/2 overflow-hidden sm:mt-12">
            <LogoLoop
              logos={techLogos}
              speed={85}
              direction="left"
              logoHeight={38}
              gap={40}
              hoverSpeed={24}
              fadeOut
              fadeOutColor="#060606"
              ariaLabel="Core skills and capabilities"
              className="w-full py-5"
              renderItem={(item, key) => {
                if (!("node" in item)) {
                  return null;
                }

                return (
                  <a
                    key={key}
                    href={item.href ?? "#"}
                    title={item.title}
                    aria-label={item.title}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center justify-center text-[2.4rem] leading-none text-[#ff8a52] transition duration-300 hover:scale-110 hover:text-white sm:text-[2.7rem]"
                  >
                    {item.node}
                  </a>
                );
              }}
            />
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative z-10 mx-auto -mt-10 grid w-full max-w-[1120px] gap-6 px-4 pb-12 pt-0 sm:-mt-12 sm:px-6 lg:-mt-14 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:pb-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-10 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-[#fe4e00]/16 blur-[96px]"
        />

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.28 }}
          transition={{ duration: 0.72, ease: "easeOut" }}
          className="glass-pill relative overflow-hidden rounded-[44px] bg-[linear-gradient(145deg,rgba(254,78,0,0.16),rgba(9,9,9,0.96)_34%,rgba(255,255,255,0.035))] px-6 py-8 sm:px-8 sm:py-10 lg:min-h-[650px]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:42px_42px]"
          />
          <div className="absolute right-0 top-0 h-44 w-44 translate-x-16 -translate-y-16 rounded-full border border-[#fe4e00]/20 bg-[#fe4e00]/10 blur-sm" />
          <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#fe4e00]/10 blur-[70px]" />

          <p className="relative z-10 text-sm font-semibold uppercase tracking-[0.3em] text-[#fe4e00]/80">
            About Me
          </p>
          <div className="relative z-10 mt-5 text-[2.65rem] font-black leading-[0.96] tracking-[-0.08em] text-white sm:text-[3.7rem] lg:text-[4.7rem]">
            <SplitText
              text="About Me"
              tag="h2"
              className="text-left"
              delay={45}
              duration={1.1}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 44, rotateX: -72 }}
              to={{ opacity: 1, y: 0, rotateX: 0 }}
              threshold={0.18}
              rootMargin="-80px"
              textAlign="left"
            />
          </div>

          <p className="relative z-10 mt-8 max-w-xl text-balance text-[1.08rem] leading-8 text-white/72 sm:text-lg">
            With over 2 years of experience in web development, I specialize in
            building modern and responsive websites that deliver exceptional
            user experiences.
          </p>

          <p className="relative z-10 mt-5 max-w-xl text-balance text-base leading-7 text-white/60">
            I am passionate about clean code, accessibility, and staying
            up-to-date with the latest technologies. My approach combines
            technical expertise with creative problem-solving to deliver
            solutions that feel polished, useful, and reliable.
          </p>

          <p className="relative z-10 mt-5 max-w-xl text-balance text-base leading-7 text-white/60">
            I believe in continuous learning and improvement, which is why I
            keep refining my skills through real projects and 500+ solved
            LeetCode problems.
          </p>

          <div className="relative z-10 mt-9 grid gap-3 sm:grid-cols-3">
            {aboutStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[28px] border border-[#fe4e00]/20 bg-black/30 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <p className="text-3xl font-black tracking-[-0.06em] text-[#ff8a52]">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm leading-5 text-white/54">
                  {stat.label}
                </p>
                {"sublabel" in stat ? (
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#ffd7c3]">
                    {stat.sublabel}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-10 flex flex-wrap gap-3">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Tailwind",
              "LeetCode 500+",
              "Clean Code",
              "Accessibility",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm font-semibold text-white/76 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-5 lg:py-4">
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.32 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[42px] border border-[#fe4e00]/24 bg-[radial-gradient(circle_at_18%_20%,rgba(255,138,82,0.34),transparent_24%),linear-gradient(135deg,rgba(254,78,0,0.24),rgba(9,9,9,0.92)_55%)] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.42)] sm:p-8"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-white/10" />
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/56">
              LeetCode Highlight
            </p>
            <div className="mt-5 flex items-end gap-4">
              <p className="text-[5.5rem] font-black leading-[0.78] tracking-[-0.12em] text-white sm:text-[6.6rem]">
                500+
              </p>
              <p className="pb-2 text-lg font-bold leading-tight tracking-[-0.04em] text-[#ffcfb8]">
                problems
                <br />
                solved
              </p>
            </div>
            <p className="mt-6 max-w-md text-base leading-7 text-white/62">
              A habit that keeps my DSA foundation sharp and makes my frontend
              problem-solving more structured.
            </p>
          </motion.div>

          {aboutCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: 34 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.62,
                ease: "easeOut",
                delay: index * 0.08,
              }}
            >
              <SpotlightCard
                spotlightColor="rgba(254, 78, 0, 0.24)"
                className="group border-[#fe4e00]/18 bg-[#090909]/88 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)] sm:p-7"
              >
                <div className="relative z-10">
                  <div className="flex gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#fe4e00]/18 bg-[#fe4e00]/10 text-lg font-black text-[#ff8a52] shadow-[0_0_30px_rgba(254,78,0,0.12)] transition duration-300 group-hover:scale-105 group-hover:bg-[#fe4e00]/16">
                      0{index + 1}
                    </div>
                    <div className="flex min-h-14 flex-1 items-center text-left sm:min-h-0 sm:block sm:flex-none">
                      <h3 className="text-2xl font-black tracking-[-0.055em] text-white">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 w-full text-base leading-7 text-white/60 sm:mt-3">
                    {card.description}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="skills"
        className="relative mx-auto w-full max-w-[1120px] px-4 py-6 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <BorderGlow
            edgeSensitivity={30}
            glowColor="254 78 0"
            backgroundColor="#0b0b10"
            borderRadius={34}
            glowRadius={48}
            glowIntensity={1}
            coneSpread={28}
            animated={false}
            colors={["#fe4e00", "#ffb347", "#38bdf8"]}
            className="rounded-[30px]"
          >
            <div className="relative overflow-hidden rounded-[30px] bg-[radial-gradient(circle_at_top_left,rgba(254,78,0,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.08),transparent_22%),linear-gradient(135deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] p-5 sm:p-6 lg:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.95)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.95)_1px,transparent_1px)] [background-size:34px_34px]"
              />

              <div className="relative z-10 flex flex-col gap-5">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-3xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#fe4e00]/82">
                      Skills Snapshot
                    </p>
                    <h2 className="mt-3 text-[1.9rem] font-black leading-[0.98] tracking-[-0.08em] text-white sm:text-[2.8rem]">
                      A practical stack built through real projects and
                      consistent problem solving
                    </h2>
                  </div>

                  <div className="max-w-[290px] rounded-[24px] border border-white/10 bg-white/[0.03] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/42">
                      Strongest Focus
                    </p>
                    <p className="mt-2 text-xl font-black tracking-[-0.06em] text-[#ffcfb8]">
                      Frontend + Full Stack Foundations
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/58">
                      React-driven UI work, backend fundamentals, and structured
                      DSA practice that improves implementation quality.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {skillGroups.map((group, index) => (
                    <motion.article
                      key={group.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.28 }}
                      transition={{
                        duration: 0.45,
                        ease: "easeOut",
                        delay: index * 0.05,
                      }}
                      className="group transition duration-300 hover:-translate-y-1"
                    >
                      <BorderGlow
                        edgeSensitivity={30}
                        glowColor="255 255 255"
                        backgroundColor="#0f0b09"
                        borderRadius={24}
                        glowRadius={42}
                        glowIntensity={1}
                        coneSpread={25}
                        animated={false}
                        colors={["#ffffff", "#f5f5f5", "#d4d4d8"]}
                        className="rounded-[24px]"
                      >
                        <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-300 group-hover:border-[#fe4e00]/22 group-hover:bg-white/[0.04]">
                          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#fe4e00]/60 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                          <div>
                            <h3 className="text-[1.35rem] font-black leading-tight tracking-[-0.06em] text-white">
                              {group.title}
                            </h3>
                          </div>

                          <p className="mt-3 text-sm leading-6 text-white/58">
                            {group.caption}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {group.items.map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[11px] font-semibold text-white/76"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </BorderGlow>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </BorderGlow>
        </motion.div>
      </section>

      <section
        id="projects"
        className="relative mx-auto w-full max-w-[1120px] overflow-visible px-4 py-12 sm:px-6 lg:px-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-24 -z-10 h-80 w-80 rounded-full bg-[#fe4e00]/14 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-24 right-0 -z-10 h-72 w-72 rounded-full bg-[#ff8a52]/10 blur-[100px]"
        />

        <div className="mb-9 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#fe4e00]/80">
              Projects
            </p>
            <div className="mt-4 max-w-[760px] text-[2.6rem] font-black leading-[0.98] tracking-[-0.08em] text-white sm:text-[4rem]">
              <SplitText
                text="Projects that gave me real experience"
                tag="h2"
                className="text-left"
                delay={24}
                duration={0.9}
                ease="power3.out"
                splitType="words"
                from={{ opacity: 0, y: 34 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.2}
                rootMargin="-80px"
                textAlign="left"
              />
            </div>
          </div>

          <p className="max-w-[360px] text-base leading-7 text-white/58 lg:text-right">
            A focused showcase for the work I have built, refined, and learned
            from, with space for screenshots, outcomes, and live links.
          </p>
        </div>

        <div className="grid gap-6">
          {projectItems.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
                delay: index * 0.08,
              }}
              className="group relative overflow-hidden rounded-[42px] border border-[#fe4e00]/18 bg-[#090909]/92 shadow-[0_26px_90px_rgba(0,0,0,0.38)]"
            >
              <div className="absolute inset-0 opacity-80 [background:radial-gradient(circle_at_14%_18%,rgba(254,78,0,0.16),transparent_24%),linear-gradient(120deg,rgba(255,255,255,0.04),transparent_44%)]" />

              <div
                className={`relative z-10 grid gap-0 bg-gradient-to-br ${project.accent} lg:grid-cols-[1.08fr_0.92fr]`}
              >
                <div className="relative min-h-[300px] overflow-hidden border-b border-white/10 p-4 sm:p-6 lg:border-b-0 lg:border-r">
                  <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:34px_34px]" />
                  <div className="relative flex h-full min-h-[268px] items-center justify-center rounded-[32px] border border-white/12 bg-black/34 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                    {project.previewImage ? (
                      <div className="group/image relative w-full max-w-[520px] overflow-hidden rounded-[26px] border border-white/14 bg-[#0d0d0d] shadow-[0_24px_70px_rgba(0,0,0,0.46)] transition duration-500 group-hover:-translate-y-2 group-hover:rotate-1">
                        <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.045] px-4 py-3">
                          <span className="h-3 w-3 rounded-full bg-[#fe4e00]" />
                          <span className="h-3 w-3 rounded-full bg-[#ff8a52]/70" />
                          <span className="h-3 w-3 rounded-full bg-white/26" />
                          <span className="ml-3 h-5 flex-1 rounded-full bg-black/38" />
                        </div>
                        <div className="relative h-[240px] w-full overflow-hidden sm:h-[280px]">
                          <Image
                            src={project.previewImage}
                            alt={project.previewAlt ?? project.previewTitle}
                            fill
                            sizes="(max-width: 1024px) 100vw, 520px"
                            className="object-cover object-top transition duration-700 group-hover/image:scale-[1.03]"
                          />
                          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04)_0%,rgba(0,0,0,0.18)_42%,rgba(0,0,0,0.72)_100%)]" />
                          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffd58a]">
                                {project.eyebrow}
                              </p>
                              <p className="mt-2 text-3xl font-black tracking-[-0.075em] text-white">
                                {project.previewTitle}
                              </p>
                            </div>
                            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/12 bg-black/36 text-xl font-black text-[#ffcf67] backdrop-blur-sm">
                              0{index + 1}
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full max-w-[520px] overflow-hidden rounded-[26px] border border-white/14 bg-[#0d0d0d] shadow-[0_24px_70px_rgba(0,0,0,0.46)] transition duration-500 group-hover:-translate-y-2 group-hover:rotate-1">
                        <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.045] px-4 py-3">
                          <span className="h-3 w-3 rounded-full bg-[#fe4e00]" />
                          <span className="h-3 w-3 rounded-full bg-[#ff8a52]/70" />
                          <span className="h-3 w-3 rounded-full bg-white/26" />
                          <span className="ml-3 h-5 flex-1 rounded-full bg-black/38" />
                        </div>
                        <div className="space-y-5 p-5">
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ff8a52]/78">
                                {project.eyebrow}
                              </p>
                              <p className="mt-2 text-3xl font-black tracking-[-0.075em] text-white">
                                {project.previewTitle}
                              </p>
                            </div>
                            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#fe4e00]/16 text-xl font-black text-[#ff8a52]">
                              0{index + 1}
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            <div className="h-24 rounded-2xl bg-[#fe4e00]/18" />
                            <div className="h-24 rounded-2xl bg-white/[0.06]" />
                            <div className="h-24 rounded-2xl bg-[#ff8a52]/12" />
                          </div>
                          <div className="space-y-3">
                            <div className="h-3 w-11/12 rounded-full bg-white/12" />
                            <div className="h-3 w-8/12 rounded-full bg-white/8" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#fe4e00]/78">
                      {project.eyebrow}
                    </p>
                    <h3 className="mt-4 text-3xl font-black leading-none tracking-[-0.07em] text-white sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-5 text-base leading-7 text-white/62">
                      {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-black/28 px-3.5 py-2 text-xs font-semibold text-white/72"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                    <ProjectLiveLink project={project} />
                    {project.secondaryLiveUrl ? (
                      <ProjectLiveLink
                        project={{
                          ...project,
                          liveUrl: project.secondaryLiveUrl,
                          previewImage: undefined,
                        }}
                        label="See second project"
                      />
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-[1120px] overflow-visible px-4 py-10 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-14 -z-10 h-72 w-72 rounded-full bg-[#fe4e00]/10 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 -z-10 h-64 w-64 rounded-full bg-[#ff8a52]/10 blur-[100px]"
        />

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#fe4e00]/82">
              Experience
            </p>
            <h2 className="mt-3 text-[2rem] font-black leading-[0.98] tracking-[-0.08em] text-white sm:text-[3rem]">
              A horizontal timeline of the work that shaped my full stack
              journey
            </h2>
          </div>

          <p className="max-w-[360px] text-sm leading-7 text-white/58 lg:text-right">
            Prioritizing freelance delivery first, followed by internship
            experience across backend systems, APIs, and production-ready web
            platforms.
          </p>
        </div>

        <div className="relative">
          <motion.div
            initial={{ scaleX: 0, opacity: 0.4 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute left-0 right-0 top-8 hidden h-px origin-left bg-gradient-to-r from-[#fe4e00] via-[#ff8a52] to-transparent lg:block"
          />

          <div className="grid gap-6 lg:grid-cols-3 lg:gap-5">
            {experienceItems.map((item, index) => (
              <motion.article
                key={`${item.company}-${item.period}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                  delay: index * 0.08,
                }}
                className="relative pt-0 lg:pt-14"
              >
                <div className="absolute left-0 top-0 flex items-center gap-3 lg:left-1/2 lg:-translate-x-1/2">
                  <div className="h-4 w-4 rounded-full border-4 border-[#090909] bg-[#fe4e00] shadow-[0_0_0_8px_rgba(254,78,0,0.12)]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#ff8a52]/76 lg:hidden">
                    {item.period}
                  </span>
                </div>

                <div className="mt-7 overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0b10]/92 shadow-[0_24px_70px_rgba(0,0,0,0.24)]">
                  <div
                    className={`relative p-5 sm:p-6 ${index === 0 ? "lg:min-h-[360px]" : "lg:min-h-[340px]"}`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-100`}
                    />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#fe4e00]/65 to-transparent" />

                    <div className="relative z-10">
                      <div className="hidden lg:block">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#ff8a52]/76">
                          {item.period}
                        </p>
                      </div>

                      <div className="mt-1 flex flex-col gap-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h3 className="text-[1.45rem] font-black leading-tight tracking-[-0.06em] text-white">
                              {item.company}
                            </h3>
                            <p className="mt-2 text-sm font-semibold text-[#ffd7c3]">
                              {item.role}
                            </p>
                          </div>

                          <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/62">
                            {item.location}
                          </div>
                        </div>

                        {index === 0 ? (
                          <div className="inline-flex w-fit rounded-full border border-[#fe4e00]/18 bg-[#fe4e00]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#ffe1d2]">
                            Priority Experience
                          </div>
                        ) : null}
                      </div>

                      <div className="mt-5 h-px bg-gradient-to-r from-white/14 via-white/8 to-transparent" />

                      <div className="mt-5 rounded-[22px] border border-white/8 bg-black/20 p-4">
                        <p className="text-sm leading-7 text-white/68">
                          {item.content}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-white/72"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto grid w-full max-w-[1120px] gap-6 px-4 pb-24 pt-8 sm:px-6 lg:px-8"
      >
        <article className="glass-pill overflow-hidden rounded-[32px] px-6 py-8 sm:px-8 sm:py-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#fe4e00]/80">
                Contact Me
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.05em] text-white">
                Let&apos;s build something meaningful together
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/66">
                I&apos;m always open to freelance work, internships,
                collaborations, and conversations around full stack development,
                modern frontend experiences, and backend systems.
              </p>
              <p className="mt-6 max-w-xl text-[1.02rem] leading-7 text-[#ffd9c7]">
                Great products are remembered not only for how they work, but
                for how they make people feel. I want to build work that is
                reliable, human, and worth remembering.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href="tel:9520683039"
                className="rounded-[24px] border border-white/10 bg-black/22 px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-[#fe4e00]/24 hover:bg-white/[0.04]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/42">
                  Mobile
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  9520683039
                </p>
              </a>

              <a
                href="mailto:webdev.shivamkushwah@gmail.com"
                className="rounded-[24px] border border-white/10 bg-black/22 px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-[#fe4e00]/24 hover:bg-white/[0.04]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/42">
                  Email
                </p>
                <p className="mt-2 text-base font-semibold text-white break-all">
                  webdev.shivamkushwah@gmail.com
                </p>
              </a>

              <div className="rounded-[24px] border border-white/10 bg-black/22 px-5 py-4 sm:col-span-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/42">
                  Address
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  Firozabad, Uttar Pradesh
                </p>
              </div>

              <a
                href="https://github.com/webdevshivam"
                target="_blank"
                rel="noreferrer"
                className="rounded-[24px] border border-white/10 bg-black/22 px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-[#fe4e00]/24 hover:bg-white/[0.04]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/42">
                  GitHub
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  webdevshivam
                </p>
              </a>

              <a
                href="https://leetcode.com/u/2023pietcsshivam151/"
                target="_blank"
                rel="noreferrer"
                className="rounded-[24px] border border-white/10 bg-black/22 px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-[#fe4e00]/24 hover:bg-white/[0.04]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/42">
                  LeetCode
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  2023pietcsshivam151
                </p>
              </a>

              <a
                href="http://linkedin.com/in/webdevshivam"
                target="_blank"
                rel="noreferrer"
                className="rounded-[24px] border border-white/10 bg-black/22 px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-[#fe4e00]/24 hover:bg-white/[0.04] sm:col-span-2"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/42">
                  LinkedIn
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  linkedin.com/in/webdevshivam
                </p>
              </a>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

function HeroImportText({ text }: { text: string }) {
  const shouldReduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }
    let interval: number | undefined;

    const startDelay = window.setTimeout(() => {
      setVisibleCount(0);
      interval = window.setInterval(() => {
        setVisibleCount((current) => {
          if (current >= text.length) {
            if (interval) {
              window.clearInterval(interval);
            }
            return current;
          }

          return current + 1;
        });
      }, 36);
    }, 220);

    return () => {
      window.clearTimeout(startDelay);
      if (interval) {
        window.clearInterval(interval);
      }
    };
  }, [shouldReduceMotion, text]);

  const renderedCount = shouldReduceMotion ? text.length : visibleCount;

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 18, scale: 0.985, filter: "blur(12px)" }
      }
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="hero-import-chip mb-6 sm:mb-7"
    >
      <span className="hero-import-dot" aria-hidden="true" />
      <span className="hero-import-copy">
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {text.slice(0, renderedCount)}
          <span className="hero-import-caret" />
        </span>
      </span>
      <motion.span
        aria-hidden="true"
        className="hero-import-progress"
        initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0.6 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0.2 : 1.35,
          delay: shouldReduceMotion ? 0 : 0.2,
          ease: [0.16, 1, 0.3, 1],
        }}
      />
    </motion.div>
  );
}

function SiteHeader({
  hoveredNav,
  setHoveredNav,
  menuOpen,
  toggleMenu,
  closeMenu,
  pinned,
  showMobileMenu,
  navHighlightId,
}: {
  hoveredNav: string | null;
  setHoveredNav: (value: string | null) => void;
  menuOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
  pinned: boolean;
  showMobileMenu: boolean;
  navHighlightId: string;
}) {
  return (
    <>
      <motion.header
        initial={false}
        animate={
          pinned
            ? {
                opacity: 1,
                scale: 1,
                y: 0,
              }
            : {
                opacity: 1,
                scale: 1,
                y: 0,
              }
        }
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 28,
          mass: 0.9,
        }}
        className={`glass-pill mx-auto flex w-full items-center justify-between rounded-[32px] px-6 py-4 sm:px-8 lg:px-10 ${
          pinned
            ? "border border-white/10 bg-black/72 shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : ""
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-3 text-[1.12rem] font-semibold tracking-[-0.04em] text-white sm:text-[1.34rem]"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#fe4e00]/20 bg-[#fe4e00]/6"
          >
            <svg
              viewBox="0 0 40 40"
              className="h-5 w-5 text-[#fff6ef]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.998 7.5c2.347 0 4.25 1.903 4.25 4.25 0 1.294-.579 2.452-1.493 3.231 1.482.594 2.943 1.493 4.178 2.727 1.235 1.235 2.134 2.696 2.728 4.178A4.24 4.24 0 0 0 32.892 20c2.347 0 4.25 1.903 4.25 4.25s-1.903 4.25-4.25 4.25a4.24 4.24 0 0 1-3.23-1.493c-.595 1.482-1.494 2.943-2.729 4.178-1.235 1.235-2.696 2.134-4.178 2.728A4.24 4.24 0 0 1 24.248 37c-2.347 0-4.25-1.903-4.25-4.25 0-1.294.579-2.452 1.493-3.23-1.482-.595-2.943-1.494-4.178-2.729-1.234-1.235-2.133-2.696-2.727-4.178A4.24 4.24 0 0 1 11.355 24C9.008 24 7.105 22.097 7.105 19.75s1.903-4.25 4.25-4.25c1.294 0 2.452.579 3.23 1.493.595-1.482 1.494-2.943 2.729-4.178 1.235-1.234 2.696-2.133 4.178-2.727A4.24 4.24 0 0 1 19.998 7.5Z"
                stroke="currentColor"
                strokeWidth="2.2"
              />
            </svg>
          </span>
          <span>ShivamBuilds</span>
        </a>

        <LayoutGroup>
          <nav
            className="hidden items-center gap-2 rounded-full bg-white/[0.02] p-1.5 text-[1rem] font-semibold text-white/90 lg:flex"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="relative inline-flex min-w-[112px] items-center justify-center rounded-full px-5 py-3 text-white/82"
                onHoverStart={() => setHoveredNav(item.label)}
                whileHover={{ color: "#ffffff" }}
                transition={{ duration: 0.18 }}
              >
                {hoveredNav === item.label ? (
                  <motion.span
                    layoutId={navHighlightId}
                    className="nav-highlight absolute inset-0 rounded-full"
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 30,
                      mass: 0.7,
                    }}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </motion.a>
            ))}
          </nav>
        </LayoutGroup>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={toggleMenu}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#fe4e00]/18 bg-[#fe4e00]/6 text-white transition duration-200 hover:bg-[#fe4e00]/14 lg:hidden"
        >
          <span className="relative h-4 w-5">
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="absolute left-0 top-0 h-[2px] w-5 rounded-full bg-white"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="absolute left-0 top-[6px] h-[2px] w-5 rounded-full bg-white"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="absolute left-0 top-3 h-[2px] w-5 rounded-full bg-white"
            />
          </span>
        </button>
      </motion.header>

      <AnimatePresence>
        {menuOpen && showMobileMenu ? (
          <motion.nav
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className={`glass-pill mx-auto mt-4 w-full overflow-hidden rounded-[28px] px-4 py-4 lg:hidden ${
              pinned
                ? "border border-white/10 bg-black/72 shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl"
                : ""
            }`}
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    closeMenu();
                    setTimeout(() => {
                      const el = document.querySelector(item.href);
                      if (el) {
                        el.scrollIntoView({ behavior: "smooth" });
                      } else {
                        window.location.hash = item.href;
                      }
                    }, 250);
                  }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18, delay: index * 0.03 }}
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-white/86 transition duration-200 hover:bg-[#fe4e00]/12 hover:text-white"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function ProjectLiveLink({
  project,
  label = "See live project",
}: {
  project: ProjectItem;
  label?: string;
}) {
  const [previewVisible, setPreviewVisible] = useState(false);

  const handlePointerMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    event.currentTarget.style.setProperty("--preview-x", `${x * 0.35}px`);
    event.currentTarget.style.setProperty("--preview-y", `${y * 0.8}px`);
    event.currentTarget.style.setProperty("--tilt-x", `${y * -0.18}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 0.12}deg`);
  };

  const previewStyle = {
    "--preview-x": "0px",
    "--preview-y": "0px",
    "--tilt-x": "0deg",
    "--tilt-y": "0deg",
  } as CSSProperties;

  return (
    <a
      href={project.liveUrl}
      target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
      rel={project.liveUrl.startsWith("http") ? "noreferrer" : undefined}
      onMouseEnter={() => setPreviewVisible(true)}
      onMouseLeave={(event) => {
        setPreviewVisible(false);
        event.currentTarget.style.setProperty("--preview-x", "0px");
        event.currentTarget.style.setProperty("--preview-y", "0px");
        event.currentTarget.style.setProperty("--tilt-x", "0deg");
        event.currentTarget.style.setProperty("--tilt-y", "0deg");
      }}
      onMouseMove={handlePointerMove}
      style={previewStyle}
      className="relative inline-flex items-center justify-center gap-3 rounded-lg border border-[#fe4e00]/30 bg-[#fe4e00]/14 px-5 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#fe4e00]/24 hover:shadow-[0_18px_38px_rgba(254,78,0,0.18)]"
    >
      {label}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="h-4 w-4"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 14 14 6m0 0H8m6 0v6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <AnimatePresence>
        {previewVisible && project.previewImage ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[calc(100%+1rem)] left-1/2 z-40 hidden w-[320px] -translate-x-1/2 md:block"
            style={{
              transform:
                "translateX(calc(-50% + var(--preview-x))) translateY(var(--preview-y)) rotateX(var(--tilt-x)) rotateY(var(--tilt-y))",
              transformStyle: "preserve-3d",
            }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.82, y: 14, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.86, y: 10, rotate: 4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="block overflow-hidden rounded-lg border border-white/18 bg-[#070707] shadow-[0_24px_70px_rgba(0,0,0,0.58)]"
            >
              <span className="relative block h-44 w-full">
                <Image
                  src={project.previewImage}
                  alt=""
                  fill
                  sizes="320px"
                  className="object-cover object-top"
                />
              </span>
              <span className="block border-t border-white/10 bg-black/86 px-3 py-2 text-left text-xs font-semibold text-white/70">
                {project.previewTitle}
              </span>
            </motion.span>
          </span>
        ) : null}
      </AnimatePresence>
    </a>
  );
}
