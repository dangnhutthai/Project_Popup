const {
    google
} = require("googleapis");
const nodemailer = require("nodemailer");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const maxAge = 3 * 24 * 60 * 60;
const createToken = (email) => {
    return jwt.sign({
        email
    }, 'secret key', {
        expiresIn: maxAge
    });
}

function generateRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

const spreadsheetId = process.env.SPREADSHEET_ID;
const auth = new google.auth.GoogleAuth({
    keyFile: "credentials.json",
    scopes: "https://www.googleapis.com/auth/spreadsheets",
});
const client = auth.getClient();
const googleSheets = google.sheets({
    version: "v4",
    auth: client
});

class AuthController {
    // Start server
    register_get(req, res, next) {
        res.render("auth/register");
    }

    login_get(req, res, next) {
        res.render("auth/login");
    }

    login_out(req, res, next) {
        res.cookie('jwt', '', {
            maxAge: 1
        });
        res.redirect('/');
    }

    register_post = async (req, res, next) => {
        const {
            name,
            email,
            password
        } = req.body;

        if (name.length < 8) {
            return res.json({
                errors: {
                    username: 'Tên người dùng quá ngắn'
                }
            })
        }

        if (password.length < 8) {
            return res.json({
                errors: {
                    password: 'Mật khẩu tối thiểu 8 kí tự'
                }
            })
        } else if (password.length >= 16) {
            return res.json({
                errors: {
                    password: 'Mật khẩu tối đa 16 kí tự'
                }
            })
        }

        const token = jwt.sign({
            email
        }, 'secret key', {
            expiresIn: '1h'
        });


        try {


            // const getEmail = await sheets.spreadsheets.values.get({
            //     spreadsheetId: '1fR0Zegi3Rde1oXp_QsxaKJS1uv6fKGhqilF2aRw9no0',
            //     range: 'User!A2:D',
            // });
            // const rowsEmail = getEmail.data.values;
            // const checkEmail = rowsEmail.find(row => row[0] === email);
            // if (user) {
            //     return res.json({
            //         errors: {
            //             email: 'Email này đã được đăng ký'
            //         }
            //     })
            // }


            const getEmail = await googleSheets.spreadsheets.values.get({
                auth,
                spreadsheetId,
                range: "User!B2:D",
            });
            const row_email = getEmail.data.values;
            if (row_email === undefined) {
                const salt = bcrypt.genSalt();
                const hashedPassword = await bcrypt.hash(password, parseInt(salt));
                const randomString = generateRandomString(8);
                await googleSheets.spreadsheets.values.append({
                    auth,
                    spreadsheetId,
                    range: "User!A2:C2",
                    valueInputOption: "RAW",
                    resource: {
                        values: [
                            [randomString, name, email, hashedPassword, 'false']
                        ],
                    },
                });

                const transporter = nodemailer.createTransport({
                    service: 'gmail',
                    auth: {
                        user: process.env.EMAIL,
                        pass: process.env.EMAIL_PASSWORD,
                    },
                });
                let info = await transporter.sendMail({
                    from: `"Website Popup" <` + process.env.EMAIL + `>`,
                    to: email,
                    subject: "Email Verification",
                    html: `<p>Hello <strong><i>${name}</i></strong>!<br>Please verify your email by clicking the link: <a class="text-decoration-none" href="http://localhost/auth/verify-email?token=${token}">verify</a></p>`,
                });

                console.log("Message sent: %s", info.messageId);

                return res.json({
                    success: 'Đăng ký tài khoản thành công. Vui lòng kiểm tra email để xác thực tài khoản của bạn'
                });
            } else {

                const checkEmail = row_email.find(row => row[1] === email);
                // res.json(user[2])   
                if (checkEmail) {
                    return res.json({
                        errors: {
                            email: 'Email này đã được đăng ký'
                        }
                    });
                }
                const salt = bcrypt.genSalt();
                const hashedPassword = await bcrypt.hash(password, parseInt(salt));
                const randomString = await generateRandomString(8);
                await googleSheets.spreadsheets.values.append({
                    auth,
                    spreadsheetId,
                    range: "User!A2:E2",
                    valueInputOption: "RAW",
                    resource: {
                        values: [
                            [randomString, name, email, hashedPassword, 'false']
                        ],
                    },
                });

                const transporter = nodemailer.createTransport({
                    service: 'gmail',
                    auth: {
                        user: process.env.EMAIL,
                        pass: process.env.EMAIL_PASSWORD,
                    },
                });
                let info = await transporter.sendMail({
                    from: `"Website Popup" <` + process.env.EMAIL + `>`,
                    to: email,
                    subject: "Email Verification",
                    html: `<p>Hello <strong><i>${name}</i></strong>!<br>Please verify your email by clicking the link: <a href="http://localhost/auth/verify-email?token=${token}">verify</a></p>
                <br><p>- - - - - - - - - - -</p>`,
                });

                console.log("Message sent: %s", info.messageId);

                return res.json({
                    success: 'Đăng ký tài khoản thành công. Vui lòng kiểm tra email để xác thực tài khoản của bạn'
                });
            }

        } catch (error) {
            console.error("Lỗi khi thêm dữ liệu vào Google Sheets hoặc gửi email:", error);
            res.status(500).send("Đã xảy ra lỗi khi gửi đăng ký của bạn.");
        }
    };

    verify = async (req, res) => {
        try {
            const token = req.query.token;
            const decoded = jwt.verify(token, 'secret key');
            const getRows = await googleSheets.spreadsheets.values.get({
                auth,
                spreadsheetId: process.env.SPREADSHEET_ID,
                range: 'User!A2:E',
            });

            const rows = getRows.data.values;
            for (let i = 0; i < rows.length; i++) {
                if (rows[i][2] === decoded.email) {
                    rows[i][4] = 'true';
                    await googleSheets.spreadsheets.values.update({
                        auth,
                        spreadsheetId: process.env.SPREADSHEET_ID,
                        range: `User!A${i + 2}:E${i + 2}`,
                        valueInputOption: 'RAW',
                        resource: {
                            values: [rows[i]],
                        },
                    });
                    break;
                }
            }
            res.render('auth/verify');
        } catch (error) {
            res.status(400).send('Invalid token');
        }
    }

    login_post = async (req, res) => {

        const {
            email,
            password
        } = req.body;

        try {
            const getRows = await googleSheets.spreadsheets.values.get({
                auth,
                spreadsheetId,
                range: "User!C2:E",
            });
            const rows = getRows.data.values;

            const user = rows.find(row => row[0] === email);
            // res.json(user[2])   
            if (!user) {
                return res.json({
                    errors: 'Email này chưa được đăng ký'
                });
            }

            const validPassword = await bcrypt.compare(password, user[1]);
            const validAccount = await ('true' === user[2]);

            if (!validPassword) {
                return res.json({
                    errors: 'Mật khẩu không chính xác'
                });
            }
            // if (validPassword) {
            //     return res.status(400).send(' password correctly');
            // }
            if (!validAccount) {
                return res.json({
                    errors: 'Tài khoản chưa được xác thực email'
                });
            }

            // if (validAccount) {
            //     return res.status(400).send('xac thuc tai khoan');
            // }

            const token = createToken(email);

            res.cookie('jwt', token, {
                httpOnly: true,
                maxAge: maxAge * 1000
            });
            res.status(201).json({
                user: email
            });
        } catch (error) {
            res.status(500).send('Server error');
        }
    };
}
module.exports = new AuthController();