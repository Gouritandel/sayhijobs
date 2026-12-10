import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/constants';
import { burstFrom } from '@/lib/confetti';

export function WhatsAppButton({
  label = 'Say Hi on WhatsApp',
  size = 'md',
  className = '',
}: {
  label?: string;
  size?: 'md' | 'lg';
  className?: string;
}) {
  const pad = size === 'lg' ? 'px-8 py-4 text-base' : 'px-6 py-3 text-sm';
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => burstFrom(e.currentTarget)}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-mint-500 via-emerald-400 to-mint-400 bg-[length:200%_100%] font-semibold text-navy-950 shadow-[0_8px_30px_rgba(43,162,121,0.35)] transition-shadow hover:shadow-[0_12px_40px_rgba(43,162,121,0.5)] animate-gradient-pan ${pad} ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <MessageCircle className={size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} strokeWidth={2.5} />
      {label}
    </motion.a>
  );
}
