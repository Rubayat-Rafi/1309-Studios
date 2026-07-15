import { useState } from "react";
import { Link } from "react-router";
import { Plus } from "lucide-react";

type FaqItem = { question: string; answer: string };

const faqs: FaqItem[] = [
  {
    question: "How long does shipping take?",
    answer:
      "Orders are processed within 1–2 business days. Standard delivery takes 3–5 business days, and express delivery 1–2 business days. Shipping is free on all orders over £130.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer free returns within 30 days of delivery. Items must be unworn, unwashed, and returned with their original tags. Refunds are issued to your original payment method once we receive the return.",
  },
  {
    question: "How do I find my size?",
    answer:
      "Each product page includes a detailed size guide. If you're between sizes we generally recommend sizing up for a relaxed fit. Still unsure? Reach out and our team will help you choose.",
  },
  {
    question: "How should I care for my pieces?",
    answer:
      "Care instructions are listed on every product page and on the garment label. As a rule, we recommend a cold gentle wash and laying flat to dry to keep our fabrics looking their best.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes — we ship worldwide. Duties and taxes are calculated at checkout for most destinations, so there are no surprises when your order arrives.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Absolutely. Once your order ships you'll receive a tracking number by email, and you can check the status any time on our Track Order page.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 md:px-12 md:py-20">
      {/* Header */}
      <div className="text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
          Need Help?
        </p>
        <h2 className="mt-4 text-2xl font-medium text-neutral-900 md:text-3xl">
          Frequently Asked Questions
        </h2>
      </div>

      {/* Accordion */}
      <div className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
        {faqs.map((faq, i) => {
          const open = openIndex === i;
          return (
            <div key={faq.question}>
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="text-base font-medium text-neutral-900 md:text-lg">
                  {faq.question}
                </span>
                <Plus
                  className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-300 ${
                    open ? "rotate-45" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  open
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <p className="mt-8 text-center text-sm text-neutral-500">
        Still have a question?{" "}
        <Link
          to="/discover"
          className="font-medium text-neutral-900 underline underline-offset-2 hover:text-neutral-500"
        >
          Get in touch
        </Link>
      </p>
    </section>
  );
};

export default Faq;
