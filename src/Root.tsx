import './index.css';
import { Composition } from 'remotion';
import { loadAllFonts } from './shared/fonts';

// Leo Transforma
import { LTLogoAnimation } from './LeoTransforma/LTLogoAnimation';
import { LTCta } from './LeoTransforma/LTCta';
import { LTComposition } from './LeoTransforma/LTComposition';
import { LTLogoAlpha } from './LeoTransforma/Stock/LTLogoAlpha';

// Diario Para Emprendedores
import { DPELogoAnimation } from './DiarioParaEmprendedores/DPELogoAnimation';
import { DPECta } from './DiarioParaEmprendedores/DPECta';
import { DPEComposition } from './DiarioParaEmprendedores/DPEComposition';

// Crea Cosas
import { CCLogoAnimation } from './CreaCosas/CCLogoAnimation';
import { CCCta } from './CreaCosas/CCCta';
import { CCComposition } from './CreaCosas/CCComposition';

// Load all fonts
loadAllFonts();

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ========== LEO TRANSFORMA ========== */}
      <Composition
        id="lt-logo"
        component={LTLogoAnimation}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      <Composition
        id="lt-cta"
        component={LTCta}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      <Composition
        id="lt-full"
        component={LTComposition}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      {/* Leo Transforma - Alpha/Transparent (ejemplo) */}
      <Composition
        id="lt-logo-alpha"
        component={LTLogoAlpha}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ scale: 1 }}
      />

      {/* ========== DIARIO PARA EMPRENDEDORES ========== */}
      <Composition
        id="dpe-logo"
        component={DPELogoAnimation}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      <Composition
        id="dpe-cta"
        component={DPECta}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      <Composition
        id="dpe-full"
        component={DPEComposition}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      {/* ========== CREA COSAS ========== */}
      <Composition
        id="cc-logo"
        component={CCLogoAnimation}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      <Composition
        id="cc-cta"
        component={CCCta}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      <Composition
        id="cc-full"
        component={CCComposition}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
