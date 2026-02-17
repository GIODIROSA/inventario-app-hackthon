# Changelog

All notable changes to this project will be documented in this file.

## [1.1.0] - 2026-02-11

### Added

- Native ESM support (`type: module` in `package.json`).
- `tsx` for running the development server and watching files.

### Changed

- Migrated all imports to include `.js` extensions for ESM compatibility.
- Updated `tsconfig.json` to use `node16` module resolution.
- Replaced `ts-node-dev` with `tsx` in `npm run dev` script.
- Updated `package.json` scripts to align with ESM tools.

### Removed

- `ts-node-dev` dependency (replaced by `tsx`).
