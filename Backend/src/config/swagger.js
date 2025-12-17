const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

// WRITE DOCS IN YAML FILE
const swaggerDocument = YAML.load(path.join(__dirname, '../../swagger.yaml'));

const setupSwagger = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
};

module.exports = setupSwagger;