const { jestConfig } = require('@salesforce/sfdx-lwc-jest/config');

module.exports = {
    ...jestConfig,
    moduleNameMapper: {
        ...(jestConfig.moduleNameMapper || {}),
        // sfdx-lwc-jest 8.0.0 resolves 'lwc' with require.resolve('@lwc/engine-dom'), which returns the
        // package's ESM entry (dist/index.js, "type": "module"), and jest can't load it. Point it at the
        // CommonJS build, as @lwc/jest-resolver does for every other @lwc package.
        '^lwc$': require.resolve('@lwc/engine-dom/dist/index.cjs'),
        // CSS-only module: stub it so component CSS imports resolve under jest.
        // Records Navigate calls (the stock stub discards them).
        '^lightning/navigation$': '<rootDir>/jest-mocks/lightning/navigation.js',
        '^c/tokens$': '<rootDir>/jest-mocks/tokens.js',
        // Test-only host components that compose the real components.
        '^c/tabsHost$': '<rootDir>/jest-fixtures/tabsHost/tabsHost.js',
        '^c/timelineHost$': '<rootDir>/jest-fixtures/timelineHost/timelineHost.js'
    },
    modulePathIgnorePatterns: ['<rootDir>/.localdevserver']
};
