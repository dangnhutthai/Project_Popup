const { google } = require("googleapis");

class SiteController {
    async index(req, res, next) {
        const auth = new google.auth.GoogleAuth({
            keyFile: "credentials.json",
            scopes: "https://www.googleapis.com/auth/spreadsheets",
        
        });
        
        const client = await auth.getClient();
        
        const googleSheets = google.sheets({version: "v4", auth: client });
        
        const spreadsheetId = process.env.SPREADSHEET_ID;
        
        //read row from spreadsheet

        const getRows = await googleSheets.spreadsheets.values.get({
            auth,
            spreadsheetId,
            range: "schedule!A:A",
        })
        const rows = getRows.data.values;

        res.render('index.html', rows)
        // res.sendFile(path.join(__dirname, 'public', 'index.html'));
    }


}
module.exports = new SiteController();