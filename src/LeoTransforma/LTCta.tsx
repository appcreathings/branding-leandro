import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { getPlayfairDisplay, getSora, getSpaceMono } from '../shared/fonts';

export const LTCta: React.FC = () => {
  const frame = useCurrentFrame();

  // Colors
  const goldMain = '#C9A96E';
  const carbon = '#1C1C1E';
  const cream = '#F5F2ED';
  const background = '#1C1C1E';
  const grainOpacity = 0.03;

  // Load fonts
  const playfairFont = getPlayfairDisplay();
  const soraFont = getSora();
  const soraLight = getSora();
  const soraSemiBold = getSora();
  const spaceMonoFont = getSpaceMono();

  // Main text reveal (frames 0-30) - left to right
  const mainTextProgress = interpolate(
    frame,
    [0, 30],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  // Subtitle fade in (frames 25-45)
  const subtitleOpacity = interpolate(
    frame,
    [25, 45],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Bullets appear in stagger (frames 40-90)
  const getBulletProgress = (index: number) => {
    const startFrame = 40 + index * 15;
    return interpolate(
      frame,
      [startFrame, startFrame + 12],
      [0, 1],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      }
    );
  };

  // CTA button (frames 80-100)
  const buttonOpacity = interpolate(
    frame,
    [80, 100],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const buttonScale = interpolate(
    frame,
    [80, 100],
    [0.9, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  // Logo and URL at the end (frames 110-130)
  const footerOpacity = interpolate(
    frame,
    [110, 130],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const bullets = [
    'Presencia digital premium',
    'Estrategia de posicionamiento',
    'Transformación a 90 días',
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: background }}>
      {/* Grain texture overlay using SVG pattern */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
          opacity: grainOpacity,
          mixBlendMode: 'overlay',
        }}
      >
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={4} />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32, maxWidth: 900, padding: 40 }}>
          {/* Main text with reveal effect */}
          <div style={{ position: 'relative', overflow: 'hidden' }}>
            <h1
              style={{
                fontFamily: playfairFont,
                fontSize: 56,
                fontWeight: 700,
                fontStyle: 'italic',
                color: goldMain,
                textAlign: 'center',
                margin: 0,
                lineHeight: 1.2,
                clipPath: `inset(0 ${100 - mainTextProgress * 100}% 0 0)`,
              }}
            >
              De invisible a memorable en 90 días
            </h1>
          </div>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: soraLight,
              fontSize: 18,
              fontWeight: 300,
              color: cream,
              opacity: subtitleOpacity * 0.7,
              textAlign: 'center',
              margin: 0,
              maxWidth: 700,
              lineHeight: 1.6,
            }}
          >
            Digitalización, estrategia y transformación para negocios con propósito
          </p>

          {/* Bullets with gold lines */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 20 }}>
            {bullets.map((bullet, i) => {
              const progress = getBulletProgress(i);
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  {/* Gold line */}
                  <div
                    style={{
                      width: 40 * progress,
                      height: 2,
                      backgroundColor: goldMain,
                      transition: 'width 0.3s ease',
                    }}
                  />
                  {/* Bullet text */}
                  <div
                    style={{
                      fontFamily: soraFont,
                      fontSize: 16,
                      fontWeight: 400,
                      color: cream,
                      opacity: progress * 0.9,
                    }}
                  >
                    {bullet}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <button
            style={{
              fontFamily: soraSemiBold,
              fontSize: 16,
              fontWeight: 600,
              color: carbon,
              backgroundColor: goldMain,
              border: 'none',
              borderRadius: 4,
              padding: '16px 40px',
              cursor: 'pointer',
              opacity: buttonOpacity,
              transform: `scale(${buttonScale})`,
              background: `linear-gradient(135deg, ${goldMain} 0%, #DBB978 100%)`,
              boxShadow: `0 4px 20px rgba(201, 169, 110, 0.3)`,
              letterSpacing: 1,
            }}
          >
            AGENDA TU CONSULTA →
          </button>

          {/* Footer with monogram and URL */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginTop: 40,
              opacity: footerOpacity,
            }}
          >
            {/* Mini monogram */}
            <svg width="32" height="32" viewBox="0 0 32 32">
              <circle
                cx="16"
                cy="16"
                r="15"
                fill="none"
                stroke={goldMain}
                strokeWidth="1.5"
              />
              <text
                x="16"
                y="16"
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily={playfairFont}
                fontSize="12"
                fontWeight="700"
                fill={goldMain}
              >
                Lt
              </text>
            </svg>

            {/* URL */}
            <div
              style={{
                fontFamily: spaceMonoFont,
                fontSize: 14,
                color: goldMain,
                opacity: 0.6,
              }}
            >
              leotransforma.co
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
