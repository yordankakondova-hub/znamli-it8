
// Наименования на учебните раздели

const razdeli = [
    "Компютърни мрежи и услуги",
    "Компютърни системи",
    "Приложни програми",
    "Изкуствен интелект",
    "Създаване на уеб сайтове",
    "Работа по проект"
];

// Уроци във всеки учебен раздел

const uroci = [
    [
        "Информационни технологии за социално общуване",
        "Среди и средства за споделена съвместна работа",
        "Ефективно търсене на информация"
    ],
    [
        "История на компютърната техника",
        "Съвременните компютърни системи",
        "Съвременни операционни системи",
        "Принципи на действие на съвременните мобилни устройства",
        "Правила за използване и инсталиране на периферни устройства"
    ],
    [
        "Инсталиране и деинсталиране на програми",
        "Използване на помощни системи и самоучители при работа с приложни програми",
        "Архивиране на данни"
    ],
    [
        "Въведение в изкуствения интелект",
        "Машинно обучение и Deepfake",
        "Генеративен изкуствен интелект"
    ],
    [
        "Специализирани софтуерни средства за създаване на уеб сайтове",
        "Проектиране на статичен уеб сайт",
        "Създаване на структура, визуален дизайн и навигационна система на сайт",
        "Създаване и интегриране на компонентите на сайт",
        "Публикуване на уеб сайт"
    ],
    [
        "Основни етапи при разработване и изпълнение на проект",
        "Работа в екип. Документация и защита на проект"
    ]
];

// Показване на уроците от избрания раздел

function otvoriRazdel(nomer) {

    let indeks = nomer - 1;

    let html = "<h2>" + razdeli[indeks] + "</h2>";
    html += "<p>Избери урок, който искаш да преговориш.</p>";
    html += '<div class="uroci">';

    // Обхождане на уроците от раздела

    for (let i = 0; i < uroci[indeks].length; i++) {

        html += '<div class="urok">';
        html += "<h3>" + (i + 1) + ". " + uroci[indeks][i] + "</h3>";
        html += '<button onclick="zarediKarti(' + nomer + ', ' + i + ')">Учебни карти</button>';
        html += "</div>";

    }

    html += "</div>";

    html += '<button onclick="location.reload()">Към началото</button>';

    // Замяна на основното съдържание

    document.querySelector("main").innerHTML = html;
}

// Данните се попълват от файловете urok01.js до urok21.js.
const danniZaUroci = {};
const nachalniNomera = [1, 4, 9, 12, 15, 20];

let karti = [];
let tekushtaKarta = 0;
let oburnata = false;
let broiZnam = 0;
let nepoznati = [];
let zaglavieUrok = "";
let tekushtRazdel = 1;

function zarediKarti(razdel, urok) {
    const nomer = nachalniNomera[razdel - 1] + urok;
    const kartiZaUroka = danniZaUroci[nomer];
    if (!kartiZaUroka || kartiZaUroka.length === 0) {
        alert("За този урок все още няма учебни карти.");
        return;
    }

    karti = kartiZaUroka;
    tekushtRazdel = razdel;
    zaglavieUrok = uroci[razdel - 1][urok];
    tekushtaKarta = 0;
    broiZnam = 0;
    nepoznati = [];
    oburnata = false;

    pokazhiKarta();
    document.querySelector(".karta").focus();
}

function pokazhiKarta() {
    const zabranen = oburnata ? "" : "disabled";
    const napredak = tekushtaKarta / karti.length * 100;
    document.querySelector("main").innerHTML = `
        <h2>${zaglavieUrok}</h2>
        <div class="statistika">Карта ${tekushtaKarta + 1} от ${karti.length} | Знам: ${broiZnam}</div>
        <div class="napredak">
            <div class="lenta" style="width:${napredak}%"></div>
        </div>
        <button class="karta" onclick="oburniKarta()">
            <span class="strana-karta">${oburnata ? "ОТГОВОР" : "ВЪПРОС"}</span>
            <span id="tekstKarta"></span>
            <small>Натисни, за да обърнеш картата</small>
        </button>
        <div class="butoni-karti">
            <button class="ne-znam" ${zabranen} onclick="sledvashtaKarta(false)">Не знам</button>
            <button class="znam" ${zabranen} onclick="sledvashtaKarta(true)">Знам</button>
        </div>
        <button onclick="nazad()">
            ${tekushtRazdel === 0 ? "Към началото" : "Към уроците"}
        </button>
    `;

    const karta = karti[tekushtaKarta];
    document.getElementById("tekstKarta").textContent = oburnata ? karta.otgovor : karta.vapros;
}

