import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    })
  ],
  output: 'static',
  // capas do blog (BlogRecentes) são baixadas e otimizadas no build
  image: {
    domains: ['appgw.predialnet.com.br'],
  },
  security: {
    checkOrigin: true
  },
  vite: {
    build: {
      cssMinify: true,
      minify: 'terser',
      rollupOptions: {
        output: {
          manualChunks: undefined,
        }
      }
    }
  }
});
