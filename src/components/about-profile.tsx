import { ChevronDown } from 'lucide-react';
import { FAQS, QUICK_FACTS } from '@/lib/profile';

// Quick facts and FAQ under the About summary. The FAQ uses native <details>, so every answer
// stays in the page HTML (readable by search engines and AI assistants) even while collapsed.
export default function AboutProfile() {
  return (
    <div className="mt-14 grid grid-cols-1 gap-8 md:mt-20 lg:grid-cols-5 lg:gap-10">
      <section aria-labelledby="quick-facts-heading" className="lg:col-span-2">
        <h2 id="quick-facts-heading" className="mb-4 text-xl font-semibold sm:text-2xl">Quick facts</h2>
        <dl className="divide-y rounded-xl border bg-background/80 shadow-sm backdrop-blur">
          {QUICK_FACTS.map((fact) => (
            <div key={fact.label} className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="text-sm font-medium text-muted-foreground">{fact.label}</dt>
              <dd lang={fact.lang} className="text-sm leading-relaxed text-foreground break-words">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="faq-heading" className="lg:col-span-3">
        <h2 id="faq-heading" className="mb-4 text-xl font-semibold sm:text-2xl">Frequently asked questions</h2>
        <div className="divide-y rounded-xl border bg-background/80 shadow-sm backdrop-blur">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group px-5 py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-base font-medium marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-medium">{faq.question}</h3>
                <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
