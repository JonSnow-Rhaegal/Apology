import { motion } from 'motion/react';

export function WaxSeal({
  size = 54,
  className = '',
  label,
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      className={`drop-shadow-[0_4px_8px_rgba(22,12,16,0.3)] select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="waxGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#D63B57" />
          <stop offset="55%" stopColor="#B62842" />
          <stop offset="100%" stopColor="#6D1223" />
        </radialGradient>
      </defs>
      {/* Organic melted wax edge */}
      <path
        d="M40 5 C49 4, 57 9, 64 14 C71 19, 75 28, 75 38 C76 48, 71 58, 64 65 C57 72, 47 75, 38 74 C28 74, 19 71, 13 64 C6 56, 5 46, 6 36 C6 26, 11 16, 19 11 C26 6, 33 5, 40 5 Z"
        fill="url(#waxGrad)"
      />
      {/* Embossed inner ring */}
      <circle cx="40" cy="40" r="24" fill="none" stroke="#85172B" strokeWidth="2.5" />
      <circle cx="40" cy="40" r="22" fill="none" stroke="#E56E84" strokeWidth="1" opacity="0.45" />
      {label ? (
        <text
          x="40"
          y="44"
          textAnchor="middle"
          fill="#FFF2DF"
          fontSize="12"
          fontFamily="Playfair Display, serif"
          fontWeight="700"
          opacity="0.9"
        >
          {label}
        </text>
      ) : (
        <path
          d="M40 33 C37 28, 29 29, 29 36 C29 43, 40 50, 40 50 C40 50, 51 43, 51 36 C51 29, 43 28, 40 33 Z"
          fill="#FFF2DF"
          opacity="0.86"
        />
      )}
    </svg>
  );
}

export function CherrySprig({ size = 34, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M26 7 C20 14, 15 22, 14 31" stroke="#500D1D" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 7 C29 15, 33 23, 34 32" stroke="#500D1D" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 7 Q36 5 39 12 Q31 15 26 7 Z" fill="#6F8C5B" stroke="#3D522F" strokeWidth="1.2" />
      <circle cx="14" cy="34" r="8" fill="#B62842" stroke="#6D1223" strokeWidth="1.4" />
      <circle cx="34" cy="35" r="8" fill="#C92E4A" stroke="#6D1223" strokeWidth="1.4" />
      <ellipse cx="11.5" cy="31.5" rx="2.3" ry="1.3" transform="rotate(-30 11.5 31.5)" fill="#FFF2DF" opacity="0.85" />
      <ellipse cx="31.5" cy="32.5" rx="2.3" ry="1.3" transform="rotate(-30 31.5 32.5)" fill="#FFF2DF" opacity="0.85" />
    </svg>
  );
}

export function PressedFlower({
  size = 56,
  className = '',
  variant = 'rose',
}: {
  size?: number;
  className?: string;
  variant?: 'rose' | 'daisy';
}) {
  if (variant === 'daisy') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <path d="M32 32 L32 60" stroke="#6E7C5B" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 46 Q42 40 46 44 Q39 51 32 46 Z" fill="#82916D" opacity="0.85" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx="32"
            cy="14"
            rx="5"
            ry="11"
            fill="#FFF2DF"
            stroke="#D99BA9"
            strokeWidth="1"
            transform={`rotate(${deg} 32 24)`}
          />
        ))}
        <circle cx="32" cy="24" r="5.5" fill="#D49B54" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M32 34 C31 44, 34 52, 30 60" stroke="#6E7C5B" strokeWidth="2" strokeLinecap="round" />
      <path d="M31 47 Q20 42 18 47 Q25 53 31 47 Z" fill="#82916D" opacity="0.85" />
      <circle cx="24" cy="23" r="10" fill="#D99BA9" opacity="0.8" />
      <circle cx="39" cy="24" r="10" fill="#C97B8D" opacity="0.82" />
      <circle cx="32" cy="17" r="10" fill="#B62842" opacity="0.72" />
      <circle cx="32" cy="27" r="9" fill="#9E1E36" opacity="0.85" />
      <path d="M27 25 Q32 21 37 25 Q32 31 27 25 Z" fill="#FFF2DF" opacity="0.3" />
    </svg>
  );
}

export function RibbonBow({ width = 74, className = '' }: { width?: number; className?: string }) {
  return (
    <svg
      width={width}
      height={width * 0.52}
      viewBox="0 0 90 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M43 22 L28 45 L37 42 L44 26 Z" fill="#941E35" />
      <path d="M47 22 L62 45 L53 42 L46 26 Z" fill="#941E35" />
      <path
        d="M42 20 C27 4, 8 7, 10 22 C12 34, 30 31, 42 23 Z"
        fill="#B62842"
        stroke="#75172B"
        strokeWidth="1.5"
      />
      <path
        d="M48 20 C63 4, 82 7, 80 22 C78 34, 60 31, 48 23 Z"
        fill="#B62842"
        stroke="#75172B"
        strokeWidth="1.5"
      />
      <rect x="39" y="16" width="12" height="11" rx="4" fill="#D99BA9" stroke="#75172B" strokeWidth="1.4" />
    </svg>
  );
}

export function VintageStamp({
  label = 'LOVE MAIL',
  sublabel = '1Y · 8M · 6D',
  className = '',
}: {
  label?: string;
  sublabel?: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center px-3 py-2 bg-[#FFF2DF] border-2 border-dashed border-[#75172B]/55 text-[#75172B] shadow-sm select-none ${className}`}
    >
      <span className="text-[9px] font-semibold tracking-[0.18em] uppercase">{label}</span>
      <CherrySprig size={22} className="my-0.5" />
      <span className="text-[9px] font-mono tracking-wider opacity-80">{sublabel}</span>
    </div>
  );
}

export function WashiTape({ className = '', variant = 'dusty' }: { className?: string; variant?: 'dusty' | 'gingham' | 'wine' }) {
  const styles = {
    dusty: 'bg-[#D99BA9]/75 border-y border-[#B62842]/20',
    gingham: 'bg-gingham-dusty border-y border-[#75172B]/25 opacity-90',
    wine: 'bg-[#75172B]/75 border-y border-[#FFF2DF]/20',
  };
  return (
    <div
      className={`h-5 w-20 shadow-xs backdrop-blur-[1px] pointer-events-none select-none ${styles[variant]} ${className}`}
      style={{
        clipPath: 'polygon(3% 0%, 97% 2%, 100% 25%, 96% 52%, 100% 80%, 96% 100%, 2% 98%, 0% 72%, 4% 44%, 0% 18%)',
      }}
      aria-hidden="true"
    />
  );
}

export function FloatingScrapbookAccents({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const heartColor = tone === 'dark' ? '#D99BA9' : '#B62842';
  const items = [
    { top: '12%', left: '8%', delay: 0, kind: 'heart' as const, size: 16 },
    { top: '20%', right: '9%', delay: 0.9, kind: 'cherry' as const, size: 22 },
    { top: '74%', left: '7%', delay: 1.5, kind: 'cherry' as const, size: 20 },
    { top: '80%', right: '8%', delay: 0.4, kind: 'heart' as const, size: 18 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          className="absolute opacity-25"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
          }}
          animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
          transition={{
            duration: 5 + idx,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.kind === 'heart' ? (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={heartColor}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <CherrySprig size={item.size} />
          )}
        </motion.div>
      ))}
    </div>
  );
}
