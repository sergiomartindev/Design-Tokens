import StyleDictionary from 'style-dictionary';


const sd = new StyleDictionary({
  source: ['tokens/globals.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'build/css/',
      files: [{
        destination: 'theme.css',
        format: 'css/variables',
        options: {
          selector: ':root'
        }
      }]
    }
  }
});

const sdLight = new StyleDictionary({
  source: ['tokens/themes/theme-light.json'],
  include: ['tokens/globals.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'build/css/',
      files: [{
        destination: 'theme-light.css',
        format: 'css/variables',
        filter: (token) => token.isSource,
        options: {
          selector: '[data-theme="light"]'
        }
      }]
    }
  }
});

const sdDark = new StyleDictionary({
  source: ['tokens/themes/theme-dark.json'],
  include: ['tokens/globals.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'build/css/',
      files: [{
        destination: 'theme-dark.css',
        format: 'css/variables',
        filter: (token) => token.isSource,
        options: {
          selector: '[data-theme="dark"]'
        }
      }]
    }
  }
});

async function run() {
  await sd.buildAllPlatforms();
  await sdLight.buildAllPlatforms();
  await sdDark.buildAllPlatforms();
}

run();
