import { defineConfig } from 'vite';
// import { viteStaticCopy } from 'vite-plugin-static-copy';

const isProd = process.env.NODE_ENV === 'production';

export default defineConfig({
  plugins: [
    // viteStaticCopy({     // ▼ alles wat in targets staat → dist/
    //   targets: [
    //     { src: 'node_modules/jquery-mask-plugin/dist/jquery.mask.min.js', dest: 'vendor/' } // dist/vendor/jquery.mask.min.js
    //   ]
    // })
  ],

  esbuild: {
    sourcemap: isProd ? false : 'inline'         // forceer inline maps voor tussen-bundles
  },

  build: {
    outDir: 'dist',
    emptyOutDir: true,
    lib: {
      entry   : 'src/apex.plugin.js',
      name    : 'apexSpinnerControl',
      formats : ['umd'],
      fileName: 'apex.spinner.control'
    },
    rollupOptions: {
      external: ['apex','jquery'],
      output: { 
        entryFileNames: 'apex.plugin.js',
        assetFileNames: asset =>
          asset.name === 'style.css'            // ← standaardnaam
            ? 'apex.spinner.control.css'        //   hernoemen
            : asset.name,
        name: 'apexSpinnerControl'
      }
    }
  }
});
