const express = require('express');
const router = express.Router();
const { getConfig, updateRemark } = require('../controllers/configController');
const { validate, updateRemarkSchema } = require('../middleware/validate');

// ALL THE REQUESTS
router.get('/:id', getConfig);
router.put('/:id', validate(updateRemarkSchema), updateRemark);

module.exports = router;