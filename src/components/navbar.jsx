const links = ["home", "works", "about-me", "contacts"];

export default function NavBar() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-8 font-mono text-[#abb2bf] sm:px-8">
      <a
        className="flex items-center gap-2 text-lg font-bold text-[#ffffff]"
        href="#home"
        aria-label="Fahri portfolio home"
      >
        <span className="relative grid size-5 grid-cols-2 gap-1" aria-hidden="true">
          <span className="bg-[#ffffff]" />
          <span className="bg-[#ffffff]" />
          <span className="col-start-2 bg-[#ffffff]" />
        </span>
        Fahri
      </a>

      <nav
        className="hidden items-center gap-8 text-base tracking-wide md:flex"
        aria-label="Primary navigation"
      >
        {links.map((link) => (
          <a
            className="transition-colors hover:text-[#ffffff]"
            href={`#${link}`}
            key={link}
          >
            <span className="text-[#c778dd]">#</span>
            {link}
          </a>
        ))}
        <button
          className="flex items-center gap-1 font-semibold transition-colors hover:text-[#ffffff]"
          type="button"
          aria-label="Change language"
        >
          EN
          <span
            className="mt-1 size-2 rotate-45 border-b-2 border-r-2 border-current"
            aria-hidden="true"
          />
        </button>
      </nav>
    </header>
  );
}
