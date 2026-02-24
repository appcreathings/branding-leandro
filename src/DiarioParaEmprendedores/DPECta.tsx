import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { getBebasNeue, getCrimsonPro } from '../shared/fonts';

export const DPECta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Colors
  const redDiario = '#FF3C3C';
  const orangeAction = '#FF6B35';

  // Load fonts
  const bebasFont = getBebasNeue();
  const crimsonFont = getCrimsonPro('italic');

  // Animated gradient angle
  const gradientAngle = 135 + interpolate(
    frame,
    [0, 120],
    [0, 30],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'extend',
    }
  );

  // Main text spring from bottom (frames 0-25)
  const mainTextSpring = spring({
    frame,
    fps,
    config: {
      mass: 0.7,
      damping: 15,
    },
  });

  const mainTextY = interpolate(
    mainTextSpring,
    [0, 1],
    [100, 0],
  );

  const mainTextOpacity = interpolate(
    mainTextSpring,
    [0, 0.3],
    [0, 1],
    {
      extrapolateRight: 'clamp',
    }
  );

  // Subtitle fade in (frames 20-40)
  const subtitleOpacity = interpolate(
    frame,
    [20, 40],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // CTA button scale spring (frames 50-70)
  const buttonSpring = spring({
    frame: frame - 50,
    fps,
    config: {
      mass: 0.6,
      damping: 12,
    },
  });

  const buttonScale = interpolate(
    buttonSpring,
    [0, 1],
    [0, 1],
  );

  // Mini logo horizontal at end (frames 80-100)
  const logoOpacity = interpolate(
    frame,
    [80, 100],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${gradientAngle}deg, ${redDiario} 0%, ${orangeAction} 100%)`,
      }}
    >
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32, maxWidth: 800, padding: 40 }}>
          {/* Main text */}
          <h1
            style={{
              fontFamily: bebasFont,
              fontSize: 72,
              fontWeight: 400,
              color: 'white',
              textAlign: 'center',
              margin: 0,
              letterSpacing: 2,
              lineHeight: 1.1,
              transform: `translateY(${mainTextY}px)`,
              opacity: mainTextOpacity,
              textTransform: 'uppercase',
            }}
          >
            Tu dosis diaria de acción
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: crimsonFont,
              fontSize: 22,
              fontStyle: 'italic',
              color: 'white',
              opacity: subtitleOpacity * 0.8,
              textAlign: 'center',
              margin: 0,
              maxWidth: 600,
              lineHeight: 1.5,
            }}
          >
            Estrategia y motivación para emprendedores que no se detienen
          </p>

          {/* CTA Button */}
          <button
            style={{
              fontFamily: bebasFont,
              fontSize: 24,
              fontWeight: 400,
              color: redDiario,
              backgroundColor: 'white',
              border: 'none',
              borderRadius: 100,
              padding: '18px 48px',
              cursor: 'pointer',
              transform: `scale(${buttonScale})`,
              letterSpacing: 2,
              boxShadow: '0 6px 30px rgba(0, 0, 0, 0.25)',
            }}
          >
            SUSCRÍBETE →
          </button>

          {/* Mini logo at bottom */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginTop: 40,
              opacity: logoOpacity,
            }}
          >
            {/* Mini play button */}
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 6,
                background: 'white',
                transform: 'rotate(-3deg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
              }}
            >
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: `8px solid ${redDiario}`,
                  borderTop: '5px solid transparent',
                  borderBottom: '5px solid transparent',
                  marginLeft: 2,
                }}
              />
            </div>

            {/* Text */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <div
                style={{
                  fontFamily: bebasFont,
                  fontSize: 18,
                  color: 'white',
                  letterSpacing: 2,
                }}
              >
                DIARIO
              </div>
              <div
                style={{
                  fontFamily: crimsonFont,
                  fontSize: 10,
                  fontStyle: 'italic',
                  color: 'white',
                  opacity: 0.9,
                  letterSpacing: 3,
                  marginTop: -4,
                }}
              >
                para emprendedores
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
