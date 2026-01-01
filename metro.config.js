const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");
const { withFacetpack } = require("@ecrindigital/facetpack");

/** @type {import('expo/metro-config').MetroConfig} */
const defaultConfig = getDefaultConfig(__dirname);

const configWithUniwind = withUniwindConfig(defaultConfig, {
  cssEntryFile: "./global.css",
  dtsFile: "./uniwind-types.d.ts",
});
const finalConfig = withFacetpack(configWithUniwind);

// @see https://www.better-auth.com/docs/integrations/expo#configure-metro-bundler for more details
finalConfig.resolver.unstable_enablePackageExports = true;

module.exports = finalConfig;
