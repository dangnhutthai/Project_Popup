const {
    google
} = require("googleapis");
require('dotenv').config();
const fs = require('fs');

const auth = new google.auth.GoogleAuth({
    keyFile: "credentials.json",
    scopes: "https://www.googleapis.com/auth/spreadsheets",

});

const client = auth.getClient();
const googleSheets = google.sheets({
    version: "v4",
    auth: client
});
const spreadsheetId = process.env.SPREADSHEET_ID;

async function getData(sheet) {
    try {
        const response = await googleSheets.spreadsheets.values.get({
            auth,
            spreadsheetId,
            range: sheet + "!A2:I",
        });
        const rows = response.data.values;
        const row = rows.filter(row => row[0] != '');
        return row;
    } catch (err) {
        console.error('The API returned an error:', err);
        return [];
    }
}

// async function getColor(sheet_color) {
//     try {
//         const response = await googleSheets.spreadsheets.values.get({
//             auth,
//             spreadsheetId,
//             range: sheet_color + "!I2",
//         });
//         return response.data.values;
//     } catch (err) {
//         console.error('The API returned an error:', err);
//         return [];
//     }
// }

async function getDataAds(idpopup) {
    try {
        const response = await googleSheets.spreadsheets.values.get({
            auth,
            spreadsheetId,
            range: "ads!A2:P",
        });
        const rows = response.data.values;
        const row = rows.find(row => row[1] === idpopup);
        return row;
    } catch (err) {
        console.error('The API returned an error:', err);
        return [];
    }
}

class DataController {
    async getScheduleData(req, res, next) {
        const data = await getData('schedule');
        res.json(data);
    }

    async getArenaScheduleData(req, res, next) {
        const data = await getData('schedule_arena');
        res.json(data);
    }

    async getSteamScheduleData(req, res, next) {
        const data = await getData('schedule_steam');
        res.json(data);
    }

    async getAcnproScheduleData(req, res, next) {
        const data = await getData('schedule_acnpro');
        res.json(data);
    }

    async getAptechScheduleData(req, res, next) {
        const data = await getData('schedule_aptech');
        res.json(data);
    }

    // async getAptechScheduleColor(req, res, next) {
    //     const color = await getColor('schedule_aptech');
    //     res.json(color);
    // }

    async getDataAds(req, res, next) {
        const {
            idpopupads
        } = req.query;
        const data = await getDataAds(idpopupads);
        res.json(data);
    }

    async upload(req, res, next) {
        const ip = process.env.IP_ADDRESS;
        const port = process.env.PORT;
        const {
            idpopup
        } = req.query;

        const {
            textTop,
            title,
            textBottom,
            position,
            background,
            transparent,
            border,
            radius,
            size,
            delay,
            bordercolor,
            height,
            width,
        } = req.body;

        // const id = req.params.id;

        var imgUrl = "";

        if (req.file) {
            var imgUrl = req.file.filename;
        }
        req.body.image = imgUrl;

        const image = req.body.image;

        const getRows = await googleSheets.spreadsheets.values.get({
            auth,
            spreadsheetId,
            range: "ads!A2:P",
        });
        const rows = getRows.data.values;
        const row = rows.filter(row => row[1] === idpopup);

        if (row) {
            for (let i = 0; i < rows.length; i++) {
               
               

                if (image == "") {

                    if (rows[i][1] === idpopup) {
                        rows[i][2] = title;
                        rows[i][3] = textTop;
                        rows[i][4] = textBottom;
                        rows[i][6] = position;
                        rows[i][7] = background;
                        rows[i][8] = transparent;
                        rows[i][9] = border;
                        rows[i][10] = radius;
                        rows[i][11] = size;
                        rows[i][12] = delay;
                        rows[i][13] = bordercolor;
                        rows[i][14] = height;
                        rows[i][15] = width;
                        googleSheets.spreadsheets.values.update({
                            auth,
                            spreadsheetId: process.env.SPREADSHEET_ID,
                            range: `ads!A${i + 2}:P${i + 2}`,
                            valueInputOption: 'RAW',
                            resource: {
                                values: [rows[i]],
                            },
                        });
                    }
                }
               
                if (image != "") {
                    
                    if (rows[i][1] === idpopup) {
                        if (rows[i][5] != 'Empty') {
                            fs.unlinkSync("src/public/static/img/uploads/" + rows[i][5]);
                        }

                        rows[i][2] = title;
                        rows[i][3] = textTop;
                        rows[i][4] = textBottom;
                        rows[i][5] = image;
                        rows[i][6] = position;
                        rows[i][7] = background;
                        rows[i][8] = transparent;
                        rows[i][9] = border;
                        rows[i][10] = radius;
                        rows[i][11] = size;
                        rows[i][12] = delay;
                        rows[i][13] = bordercolor;
                        rows[i][14] = height;
                        rows[i][15] = width;
                        googleSheets.spreadsheets.values.update({
                            auth,
                            spreadsheetId: process.env.SPREADSHEET_ID,
                            range: `ads!A${i + 2}:P${i + 2}`,
                            valueInputOption: 'RAW',
                            resource: {
                                values: [rows[i]],
                            },
                        });


                    }


                }
            }


        }


        for (let i = 0; i <= row.length - 1; i++) {
            row[i] = {
                idadspopup: row[i][1],
                title: row[i][2],
                textTop: row[i][3],
                textBottom: row[i][4],
                image: row[i][5],
                position: row[i][6],
                background: row[i][7],
                transparent: row[i][8],
                border: row[i][9],
                radius: row[i][10],
                size: row[i][11],
                delay: row[i][12],
                bordercolor: row[i][13],
                height: row[i][14],
                width: row[i][15],
                ip: ip,
                port: port
            };
        }
        res.render('ads/create', {
            idpopup,
            row,
            title,
        });
    }


}

module.exports = new DataController();