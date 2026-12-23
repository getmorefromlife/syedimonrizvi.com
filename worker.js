const CANONICAL_RUVI_URL =
  "https://www.mercerandmills.com/ruvi/?role=sap-s4hana-project-manager";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (
      path === "/ruvi" ||
      path.startsWith("/ruvi/") ||
      path === "/tools/resume-studio" ||
      path === "/resume-studio"
    ) {
      return Response.redirect(CANONICAL_RUVI_URL, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
