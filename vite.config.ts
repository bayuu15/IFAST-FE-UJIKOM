import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { VitePWA } from 'vite-plugin-pwa';
import flowbiteReact from "flowbite-react/plugin/vite";


export default defineConfig({
  plugins: [react(), tailwindcss(), VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'I-Fast Curaweda',
      short_name: 'I-FAST',
      start_url: '/',
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#ffffff',
      icons: [
        {
          src: '/logo-1.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: '/logo-1.png',
          sizes: '512x512',
          type: 'image/png',
        },
      ],
    },
  }), flowbiteReact()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});