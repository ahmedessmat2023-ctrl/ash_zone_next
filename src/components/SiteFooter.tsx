import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-ash-line/60 bg-graphite/30 px-6 py-12 md:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-neon">
            Ash Zone
          </p>
          <p className="mt-2 text-sm text-accent/60">
            New Cairo, Egypt — crews embedded across Africa & beyond.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-xs uppercase tracking-[0.3em] text-accent/70 md:flex-row md:items-center md:gap-6">
          <Link href="/#work" className="transition hover:text-neon">
            Events
          </Link>
          <Link href="/#services" className="transition hover:text-neon">
            Activations
          </Link>
          <Link href="/#process" className="transition hover:text-neon">
            Media buying
          </Link>
          <Link href="/#clients" className="transition hover:text-neon">
            Clients
          </Link>
          <a
            href="mailto:ops@ash.zone"
            className="rounded-full border border-ash-line px-4 py-2 text-[0.6rem] uppercase tracking-[0.4em] transition hover:border-neon hover:text-neon"
          >
            ops@ash.zone
          </a>
        </div>
      </div>
    </footer>
  );
}
