import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    define: {
      global: 'globalThis',
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      extensions: [
        '.web.tsx',
        '.web.ts',
        '.web.jsx',
        '.web.js',
        '.mjs',
        '.js',
        '.mts',
        '.ts',
        '.jsx',
        '.tsx',
        '.json',
      ],
      alias: {
        '@': path.resolve(__dirname, '.'),
        'react-native': path.resolve(__dirname, 'src/web-shims/react-native.tsx'),
        '@react-navigation/native': path.resolve(__dirname, 'src/web-shims/react-navigation.tsx'),
        '@react-navigation/native-stack': path.resolve(__dirname, 'src/web-shims/react-navigation.tsx'),
        '@expo/vector-icons': path.resolve(__dirname, 'src/web-shims/expo-vector-icons.tsx'),
        'react-native-safe-area-context': path.resolve(
          __dirname,
          'src/web-shims/react-native-safe-area-context.tsx'
        ),
        'react-native-toast-message': path.resolve(
          __dirname,
          'src/web-shims/react-native-toast-message.tsx'
        ),
        'react-native-webview': path.resolve(__dirname, 'src/web-shims/react-native-webview.tsx'),
        'react-native-youtube-iframe': path.resolve(
          __dirname,
          'src/web-shims/react-native-youtube-iframe.tsx'
        ),
        '@react-native-async-storage/async-storage': path.resolve(
          __dirname,
          'src/web-shims/async-storage.ts'
        ),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
