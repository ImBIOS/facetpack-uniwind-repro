# Facetpack + Uniwind Minimal Reproduction

This is a minimal reproduction of the issue described in https://github.com/ecrindigital/facetpack/issues/8

## Setup

```bash
pnpm install
```

## To reproduce the error

```bash
pnpm start
```

Then try to run on Android or iOS.

## Expected Error

```
ERROR  [TypeError: setupPolyfills is not a function (it is undefined)] 

Code: polyfills.js
  11 |       "@stardazed/streams-text-encoding"
  12 |     );
> 13 |
     | ^
  14 |     if (!("structuredClone" in global)) {
  15 |       polyfillGlobal("structuredClone", () => structuredClone);
  16 |     }
```

## Files

- `metro.config.js` - Metro config with `withUniwindConfig` and `withFacetpack`
- `polyfills.js` - Polyfills file that triggers the error
- `app/_layout.tsx` - Minimal layout that imports polyfills
- `global.css` - Minimal CSS file for uniwind
