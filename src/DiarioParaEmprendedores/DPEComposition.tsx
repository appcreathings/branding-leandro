import React from 'react';
import { Sequence } from 'remotion';
import { DPELogoAnimation } from './DPELogoAnimation';
import { DPECta } from './DPECta';

export const DPEComposition: React.FC = () => {
  return (
    <>
      {/* Logo animation: 0-120 frames (4 seconds at 30fps) */}
      <Sequence durationInFrames={120}>
        <DPELogoAnimation />
      </Sequence>

      {/* CTA: 120-240 frames (4 seconds at 30fps) */}
      <Sequence from={120} durationInFrames={120}>
        <DPECta />
      </Sequence>
    </>
  );
};
