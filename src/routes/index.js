const siteRouter = require('./site');
const popupRouter = require('./popup');
const authRouter = require('./auth');
const dataRouter = require('./data.js');
const adsRouter = require('./ads.js');

const {
    requireAuth,
    checkUser,
} = require('../public/static/script/authMiddleware');

function route(app) {   
  
    app.use('*', checkUser);
    app.use('/', siteRouter);
    app.use('/data', dataRouter);
    app.use('/popup', requireAuth,  popupRouter);
    app.use('/ads', requireAuth,  adsRouter);
    app.use('/auth', authRouter);

}

module.exports = route;