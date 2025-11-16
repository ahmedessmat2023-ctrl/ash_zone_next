import Link from "next/link";

const navItems = [
  { label: "Events", href: "/#work" },
  { label: "Activations", href: "/#services" },
  { label: "Branding", href: "/#studio" },
  { label: "Media Buying", href: "/#process" },
  { label: "Clients", href: "/#clients" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ash-line/50 bg-charcoal/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-6 py-4 md:flex-nowrap md:px-10">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.4em] text-neon">
          Ash Zone
        </Link>

        <nav className="flex flex-1 flex-wrap items-center gap-4 text-[0.6rem] uppercase tracking-[0.3em] text-accent/70 md:justify-center md:text-[0.65rem]">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-neon"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#process"
          className="rounded-full border border-neon px-5 py-2 text-xs uppercase tracking-[0.4em] text-neon transition hover:-translate-y-0.5"
        >
          Book war-room
        </Link>
      </div>
    </header>
  );
}