function oburniKarta() {
    oburnata = !oburnata;
    pokazhiKarta();
    document.querySelector(".karta").focus();
}

function sledvashtaKarta(znam) {
    if (!oburnata) {
        return;
    }

    if (znam) {
        broiZnam++;
    } else {
        nepoznati.push(karti[tekushtaKarta]);
    }

    tekushtaKarta++;
    oburnata = false;

    if (tekushtaKarta < karti.length) {
        pokazhiKarta();
        document.querySelector(".karta").focus();
    } else {
        pokazhiRezultat();
    }
}

function pokazhiRezultat() {
    const procent = Math.round(broiZnam / karti.length * 100);
    document.querySelector("main").innerHTML = `
        <h2>Преговорът приключи!</h2>
        <div class="rezultat">
            <h1>${procent}%</h1>
            <p>Общо карти: ${karti.length}</p>
            <p>Знам: ${broiZnam}</p>
            <p>Не знам: ${nepoznati.length}</p>
        </div>
        <button onclick="nazad()">
            ${tekushtRazdel === 0 ? "Към началото" : "Към уроците"}
        </button>
    `;
    document.querySelector(".rezultat + button").focus();
}

// Стартиране на общ преговор

function obshtPregovor() {
    let vsichkiKarti = [];

    // Събиране на картите от всички уроци
    for (let i = 1; i <= 21; i++) {
        if (danniZaUroci[i]) {
            vsichkiKarti = vsichkiKarti.concat(danniZaUroci[i]);
        }
    }

    if (vsichkiKarti.length === 0) {
        alert("Няма налични учебни карти.");
        return;
    }

    // Разбъркване на картите
    for (let i = vsichkiKarti.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let vremenna = vsichkiKarti[i];
        vsichkiKarti[i] = vsichkiKarti[j];
        vsichkiKarti[j] = vremenna;
    }

    // Избиране на първите 30 карти и нулиране на резултата
    karti = vsichkiKarti.slice(0, 30);
    zaglavieUrok = "Общ преговор";
    tekushtRazdel = 0;
    tekushtaKarta = 0;
    broiZnam = 0;
    nepoznati = [];
    oburnata = false;

    pokazhiKarta();
    document.querySelector(".karta").focus();
}

// Връщане към уроците или началната страница

function nazad() {
    if (tekushtRazdel === 0) {
        location.reload();
    } else {
        otvoriRazdel(tekushtRazdel);
    }
}

// Показване на помощ за използване на самоучителя

function pokazhiPomosh() {
    document.querySelector("main").innerHTML = `
        <h2>Как да използваш „Знам ли?“</h2>

        <div class="pomosh">
            <h3>1. Избор на учебен раздел</h3>
            <p>От началната страница избери един от шестте
            учебни раздела по информационни технологии.</p>

            <h3>2. Избор на урок</h3>
            <p>Избери урока, който искаш да преговориш.
            Всеки урок съдържа 15 учебни карти.</p>

            <h3>3. Работа с учебните карти</h3>
            <p>Прочети въпроса и се опитай да отговориш
            самостоятелно. Натисни върху картата,
            за да видиш верния отговор.</p>

            <h3>4. Самооценяване</h3>
            <p>Ако знаеш отговора, натисни бутона
            <strong>„Знам“</strong>. Ако не го знаеш,
            натисни <strong>„Не знам“</strong>.</p>

            <h3>5. Резултати</h3>
            <p>След приключване на преговора ще видиш
            броя на познатите и непознатите карти,
            както и процента на познатите отговори.</p>

            <h3>6. Общ преговор</h3>
            <p>От началната страница можеш да стартираш
            общ преговор, който включва 30 случайно
            избрани карти от всички учебни раздели.</p>

            <div class="savet">
                <strong>Полезен съвет:</strong>
                Бъди честен при самооценяването.
                Целта не е да получиш висок резултат,
                а да затвърдиш знанията си!
            </div>
        </div>

        <button onclick="location.reload()">Към началото</button>
    `;
}

// Показване на информация за проекта

