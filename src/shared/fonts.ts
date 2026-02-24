/**
 * Google Fonts configuration for all brands
 */

import { loadFont as loadBebasNeueFont } from '@remotion/google-fonts/BebasNeue';
import { loadFont as loadCrimsonProFont } from '@remotion/google-fonts/CrimsonPro';
import { loadFont as loadPlayfairDisplayFont } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadDMSansFont } from '@remotion/google-fonts/DMSans';
import { loadFont as loadSoraFont } from '@remotion/google-fonts/Sora';
import { loadFont as loadOutfitFont } from '@remotion/google-fonts/Outfit';
import { loadFont as loadSpaceMonoFont } from '@remotion/google-fonts/SpaceMono';
import { loadFont as loadJetBrainsMonoFont } from '@remotion/google-fonts/JetBrainsMono';

// Load all fonts immediately
const bebasNeueInfo = loadBebasNeueFont();
const crimsonProInfo = loadCrimsonProFont();
const playfairDisplayInfo = loadPlayfairDisplayFont();
const soraInfo = loadSoraFont();
const spaceMonoInfo = loadSpaceMonoFont();
const outfitInfo = loadOutfitFont();
const dmSansInfo = loadDMSansFont();
const jetBrainsMonoInfo = loadJetBrainsMonoFont();

// Helper to get font family
// Note: weight parameter is kept for API consistency but currently unused
export const getBebasNeue = () =>
  bebasNeueInfo.fontFamily;

export const getCrimsonPro = (weight?: string) =>
  weight === 'italic' ? bebasNeueInfo.fontFamily : crimsonProInfo.fontFamily;

export const getPlayfairDisplay = () =>
  playfairDisplayInfo.fontFamily;

export const getSora = () =>
  soraInfo.fontFamily;

export const getSpaceMono = () =>
  spaceMonoInfo.fontFamily;

export const getOutfit = () =>
  outfitInfo.fontFamily;

export const getDMSans = () =>
  dmSansInfo.fontFamily;

export const getJetBrainsMono = () =>
  jetBrainsMonoInfo.fontFamily;

export const loadAllFonts = () => {
  // Fonts are already loaded above
  return true;
};
