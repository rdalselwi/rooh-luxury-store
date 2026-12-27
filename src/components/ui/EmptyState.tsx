import type { ReactNode } from 'react';
import { Sparkles } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className="rounded-2xl bg-[#141414] border border-[#D4AF37]/18 p-10 sm:p-12 text-center flex flex-col items-center justify-center">
      <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37]">
        {icon ?? <Sparkles className="w-5 h-5" strokeWidth={1.3} />}
      </div>
      <h3 className="mt-4 text-base font-bold text-[#F5F5F0]">{title}</h3>
      {description && (
        <p className="mt-1.5 text-xs text-[#A3A3A3] max-w-sm leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
