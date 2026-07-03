import { motion } from "motion/react";

export default function FaqPage() {
  const faqs = [
    { q: "How do I access my downloads after purchase?", a: "Immediately after your payment is processed, you will be redirected to a download page. You will also receive an email with a secure link to download your files anytime." },
    { q: "Do these templates work on Mac and PC?", a: "Yes, all our Notion, Canva, Excel, and Word templates are fully compatible with both Mac and Windows operating systems." },
    { q: "Can I use these templates for commercial projects?", a: "Yes. All purchases come with a standard commercial license allowing you to use them for your business or client projects. Reselling the templates themselves is prohibited." },
    { q: "Do you offer refunds?", a: "We offer a 14-day money-back guarantee if you are not completely satisfied with the quality of our products. Please review our Refund Policy for detailed terms." },
  ];

  return (
    <div className="w-full pb-24 bg-slate-50 min-h-screen">
      <div className="bg-slate-900 py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">Frequently Asked Questions</motion.h1>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-6 pt-16">
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-3">{faq.q}</h3>
              <p className="text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
