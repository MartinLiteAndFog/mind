import {whenCityReady} from '../dev-apply.js';
import {apply} from './index.js';
import {PerspectiveCamera,Vector3} from 'three';
// nur für scripts/look-props-shot.cjs (Nahaufnahmen auch mit ?look=off)
window.__lookTHREE={PerspectiveCamera,Vector3};
whenCityReady('props',apply);
