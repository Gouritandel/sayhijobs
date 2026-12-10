import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/constants';
import { burstFrom } from '@/lib/confetti';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/60 py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-electric-500 to-mint-400 text-xs font-bold text-navy-950">
              Hi
            </span>
            <span className="font-display font-bold text-slate-900">
              SayHi<span className="text-mint-600">Jobs</span>
            </span>
            <span className="ml-2 text-sm text-slate-500">by Neuro Transformers</span>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => burstFrom(e.currentTarget)}
            className="flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:border-mint-300 hover:text-mint-700"
          >
            <MessageCircle className="h-4 w-4" />
            Chat with us on WhatsApp
          </a>
        </div>
        <p className="mt-8 text-center text-xs text-slate-500 sm:text-left">
          © {new Date().getFullYear()} SayHiJobs · A product by Neuro Transformers. Company names
          shown are illustrative of employer types and subject to verified recruitment
          relationships.
        </p>
      </div>
    </footer>
  );
}
