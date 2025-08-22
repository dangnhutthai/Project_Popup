const express = require('express');
const router = express.Router();

const popupController = require('../controllers/PopupController');

router.get('/schedule', popupController.showSchedule);
router.get('/aptech-schedule', popupController.showAptech);
router.get('/arena-schedule', popupController.showArena);
router.get('/acnpro-schedule', popupController.showACNPRO);
router.get('/steam-schedule', popupController.showSteam);

router.post('/change-schedule-theme', popupController.changeScheduleTheme);
router.post('/change-aptech-schedule-theme', popupController.changeAptechScheduleTheme);
router.post('/change-arena-schedule-theme', popupController.changeArenaScheduleTheme);
router.post('/change-acnpro-schedule-theme', popupController.changeAcnproScheduleTheme);
router.post('/change-steam-schedule-theme', popupController.changeSteamScheduleTheme);


module.exports = router;
