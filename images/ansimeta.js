// photo cyber tarmo fabrika

// lazy counters
let scrollDone = false;
function onLazyScroll() {
    if (!scrollDone) {
        scrollDone = true; if (!navigator.onLine) return;

        // google analytics
        setTimeout(function () {
            // 1. Create and inject the gtag.js library
            var s = document.createElement("script");
            s.src = 'https://www.googletagmanager.com/gtag/js?id=' + googleAnalyticsId;
            s.async = true;
            document.body.appendChild(s);
            // 2. Initialize the dataLayer and gtag function
            window.dataLayer = window.dataLayer || [];
            function gtag() { dataLayer.push(arguments); }
            gtag('js', new Date());
            gtag('config', googleAnalyticsId);
        }, 100); // ms после scroll
    }
}
addScrollEvent(onLazyScroll);


const pathName = window.location.pathname; // путь внутри домена например /txt/love-me.html
const fileName = pathName.split("/").pop(); // имя файла например love-me.html
let indexPage = 'index.html';
let comments = 'Комментарии';
let emailPage = 'post/index.html';
let emailTitle = 'автор';
if (pagelang == 'en') {
    indexPage = 'en.html';
    comments = 'Comments';
    emailPage = 'post/email-en.html';
    emailTitle = 'author';
}

const authors = document.getElementsByName('author');
const author = (authors.length == 0) ? '' : authors[0].content;

// определение относительного адреса и пути
const pathlevel = refpath.split("/").filter(Boolean).length; // число слешей
let refurl = window.location.pathname; // /photo/underwater/coral/index.html адрес относительно домена
if (refurl[refurl.length - 1] == '/') refurl = refurl + indexPage; // endsWith() for IE
while (refurl.split("/").filter(Boolean).length > pathlevel + 1) refurl = refurl.substring(1); // /photo/flame/candle.html
refurl = refurl.substring(1); // photo/flame/candle.html

header();
navstring();
footer();
includeMenu();


//-------------------------------------------
// функции
function header() {
    var headers = document.body.getElementsByTagName('header');
    if (headers.length > 0) {
        var h0 = headers[0];
        var html = h0.innerHTML.replace(/\s*/g, ''); // удаление пробелов

        if (html.length == 0) // если header пустой
            h0.outerHTML =
                '<header>' +
                '<p id="navstring"> </p> ' +

                //'<span class="hide-lt480px"><a href="' + refpath + indexPage + '">' +
                //'<img src="' + logo + '" alt="' + alt + '" width="76" height="27"></a></span> ' +
                //'<span class="big"><a href="' + refpath + indexPage + '">' + title + '</a></span>' +

                '<nav><p class="hide-lt480px">' + removeSelfRef(topmenu()) + '</p></nav>' +
                '</header>';
    }
}


function footer() {
    var footers = document.body.getElementsByTagName('footer');
    if (footers.length > 0) {
        var prevnext = '<nav class="foot1 sel"><p id="prev"></p><p id="next"></p></nav>';

        var lastnav = '';
        if (author != '')
            lastnav = '<nav class="foot1" ><a rel="author" title="' +
                emailTitle + '" href="' + refpath + emailPage + '">' + author + '</a></nav>';

        footers[0].outerHTML = '<footer> ' + prevnext + lastnav + ' </footer>';
    }
}

function navstring() {//вывод навигации в виде строки
    const menuLine = document.getElementById('navstring');
    if (!menuLine) return;

    var html = '';
    var pageadr = refurl;
    var pagetitle;
    var p1 = 0;
    do {
        if (pagetitle != 'images' && pagetitle != '600' && pagetitle != '200')
            if (html == '')
                html = '<span class="hide-lt480px">' + document.title + '<spam>' + ' ';
            else
                html = ' <a href="' + refpath + pageadr + '/' + indexPage + '">' + pagetitle + '►</a>' + html;
        p1 = pageadr.lastIndexOf('/');
        pageadr = pageadr.substring(0, p1);
        var p2 = pageadr.lastIndexOf('/');
        pagetitle = pageadr.substring(p2 + 1); // имя директории
    } while (p1 >= 0);

    menuLine.outerHTML = '<a href="' + refpath + indexPage + '">' +
     '<nav><img src="' + logo + '" alt="ref to home page" title="home page"></a> ' + 
     html + '</nav>';
}


