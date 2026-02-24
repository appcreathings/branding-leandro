import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, random } from 'remotion';
import { getPlayfairDisplay, getSora } from '../shared/fonts';

export const LTLogoAnimation: React.FC = () => {
  const frame = useCurrentFrame();

  // Colors - Leo Transforma
  const goldMain = '#C9A96E';
  const goldLight = '#DBB978';
  const background = '#0a0a0a';

  // Load fonts
  const playfairFont = getPlayfairDisplay();
  const soraFont = getSora();
  const soraLight = getSora();
  const soraBold = getSora();

  // Gold particles falling (frames 0-20+)
  const particlesOpacity = interpolate(
    frame,
    [0, 20, 150],
    [0, 0.15, 0.1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Circle stroke animation (frames 15-40)
  const circleProgress = interpolate(
    frame,
    [15, 40],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.22, 1, 0.36, 1), // Elegant easing
    }
  );

  // Lt monogram fade in (frames 35-50)
  const monogramOpacity = interpolate(
    frame,
    [35, 50],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const monogramScale = interpolate(
    frame,
    [35, 50],
    [0.8, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  // Decorative line above circle (frames 45-55)
  const decorLineWidth = interpolate(
    frame,
    [45, 55],
    [0, 16],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  // LEO text - letter by letter (frames 50-75)
  const getLeoLetterOpacity = (letterIndex: number) => {
    const startFrame = 50 + letterIndex * 5;
    return interpolate(
      frame,
      [startFrame, startFrame + 8],
      [0, 1],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }
    );
  };

  const getLeoLetterY = (letterIndex: number) => {
    const startFrame = 50 + letterIndex * 5;
    return interpolate(
      frame,
      [startFrame, startFrame + 8],
      [10, 0],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      }
    );
  };

  // TRANSFORMA text with tracking animation (frames 70-90)
  const transformaOpacity = interpolate(
    frame,
    [70, 90],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const transformaTracking = interpolate(
    frame,
    [70, 90],
    [20, 14],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  // Divider line (frames 85-100)
  const dividerWidth = interpolate(
    frame,
    [85, 100],
    [0, 50],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  // Tagline (frames 95-115)
  const taglineOpacity = interpolate(
    frame,
    [95, 115],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Shimmer loop on circle (frames 115-150)
  const shimmerProgress = interpolate(
    frame,
    [115, 150],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'extend',
    }
  );

  // Generate subtle gold particles
  const particles = React.useMemo(() => {
    const count = 12;
    return Array.from({ length: count }, (_, i) => ({
      x: random(`particle-x-${i}`) * 100,
      y: -10 + (frame * 0.3 + i * 10) % 120,
      size: 1 + random(`particle-size-${i}`) * 2,
      opacity: 0.2 + random(`particle-opacity-${i}`) * 0.3,
    }));
  }, [frame]);

  const circumference = 2 * Math.PI * 31; // radius = 31 (64px circle - 2px stroke)

  return (
    <AbsoluteFill style={{ backgroundColor: background }}>
      {/* Gold particles */}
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
            backgroundColor: goldMain,
            opacity: particlesOpacity * p.opacity,
          }}
        />
      ))}

      {/* Main logo container */}
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          {/* Circle monogram with Lt */}
          <div style={{ position: 'relative', width: 64, height: 64 }}>
            {/* Decorative line above circle */}
            <div
              style={{
                position: 'absolute',
                top: -12,
                left: '50%',
                transform: 'translateX(-50%)',
                width: decorLineWidth,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${goldMain}, transparent)`,
              }}
            />

            {/* Circle with stroke animation */}
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r="31"
                fill="none"
                stroke={goldMain}
                strokeWidth="2"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - circleProgress)}
                strokeLinecap="round"
                transform="rotate(-90 32 32)"
                style={{
                  filter: frame >= 115 ? `drop-shadow(0 0 ${4 + Math.sin(shimmerProgress * Math.PI * 2) * 2}px ${goldMain}80)` : 'none',
                }}
              />

              {/* Shimmer effect on circle edge */}
              {frame >= 115 && (
                <circle
                  cx="32"
                  cy="32"
                  r="31"
                  fill="none"
                  stroke={goldLight}
                  strokeWidth="3"
                  strokeDasharray="8 200"
                  strokeDashoffset={-shimmerProgress * 200}
                  opacity={0.6}
                  style={{
                    filter: `blur(1px)`,
                  }}
                />
              )}
            </svg>

            {/* Lt text inside circle */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: playfairFont,
                fontSize: 24,
                fontWeight: 700,
                color: goldMain,
                opacity: monogramOpacity,
                transform: `scale(${monogramScale})`,
              }}
            >
              Lt
            </div>
          </div>

          {/* LEO text */}
          <div style={{ display: 'flex', gap: 0, marginTop: 8 }}>
            {['L', 'E', 'O'].map((letter, i) => (
              <div
                key={i}
                style={{
                  fontFamily: soraBold,
                  fontSize: 32,
                  fontWeight: 700,
                  color: 'white',
                  letterSpacing: 10,
                  textTransform: 'uppercase',
                  opacity: getLeoLetterOpacity(i),
                  transform: `translateY(${getLeoLetterY(i)}px)`,
                }}
              >
                {letter}
              </div>
            ))}
          </div>

          {/* TRANSFORMA text */}
          <div
            style={{
              fontFamily: soraLight,
              fontSize: 13,
              fontWeight: 300,
              color: goldMain,
              textTransform: 'uppercase',
              letterSpacing: transformaTracking,
              opacity: transformaOpacity,
              marginTop: -4,
            }}
          >
            TRANSFORMA
          </div>

          {/* Divider line */}
          <div
            style={{
              width: dividerWidth,
              height: 1,
              background: `linear-gradient(90deg, transparent, ${goldMain}, transparent)`,
              marginTop: 8,
            }}
          />

          {/* Tagline */}
          <div
            style={{
              fontFamily: soraFont,
              fontSize: 12,
              fontStyle: 'italic',
              color: '#777',
              opacity: taglineOpacity,
              marginTop: 4,
            }}
          >
            Consultoría & Estrategia
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
