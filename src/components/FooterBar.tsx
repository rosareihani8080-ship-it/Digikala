import React from 'react';
import { ShieldCheck, Database, Cpu } from 'lucide-react';

interface FooterBarProps {
  onOpenSync: () => void;
}

export const FooterBar: React.FC<FooterBarProps> = ({ onOpenSync }) => {
  return (
    <footer className="py-4 px-2 text-[11px] text-[#7e8096] select-none">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-right">
        {/* Right (in RTL): Copyright */}
        <div className="flex items-center gap-1.5 text-[#7e8096]">
          <span>© ۱۴۰۵ پنل گزارش پیشرفته دیجی‌کالا. طراحی متمرکز و مدرن</span>
        </div>

        {/* Center: Database label */}
        <button
          onClick={onOpenSync}
          className="flex items-center gap-1.5 text-[#7e8096] hover:text-white transition-colors"
        >
          <Database className="w-3.5 h-3.5 text-[#d946ef]" />
          <span>پایگاه داده: کالا و نظرات</span>
        </button>

        {/* Left (in RTL): Secure protocol & AI */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[#d946ef]">
            <Cpu className="w-3.5 h-3.5" />
            <span className="font-mono text-[11px]">AI: Gemini 3.5 هسته</span>
          </div>

          <div className="flex items-center gap-1 text-[#10b981]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>پروتکل امن</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
