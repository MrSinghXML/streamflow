import { Wordmark } from "./primitives";

export function Footer() {
  return (
    <footer className="border-t border-rule bg-ink text-[#C9CCD3]">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark inverse />
          <p className="mt-4 max-w-[26rem] text-[.9375rem] leading-relaxed">
            The analytical partner for operational velocity and revenue flow. We audit how work moves, then decide with you
            what AI should run and what it should accelerate.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-[.875rem] font-medium text-paper">On this page</h2>
          <ul className="mt-3 space-y-2 text-[.9375rem]">
            {[["#simulator", "Impact simulator"], ["#how-it-works", "How it works"], ["#sample-audit", "Sample audit"], ["#use-cases", "Use cases"], ["#book", "Book workflow audit"]].map(([h, l]) => (
              <li key={h}><a href={h} className="transition-colors duration-150 hover:text-paper">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-[.875rem] font-medium text-paper">Contact</h2>
          <p className="mt-3 text-[.9375rem]">audits@streamflow.example</p>
          <p className="mt-1 text-[.9375rem]">Bengaluru and New York</p>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-[.8125rem] text-[#8A909A]">
        <span>© 2026 StreamFlow</span>
        <span>Calculator figures are directional estimates, not a quote.</span>
      </div>
    </footer>
  );
}
