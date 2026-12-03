// Content save operations now go through app/api/content/route.ts (POST),
// which is called via fetch from the admin forms instead of Server Actions.
// This avoids stale Server Action IDs after hot-reloading this file in dev.
export {}