// disqus
const chat = document.getElementById('disqus_thread');
let disqusLoaded = false;
if (chat) {
    insertBeforeend(chat, '<div class="center"><button class="big" onclick="loadDisqus();">' +
        comments + '...</button></div>'); // на случай если не работает scroll	
    function onDisqusScroll(e) {
        // scrollingElement.scrollTop не работает в ie8
        var currentScroll = document.documentElement.scrollTop;
        if (!disqusLoaded && (currentScroll > chat.getBoundingClientRect().top - 100)) loadDisqus();
    }
    addScrollEvent(onDisqusScroll);

}
function loadDisqus() {
    disqusLoaded = true;
    window.disqus_config = function () {
        this.page.url = chat.getAttribute('data-url');
        this.page.identifier = chat.getAttribute('data-id');
    };
    var s = document.createElement('script');
    s.setAttribute('data-timestamp', +new Date());
    s.async = true; // чтобы страница не повисла на время загрузки
    s.src = 'https://' + disqusname + '.disqus.com/embed.js';
    (document.head || document.body).appendChild(s);
    insertBeforebegin(chat, '<h2 class="foot1">' + comments + '</h2>');
}


function addScrollEvent(func) {
    if (window.addEventListener) window.addEventListener('scroll', func, false);
    else if (window.attachEvent) window.attachEvent('onscroll', func);
    else window['scroll'] = func;
}


function insertBeforeend(elem, htmlText) { elem.insertAdjacentHTML('beforeend', htmlText); }
function insertBeforebegin(elem, htmlText) { elem.insertAdjacentHTML('beforebegin', htmlText); }


function show() { // отладочная функция, показываем строки в конце страницы
    var str = '<p>debug_output: ' + show.caller.name + '<br>';
    for (var i = 0; i < arguments.length; i++)
        str += '<span class="big"> ' + arguments[i] + '</span><br>';
    var body = document.getElementsByTagName('body')[0];
    if (body) insertBeforeend(body, str);
}


function includeMenu() {
    var m = document.getElementById('menu'); if (!m) return;

    var links = menu.match(new RegExp(/<a.*?a>/g)); // '<a href="omar.html"> Омар Хайям</a>'

    // ищем предыдущую и следующую ссылку
    for (var i = 0; i < links.length; i++)
        if (links[i].indexOf('"' + fileName + '"') > 0) {
            if (i > 0) {
                var prev = document.getElementById('prev');
                if (prev) prev.outerHTML = '<p class="left"> ◄ ' + links[i - 1] + '</p>';
            }
            if (i < links.length - 1) {
                var next = document.getElementById('next');
                if (next) next.outerHTML = '<p class="right">' + links[i + 1] + ' ► </p>';
            }
            break;
        }

    var nav = document.createElement('nav'); nav.className = 'sidemenu';
    nav.id = 'site-menu';
    nav.innerHTML = removeSelfRef(menu);
    m.appendChild(nav);

	// menu-button:
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'menu-toggle';
    toggle.setAttribute('aria-controls', nav.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', pagelang == 'ru' ? 'Открыть меню' : 'Open menu');
    toggle.setAttribute('title', pagelang == 'ru' ? 'Меню' : 'Menu');
    toggle.textContent = '⋮';
    document.body.appendChild(toggle);

    function closeMenu() {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
        var isOpen = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (event) {
        if (!nav.contains(event.target) && !toggle.contains(event.target))
            closeMenu();
    });

    document.addEventListener('keydown', function (event) {
        if (event.key == 'Escape' && nav.classList.contains('is-open')) {
            closeMenu();
            toggle.focus();
        }
    });
}


function removeSelfRef(menuLine) {
    if (pathName == '/' + fileName) // для страницы index.html
        return menuLine;

    // находим строку со ссылкой на себя
    var linkPage = new RegExp('<a href="' + fileName + '">(.*?)</a>');
    var link = menuLine.match(linkPage); // найденный текст
    if (link == null) // для topmenu требуется алгоритм
        return menuLine;

    // убираем ссылку на себя, оставляем текст
    return menuLine.replace(linkPage, '<span class="white">' + '$1' + '</span>');
}