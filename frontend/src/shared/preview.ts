// This entry is available in the development server only. Production always authenticates.
export const isPreview = import.meta.env.DEV && (
  /^\/preview(\/login)?\/?$/.test(window.location.pathname) ||
  new URLSearchParams(window.location.search).get("ui-audit") === "1"
);
