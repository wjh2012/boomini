import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import copy from 'rollup-plugin-copy';

export default {
  input: 'bookmark.js',
  output: {
    file: 'dist/bookmark.js',
    format: 'iife',
  },
  plugins: [
    resolve(),
    commonjs(),
    copy({
      targets: [
        { src: 'manifest.json', dest: 'dist' },
        { src: 'background.js', dest: 'dist' },
        { src: 'theme.js', dest: 'dist' },
        { src: 'popup.html', dest: 'dist' },
        { src: 'manager.html', dest: 'dist' },
        { src: 'boomini.png', dest: 'dist' },
      ],
    }),
  ],
};
