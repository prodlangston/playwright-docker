module.exports = {
  default: {
    require: [
      'global-setup/hooks.js',
      'features/step_definitions/steps.js'
    ],
    format: ['json:reports/cucumber-report.json'],
    'publish-quiet': true,
    'tags': '@smoke',
    'timeout': 60000,
    'fail-fast': true,
    'retry': 2,
    'parallel': 5,
    'require-module': ['ts-node/register']
  }
};