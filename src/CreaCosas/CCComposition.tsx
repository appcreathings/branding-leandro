import React from 'react';
import { Sequence } from 'remotion';
import { CCLogoAnimation } from './CCLogoAnimation';
import { CCCta } from './CCCta';

export const CCComposition: React.FC = () => {
  return (
    <>
      {/* Logo animation: 0-150 frames (5 seconds at 30fps) */}
      <Sequence durationInFrames={150}>
        <CCLogoAnimation />
      </Sequence>

      {/* CTA: 150-300 frames (5 seconds at 30fps) */}
      <Sequence from={150} durationInFrames={150}>
        <CCCta />
      </Sequence>
    </>
  );
};
