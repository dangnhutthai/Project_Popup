const express = require("express");
const route = require("./routes");
const handlebars = require('express-handlebars');
const path = require('path');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const html = require('html');
require('dotenv').config();
const port = process.env.PORT;

const app = express();

const corsOptions = {
    origin: '*', // Hoặc có thể chỉ định các domain cụ thể
    methods: 'GET, POST, PUT, DELETE, OPTIONS',
    allowedHeaders: 'Content-Type, Authorization',

};

app.use(cors(corsOptions));

app.use(
    express.urlencoded({
        extended: true,
    }),
);

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(bodyParser.json())
app.use(cookieParser())


app.set('view engine', 'hbs');
// app.set('view engine', 'html');

app.set('views', path.join(__dirname, 'public/static/views'));
// app.set('html', path.join(__dirname, 'resources/views'));


app.engine(
    'hbs',
    handlebars.engine({
        extname: '.hbs',
        helpers: {
            isNotEmpty: (a) => a != 'Empty',
        }
    }),
);

app.get('/schedule/show', (req, res) => {
    const {
        schedule
    } = req.query;
    const ip = process.env.IP_ADDRESS;
    const port = process.env.PORT;

    const jsCode = `
       (function () {

    var styleElement = document.createElement('style');
    styleElement.innerHTML = \`
    .show-schedule .schedule {
        transform: scale(1) !important;
        opacity: 1 !important;
        pointer-events: auto !important;
    }



    .register_button:hover {
        background: #f73030 !important;
        transform: scale(1.1) !important;
        box-shadow: 0px 0px 13px 3px rgba(240, 84, 84, 0.896) !important;

    }

    .sub-details.open {
        opacity: 1 !important;
        display: block !important;
    }

    .sub-details {
        display: none !important;
        opacity: 0 !important;
        top: 100% !important;
        right: 10% !important;
        width: 100% !important;
        justify-content: center !important;
        align-items: center !important;
        text-decoration: none !important;
        color: black !important;
        margin: 12px 0 !important;
        width: 100% !important;
        background: #f5f2f2 !important;
        padding: 10px 6px !important;
        border-radius: 10px !important;
    }
    
    .course-name:hover {
        font-weight: 600 !important;
        cursor: pointer !important;
        background: #f5f2f2 !important;
        border-radius: 10px !important;
        padding-left: 16px !important;
    }

    .course-name:hover .tail-expanded {
        padding-right: 6px !important;
        color: #f91e1e !important;
    }
    
    .show {
        display: block;
    }
    
    .close {
        display: none;
    }

    .show-schedule .schedule-toggle {
        transform: rotate(180deg) !important;
    }
    
    .rotate .tail-expanded {
        transform: rotate(90deg) !important;
    }

    .schedule-toggle span:last-child {
        opacity: 0 !important;
    }
    
    
    .show-schedule .schedule-toggle span:last-child {
        opacity: 1 !important;
    }

    .show-schedule .schedule-toggle .icon_badge {
        visibility: hidden !important;
    }
    
    .show-schedule .schedule-toggle span:first-child {
        opacity: 0 !important;
    }
    
    @media screen and (max-width: 480px) {
        .schedule {
            right: 8% !important;
            bottom: 13% !important;
            width: 80% !important;
            border-radius: 8px !important;
        }

        .schedule-body {
            max-height: 400px !important;
            overflow: auto !important;
            padding: 20px 20px !important;
        }
            
        .schedule-header span {
            display: block !important;
        }

        .schedule-toggle {
            height: 60px !important;
            width: 60px !important;
            position: fixed;
            right: 30px !important;
            bottom: 30px !important;
        }
    }
    \`;
    document.head.appendChild(styleElement);

    // Tạo phần tử chứa widget
    var widgetContainer = document.createElement('div');
    widgetContainer.id = 'schedule-container';
    widgetContainer.style.backgroundColor = '#fff !important';


    var schedule = document.createElement('div');
    schedule.className = 'schedule';
    schedule.style.position = 'fixed';
    schedule.style.background = 'white';
    schedule.style.overflow = 'hidden';
    schedule.style.bottom = '100px';
    schedule.style.right = '40px';
    schedule.style.width = '420px';
    schedule.style.transform = 'scale(0.2)';
    schedule.style.opacity = '0';
    schedule.style.pointerEvents = 'none';
    schedule.style.borderRadius = '15px';
    schedule.style.transformOrigin = 'bottom right';
    schedule.style.boxShadow = '0 0 128px 0 rgba(0,0,0,0.1), 0 32px 64px -48px rgba(0,0,0,0.5)';
    schedule.style.transition = 'all 0.3s ease';
    widgetContainer.appendChild(schedule)

    var header = document.createElement('div');
    header.className = 'schedule-header';
    header.style.padding = '12px 0';
    header.style.textAlign = 'center';
    header.style.position = 'relative';
    header.style.background = 'white'
    schedule.appendChild(header);

    var title = document.createElement('h3')
    title.innerText = 'Lịch khai giảng';
    title.style.color = '#fff';
    title.style.fontSize = '1.2rem';
    title.style.margin = '0';
    header.appendChild(title);

    var body = document.createElement('div');
    body.className = 'schedule-body';
    body.style.maxHeight = '500px';
    body.style.padding = '20px 20px ';
    body.style.overflow = 'auto';
    schedule.appendChild(body);

    var button_toggle = document.createElement('button');
    button_toggle.className = 'schedule-toggle';
    button_toggle.style.position = 'fixed';
    button_toggle.style.right = '40px';
    button_toggle.style.display = 'flex';
    button_toggle.style.alignItems = 'center';
    button_toggle.style.justifyContent = 'center';
    button_toggle.style.bottom = '35px';
    button_toggle.style.height = '50px';
    button_toggle.style.width = '50px';
    button_toggle.style.color = 'white';
    button_toggle.style.border = 'none';
    button_toggle.style.outline = 'none';
    button_toggle.style.cursor = 'pointer';
    button_toggle.style.background = 'white';
    button_toggle.style.borderRadius = '50%';
    button_toggle.style.transition = 'all 0.3s ease';
    widgetContainer.appendChild(button_toggle);



    var span_1 = document.createElement('span');
    span_1.style.position = 'absolute';
    button_toggle.appendChild(span_1);

    var i_1 = document.createElement('i');
    i_1.className = 'fa-solid fa-calendar-days';
    span_1.appendChild(i_1);

    var badge = document.createElement('span');
    badge.id = 'button-close';
    badge.className = 'icon_badge fa-solid fa-x';
    badge.style.position = 'absolute';
    badge.style.top = '-5px';
    badge.style.paddingTop = '2px';
    badge.style.right = '-5px';
    badge.style.width = '20px';
    badge.style.height = '20px';
    badge.style.background = 'rgb(156, 156, 156)';
    badge.style.color = '#fff';
    badge.style.justifyContent = 'center';
    badge.style.borderRadius = '50%';
    badge.style.alignItems = 'center';
    badge.style.display = 'flex';
    badge.style.fontSize = '9px';

    button_toggle.appendChild(badge);

    var span_2 = document.createElement('span');
    span_2.style.position = 'absolute';
    button_toggle.appendChild(span_2);

    var i_2 = document.createElement('i');
    i_2.className = 'fa-solid fa-x';
    span_2.appendChild(i_2);



    document.body.appendChild(widgetContainer);


    const scheduleToggler = document.querySelector(".schedule-toggle");
    const btnClose = document.querySelector("#button-close");
    const scheduleShow = document.querySelector("#schedule-container");
    scheduleToggler.addEventListener("click", () =>
        scheduleShow.classList.toggle("show-schedule"));
    btnClose.addEventListener("click", () =>
        scheduleShow.classList.toggle("close"),
        scheduleToggler.classList.toggle("close"),

    )

    setTimeout(function () {
        scheduleShow.classList.toggle("show-schedule");
    }, 4500)

    async function fetchDataAndPopulate() {
        try {

            const response = await fetch('${ip}:${port}/data/${schedule}');
            const data = await response.json();

            body.innerHTML = ''; // Xóa nội dung cũ

            data.forEach(row => {

                var course_name = document.createElement('div');
                course_name.id = 'course_' + row[0];
                course_name.className = 'course-name';
                course_name.style.alignItems = 'center';
                course_name.style.fontSize = '1rem';
                course_name.style.alignItems = 'center';
                course_name.style.alignContent = 'center';
                course_name.style.justifyContent = 'space-between';
                course_name.style.justifyItems = 'center';
                course_name.style.display = 'flex';
                course_name.style.transition = 'all 0.3s ease';

                body.appendChild(course_name);

                var name = document.createElement('p');
                name.className = 'name';
                name.style.margin = '0';
                course_name.textContent = row[1];
                course_name.appendChild(name);

                var tail = document.createElement('span');
                tail.className = 'tail-expanded'
                tail.innerHTML = '&#10140;';
                tail.style.transition = 'all 0.4s ease';
                tail.style.float = 'right';
                tail.style.marginLeft = '3px';
                course_name.appendChild(tail);

                var sub = document.createElement('div');
                sub.style.display = 'inline-block';
                sub.classList = 'sub-details';
                sub.style.textAlign = 'center';
                sub.id = 'sub_' + row[0];
                body.appendChild(sub)

                var table = document.createElement('table');
                table.style.width = '100%';
                sub.appendChild(table);

                var tr_title = document.createElement('tr');
                table.appendChild(tr_title);

                var tr_1 = document.createElement('td');
                tr_1.style.fontWeight = 'bold';
                tr_1.innerHTML = 'Khai giảng';
                tr_title.appendChild(tr_1);


                var tr_2 = document.createElement('td');
                tr_2.style.fontWeight = 'bold';
                tr_2.innerHTML = 'Buổi học';
                tr_title.appendChild(tr_2);

                var tr_3 = document.createElement('td');
                tr_3.style.fontWeight = 'bold';
                tr_3.innerHTML = 'Giờ học';
                tr_title.appendChild(tr_3);

                var tr_content = document.createElement('tr');
                table.appendChild(tr_content);

                var course_start = document.createElement('td');
                course_start.style.fontSize = '17px';
                course_start.style.color = '#000';
                course_start.style.background = row[8] + '66';
                course_start.style.borderRadius = '8px';
                course_start.innerHTML = row[2];
                tr_content.appendChild(course_start);

                var course_schedule = document.createElement('td');
                course_schedule.style.fontSize = '15px';
                course_schedule.innerHTML = row[5];
                tr_content.appendChild(course_schedule);

                var course_time = document.createElement('td');
                course_time.style.fontSize = '15px';
                course_time.innerHTML = row[4];
                tr_content.appendChild(course_time);

                var hr_table = document.createElement('hr');
                hr_table.style.margin = '10px 80px';
                sub.appendChild(hr_table);

                var course_register = document.createElement('div');

                course_register.style.fontSize = '15px';
                course_register.style.display = 'flex';
                course_register.style.justifyContent = 'center';

                course_register.innerHTML = '&#10137; Thời gian đăng ký: &#xa0;';
                sub.appendChild(course_register);

                var p_time = document.createElement('p');
                p_time.style.fontStyle = 'oblique';
                p_time.style.fontSize = '17px';
                p_time.innerHTML = row[3];
                course_register.appendChild(p_time);

                var btn = document.createElement('div');
                btn.style.justifyContent = 'center';
                btn.style.display = 'flex';
                btn.style.alignItems = 'center';
                sub.appendChild(btn);

                var register_btn = document.createElement('button');
                register_btn.className = 'register_button';
                register_btn.style.height = '30px';
                register_btn.style.background = row[8];
                register_btn.style.border = 'none';
                register_btn.style.width = '140px';
                register_btn.style.textAlign = 'center';
                register_btn.style.transition = 'transform 0.5s';
                register_btn.style.boxShadow = '0 0 128px 0 rgba(0,0,0,0.1), 0 32px 64px -48px rgba(0,0,0,0.5)';
                register_btn.style.borderRadius = '10px';
                btn.appendChild(register_btn);

                var link_register = document.createElement('a');
                link_register.href = row[5];
                link_register.style.color = '#fff';
                link_register.style.textDecoration = 'none';
                link_register.textContent = 'Đăng ký';
                register_btn.append(link_register);

                var hr = document.createElement('hr');
                hr.style.padding = '0 10px 0';
                hr.style.marginLeft = '70px';
                hr.style.marginTop = '8px';
                hr.style.marginBottom = '8px';
                hr.style.marginRight = '70px';
                hr.style.fontWeight = '100';
                body.appendChild(hr);

                header.style.background = row[8];
                button_toggle.style.background = row[8];

                const toggle_dropdown = document.querySelector("#course_" + row[0]);
                const toggle = document.querySelector("#sub_" + row[0]);
                toggle_dropdown.addEventListener("click", () =>{

                    toggle_dropdown.classList.toggle("rotate");
                    toggle.classList.toggle("open");
                }
                );

            });




        } catch (error) {
            console.error('Error fetching data:', error);
        }
    }

    // Lấy dữ liệu khi widget được tải
    fetchDataAndPopulate();
})();
    `;

    res.setHeader('Content-Type', 'application/javascript');
    res.send(jsCode);

});

