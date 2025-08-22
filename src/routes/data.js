const express = require('express');
const router = express.Router();

// const path = require('path');
const dataController = require('../controllers/DataController.js');

// const multer = require('multer');
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, 'src/public/static/img/uploads')
//     },
//     filename: (req, file, cb) => {
//         console.log(file);
//         cb(null, Date.now() + path.extname(file.originalname));
//     }
// })

// const upload = multer({storage: storage});

const fileUpload = require('../public/static/script/fileUpload')


router.get('/schedule', dataController.getScheduleData);

router.get('/aptech-schedule', dataController.getAptechScheduleData);

router.get('/steam-schedule', dataController.getSteamScheduleData);

router.get('/acnpro-schedule', dataController.getAcnproScheduleData);

router.get('/arena-schedule', dataController.getArenaScheduleData);

router.get('/ads', dataController.getDataAds);

router.post('/upload/:id', fileUpload("src/public/static/img/uploads/"), dataController.upload);

module.exports = router;
