const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "REST APIs"],
  },
  {
    category: "Languages",
    items: ["Python", "JavaScript", "TypeScript"],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <span className="font-semibold tracking-tight">Vinod Kumar</span>
          <div className="flex gap-6 text-sm text-zinc-600 dark:text-zinc-400">
            <a href="#about" className="hover:text-zinc-900 dark:hover:text-zinc-100">About</a>
            <a href="#skills" className="hover:text-zinc-900 dark:hover:text-zinc-100">Skills</a>
            <a href="#contact" className="hover:text-zinc-900 dark:hover:text-zinc-100">Contact</a>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-6">
        {/* Hero */}
        <section className="flex min-h-screen flex-col justify-center pt-20">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-green-500">
            Hello, I&apos;m
          </p>
          <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl">
            Vinod Kumar
          </h1>
          <p className="mb-8 text-xl text-zinc-500 dark:text-zinc-400">
            Software Engineer
          </p>
          <p className="max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            I build reliable, clean software with a focus on React, Node.js, and Python.
            Passionate about turning ideas into products that work well and look great.
          </p>
          <div className="mt-10 flex gap-4">
            <a
              href="#contact"
              className="rounded-full bg-green-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-green-700"
            >
              Get in touch
            </a>
            <a
              href="#skills"
              className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              View my skills
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24">
          <h2 className="mb-8 text-3xl font-bold tracking-tight">About Me</h2>
          <div className="space-y-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            <p>
              I&apos;m a Software Engineer with a passion for building products that solve real problems.
              I enjoy working across the full stack — from crafting responsive UIs with React and Next.js
              to building robust APIs with Node.js and Express.
            </p>
            <p>
              Outside of work, I like exploring new technologies, contributing to open-source projects,
              and continuously improving my craft. I believe in writing clean, maintainable code and
              building software that makes a difference.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-24">
          <h2 className="mb-8 text-3xl font-bold tracking-tight">Skills</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800"
              >
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-500">
                  {group.category}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((skill) => (
                    <li key={skill} className="text-zinc-700 dark:text-zinc-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">Contact</h2>
          <p className="mb-8 text-lg text-zinc-600 dark:text-zinc-400">
            I&apos;m open to new opportunities and collaborations. Feel free to reach out!
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="mailto:Vinodk0709@Comcast.net"
              className="flex items-center gap-3 rounded-2xl border border-zinc-200 px-6 py-4 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-medium">Vinodk0709@Comcast.net</span>
            </a>
            <a
              href="https://linkedin.com/in/vinodkumar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-zinc-200 px-6 py-4 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span className="font-medium">linkedin.com/in/vinodkumar</span>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800">
        © {new Date().getFullYear()} Vinod Kumar. All rights reserved.
      </footer>
    </div>
  );
}
