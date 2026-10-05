/** Resolve a public-folder path against Vite's base, so the site works from any URL path. */
export const asset = (p) => `${import.meta.env.BASE_URL || '/'}${String(p).replace(/^\//, '')}`;
