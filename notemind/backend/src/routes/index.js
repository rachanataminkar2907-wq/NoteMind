const express = require('express');

const lectures = require('./lectures');
const meetings = require('./meetings');
const materials = require('./materials');
const mindmaps = require('./mindmaps');
const ai = require('./ai');
const demo = require('./demo');

module.exports = function registerRoutes(app) {
  const router = express.Router();
  router.use('/lectures', lectures);
  router.use('/meetings', meetings);
  router.use('/materials', materials);
  router.use('/mindmaps', mindmaps);
  router.use('/ai', ai);
  router.use('/demo', demo);
  app.use('/api', router);
};
