// Example consumer config; copy to the TRL demo repository, not its node_modules directory.
import { defineConfig, globalIgnores } from 'eslint/config';

import node                            from '@typhonjs-config/eslint-config/esm/2024/node';

export default defineConfig(
    globalIgnores([
        '.github/',
        '.idea',
        '.vite-cache',
        '.vscode',
        'assets/',
        'dist/',
        'docs/'
    ]),
    node,
    {
        name: 'build-config',
        files: ['vite.config.*', 'svelte.config.*', 'eslint.config.*'],
        extends: [node]
    }
);
