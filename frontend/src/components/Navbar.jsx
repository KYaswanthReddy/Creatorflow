import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Logo } from './Logo.jsx';

const NAV_LINKS = [
  { label: 'For Creators', href: '#roles' },
  { label: 'For Brands', href: '#campaigns' },
  { label: 'Auto DM', href: '#auto-dm' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ apiStatus }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#ECE9FB] bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Logo />
          {apiStatus && (
            <span
              className={`hidden md:inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                apiStatus === 'mongodb'
                  ? 'bg-[#059669]/10 text-[#059669]'
                  : 'bg-[#F4F1FF] text-[#6C3BFF]'
              }`}
              title={`API source: ${apiStatus}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  apiStatus === 'mongodb' ? 'bg-[#059669]' : 'bg-[#6C3BFF]'
                } animate-pulse`}
              />
              {apiStatus === 'mongodb' ? 'MongoDB Live' : 'API Demo'}
            </span>
          )}
        </div>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-[#3D3D5C] transition-colors hover:text-[#6C3BFF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#campaigns"
            className="rounded-full border border-[#D9CCFF] bg-[#F4F1FF] px-4 py-2 text-sm font-semibold text-[#5225C6] transition hover:bg-[#ECE9FB]"
          >
            Browse Collabs
          </a>
          <a
            href="#get-started"
            className="btn-gradient-brand rounded-full px-5 py-2 text-sm font-semibold text-white transition-all"
          >
            Join Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#ECE9FB] text-[#0D0A1A] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#ECE9FB] bg-white px-4 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[#1E1340] hover:bg-[#F4F1FF]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <a
                href="#campaigns"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#D9CCFF] bg-[#F4F1FF] px-4 py-2.5 text-center text-sm font-semibold text-[#5225C6]"
              >
                Browse Collabs
              </a>
              <a
                href="#get-started"
                onClick={() => setOpen(false)}
                className="btn-gradient-brand rounded-full px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Join Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
