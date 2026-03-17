import { createDefaultPreset, pathsToModuleNameMapper } from 'ts-jest';

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
export default {
  roots: ['<rootDir>'],
  modulePaths: ["./"],
  moduleNameMapper: pathsToModuleNameMapper({
      "@src/*":["src/*"]
  }),
  testEnvironment: 'node',
  transform: {
    ...tsJestTransformCfg,
    '^.+\\.(ts|tsx)$': 'babel-jest',
  },
};
