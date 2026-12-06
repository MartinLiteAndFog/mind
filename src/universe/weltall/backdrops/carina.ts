// Carina-Nebel (NGC 3372) – Kulisse für „Strategien". Das Bild ist breit genug, um einmal ganz um die Kamera zu reichen.
// Bild: https://commons.wikimedia.org/wiki/File:Eta_Carinae_Nebula_1.jpg (29566×14321, gemeinfrei), siehe CREDITS.md.
import '../../lang.ts';
import { tr } from '../../../core/i18n.ts';
import type { SkyPicture } from '../backdrops.ts';
import { CARINA_STARS, CARINA_WINDOW } from '../carina-data.ts';

export const CARINA: SkyPicture = {
  node: 'strategien', credit: tr('Carina-Nebel: NASA, ESA, N. Smith (UC Berkeley), Hubble Heritage Team (STScI/AURA); CTIO: N. Smith, NOAO/AURA/NSF', 'Carina Nebula: NASA, ESA, N. Smith (UC Berkeley), Hubble Heritage Team (STScI/AURA); CTIO: N. Smith, NOAO/AURA/NSF'),
  images: [{ width: 2048, url: '/universe/carina-2048.webp' }, { width: 4096, url: '/universe/carina-4096.webp' }, { width: 8192, url: '/universe/carina-8192.webp' }],
  stars: CARINA_STARS, window: CARINA_WINDOW,
};
