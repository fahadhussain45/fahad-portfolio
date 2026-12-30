
import { useState } from "react";

// Public folder ki images ke liye helper function
const publicImage = (filename) =>
  `${import.meta.env.BASE_URL}${filename}`;

const projects = [
  {
    title: "E-Commerce Website",
    category: "Full Stack Development",
    description:
      "A full-stack online shopping platform with product browsing, shopping cart, user authentication and order management.",
    image: publicImage("ecommerce-product.png"),
    gallery: [
      publicImage("ecommerce-cart.png"),
      publicImage("ecommerce-register.png"),
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    type: "Personal Project",
  },
  {
    title: "Hospital Management System",
    category: "Full Stack Development",
    description:
      "A hospital management web application developed for ARF Kamra.",
    image: publicImage("login_page.jpeg"),
    gallery: [
      publicImage("patient registeration.jpeg"),
      publicImage("product1-2.jpeg"),
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    type: "ARF Kamra Project",
  },
  {
    title: "Learning Management System",
    category: "Full Stack Development",
    description:
      "An online learning platform designed to support course management and digital learning.",
    image: publicImage("wgtech.png"),
    gallery: [
      publicImage("lms.png"),
      publicImage("lms-2.png"),
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    type: "Personal Project",
  },
  {
    title: "AI Based Presentation Skill Analyzer",
    category: "Artificial Intelligence",
    description:
      "An AI-powered system that analyzes presentation skills using topic relevance, audio emotion, gestures, posture, facial expressions and question-answer evaluation.",
    image: publicImage("ai-presentation.png"),
    gallery: [
      publicImage("ai-presentation2.jpg"),
      publicImage("ai-presentation3.jpg"),
    ],
    technologies: [
      "Python",
      "Flask",
      "Whisper AI",
      "Sentence Transformers",
    ],
    type: "Final Year Project (FYP)",
  },
];

const skills = [
  { name: "HTML5", icon: "🌐" },
  { name: "CSS3", icon: "🎨" },
  { name: "JavaScript", icon: "⚡" },
  { name: "React.js", icon: "⚛️" },
  { name: "Tailwind CSS", icon: "💨" },
  { name: "Node.js", icon: "🟢" },
  { name: "Express.js", icon: "🚀" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Git & GitHub", icon: "🐙" },
  { name: "REST APIs", icon: "🔗" },
];

function SectionTitle({ subtitle, title, description }) {
  return (
    <div className="mb-12 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[4px] text-cyan-400">
        {subtitle}
      </p>
      <h2 className="text-3xl font-bold text-white md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-gray-400">
          {description}
        </p>
      )}
      <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-cyan-400" />
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const openProject = (project) => {
    setSelectedProject(project);
    setActiveImage(0);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="min-h-screen bg-[#080d19] text-white">
      {/* NAVBAR */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080d19]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-2xl font-bold">
            Fahad<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                className="text-sm text-gray-300 transition hover:text-cyan-400"
              >
                {name}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full border border-cyan-400 px-5 py-2 text-sm text-cyan-400 transition hover:bg-cyan-400 hover:text-black md:block"
          >
            Hire Me
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-white md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#080d19] px-6 py-4 md:hidden">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-gray-300 hover:text-cyan-400"
              >
                {name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-screen scroll-mt-20 items-center overflow-hidden px-6 pt-28"
      >
        <div className="pointer-events-none absolute -left-40 top-32 h-80 w-80 rounded-full bg-cyan-500/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <p className="mb-5 font-medium tracking-wide text-cyan-400">
              HELLO, I'M FAHAD HUSSAIN
            </p>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              I'm a
              <span className="block text-cyan-400">
                MERN Stack Developer
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-gray-400">
              BS Computer Science Graduate passionate about building
              modern, responsive and user-friendly web applications
              using the MERN Stack.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-cyan-400 px-7 py-3 font-semibold text-black transition hover:bg-cyan-300"
              >
                View My Projects →
              </a>

              <a
                href="#contact"
                className="rounded-full border border-white/30 px-7 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-10 flex gap-7 text-sm text-gray-400">
              <a href="#about" className="hover:text-cyan-400">
                About Me ↓
              </a>
              <a href="#skills" className="hover:text-cyan-400">
                My Skills ↓
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-cyan-400/20 blur-2xl" />
              <div className="relative h-72 w-72 overflow-hidden rounded-full border-4 border-cyan-400/70 bg-[#111c30] shadow-2xl shadow-cyan-500/10 sm:h-96 sm:w-96">
                <img
                  src={publicImage("fahad-mage.jpeg")}
                  alt="Fahad Hussain"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 -z-10 flex items-center justify-center text-8xl">
                  👨‍💻
                </div>
              </div>
              <div className="absolute -bottom-4 -left-5 rounded-xl border border-white/10 bg-[#111c30] px-5 py-3 shadow-xl">
                <p className="font-bold text-cyan-400">MERN Stack</p>
                <p className="text-xs text-gray-400">Web Developer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionTitle
            subtitle="Get to know me"
            title="About Me"
            description="A little introduction about my background and passion."
          />

          <div className="rounded-3xl border border-white/10 bg-[#101827] p-7 md:p-10">
            <h3 className="mb-5 text-2xl font-bold">
              I'm Fahad Hussain
            </h3>

            <p className="leading-8 text-gray-400">
              I am a BS Computer Science graduate and MERN Stack
              Developer with an interest in full-stack web development.
              I enjoy creating practical web applications that solve
              real-world problems. I have worked on projects including
              an E-Commerce Website, Hospital Management System for
              ARF Kamra, and Learning Management System.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              My goal is to grow as a professional developer,
              improve my technical skills and contribute to
              meaningful software projects.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="mt-1 font-semibold">Fahad Hussain</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Profession</p>
                <p className="mt-1 font-semibold">MERN Stack Developer</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Education</p>
                <p className="mt-1 font-semibold">BS Computer Science</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="mt-1 font-semibold">Pakistan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="scroll-mt-20 bg-[#0c1423] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            subtitle="What I work with"
            title="Technical Skills"
            description="Technologies and tools I use to build web applications."
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-2xl border border-white/10 bg-[#111c30] p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-cyan-400/60"
              >
                <div className="mb-4 text-4xl">{skill.icon}</div>
                <h3 className="font-semibold text-gray-200">
                  {skill.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-20 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            subtitle="My recent work"
            title="Featured Projects"
            description="Some of the web applications I have developed."
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111c30] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50"
              >
                <div className="relative h-52 overflow-hidden bg-[#18253a]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/0" />
                </div>

                <div className="p-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    {project.type}
                  </p>

                  <h3 className="text-xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-3 min-h-20 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => openProject(project)}
                    className="mt-6 w-full rounded-xl border border-cyan-400/50 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
                  >
                    View Project Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT IMAGE MODAL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm"
          onClick={closeProject}
        >
          <div
            className="my-auto w-full max-w-3xl rounded-3xl border border-white/10 bg-[#111c30] p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold sm:text-2xl">
                {selectedProject.title}
              </h2>
              <button
                onClick={closeProject}
                className="rounded-full bg-white/10 px-4 py-2 text-xl hover:bg-red-500"
                aria-label="Close project details"
              >
                ×
              </button>
            </div>

            <img
              src={selectedProject.gallery[activeImage]}
              alt={selectedProject.title}
              className="max-h-[55vh] w-full rounded-xl bg-[#18253a] object-contain"
            />

            <div className="mt-4 flex flex-wrap gap-3">
              {selectedProject.gallery.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setActiveImage(index)}
                  className={`h-16 w-24 overflow-hidden rounded-lg border-2 ${
                    activeImage === index
                      ? "border-cyan-400"
                      : "border-white/10"
                  }`}
                >
                  <img
                    src={image}
                    alt={`Screenshot ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <p className="mt-6 leading-7 text-gray-400">
              {selectedProject.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-cyan-400/10 px-3 py-2 text-xs text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EDUCATION */}
      <section
        id="education"
        className="scroll-mt-20 bg-[#0c1423] px-6 py-24"
      >
        <div className="mx-auto max-w-4xl">
          <SectionTitle
            subtitle="My background"
            title="Education & Certifications"
          />

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#111c30] p-7">
              <p className="text-sm font-semibold text-cyan-400">
                EDUCATION
              </p>
              <h3 className="mt-3 text-xl font-bold">
                Bachelor of Science in Computer Science
              </h3>
              <p className="mt-2 text-gray-400">
                COMSATS University Islamabad
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111c30] p-7">
              <p className="text-sm font-semibold text-cyan-400">
                CERTIFICATION
              </p>
              <h3 className="mt-3 text-xl font-bold">
                Full Stack Development with MERN
              </h3>
              <p className="mt-2 text-gray-400">
                DigiSkills.pk – Virtual University of Pakistan
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111c30] p-7">
              <p className="text-sm font-semibold text-cyan-400">
                CERTIFICATION
              </p>
              <h3 className="mt-3 text-xl font-bold">
                Ethical Hacking & Cyber Security
              </h3>
              <p className="mt-2 text-gray-400">
                Learning With Earning
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-20 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <SectionTitle
            subtitle="Let's work together"
            title="Get In Touch"
            description="Have a project or job opportunity? Feel free to contact me."
          />

          <div className="rounded-3xl border border-white/10 bg-[#111c30] p-8 text-center sm:p-12">
            <div className="text-5xl">📩</div>

            <h3 className="mt-5 text-2xl font-bold">
              Let's Connect!
            </h3>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-400">
              I am open to opportunities where I can use my
              development skills, learn new technologies and
              contribute to a professional team.
            </p>

            <a
              href="mailto:your-email@example.com"
              className="mt-8 inline-block rounded-full bg-cyan-400 px-8 py-3 font-semibold text-black transition hover:bg-cyan-300"
            >
              Send Me an Email →
            </a>

            <div className="mt-9 flex flex-wrap justify-center gap-7 text-sm">
              <a
                href="https://www.linkedin.com/in/fahad-hussain-b63231420/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-300 hover:text-cyan-400"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-7 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Fahad Hussain. All Rights Reserved.
        </p>
        <p className="mt-2 text-sm text-cyan-400">
          Designed & Developed with React.js
        </p>
      </footer>
    </div>
  );
}

export default App;
