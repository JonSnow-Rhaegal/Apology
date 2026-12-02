import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export type CherryPieExpression = 'apologetic' | 'shy' | 'happy';

interface CherryPieCharacterProps {
  expression?: CherryPieExpression;
  size?: number;
  className?: string;
  interactive?: boolean;
}

export function CherryPieCharacter({
  expression = 'apologetic',
  size = 210,
  className = '',
  interactive = true,
}: CherryPieCharacterProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [poked, setPoked] = useState(false);

  // Periodic natural eye blinking
  useEffect(() => {
    let timeoutId: number;
    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 2800;
      timeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 160);
      }, delay);
    };
    scheduleBlink();
    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleTap = () => {
    if (!interactive) return;
    setPoked(true);
    window.setTimeout(() => setPoked(false), 550);
  };

  return (
    <motion.div
      className={`inline-flex flex-col items-center select-none ${interactive ? 'cursor-pointer' : ''} ${className}`}
      animate={{
        y: [0, -7, 0],
        scale: poked ? [1, 1.07, 0.96, 1] : 1,
        rotate: poked ? [0, -3, 3, 0] : 0,
      }}
      transition={{
        y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
        scale: { duration: 0.45 },
        rotate: { duration: 0.45 },
      }}
      onClick={handleTap}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? 'Cherry Pie illustration — tap for a gentle squish' : 'Cherry Pie illustration'}
      onKeyDown={(e) => {
        if (interactive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleTap();
        }
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 240 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_14px_24px_rgba(22,12,16,0.32)]"
      >
        <defs>
          <radialGradient id="pieCrustGrad" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#F5CA98" />
            <stop offset="55%" stopColor="#DC9D60" />
            <stop offset="100%" stopColor="#B8733A" />
          </radialGradient>
          <radialGradient id="pieTinGrad" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF2DF" />
            <stop offset="70%" stopColor="#E9D6BE" />
            <stop offset="100%" stopColor="#CBB091" />
          </radialGradient>
          <radialGradient id="fillingGrad" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#9C1D35" />
            <stop offset="65%" stopColor="#75172B" />
            <stop offset="100%" stopColor="#4A0B19" />
          </radialGradient>
          <radialGradient id="cherryGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF5973" />
            <stop offset="45%" stopColor="#C8223D" />
            <stop offset="100%" stopColor="#7D0E21" />
          </radialGradient>
          <linearGradient id="tearGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E8F6FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#A9D9F5" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="120" cy="208" rx="76" ry="12" fill="#160C10" fillOpacity="0.22" />

        {/* Vintage ceramic/ivory pie dish base */}
        <path
          d="M42 142 C44 180, 62 198, 120 198 C178 198, 196 180, 198 142 Z"
          fill="url(#pieTinGrad)"
          stroke="#A48668"
          strokeWidth="2.5"
        />
        {/* Fluted dish lines */}
        <path d="M62 152 L68 188" stroke="#CBB091" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        <path d="M88 156 L91 194" stroke="#CBB091" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        <path d="M120 158 L120 195" stroke="#CBB091" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        <path d="M152 156 L149 194" stroke="#CBB091" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        <path d="M178 152 L172 188" stroke="#CBB091" strokeWidth="2" strokeLinecap="round" opacity="0.65" />

        {/* Little cute dangling crust arms/paws */}
        <ellipse cx="52" cy="148" rx="14" ry="10" transform="rotate(-18 52 148)" fill="#E3A66C" stroke="#A66530" strokeWidth="2" />
        <ellipse cx="188" cy="148" rx="14" ry="10" transform="rotate(18 188 148)" fill="#E3A66C" stroke="#A66530" strokeWidth="2" />

        {/* Rich cherry filling under-layer peeking around crust */}
        <ellipse cx="120" cy="126" rx="84" ry="44" fill="url(#fillingGrad)" />

        {/* Main golden-brown domed pie crust body */}
        <ellipse
          cx="120"
          cy="122"
          rx="79"
          ry="42"
          fill="url(#pieCrustGrad)"
          stroke="#9E5E2A"
          strokeWidth="2.5"
        />

        {/* Subtle golden lattice strips & baked sheen on top */}
        <path
          d="M58 106 Q120 84 182 106"
          stroke="#B8733A"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M72 95 Q120 78 168 95"
          stroke="#FCE2C2"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Small cherry heart-shaped vent cuts on crust */}
        <path
          d="M66 112 C64 108, 59 109, 59 113 C59 116, 66 120, 66 120 C66 120, 73 116, 73 113 C73 109, 68 108, 66 112 Z"
          fill="#75172B"
          opacity="0.85"
        />
        <path
          d="M174 112 C172 108, 167 109, 167 113 C167 116, 174 120, 174 120 C174 120, 181 116, 181 113 C181 109, 176 108, 174 112 Z"
          fill="#75172B"
          opacity="0.85"
        />

        {/* Scalloped pie crust rim */}
        <path
          d="M34 132
             Q38 118 48 124 Q55 112 66 120 Q76 108 88 117 Q99 106 110 116
             Q120 105 130 116 Q141 106 152 117 Q164 108 174 120 Q185 112 192 124
             Q202 118 206 132
             Q204 146 192 146 Q181 153 170 148 Q158 156 146 150 Q133 158 120 152
             Q107 158 94 150 Q82 156 70 148 Q59 153 48 146 Q36 146 34 132 Z"
          fill="url(#pieCrustGrad)"
          stroke="#9E5E2A"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Soft whipped cream dollop under the cherry */}
        <path
          d="M95 82 C95 70, 108 66, 120 67 C132 66, 145 70, 145 82 C148 89, 138 94, 120 94 C102 94, 92 89, 95 82 Z"
          fill="#FFF2DF"
          stroke="#E7D1B5"
          strokeWidth="2"
        />

        {/* Shiny bright-red cherry on top */}
        <path
          d="M121 52 Q126 30 142 22"
          stroke="#500D1D"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* Tiny cherry leaf */}
        <path
          d="M134 26 Q148 18 152 29 Q142 35 134 26 Z"
          fill="#6C8B58"
          stroke="#3E5730"
          strokeWidth="1.5"
        />
        <circle cx="120" cy="60" r="19" fill="url(#cherryGrad)" stroke="#6B0A1B" strokeWidth="2" />
        {/* Glossy specular highlights on cherry */}
        <ellipse cx="113" cy="52" rx="5.5" ry="3.2" transform="rotate(-28 113 52)" fill="#FFFFFF" opacity="0.88" />
        <circle cx="108" cy="59" r="1.8" fill="#FFFFFF" opacity="0.7" />

        {/* KAWAII FACE ON THE PIE FRONT */}
        {/* Blushy cheeks */}
        <ellipse cx="77" cy="133" rx="11" ry="6.2" fill="#D99BA9" opacity="0.82" />
        <ellipse cx="163" cy="133" rx="11" ry="6.2" fill="#D99BA9" opacity="0.82" />
        {/* Delicate blush strokes */}
        <path d="M73 132 L76 135 M78 132 L81 135" stroke="#B62842" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
        <path d="M159 132 L162 135 M164 132 L167 135" stroke="#B62842" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />

        {/* Expressive eyebrows */}
        {expression === 'apologetic' && (
          <>
            <path d="M84 106 Q93 102 99 107" stroke="#500D1D" strokeWidth="2.3" strokeLinecap="round" fill="none" />
            <path d="M156 106 Q147 102 141 107" stroke="#500D1D" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          </>
        )}
        {expression === 'shy' && (
          <>
            <path d="M85 107 Q93 104 99 106" stroke="#500D1D" strokeWidth="2.1" strokeLinecap="round" fill="none" />
            <path d="M155 107 Q147 104 141 106" stroke="#500D1D" strokeWidth="2.1" strokeLinecap="round" fill="none" />
          </>
        )}
        {expression === 'happy' && (
          <>
            <path d="M85 105 Q92 101 99 105" stroke="#500D1D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M155 105 Q148 101 141 105" stroke="#500D1D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </>
        )}

        {/* Huge glossy puppy eyes (with periodic blinking) */}
        {isBlinking ? (
          <>
            <path d="M82 121 Q93 127 104 121" stroke="#160C10" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M136 121 Q147 127 158 121" stroke="#160C10" strokeWidth="3" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            {/* Left eye */}
            <ellipse cx="93" cy="120" rx="11.5" ry="13" fill="#160C10" />
            {/* Warm watery bottom reflection */}
            <ellipse cx="93" cy="126.5" rx="7.5" ry="3.5" fill="#9E3B52" opacity="0.55" />
            {/* Big glossy catchlights */}
            <circle cx="88.5" cy="114.5" r="4.3" fill="#FFFFFF" />
            <circle cx="97.5" cy="122" r="2" fill="#FFFFFF" opacity="0.92" />
            <circle cx="87.5" cy="123" r="1.2" fill="#FFFFFF" opacity="0.75" />

            {/* Right eye */}
            <ellipse cx="147" cy="120" rx="11.5" ry="13" fill="#160C10" />
            <ellipse cx="147" cy="126.5" rx="7.5" ry="3.5" fill="#9E3B52" opacity="0.55" />
            <circle cx="142.5" cy="114.5" r="4.3" fill="#FFFFFF" />
            <circle cx="151.5" cy="122" r="2" fill="#FFFFFF" opacity="0.92" />
            <circle cx="141.5" cy="123" r="1.2" fill="#FFFFFF" opacity="0.75" />
          </>
        )}

        {/* Tiny visible watery tears for apologetic & shy states */}
        {expression === 'apologetic' && (
          <>
            <path
              d="M82 128 C78 133, 79 139, 83 139 C87 139, 87 133, 82 128 Z"
              fill="url(#tearGrad)"
              stroke="#79B4D9"
              strokeWidth="0.9"
            />
            <circle cx="82" cy="135" r="1" fill="#FFFFFF" />
            <path
              d="M158 128 C153 133, 154 139, 158 139 C162 139, 162 133, 158 128 Z"
              fill="url(#tearGrad)"
              stroke="#79B4D9"
              strokeWidth="0.9"
            />
            <circle cx="157" cy="135" r="1" fill="#FFFFFF" />
          </>
        )}

        {expression === 'shy' && (
          <ellipse cx="83" cy="131" rx="3.2" ry="2.2" fill="url(#tearGrad)" opacity="0.85" />
        )}

        {/* Small expressive mouth */}
        {expression === 'apologetic' && (
          <path
            d="M113 135 Q116.5 131.5 120 134.5 Q123.5 131.5 127 135"
            stroke="#500D1D"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        )}
        {expression === 'shy' && (
          <path
            d="M114 133 Q120 137.5 126 133"
            stroke="#500D1D"
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
        )}
        {expression === 'happy' && (
          <>
            <path
              d="M112 131 Q120 140 128 131"
              stroke="#500D1D"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="#B62842"
              fillOpacity="0.28"
            />
          </>
        )}

        {/* Little floating heart next to Cherry Pie */}
        <path
          d="M204 82 C202 77, 195 77, 195 83 C195 88, 204 94, 204 94 C204 94, 213 88, 213 83 C213 77, 206 77, 204 82 Z"
          fill="#D99BA9"
          opacity="0.9"
        />
      </svg>
    </motion.div>
  );
}