function pokazhiProekt() {
    document.querySelector("main").innerHTML = `
        <div class="za-proekta">
            <div class="proekt-zaglavie">
                <h1>Знам ли?</h1>
                <h2>Интерактивен самоучител по информационни технологии за 8. клас</h2>
                <p>Версия 1.0 | 2026/2027 г.</p>
            </div>

            <h3>За проекта</h3>
            <p>„Знам ли?“ е интерактивно уеб приложение, предназначено за самостоятелна
            подготовка, преговор и затвърждаване на знанията по информационни технологии
            за 8. клас чрез учебни карти.</p>

            <div class="proekt-statistika">
                <div class="proekt-chislo">
                    <strong>6</strong>
                    <span>Учебни раздела</span>
                </div>
                <div class="proekt-chislo">
                    <strong>21</strong>
                    <span>Урока</span>
                </div>
                <div class="proekt-chislo">
                    <strong>315</strong>
                    <span>Учебни карти</span>
                </div>
            </div>

            <h3>Цел на проекта</h3>
            <p>Да подпомага учениците при усвояването на учебния материал чрез активно
            припомняне, самостоятелно учене и самооценяване.</p>

            <h3>Основни възможности</h3>
            <ul>
                <li>Преговор на отделни уроци.</li>
                <li>Интерактивни двустранни учебни карти.</li>
                <li>Самооценяване на знанията.</li>
                <li>Проследяване на напредъка при преговор.</li>
                <li>Общ преговор със случайно избрани карти.</li>
                <li>Визуализиране на резултатите.</li>
                <li>Работа на различни устройства.</li>
                <li>Възможност за работа без интернет.</li>
            </ul>

            <h3>Използвани технологии</h3>
            <div class="tehnologii">
                <div class="tehnologia html-tehnologia">
                    <strong>HTML5</strong>
                    <span>Структура</span>
                </div>
                <div class="tehnologia css-tehnologia">
                    <strong>CSS3</strong>
                    <span>Визуален дизайн</span>
                </div>
                <div class="tehnologia js-tehnologia">
                    <strong>JavaScript</strong>
                    <span>Функционалност</span>
                </div>
            </div>
            <p><strong>Среда за разработка:</strong> Notepad++</p>

            <h3>Проектен екип</h3>
            <div class="proekt-ekip">
                <p><strong>Участници:</strong></p>
                <p>Димитър Анастасов Ставракев</p>
                <p>Стоян Георгиев Тонов</p>
                <p>Ученици от 8в клас в ЕГ „Иван Вазов“ – гр. Смолян</p>
                <p><strong>Ръководител:</strong> Йорданка Кондова</p>
                <p>старши учител по ИТ на АЕ</p>
                <p>Езикова гимназия „Иван Вазов“ – гр. Смолян</p>
            </div>

            <h3>Национална олимпиада по информационни технологии</h3>
            <p><strong>Направление:</strong> Софтуерни приложения</p>
            <p><strong>Възрастова група:</strong> VIII–X клас</p>
            <p><strong>Учебна година:</strong> 2026/2027</p>

            <h3>Източници и лиценз</h3>

            <p><strong>Източник на учебното съдържание:</strong>
            Учебник по информационни технологии за 8. клас
            на издателство „Домино“, безплатно достъпен онлайн.</p>

            <p>
                <a href="https://ebook.domino.bg/"
                   target="_blank" rel="noopener noreferrer">
                    Електронни учебници на издателство „Домино“
                </a>
            </p>

            <p>Учебният материал е адаптиран и структуриран
            под формата на 315 интерактивни учебни карти
            за самостоятелна подготовка, преговор и самооценяване.</p>

            <p>Авторските права върху оригиналните учебни
            материали принадлежат на съответните правоносители.</p>

            <p><strong>Използване на изкуствен интелект:</strong>
            При разработването на проекта е използван
            генеративен изкуствен интелект – ChatGPT.</p>

            <p><strong>Лиценз:</strong>
            Програмният код на проекта се разпространява
            под лиценз GNU General Public License v3.0 (GPL-3.0).</p>

            <p>Лицензът не обхваща защитените с авторско право
            материали на трети страни.</p>

            <p>
                <a href="https://github.com/yordankakondova-hub/znamli-it8/blob/main/LICENSE"
                   target="_blank" rel="noopener noreferrer">
                    Пълен текст на лиценза
                </a>
            </p>
        </div>

        <button onclick="location.reload()">Към началото</button>
    `;
}
