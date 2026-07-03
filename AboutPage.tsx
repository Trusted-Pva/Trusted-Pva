import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="w-full pb-24 bg-slate-50 min-h-screen">
      <div className="bg-slate-900 py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight"
          >
            Empowering creators with world-class digital assets.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300"
          >
            TrustedPVA is the premium destination for Notion templates, UI kits, and business documents.
          </motion.p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-16">
        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8 md:p-12 space-y-8 text-lg text-slate-600 leading-relaxed">
          <p>
            Founded in 2024, we started with a simple mission: to provide professionals with the absolute best digital tools and templates to accelerate their work. We believe that great design and structure should be accessible to everyone, not just large enterprises.
          </p>
          <p>
            Whether you are a freelancer looking to organize your clients, a startup founder building your first pitch deck, or a creator growing your audience, our marketplace has the tools you need to succeed.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0" />
              <div>
                <h3 className="font-bold text-slate-900 mb-2">Uncompromising Quality</h3>
                <p className="text-sm">Every template is meticulously crafted and tested by industry experts.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0" />
              <div>
                <h3 className="font-bold text-slate-900 mb-2">Customer Success</h3>
                <p className="text-sm">We provide world-class support to ensure you get the most out of our products.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
