// Serves the static export from Workers static assets. Redirects (apex ->
// www, unprefixed URLs -> /en or /tr) live in routing.js.
import { route } from "./routing.js";

export default {
  async fetch(request, env) {
    return route(request) ?? env.ASSETS.fetch(request);
  },
};
