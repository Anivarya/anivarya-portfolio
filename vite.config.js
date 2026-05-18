import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// IMPORTANT: Change '/anivarya-portfolio/' to match your GitHub repo name.
// Example: if your repo is github.com/anivarya/my-portfolio → base: '/my-portfolio/'
// For a username.github.io repo (root deployment) → base: '/'
export default defineConfig({
  plugins: [react()],
  base: '/anivarya-portfolio/',
});
