// Address of the Mind server under test. Set by `npm run e2e` (scripts/e2e/run.mjs).
function baseUrl() {
  const url = process.env.MIND_E2E_URL;
  if (!url) {
    throw new Error(
      "MIND_E2E_URL is not set. Run the script through `npm run e2e`, or start a test server and export MIND_E2E_URL=http://127.0.0.1:<port>.",
    );
  }
  return url.replace(/\/+$/, "");
}
module.exports = { baseUrl };
