const express = require('express');
const router = express.Router();
const {
    body
} = require("express-validator");

const authController = require('../controllers/AuthController');

router.get('/register', authController.register_get);
router.get('/login', authController.login_get);
router.get('/logout', authController.login_out);
router.get('/verify-email', authController.verify);

router.post('/register', authController.register_post);
router.post('/login', authController.login_post);

module.exports = router;