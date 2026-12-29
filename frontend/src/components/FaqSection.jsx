import { Plus } from 'lucide-react';
import { useState } from 'react';

export function FaqSection({ faqs }) {
  const [openId, setOpenId] = useState(faqs[0]?._id || faqs[0]?.question || null);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 6);
  const hiddenCount = Math.max(0, faqs.length - 6);

  return (
    <section id="faq" className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#F4F1FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#6C3BFF]">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0D0A1A] sm:text-4xl">
            Questions about <span className="text-gradient-brand">CreatorFlow</span>, answered.
          </h2>
          <p className="mt-3 text-base text-[#3D3D5C]">
            Clear answers about Auto-DM, Instagram safety, 0% commission, and brand collaborations.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {visibleFaqs.map((faq) => {
            const id = faq._id || faq.question;
            const isOpen = openId === id;
            return (
              <div
                key={id}
                className={`rounded-2xl border transition ${
                  isOpen
                    ? 'border-[#BBA6FF] bg-[#FAF8FF] shadow-sm'
                    : 'border-[#ECE9FB] bg-white hover:border-[#D9CCFF]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="text-sm font-extrabold text-[#0D0A1A] sm:text-base">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ECE9FB] text-[#5225C6] transition-transform duration-200 ${
                      isOpen ? 'rotate-45 bg-[#6C3BFF] text-white' : ''
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#3D3D5C]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {hiddenCount > 0 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-full border border-[#D9CCFF] bg-white px-6 py-2.5 text-sm font-bold text-[#5225C6] transition hover:bg-[#F4F1FF]"
            >
              {showAll ? 'Show fewer questions' : `View ${hiddenCount} more questions`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
