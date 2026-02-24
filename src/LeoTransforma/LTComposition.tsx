import React from 'react';
import { Sequence } from 'remotion';
import { LTLogoAnimation } from './LTLogoAnimation';
import { LTCta } from './LTCta';

export const LTComposition: React.FC = () => {
  return (
    <>
      {/* Logo animation: 0-150 frames (5 seconds at 30fps) */}
      <Sequence durationInFrames={150}>
        <LTLogoAnimation />
      </Sequence>

      {/* CTA: 150-300 frames (5 seconds at 30fps) */}
      <Sequence from={150} durationInFrames={150}>
        <LTCta />
      </Sequence>
    </>
  );
};
