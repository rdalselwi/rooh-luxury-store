interface StatusBadgeProps {
  tone: 'emerald' | 'amber' | 'rose' | 'gold' | 'neutral';
  label: string;
}

const TONE_CLASSES: Record<StatusBadgeProps['tone'], string> = {
  emerald: 'bg-[#10B981]/14 text-[#34D399] border-[#10B981]/30',
  amber: 'bg-[#F59E0B]/14 text-[#FBBF24] border-[#F59E0B]/30',
  rose: 'bg-[#EF4444]/14 text-[#F87171] border-[#EF4444]/30',
  gold: 'bg-[#D4AF37]/16 text-[#F3D578] border-[#D4AF37]/35',
  neutral: 'bg-white/5 text-[#A3A3A3] border-white/15',
};

const DOT_CLASSES: Record<StatusBadgeProps['tone'], string> = {
  emerald: 'bg-[#10B981]',
  amber: 'bg-[#F59E0B]',
  rose: 'bg-[#EF4444]',
  gold: 'bg-[#D4AF37]',
  neutral: 'bg-[#A3A3A3]',
};

export function StatusBadge({ tone, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap ${TONE_CLASSES[tone]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${DOT_CLASSES[tone]}`} />
      <span>{label}</span>
    </span>
  );
}
