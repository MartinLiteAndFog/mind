// Look-Paket nick: Vorschau-Einstieg (scripts/look-build.sh nick). Laedt people mit, damit Nick sich zu Sitzenden auf die Bank setzen kann (?people=off ohne).
import {whenCityReady} from '../dev-apply.js';
import {apply} from './index.js';
import {apply as people} from '../people/index.js';
const withPeople = new URLSearchParams(location.search).get('people') !== 'off';
whenCityReady('nick', async c => { if (withPeople) { try { window.__look.people = await people(c); } catch (e) { console.error('[look:people]', e); } } return apply(c); });
