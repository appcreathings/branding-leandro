import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, random } from 'remotion';
import { getBebasNeue, getCrimsonPro } from '../shared/fonts';

export const DPELogoAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Colors - Diario Para Emprendedores
  const redDiario = '#FF3C3C';
  const orangeAction = '#FF6B35';
  const yellowNote = '#FFD93D';
  const dark = '#1A0A0A';

  // Load fonts
  const bebasFont = getBebasNeue();
  const crimsonFont = getCrimsonPro('italic');

  // Background particles (frames 0-15+)
  const particlesOpacity = interpolate(
    frame,
    [0, 15, 120],
    [0, 0.6, 0.4],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Play button spring animation (frames 15-35)
  const playButtonSpring = spring({
    frame: frame - 15,
    fps,
    config: {
      mass: 0.5,
      damping: 10,
    },
  });

  const playButtonX = interpolate(
    playButtonSpring,
    [0, 1],
    [-200, 0],
  );

  // Book drawing animation (frames 30-45)
  const bookProgress = interpolate(
    frame,
    [30, 45],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // DIARIO text - letter by letter with stagger (frames 40-65)
  const getDiarioLetterSpring = (letterIndex: number) => {
    return spring({
      frame: frame - (40 + letterIndex * 3),
      fps,
      config: {
        mass: 0.5,
        damping: 12,
      },
    });
  };

  const getDiarioLetterY = (letterIndex: number) => {
    const springValue = getDiarioLetterSpring(letterIndex);
    return interpolate(
      springValue,
      [0, 1],
      [50, 0],
    );
  };

  const getDiarioLetterOpacity = (letterIndex: number) => {
    const springValue = getDiarioLetterSpring(letterIndex);
    return interpolate(
      springValue,
      [0, 0.3],
      [0, 1],
      {
        extrapolateRight: 'clamp',
      }
    );
  };

  // "para emprendedores" fade and slide (frames 60-80)
  const subtitleOpacity = interpolate(
    frame,
    [60, 80],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const subtitleX = interpolate(
    frame,
    [60, 80],
    [20, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Glow pulse on play button (frames 80-120)
  const glowPulse = Math.sin((frame - 80) * 0.1) * 0.3 + 0.7;

  // Generate orange particles
  const particles = React.useMemo(() => {
    const count = 20;
    return Array.from({ length: count }, (_, i) => ({
      x: random(`dpe-particle-x-${i}`) * 100,
      y: 100 - (frame * 0.5 + i * 5) % 120,
      size: 2 + random(`dpe-particle-size-${i}`) * 4,
      opacity: 0.3 + random(`dpe-particle-opacity-${i}`) * 0.4,
    }));
  }, [frame]);

  return (
    <AbsoluteFill style={{ backgroundColor: dark }}>
      {/* Orange particles floating up */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orangeAction}, transparent)`,
            opacity: particlesOpacity * p.opacity,
            filter: 'blur(1px)',
          }}
        />
      ))}

      {/* Main logo container */}
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, position: 'relative' }}>
          {/* Play button + book */}
          <div style={{ position: 'relative', width: 80, height: 80, transform: `translateX(${playButtonX}px)` }}>
            {/* Play button */}
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: 18,
                background: `linear-gradient(135deg, ${redDiario} 0%, ${orangeAction} 100%)`,
                transform: 'rotate(-3deg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: frame >= 80 ? `0 8px 30px rgba(255, 60, 60, ${0.3 * glowPulse})` : `0 8px 30px rgba(255, 60, 60, 0.3)`,
              }}
            >
              {/* Play triangle */}
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '20px solid white',
                  borderTop: '12px solid transparent',
                  borderBottom: '12px solid transparent',
                  marginLeft: 4,
                }}
              />
            </div>

            {/* Book (drawn line by line) */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              style={{
                position: 'absolute',
                bottom: -8,
                right: -8,
              }}
            >
              {/* Book cover outline */}
              <rect
                x="8"
                y="10"
                width="24"
                height="26"
                fill="none"
                stroke={yellowNote}
                strokeWidth="2.5"
                strokeDasharray="100"
                strokeDashoffset={100 - bookProgress * 100}
              />
              {/* Book spine */}
              <line
                x1="8"
                y1="10"
                x2="8"
                y2="36"
                stroke={yellowNote}
                strokeWidth="2.5"
                strokeDasharray="26"
                strokeDashoffset={26 - bookProgress * 26}
              />
            </svg>
          </div>

          {/* Text container */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {/* DIARIO */}
            <div style={{ display: 'flex', gap: 0, position: 'relative' }}>
              {['D', 'I', 'A', 'R', 'I', 'O'].map((letter, i) => (
                <div
                  key={i}
                  style={{
                    fontFamily: bebasFont,
                    fontSize: 42,
                    fontWeight: 400,
                    color: 'white',
                    textTransform: 'uppercase',
                    letterSpacing: 4,
                    opacity: getDiarioLetterOpacity(i),
                    transform: `translateY(${getDiarioLetterY(i)}px)`,
                  }}
                >
                  {letter}
                </div>
              ))}
            </div>

            {/* para emprendedores */}
            <div
              style={{
                fontFamily: crimsonFont,
                fontSize: 16,
                fontStyle: 'italic',
                color: orangeAction,
                textTransform: 'lowercase',
                letterSpacing: 7,
                opacity: subtitleOpacity,
                transform: `translateX(${subtitleX}px)`,
                marginTop: -8,
              }}
            >
              para emprendedores
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
