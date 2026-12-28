import globals from 'globals';

export default [
    {
        ignores: [
            'node_modules/**',
            'dist/**',
            '.tmp/**',
            'app/scripts/vendors/**'
        ]
    },
    {
        files: ['**/*.js', '**/*.mjs'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.jquery,
                ...globals.serviceworker
            }
        },
        rules: {
            quotes: ['error', 'single']
        }
    },
    {
        files: ['test/spec/**/*.js'],
        languageOptions: {
            globals: {
                ...globals.mocha,
                assert: 'readonly',
                expect: 'readonly',
                should: 'readonly'
            }
        }
    }
];
