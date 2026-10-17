import { faqPageJsonLd, type Question } from "@/lib/questions";

/** FAQPage structured data for the FAQ items rendered on this page. */
export function FaqJsonLd({ items }: { items: Question[] }) {
  const json = JSON.stringify(faqPageJsonLd(items)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
