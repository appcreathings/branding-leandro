import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { getOutfit, getDMSans, getJetBrainsMono } from '../shared/fonts';

export const CCCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Colors
  const colors = {
    purple: '#6C5CE7',
    teal: '#00CEC9',
    pink: '#FD79A8',
    yellow: '#FDCB6E',
    coral: '#FF7675',
    green: '#55EFC4',
    blue: '#74B9FF',
    lavender: '#A29BFE',
    terracotta: '#E17055',
  };

  const colorArray = Object.values(colors);
  const background = '#0a0a0a';

  // Load fonts
  const outfitExtraBold = getOutfit();
  const outfitBold = getOutfit();
  const dmSansFont = getDMSans();
  const jetBrainsFont = getJetBrainsMono();

  // Floating particles
  const getParticle = (index: number) => {
    const colorIndex = index % colorArray.length;
    const x = (index * 37) % 100;
    const y = (index * 53) % 100;
    const size = 3 + (index % 4);

    // Brownian motion
    const offsetX = Math.sin(frame * 0.02 + index) * 2;
    const offsetY = Math.cos(frame * 0.03 + index * 1.5) * 2;

    return {
      x: x + offsetX,
      y: y + offsetY,
      size,
      color: colorArray[colorIndex],
    };
  };

  const particles = Array.from({ length: 15 }, (_, i) => getParticle(i));

  const particlesOpacity = interpolate(
    frame,
    [0, 20],
    [0, 0.4],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Animated gradient on main text
  const gradientOffset = (frame * 2) % 300;

  // Main text spring (frames 0-25)
  const mainTextSpring = spring({
    frame,
    fps,
    config: {
      mass: 0.7,
      damping: 14,
    },
  });

  const mainTextOpacity = interpolate(
    mainTextSpring,
    [0, 0.3],
    [0, 1],
    {
      extrapolateRight: 'clamp',
    }
  );

  const mainTextScale = interpolate(
    mainTextSpring,
    [0, 1],
    [0.9, 1],
  );

  // Subtitle fade (frames 20-40)
  const subtitleOpacity = interpolate(
    frame,
    [20, 40],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Cards appear in stagger (frames 45-85)
  const cardData = [
    { icon: '🧠', label: 'Ideas', color: colors.purple },
    { icon: '🛠️', label: 'Tutoriales', color: colors.teal },
    { icon: '✨', label: 'Inspiración', color: colors.pink },
  ];

  const getCardSpring = (index: number) => {
    return spring({
      frame: frame - (45 + index * 12),
      fps,
      config: {
        mass: 0.5,
        damping: 12,
      },
    });
  };

  const getCardOpacity = (index: number) => {
    const springValue = getCardSpring(index);
    return interpolate(
      springValue,
      [0, 0.3],
      [0, 1],
      {
        extrapolateRight: 'clamp',
      }
    );
  };

  const getCardY = (index: number) => {
    const springValue = getCardSpring(index);
    return interpolate(
      springValue,
      [0, 1],
      [20, 0],
    );
  };

  // CTA button (frames 90-110)
  const buttonSpring = spring({
    frame: frame - 90,
    fps,
    config: {
      mass: 0.6,
      damping: 10,
    },
  });

  const buttonScale = interpolate(
    buttonSpring,
    [0, 1],
    [0, 1],
  );

  // Animated border gradient rotation
  const borderGradientAngle = (frame * 2) % 360;

  // Footer logo (frames 110-130)
  const footerOpacity = interpolate(
    frame,
    [110, 130],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: background }}>
      {/* Floating colored particles */}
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
            backgroundColor: p.color,
            opacity: particlesOpacity,
          }}
        />
      ))}

      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32, maxWidth: 900, padding: 40 }}>
          {/* Main text with rainbow gradient */}
          <h1
            style={{
              fontFamily: outfitExtraBold,
              fontSize: 64,
              fontWeight: 800,
              textAlign: 'center',
              margin: 0,
              lineHeight: 1.2,
              background: `linear-gradient(90deg,
                ${colors.purple} ${gradientOffset}px,
                ${colors.teal} ${gradientOffset + 100}px,
                ${colors.pink} ${gradientOffset + 200}px,
                ${colors.yellow} ${gradientOffset + 300}px,
                ${colors.purple} ${gradientOffset + 400}px
              )`,
              backgroundSize: '400% 100%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              opacity: mainTextOpacity,
              transform: `scale(${mainTextScale})`,
            }}
          >
            Donde las ideas se vuelven reales
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: dmSansFont,
              fontSize: 18,
              color: 'white',
              opacity: subtitleOpacity * 0.7,
              textAlign: 'center',
              margin: 0,
              maxWidth: 700,
              lineHeight: 1.6,
            }}
          >
            Metodologías ágiles, filosofía y técnica para makers que construyen el futuro
          </p>

          {/* Cards grid */}
          <div style={{ display: 'flex', gap: 20, marginTop: 20 }}>
            {cardData.map((card, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                  padding: '24px 28px',
                  border: `2px solid ${card.color}`,
                  borderRadius: 12,
                  backgroundColor: `${card.color}15`,
                  opacity: getCardOpacity(i),
                  transform: `translateY(${getCardY(i)}px)`,
                  minWidth: 140,
                }}
              >
                <div style={{ fontSize: 32 }}>{card.icon}</div>
                <div
                  style={{
                    fontFamily: outfitBold,
                    fontSize: 16,
                    fontWeight: 700,
                    color: 'white',
                  }}
                >
                  {card.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button with animated border */}
          <div
            style={{
              position: 'relative',
              transform: `scale(${buttonScale})`,
              marginTop: 20,
            }}
          >
            <button
              style={{
                fontFamily: outfitBold,
                fontSize: 18,
                fontWeight: 700,
                color: 'white',
                background: background,
                border: '2px solid transparent',
                borderRadius: 8,
                padding: '16px 40px',
                cursor: 'pointer',
                backgroundClip: 'padding-box',
                position: 'relative',
                letterSpacing: 1,
              }}
            >
              <span style={{ position: 'relative', zIndex: 2 }}>EXPLORAR BLOG →</span>
            </button>
            {/* Animated gradient border */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 8,
                padding: 2,
                background: `linear-gradient(${borderGradientAngle}deg, ${colors.purple}, ${colors.teal}, ${colors.pink})`,
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Footer with logo and URL */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginTop: 30,
              opacity: footerOpacity,
            }}
          >
            {/* Mini grid logo */}
            <div
              style={{
                width: 24,
                height: 24,
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gridTemplateRows: 'repeat(3, 1fr)',
                gap: 2,
              }}
            >
              {colorArray.slice(0, 9).map((color, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: color,
                    borderRadius: i % 2 === 0 ? '50%' : '2px',
                  }}
                />
              ))}
            </div>

            {/* URL */}
            <div
              style={{
                fontFamily: jetBrainsFont,
                fontSize: 14,
                color: 'white',
                opacity: 0.6,
              }}
            >
              creacosas.com
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
