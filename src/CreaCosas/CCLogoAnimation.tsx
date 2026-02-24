import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { getOutfit, getDMSans } from '../shared/fonts';

export const CCLogoAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Colors - Crea Cosas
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
  const outfitLight = getOutfit();
  const dmSansFont = getDMSans();

  // Background color pulse (frames 0-10)
  const bgPulseOpacity = interpolate(
    frame,
    [0, 10, 20],
    [0, 0.3, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Grid dots appear one by one in random order (frames 10-55)
  // Pre-defined fixed order for deterministic rendering
  const dotsOrder = React.useMemo(() => {
    // Fixed shuffle order for consistency
    return [3, 7, 1, 5, 0, 8, 2, 6, 4];
  }, []);

  const getDotSpring = (dotOriginalIndex: number) => {
    // Find when this dot should appear based on its position in the shuffled order
    const orderIndex = dotsOrder.indexOf(dotOriginalIndex);
    const startFrame = 10 + orderIndex * 5;

    return spring({
      frame: frame - startFrame,
      fps,
      config: {
        mass: 0.4,
        damping: 8,
      },
    });
  };

  const getDotScale = (dotIndex: number) => {
    const springValue = getDotSpring(dotIndex);
    return interpolate(
      springValue,
      [0, 1],
      [0, 1],
    );
  };

  // Dots shuffle/wiggle (frames 50-65)
  const shuffleProgress = interpolate(
    frame,
    [50, 58, 65],
    [0, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    }
  );

  const getShuffleOffset = (index: number) => {
    const randomX = (Math.sin(index * 1.5) * 3) * shuffleProgress;
    const randomY = (Math.cos(index * 2) * 3) * shuffleProgress;
    return { x: randomX, y: randomY };
  };

  // "Crea" reveal horizontal clip-path (frames 55-80)
  const creaClipProgress = interpolate(
    frame,
    [55, 80],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  // "Cosas" fade + slide (frames 70-90)
  const cosasOpacity = interpolate(
    frame,
    [70, 90],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const cosasX = interpolate(
    frame,
    [70, 90],
    [10, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Tagline letter by letter (frames 85-105)
  const taglineText = 'IDEAS · TUTORIALES · INSPIRACIÓN';
  const getTaglineLetterOpacity = (letterIndex: number) => {
    const startFrame = 85 + letterIndex * 0.5;
    return interpolate(
      frame,
      [startFrame, startFrame + 5],
      [0, 1],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }
    );
  };

  // Breathe effect on dots (frames 105-150)
  const breatheScale = frame >= 105 ? 1 + Math.sin((frame - 105) * 0.08) * 0.05 : 1;

  // Grid configuration
  const gridSize = 56;
  const gap = 4;

  // Different shapes for dots (some circular, some rounded squares)
  const dotShapes = [50, 4, 50, 4, 50, 4, 50, 4, 50]; // border-radius percentages

  return (
    <AbsoluteFill style={{ backgroundColor: background }}>
      {/* Background radial pulse */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.purple}40, transparent)`,
          transform: 'translate(-50%, -50%)',
          opacity: bgPulseOpacity,
        }}
      />

      {/* Main logo container */}
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Grid of dots */}
          <div
            style={{
              width: gridSize,
              height: gridSize,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gridTemplateRows: 'repeat(3, 1fr)',
              gap,
            }}
          >
            {colorArray.slice(0, 9).map((color, i) => {
              const shuffleOffset = getShuffleOffset(i);
              const scale = getDotScale(i);
              return (
                <div
                  key={i}
                  style={{
                    backgroundColor: color,
                    borderRadius: `${dotShapes[i]}%`,
                    transform: `
                      scale(${scale * (frame >= 105 ? breatheScale + (i * 0.005) : 1)})
                      translate(${shuffleOffset.x}px, ${shuffleOffset.y}px)
                    `,
                    transition: 'transform 0.3s ease',
                  }}
                />
              );
            })}
          </div>

          {/* Text container */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {/* Crea + Cosas */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              {/* Crea with gradient */}
              <div
                style={{
                  fontFamily: outfitExtraBold,
                  fontSize: 48,
                  fontWeight: 800,
                  background: `linear-gradient(90deg, ${colors.purple} 0%, ${colors.teal} 50%, ${colors.pink} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  clipPath: `inset(0 ${100 - creaClipProgress}% 0 0)`,
                }}
              >
                Crea
              </div>

              {/* Cosas */}
              <div
                style={{
                  fontFamily: outfitLight,
                  fontSize: 48,
                  fontWeight: 300,
                  color: 'white',
                  opacity: cosasOpacity,
                  transform: `translateX(${cosasX}px)`,
                }}
              >
                Cosas
              </div>
            </div>

            {/* Tagline */}
            <div
              style={{
                fontFamily: dmSansFont,
                fontSize: 10,
                textTransform: 'uppercase',
                letterSpacing: 2.5,
                color: 'white',
                opacity: 0.5,
                marginTop: 4,
                display: 'flex',
              }}
            >
              {taglineText.split('').map((char, i) => (
                <span
                  key={i}
                  style={{
                    opacity: getTaglineLetterOpacity(i),
                  }}
                >
                  {char}
                </span>
              ))}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
