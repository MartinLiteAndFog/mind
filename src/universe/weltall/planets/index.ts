// All planet types of the world "Weltall". ONE LINE PER TYPE; new types go to the END of the list (the position is
// the type number in the shader, and the stable random choice for bots without a rule uses it).
import type { PlanetType } from './types.ts';
import { tech } from './tech.ts';
import { venus } from './venus.ts';
import { poesie } from './poesie.ts';
import { gasriese } from './gasriese.ts';
import { ozean } from './ozean.ts';
import { wueste } from './wueste.ts';
import { eis } from './eis.ts';
import { lava } from './lava.ts';
import { dschungel } from './dschungel.ts';
import { kristall } from './kristall.ts';
import { stadt } from './stadt.ts';
import { saturn } from './saturn.ts';

export const PLANETS: PlanetType[] = [tech, venus, poesie, gasriese, ozean, wueste, eis, lava, dschungel, kristall, stadt, saturn];
