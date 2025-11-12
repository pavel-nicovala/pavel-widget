import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import dts from 'rollup-plugin-dts';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));

// Plugin to copy CSS file
const copyCSS = () => {
  return {
    name: 'copy-css',
    writeBundle() {
      const cssContent = readFileSync('src/styles.css', 'utf-8');
      const distDir = join('dist');
      mkdirSync(distDir, { recursive: true });
      writeFileSync(join(distDir, 'styles.css'), cssContent);
    },
  };
};

export default [
  // Build for CommonJS and ES modules
  {
    input: 'src/index.tsx',
    output: [
      {
        file: pkg.main,
        format: 'cjs',
        sourcemap: true,
        exports: 'named',
      },
      {
        file: pkg.module,
        format: 'esm',
        sourcemap: true,
      },
    ],
    external: ['react', 'react-dom'],
    plugins: [
      resolve({
        browser: true,
      }),
      commonjs(),
      typescript({
        tsconfig: './tsconfig.json',
        declaration: false,
      }),
      copyCSS(),
    ],
  },
  // Generate TypeScript declarations
  {
    input: 'src/index.tsx',
    output: {
      file: pkg.types,
      format: 'esm',
    },
    external: ['react', 'react-dom'],
    plugins: [dts()],
  },
];

