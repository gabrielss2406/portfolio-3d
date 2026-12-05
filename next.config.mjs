import {PHASE_DEVELOPMENT_SERVER} from 'next/constants.js';

/**
 * `next dev` and `next build` used to share `.next`, so building (or cleaning) while a dev server was running
 * deleted its manifests (routes-manifest.json, pages-manifest.json) and every request failed until a restart.
 * Dev keeps `.next`; build and start use `.next-build`. NEXT_DIST_DIR overrides both, for a second dev server
 * on the same project (e.g. NEXT_DIST_DIR=.next-alt npm run dev -- -p 3100).
 *
 * @param {string} phase
 * @returns {import('next').NextConfig}
 */
export default phase => ({
  distDir: process.env.NEXT_DIST_DIR || (phase === PHASE_DEVELOPMENT_SERVER ? '.next' : '.next-build'),
});
