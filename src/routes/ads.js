const express = require('express');
const router = express.Router();

const adsController = require('../controllers/AdsController');

router.get('/home', adsController.showHome);
router.get('/show-list/:id', adsController.showList);
router.get('/ads-popup/:id', adsController.show);
router.get('/edit/:id', adsController.edit);
router.get('/review/:id', adsController.review);
router.get('/delete/:id', adsController.delete);

router.post('/create/:id', adsController.create);

module.exports = router;
