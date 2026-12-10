import * as THREE from 'three';
import {whenCityReady} from '../dev-apply.js';
import {apply} from './index.js';
window.__lookInteriorsTHREE=THREE; // nur Vorschau/Testskript: eigene Kamera für Bilder
whenCityReady('interiors',apply);
