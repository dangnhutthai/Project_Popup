const jwt = require('jsonwebtoken');
require('dotenv').config();
const {
    google
} = require("googleapis");
const requireAuth = (req, res, next) => {
    const token = req.cookies.jwt;

    if (token) {
        jwt.verify(token, 'secret key', (err, decodedToken) => {
            if (err) {
                console.log(err.message);
                res.redirect('/');
            } else {
                console.log(decodedToken);
                next();
            }
        })
    } else {
        res.redirect('/auth/login')
    }
}

const checkUser = (req, res, next) => {
    const token = req.cookies.jwt;
    if (token) {
        jwt.verify(token, 'secret key', async (err, decodedToken) => {
            if (err) {
                console.log(err.message);
                res.locals.user = null;
                next();
            } else {
                console.log(decodedToken);
                const auth = new google.auth.GoogleAuth({
                    keyFile: "credentials.json",
                    scopes: "https://www.googleapis.com/auth/spreadsheets",
                });
                const client = await auth.getClient();
                const googleSheets = google.sheets({
                    version: "v4",
                    auth: client
                });
                const spreadsheetId = process.env.SPREADSHEET_ID;

                const getRows = await googleSheets.spreadsheets.values.get({
                    auth,
                    spreadsheetId,
                    range: "User!A2:E",
                });
                const rows = getRows.data.values;

                let user = rows.find(row => row[2] === (decodedToken.email));
                if (user) {

                    res.locals.id = user[0];
                    res.locals.username = user[1];
                    res.locals.email = user[2];
                }
                next();
            }
        })
    } else {
        res.locals.user = null;
        next();
    }
}

module.exports = {
    requireAuth,
    checkUser,
}