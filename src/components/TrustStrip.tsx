import { motion } from 'framer-motion';
import {
  Award,
  Headphones,
  Package,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { TrustIconKey } from '../types/store';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const ICON_MAP: Record<TrustIconKey, typeof Package> = {
  package: Package,
  truck: Truck,
  shield: ShieldCheck,
  headphones: Headphones,
  award: Award,
  sparkles: Sparkles,
};

export function TrustStrip() {
  const { lang, trustItems } = useStore();

  return (
    <section
      id="trust-strip"
      aria-label="Luxury Guarantees"
      className="relative z-30 -mt-7 px-4 sm:px-6 lg:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        className="max-w-[1260px] mx-auto rounded-2xl bg-[#141414]/95 backdrop-blur-md border border-[#D4AF37]/22 shadow-[0_18px_48px_rgba(0,0,0,0.65)] overflow-hidden"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-[#D4AF37]/12">
          {trustItems.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] ?? Package;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 + idx * 0.08,
                  ease: LUXURY_EASE,
                }}
                className={`group relative flex items-center justify-center gap-3.5 py-5 px-5 transition-colors duration-300 hover:bg-[#D4AF37]/[0.04] ${
                  idx < trustItems.length - 1
                    ? 'lg:after:content-[""] lg:after:absolute lg:after:top-1/2 lg:after:-translate-y-1/2 lg:after:end-0 lg:after:h-7 lg:after:w-px lg:after:bg-[#D4AF37]/18'
                    : ''
                }`}
              >
                <span className="relative flex items-center justify-center w-9 h-9 rounded-full text-[#D4AF37] transition-all duration-300 group-hover:scale-110 group-hover:text-[#F3D578] group-hover:drop-shadow-[0_0_12px_rgba(212,175,55,0.55)]">
                  <Icon className="w-[22px] h-[22px]" strokeWidth={1.35} />
                </span>
                <span className="text-[14px] sm:text-[14.5px] font-medium text-[#ECEAE2] group-hover:text-[#F3D578] transition-colors duration-300 whitespace-nowrap">
                  {item.label[lang]}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
