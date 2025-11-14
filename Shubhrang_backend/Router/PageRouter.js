const express = require('express');
const router = express.Router();
const { getHomePage, updateHomePage } = require('../Controller/PageController');
// const authMiddleware = require('../Controller/AuthMiddleware');

router.get('/homepage', getHomePage);

router.post('/homepage', updateHomePage);

module.exports = router;