app.get('/ads-popup', (req, res) => {
    const {
        ads
    } = req.query;
    const ip = process.env.IP_ADDRESS;
    const jsCode = `
 (function () {

    // Create and insert style element
    var styleElement = document.createElement('style');
    styleElement.innerHTML = \`

    .close-ads {
        display: none !important;
    }

    .show-ads .ads {
        opacity: 1 !important;
        pointer-events: auto !important;
    }
    
    @media screen and (max-width: 900px) {
        .ads {
       
       
            width: 65% !important;
            height: auto !important;
            border-radius: 8px !important;
        }

        .ads-body {
            height: auto !important;
            padding: 20px 20px !important;
        }
            
        .imgads {
            height: auto !important;
            width: 100% !important
     
    }

    @media screen and (max-width: 480px) {
        .ads {
            width: 75% !important;
            height: auto !important;
            border-radius: 8px !important;
        }

        .ads-body {
            height: auto !important;
            padding: 20px 20px !important;
        }

        .text-top-ads, .text-bottm-ads {
            font-size: 50% !important;
            
        }
            
        .imgads {
            object-fit: cover !important;
            height: 100% !important;
            width: 100% !important;
        }
     
    }
        \`;
    document.head.appendChild(styleElement);


    var widgetContainer = document.createElement('div');
    widgetContainer.id = 'ads-container';
    widgetContainer.style.top = '0';

    widgetContainer.style.zIndex = '10000';
    widgetContainer.style.left = '0';

    widgetContainer.style.justifyContent = 'center';
    widgetContainer.style.alignItems = 'center';
    widgetContainer.style.display = 'fixed';

    var ads = document.createElement('div');
    ads.className = 'ads';
    ads.style.position = 'fixed';
    ads.style.textAlign = 'center';
    ads.style.overflow = 'hidden';


    ads.style.opacity = '0';
    ads.style.boxShadow = '0 0 128px 0 rgba(0,0,0,0.1), 0 32px 64px -48px rgba(0,0,0,0.5)';
    ads.style.transition = 'all 0.3s ease';
    widgetContainer.appendChild(ads);

    var badge = document.createElement('span');
    badge.id = 'button-close-x';
    badge.className = 'icon_badge fa-solid fa-x';
    badge.style.position = 'absolute';
    badge.style.top = '0px';
    badge.style.paddingTop = '2px';
    badge.style.right = '0px';
    badge.style.zIndex = '100000';
    badge.style.cursor = 'pointer';
    badge.style.width = '30px';
    badge.style.height = '30px';
    badge.style.color = 'rgb(156, 156, 156)';
    badge.style.justifyContent = 'center';
    badge.style.borderRadius = '10px';
    badge.style.alignItems = 'center';
    badge.style.display = 'flex';
    badge.style.fontSize = '15px';
    ads.appendChild(badge)

    document.body.appendChild(widgetContainer);

    const btnCloseX = document.querySelector("#button-close-x");
    const adsShow = document.querySelector("#ads-container");

    btnCloseX.addEventListener("click", () =>
        adsShow.classList.toggle("close-ads"),


    )




    async function fetchDataAndPopulateAds() {
        let timeShow;
        try {
            const response = await fetch('${ip}:${port}/data/ads?idpopupads=${ads}');
            const data = await response.json();

            var textTop = document.createElement('p');
            textTop.className = 'text-top-ads';
            textTop.style.margin = '0';
            textTop.innerHTML = data[3];
            ads.appendChild(textTop);

            if(data[5] != 'Empty') {
                var img = document.createElement('img');
                img.className = 'imgads';
                img.src = '${ip}:${port}/static/img/uploads/' + data[5];

                img.style.height = data[14] + 'px';
                img.style.width = data[15] + 'px';
                img.alt = data[5];
                ads.appendChild(img);
            }
            console.log(data[5]);



            var textBottom = document.createElement('p');

            textBottom.className = 'text-bottom-ads';
            textBottom.innerHTML = data[4];
            textBottom.style.margin = '0';

            ads.appendChild(textBottom);
            var opac;
            switch (data[8]) {
                case ('0'): {
                    opac = '00';
                    break;
                }
                case ('0.1'): {
                    opac = '1A';
                    break;
                }
                case ('0.2'): {
                    opac = '33';
                    break;
                }
                case ('0.3'): {
                    opac = '4D';
                    break;
                }
                case ('0.4'): {
                    opac = '66';
                    break;
                }
                case ('0.5'): {
                    opac = '80';
                    break;
                }
                case ('0.6'): {
                    opac = '99';
                    break;
                }
                case ('0.7'): {
                    opac = 'B7';
                    break;
                }
                case ('0.8'): {
                    opac = 'CC';
                    break;
                }
                case ('0.9'): {
                    opac = 'E6';
                    break;
                }
                case ('1'): {
                    opac = 'FF';
                    break;
                }

            }


            switch (data[6]) {
                case ('Top Left'): {
                    ads.style.top = '0';
                    ads.style.left = '0';
                    ads.style.transform = 'translate(0,0)';
                    break;
                }
                case ('Top Bar'): {
                    ads.style.top = '0';
                    ads.style.left = '50%';
                    ads.style.transform = 'translate(-50%,0)';
                    break;
                }
                case ('Top Right'): {
                    ads.style.top = '0';
                    ads.style.left = '100%';
                    ads.style.transform = 'translate(-100%,0)';
                    break;
                }
                case ('Center'): {
                    ads.style.top = '50%';
                    ads.style.left = '50%';
                    ads.style.transform = 'translate(-50%,-50%)';
                    break;
                }
                case ('Bottom Left'): {
                    ads.style.bottom = '0';
                    ads.style.left = '0';
                    ads.style.transform = 'translate(0,0)';
                    break;
                }
                case ('Bottom Bar'): {
                    ads.style.bottom = '0';
                    ads.style.left = '50%';
                    ads.style.transform = 'translate(-50%,0)';
                    break;
                }
                case ('Bottom Right'): {
                    ads.style.bottom = '0';
                    ads.style.right = '0';
                    ads.style.transform = 'translate(0,0)';
                    break;
                }

            }

            ads.style.background = data[7] + opac;
            ads.style.border = data[9] + 'px solid ' + data[13];

            ads.style.width = data[11] + 'px';
            ads.style.borderRadius = data[10] + 'px';
            timeShow = data[12];

        } catch (error) {
            console.error('Error fetching data:', error);
        }
        const adsPopup = document.querySelector("#ads-container");

        setTimeout(function () {
            adsPopup.classList.toggle("show-ads");
        }, timeShow)
    }


    // Lấy dữ liệu khi widget được tải
    fetchDataAndPopulateAds();
})();
  
`;

    res.setHeader('Content-Type', 'application/javascript');
    res.send(jsCode);

});

route(app);

app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});