const lintStagedConfig = {
  "*.{js,jsx,ts,tsx,mjs,cjs}": ["node ./node_modules/eslint/bin/eslint.js --fix"],
  "*.{js,jsx,ts,tsx,mjs,cjs,json,md,css,scss}": [
    "node ./node_modules/prettier/bin/prettier.cjs --write",
  ],
};

export default lintStagedConfig;
