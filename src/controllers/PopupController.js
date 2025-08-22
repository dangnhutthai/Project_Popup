const {
    google
} = require("googleapis");
require('dotenv').config();

const auth = new google.auth.GoogleAuth({
    keyFile: "credentials.json",
    scopes: "https://www.googleapis.com/auth/spreadsheets",

});
const spreadsheetId = process.env.SPREADSHEET_ID;
const client = auth.getClient();

const googleSheets = google.sheets({
    version: "v4",
    auth: client
});

async function getTheme(sheet) {
    try {
        const response = await googleSheets.spreadsheets.values.get({
            auth,
            spreadsheetId,
            range: sheet + "!I2",
        });
        return response.data.values;
    } catch (err) {
        console.error('The API returned an error:', err);
        return [];
    }
}

async function getData(sheet_data) {
    try {
        const response_data = await googleSheets.spreadsheets.values.get({
            auth,
            spreadsheetId,
            range: sheet_data + "!A2:I",
        });
        return response_data.data.values;
    } catch (err) {
        console.error('The API returned an error:', err);
        return [];
    }
}

async function changeTheme(value, sheet) {
    await googleSheets.spreadsheets.values.update({
        auth,
        spreadsheetId,
        range: sheet + '!I2:I',
        valueInputOption: "RAW",
        requestBody: {
            values: [
                value,
                value,
                value,
                value,
                value,
                value,
                value,

            ]
        },
    });

}

class PopupController {

    async getData(req, res, next) {
        const data = await getData('schedule');
        res.json(data);
    }

    async getColor(req, res, next) {

        const color = await getTheme('schedule');
        res.json(color);
    }

    async changeScheduleTheme(req, res, next) {
        const body = req.body;
        const values = Object.values(body);
        changeTheme(values, 'schedule')
        res.redirect('back')
    }

    async changeAptechScheduleTheme(req, res, next) {
        const body = req.body;
        const values = Object.values(body);
        changeTheme(values, 'schedule_aptech')
        res.redirect('back')
    }

    async changeArenaScheduleTheme(req, res, next) {
        const body = req.body;
        const values = Object.values(body);
        changeTheme(values, 'schedule_arena')
        res.redirect('back')
    }

    async changeSteamScheduleTheme(req, res, next) {
        const body = req.body;
        const values = Object.values(body);
        changeTheme(values, 'schedule_steam')
        res.redirect('back')
    }

    async changeAcnproScheduleTheme(req, res, next) {
        const body = req.body;
        const values = Object.values(body);
        changeTheme(values, 'schedule_acnpro')
        res.redirect('back')
    }

    async showSchedule(req, res, next) {

        const color_theme = await getTheme('schedule');
        const ip = process.env.IP_ADDRESS;
        const port = process.env.PORT;
        // res.send(data)
        res.render('popup/schedule', {

            color_theme,
            ip,
            port,
        });
    }

    async showAptech(req, res, next) {
        const aptech_theme = await getTheme('schedule_aptech');
        const ip = process.env.IP_ADDRESS;
        const port = process.env.PORT;

        res.render('popup/aptech-schedule', {
            aptech_theme,
            ip,
            port,
        });


    }
    async showArena(req, res, next) {
        const arena_theme = await getTheme('schedule_arena');
        const ip = process.env.IP_ADDRESS;
        const port = process.env.PORT;
        res.render('popup/arena-schedule', {

            arena_theme,
            ip,
            port,
        });
    }

    async showSteam(req, res, next) {
        const steam_theme = await getTheme('schedule_steam');
        const ip = process.env.IP_ADDRESS;
        const port = process.env.PORT;
        res.render('popup/steam-schedule', {

            steam_theme,
            ip,
            port,
        });
    }

    async showACNPRO(req, res, next) {
        const acnpro_theme = await getTheme('schedule_acnpro');
        const ip = process.env.IP_ADDRESS;
        const port = process.env.PORT;
        res.render('popup/acnpro-schedule', {

            acnpro_theme,
            ip,
            port,
        });
    }
}

module.exports = new PopupController();