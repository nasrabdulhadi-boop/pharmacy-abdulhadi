import { defineConfig } from 'vite';

// Vercel provides VERCEL_ENV at build time (production, preview, or development).
// Expose only this non-secret deployment label so the app can distinguish
// real preview builds from production deployment URLs.
export default defineConfig({
  define: {
    __VERCEL_ENV__: JSON.stringify(process.env.VERCEL_ENV || 'development'),
  },
});
