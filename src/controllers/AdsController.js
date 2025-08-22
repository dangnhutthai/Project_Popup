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

function generateRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

class AdsController {
    async show(req, res, next) {
        const id = req.params.id;
        const getRows = await googleSheets.spreadsheets.values.get({
            auth,
            spreadsheetId,
            range: "ads!A2:C",
        });
        const rows = getRows.data.values;

        const user = rows.filter(row => row[0] === id);
        for (let i = 0; i <= user.length - 1; i++) {
            user[i] = {
                id: user[i][0],
                stt: user[i][1],
                name: user[i][2],
            };
        }

        res.render('ads/ads-popup', {
            user
        });
    }

    async create(req, res, next) {
        const ip = process.env.IP_ADDRESS;
        const port = process.env.PORT;
        const idpopup = generateRandomString(10);
        const id = req.params.id;
        const {
            title
        } = req.body;
        googleSheets.spreadsheets.values.append({
            auth,
            spreadsheetId,
            range: 'ads!A2',
            valueInputOption: "RAW",
            resource: {
                values: [
                    [id, idpopup, title, '', '', 'Empty']
                ],
            },
        });
        res.render('ads/create', {
            idpopup,
            title,
            ip,
            port,
        });
    }

    async showHome(req, res, next) {
        res.render('ads/home');
    }

    async showList(req, res, next) {
        const id = req.params.id;
        const getRows = await googleSheets.spreadsheets.values.get({
            auth,
            spreadsheetId,
            range: "ads!A2:L",
        });
        const rows = getRows.data.values;

        const row = rows.filter(row => row[0] === id);
        for (let i = 0; i <= row.length - 1; i++) {
            row[i] = {
                idpopup: row[i][1],
                title: row[i][2],
            };
        }
        res.render('ads/list', {
            row
        });
    }

    async edit(req, res, next) {
        const ip = process.env.IP_ADDRESS;
        const port = process.env.PORT;
        const
            idpopup = req.params.id;
        
        const getRows = await googleSheets.spreadsheets.values.get({
            auth,
            spreadsheetId,
            range: "ads!A2:P",
        });
        const rows = getRows.data.values;

        const row = rows.filter(row => row[1] === idpopup);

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
                port: port,
            };
        }


        res.render('ads/edit', {
            idpopup,
            row,
        });

    }

    async review(req, res, next) {
        const
            idpopup = req.params.id;
            const ip = process.env.IP_ADDRESS;
            const port = process.env.PORT;
        res.render('ads/review', {
            idpopup,
            ip,
            port
        });
    }

    async delete(req, res, next) {

        const iddelete  = req.params.id;
        
        const getRows = await googleSheets.spreadsheets.values.get({
            auth,
            spreadsheetId,
            range: "ads!A2:P",
        });
        const data = getRows.data.values;
        console.log(data);
        const condition = iddelete; // Thay thế bằng điều kiện của bạn

    for (let i = 0; i < data.length; i++) {
        if (data[i][1] === condition) { // Điều chỉnh điều kiện kiểm tra theo nhu cầu của bạn
          const sheetId = 1104886821; // Thay thế bằng ID của sheet của bạn (thường là 0 nếu bạn chỉ có một sheet)
          await googleSheets.spreadsheets.batchUpdate({
            auth,
            spreadsheetId,
            resource: {
              requests: [{
                deleteDimension: {
                  range: {
                    sheetId,
                    dimension: 'ROWS',
                    startIndex: i+1,
                    endIndex: i+2,
                  },
                },
              }],
            },
          });

          break; // Xóa dòng đầu tiên tìm thấy, nếu muốn xóa tất cả các dòng phù hợp, hãy bỏ `break`
        }
      }
      res.redirect('back');
    }
}
module.exports = new AdsController();