import Link from "next/link";

type TraySection = {
  href: string;
  sectionTitle: string;
  imageSrc: string;
};

const TRAY_BREADS: TraySection[] = [
  {
    href: "/experience",
    sectionTitle: "experience & resume",
    imageSrc: "/breads/experience.png",
  },
  {
    href: "/projects",
    sectionTitle: "CS projects",
    imageSrc: "/breads/projects.png",
  },
  {
    href: "/skills",
    sectionTitle: "skills",
    imageSrc: "/breads/skills.png",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf2] text-[#4a3525] px-6 py-12">
      <div className="mx-auto max-w-4xl space-y-14">
        {/* Header / Intro */}
        <header className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-center sm:text-left">
        {/* Cat Chef Spot */}
        <div className="shrink-0">
          {/* Swap this box for your drawing once saved to public/doodles/cat-chef.png:
              <img
                src="/doodles/cat-chef.png"
                alt="Hand-drawn cat chef"
                className="h-24 w-24 sm:h-28 sm:w-28 object-contain"
              />
          */}
          <div className="flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-2xl border border-dashed border-[#9c6f44]/50 bg-[#f6e7cf]/70 text-xs font-medium text-[#7a5432]">
            cat chef art
          </div>
        </div>

        {/* Greeting & Intro */}
        <div className="space-y-2 max-w-xl">
          <p className="text-sm tracking-wider text-[#9c6f44]">
            welcome to my portfolio bakery
          </p>
          <h1 className="text-4xl font-bold tracking-tight">
            hello, i&apos;m aiya!
          </h1>
          <p className="text-[#6e5038]">
            a penultimate student at NTU, pursuing computer science with a
            second major in business. nice to meet you :) click on any bread on
            the tray to explore!
          </p>
        </div>
      </header>

        {/* Hand-Drawn Breads on a Metal Tray */}
        <section aria-label="Bread tray navigation" className="space-y-3">
          <div className="rounded-[2rem] bg-gradient-to-b from-[#e5e9ef] via-[#cfd6df] to-[#aeb7c2] p-3 shadow-md border-2 border-[#9aa4b2]">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-[#d9dfe7] to-[#bcc5d0] border border-white/70 p-6 sm:p-8 shadow-inner">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-end">
                {TRAY_BREADS.map((bread) => (
                  <Link
                    key={bread.href}
                    href={bread.href}
                    className="group flex flex-col items-center text-center rounded-2xl p-4 transition-all duration-200 hover:-translate-y-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8c6239]"
                  >
                    {/* Swap this for <img src={bread.imageSrc} alt={bread.sectionTitle} className="h-24 w-auto object-contain drop-shadow-sm transition-transform group-hover:scale-105" /> */}
                    <div className="mb-3 flex h-24 w-28 items-center justify-center rounded-2xl bg-[#fffaf2]/80 border border-dashed border-[#8c6239]/40 text-xs text-[#6e5038] transition-transform group-hover:scale-105">
                      {bread.sectionTitle} art
                    </div>
                    <span className="rounded-full bg-[#fffaf2] px-3.5 py-1 text-sm font-semibold text-[#4a3525] shadow-xs border border-[#e6d5bc] group-hover:bg-[#ffdfba] transition-colors">
                      {bread.sectionTitle}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Section: About Me & Contact */}
        <footer
          id="about-contact"
          className="rounded-3xl bg-[#fffdf9] border border-[#ead6b7] p-8 shadow-sm space-y-6"
        >
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#4a3525]">about me</h2>
            <p className="leading-relaxed text-[#5a422e]">
              Hello everyone, I&apos;m Aiya ◡̈ ! I&apos;m currently an
              undergraduate at Nanyang Technological University, pursuing a degree
              in Computer Science with a Second Major in Business. 👩🏻‍💻
            </p>
            <p className="leading-relaxed text-[#5a422e]">
              I love building things that actually matter to users (and fun
              things on the side!). Whether it&apos;s digging into a problem,
              brainstorming solutions with a team, or taking a project from
              messy first ideas to a polished launch.
            </p>
            <p className="leading-relaxed text-[#5a422e]">
              Through hackathons, collaborative projects and internships,
              I&apos;ve had the opportunity to work closely with developers and
              designers to build new applications, manage timelines, and
              coordinate team efforts in fast-paced environments.
            </p>
            <p className="leading-relaxed text-[#5a422e]">
              I am keen to pursue Technical Product / Project Management, UX/UI
              and SWE roles.
            </p>
          </div>

          <div className="border-t border-[#f1e3cc] pt-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#4a3525]">contact</h3>
              <p className="text-sm text-[#6e5038]">
                feel free to reach out or check out what I&apos;ve been building!
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm font-medium">
              <a
                href="https://www.linkedin.com/in/aiyasukkho/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#e8eef5] hover:bg-[#d5e0ec] px-4 py-2 text-[#2b3e50] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="mailto:aiyasukkho@gmail.com"
                className="rounded-full bg-[#f6e7cf] hover:bg-[#ebd3ae] px-4 py-2 text-[#4a3525] transition-colors"
              >
                aiyasukkho@gmail.com
              </a>
              <a
                href="https://github.com/sukkho"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#4a3525] hover:bg-[#342418] px-4 py-2 text-[#fffaf2] transition-colors"
              >
                GitHub (@sukkho)
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}