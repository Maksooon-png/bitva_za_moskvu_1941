document.addEventListener('DOMContentLoaded', () => {
    // Мобильное меню
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }
    // === ВЕРСИЯ ДЛЯ СЛАБОВИДЯЩИХ (ПАНЕЛЬ ГОСТ) ===
    const headerEl = document.querySelector('.site-header');
    const headerInnerEl = document.querySelector('.header-inner');

    if (headerEl && headerInnerEl) {
        // 1. Создаём верхнюю чёрную панель
        const toolbar = document.createElement('div');
        toolbar.className = 'a11y-toolbar';
        toolbar.innerHTML =
            '<div class="container a11y-toolbar-inner">' +
                '<div class="a11y-group">' +
                    '<span class="a11y-label">Размер шрифта:</span>' +
                    '<button type="button" class="a11y-btn" data-font="sm">A</button>' +
                    '<button type="button" class="a11y-btn" data-font="md">A+</button>' +
                    '<button type="button" class="a11y-btn" data-font="lg">A++</button>' +
                '</div>' +
                '<div class="a11y-group">' +
                    '<span class="a11y-label">Цветовая схема:</span>' +
                    '<button type="button" class="a11y-btn a11y-btn-scheme-bw" data-scheme="bw">Ч/Б</button>' +
                    '<button type="button" class="a11y-btn a11y-btn-scheme-wb" data-scheme="wb">Б/Ч</button>' +
                    '<button type="button" class="a11y-btn a11y-btn-scheme-blue" data-scheme="blue">Синяя</button>' +
                '</div>' +
                '<div class="a11y-group">' +
                    '<span class="a11y-label">Изображения:</span>' +
                    '<button type="button" class="a11y-btn" id="a11y-img-btn">Скрыть фото</button>' +
                '</div>' +
                '<button type="button" class="a11y-btn" id="a11y-exit-btn">Обычная версия сайта</button>' +
            '</div>';

        document.body.insertBefore(toolbar, headerEl);

        // 2. Добавляем кнопку входа в правую часть шапки
        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'a11y-open-btn';
        openBtn.textContent = 'Для слабовидящих';

        const menuToggleBtn = document.getElementById('menu-toggle');
        if (menuToggleBtn) {
            headerInnerEl.insertBefore(openBtn, menuToggleBtn);
        } else {
            headerInnerEl.appendChild(openBtn);
        }

        // 3. Функция применения сохранённых настроек
        function applyA11ySettings() {
            const isActive = localStorage.getItem('a11y_active') === '1';
            const font = localStorage.getItem('a11y_font') || 'md';
            const scheme = localStorage.getItem('a11y_scheme') || 'bw';
            const hideImg = localStorage.getItem('a11y_img') === '1';

            document.body.classList.remove(
                'a11y-active', 'a11y-font-sm', 'a11y-font-md', 'a11y-font-lg',
                'a11y-scheme-bw', 'a11y-scheme-wb', 'a11y-scheme-blue', 'a11y-hide-images'
            );

            if (isActive) {
                document.body.classList.add('a11y-active', 'a11y-font-' + font, 'a11y-scheme-' + scheme);
                if (hideImg) document.body.classList.add('a11y-hide-images');
            }

            toolbar.querySelectorAll('[data-font]').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-font') === font);
            });
            toolbar.querySelectorAll('[data-scheme]').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-scheme') === scheme);
            });
            const imgBtn = document.getElementById('a11y-img-btn');
            if (imgBtn) {
                imgBtn.textContent = hideImg ? 'Показать фото' : 'Скрыть фото';
                imgBtn.classList.toggle('active', hideImg);
            }
        }

        openBtn.addEventListener('click', () => {
            localStorage.setItem('a11y_active', '1');
            applyA11ySettings();
        });

        document.getElementById('a11y-exit-btn').addEventListener('click', () => {
            localStorage.setItem('a11y_active', '0');
            applyA11ySettings();
        });

        toolbar.querySelectorAll('[data-font]').forEach(btn => {
            btn.addEventListener('click', () => {
                localStorage.setItem('a11y_font', btn.getAttribute('data-font'));
                applyA11ySettings();
            });
        });

        toolbar.querySelectorAll('[data-scheme]').forEach(btn => {
            btn.addEventListener('click', () => {
                localStorage.setItem('a11y_scheme', btn.getAttribute('data-scheme'));
                applyA11ySettings();
            });
        });

        document.getElementById('a11y-img-btn').addEventListener('click', () => {
            const cur = localStorage.getItem('a11y_img') === '1';
            localStorage.setItem('a11y_img', cur ? '0' : '1');
            applyA11ySettings();
        });

        applyA11ySettings();
    }

    // Интерактивная хронологическая лента на главной странице
    const timelineEvents = [
        {
            date: '2–4 июля 1941',
            short: 'Начало записи в ополчение',
            title: 'Постановление ГКО о добровольной мобилизации в народное ополчение',
            text: 'За первые три дня от жителей Москвы поступило свыше 300 тысяч заявлений о вступлении в ряды ополчения. Было сформировано 12 дивизий первой волны по районному принципу.',
            source: 'Источник: Постановление ГКО СССР № 10сс от 4 июля 1941 г.',
            image: 'assets/img/timeline_1.png',
            caption: 'Запись добровольцев в народное ополчение и РККА на московском предприятии, июль 1941 г.'
        },
        {
            date: '16 июля 1941',
            short: 'Можайская линия обороны',
            title: 'Начало строительства Можайского оборонительного рубежа',
            text: 'На возведение трёх полос обороны в 50–130 км западнее столицы западнее столицы вышли десятки тысяч москвичей — преимущественно женщины, студенты и старшеклассники. Были вырыты сотни километров противотанковых рвов.',
            source: 'Источник: Решение ГКО № 172сс от 16 июля 1941 г.',
            image: 'assets/img/timeline_2.png',
            caption: 'Жители Москвы и области строят противотанковый ров на подступах к столице, осень 1941 г.'
        },
        {
            date: '12–20 октября 1941',
            short: 'Осадное положение в Москве',
            title: 'Введение осадного положения и создание Московской зоны обороны',
            text: 'После прорыва врага под Вязьмой непосредственная оборона столицы возложена на войска Западного фронта (командующий — Г.К. Жуков) и Московскую зону обороны. В городе возводятся баррикады и огневые точки.',
            source: 'Источник: Постановление ГКО № 813 от 19 октября 1941 г.',
            image: 'assets/img/timeline_3.png',
            caption: 'Противотанковые «ежи» и баррикады на улице Горького (Тверской) в Москве, октябрь 1941 г.'
        },
        {
            date: 'Ноябрь 1941',
            short: 'Бои на ближних подступах',
            title: 'Оборонительные сражения под Волоколамском, Клином, Наро-Фоминском и Тулой',
            text: 'Обескровленные в упорных боях ударные группировки вермахта остановлены в 25–40 км от Кремля. В тылу врага активно действуют 41 партизанский отряд и диверсионные группы.',
            source: 'Источник: Оперативные сводки Генерального штаба Красной армии, ноябрь 1941 г.',
            image: 'assets/img/timeline_4.png',
            caption: 'Расчёт противотанкового орудия на заснеженной огневой позиции под Москвой, ноябрь 1941 г.'
        },
        {
            date: '5–6 декабря 1941',
            short: 'Переход в контрнаступление',
            title: 'Начало контрнаступления советских войск под Москвой',
            text: 'Свежие резервные армии и сибирские дивизии перешли в наступление на широком фронте от Калинина до Ельца. Угроза захвата столицы была окончательно ликвидирована, враг отброшен на 100–250 км.',
            source: 'Источник: Из сводок Совинформбюро и материалов ЦАМО РФ',
            image: 'assets/img/timeline_5.png',
            caption: 'Огонь советской артиллерии в начале контрнаступления под Москвой, декабрь 1941 г.'
        }
    ];

    const stripEl = document.getElementById('home-timeline');
    const detailEl = document.getElementById('timeline-detail');

    if (stripEl && detailEl) {
        function renderDetail(index) {
            const item = timelineEvents[index];
            detailEl.innerHTML = `
                <div class="line-content-grid">
                    <div>
                        <h4>${item.date} — ${item.title}</h4>
                        <p>${item.text}</p>
                        <div class="timeline-source">${item.source}</div>
                    </div>
                    <div class="line-map-col">
                        <img src="${item.image}" alt="${item.short}" class="line-scheme-img">
                        <div class="line-scheme-caption">${item.caption}</div>
                    </div>
                </div>
            `;
        }

        timelineEvents.forEach((ev, idx) => {
            const btn = document.createElement('button');
            btn.className = 'time-btn' + (idx === 0 ? ' active' : '');
            btn.innerHTML = `
                <span class="time-date">${ev.date}</span>
                <span class="time-short">${ev.short}</span>
            `;
            btn.addEventListener('click', () => {
                document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderDetail(idx);
            });
            stripEl.appendChild(btn);
        });

        renderDetail(0);
    }
    // Справочник 10 ключевых дивизий Московского народного ополчения
    const divisionsData = [
        { wave: 'Первая волна (июль 1941)', shortWave: 'ИЮЛЬ 1941', name: '1-я ДНО Ленинского района', base: 'Завод «Красный пролетарий», Институт нефти, Академия наук СССР', army: '60-я стрелковая дивизия', battles: 'Оборона на р. Десне, бои под Спас-Деменском и Вязьмой, защита Серпухова' },
        { wave: 'Первая волна (июль 1941)', shortWave: 'ИЮЛЬ 1941', name: '4-я ДНО Куйбышевского района', base: 'Рабочие и служащие предприятий и наркоматов центра и востока Москвы', army: '110-я, затем 84-я гвардейская стрелковая дивизия', battles: 'Оборонительные бои под Наро-Фоминском, освобождение Боровска и Вереи' },
        { wave: 'Первая волна (июль 1941)', shortWave: 'ИЮЛЬ 1941', name: '5-я ДНО Фрунзенского района', base: 'Завод «Каучук», 1-й и 2-й Московские медицинские институты', army: '113-я стрелковая дивизия', battles: 'Бои под Спас-Деменском, упорная оборона на р. Наре и под Боровском' },
        { wave: 'Первая волна (июль 1941)', shortWave: 'ИЮЛЬ 1941', name: '7-я ДНО Бауманского района', base: 'МВТУ им. Баумана, ЦАГИ, завод «Манометр»', army: '29-я стрелковая дивизия', battles: 'Ожесточённые сдерживающие бои на Вяземском рубеже в октябре 1941 г.' },
        { wave: 'Первая волна (июль 1941)', shortWave: 'ИЮЛЬ 1941', name: '8-я ДНО Краснопресненского района', base: 'Трёхгорная мануфактура, МГУ им. Ломоносова, Московская консерватория', army: '8-я стрелковая дивизия', battles: 'Оборона на р. Десне и бои под Ельней и Вязьмой' },
        { wave: 'Первая волна (июль 1941)', shortWave: 'ИЮЛЬ 1941', name: '18-я ДНО Ленинградского района', base: 'Авиационные заводы, МАИ, Тимирязевская сельскохозяйственная академия', army: '18-я, затем 11-я гвардейская стрелковая дивизия', battles: 'Оборона Волоколамского шоссе, бои за Истру и Скирманово' },
        { wave: 'Вторая волна (октябрь 1941)', shortWave: 'ОКТЯБРЬ 1941', name: '2-я Московская сд (рабочая)', base: 'Сформирована в октябре 1941 г. из рабочих истребительных батальонов Москвы', army: '129-я стрелковая дивизия', battles: 'Оборона ближних подступов к Москве (Химки, Красная Поляна)' },
        { wave: 'Вторая волна (октябрь 1941)', shortWave: 'ОКТЯБРЬ 1941', name: '3-я Московская коммунистическая сд', base: 'Сформирована 17–24 октября 1941 г. из добровольцев, студентов и рабочих', army: '130-я, затем 53-я гвардейская стрелковая дивизия', battles: 'Укреплённый рубеж Химки — Сходня — Ростокино.' },
        { wave: 'Вторая волна (октябрь 1941)', shortWave: 'ОКТЯБРЬ 1941', name: '4-я Московская сд (рабочая)', base: 'Сформирована в октябре 1941 г. из рабочих отрядов районов столицы', army: '155-я стрелковая дивизия', battles: 'Оборонительные бои на Ленинградском и Волоколамском направлениях' },
        { wave: 'Вторая волна (октябрь 1941)', shortWave: 'ОКТЯБРЬ 1941', name: '5-я Московская сд (рабочая)', base: 'Сформирована в октябре 1941 г. из батальонов Фрунзенского и соседних районов', army: '158-я стрелковая дивизия', battles: 'Оборона юго-западных подступов к столице (Тёплый Стан — Кунцево)' }
    ];

    const divBtnsPanel = document.getElementById('division-buttons');
    const divDossierCard = document.getElementById('division-dossier');

    if (divBtnsPanel && divDossierCard) {
        function renderDossier(idx) {
            const item = divisionsData[idx];
            divDossierCard.innerHTML = `
                <div class="dossier-wave-badge">${item.wave}</div>
                <h3>${item.name}</h3>
                <div class="dossier-row">
                    <span class="dossier-label">База формирования:</span>
                    <span class="dossier-value">${item.base}</span>
                </div>
                <div class="dossier-row">
                    <span class="dossier-label">Кадровое наименование в Красной армии:</span>
                    <span class="dossier-value">${item.army}</span>
                </div>
                <div class="dossier-row">
                    <span class="dossier-label">Основные рубежи боёв:</span>
                    <span class="dossier-value">${item.battles}</span>
                </div>
            `;
        }

        divisionsData.forEach((divItem, index) => {
            const btn = document.createElement('button');
            btn.className = 'div-select-btn' + (index === 0 ? ' active' : '');
            btn.innerHTML = `
                <span>${divItem.name}</span>
                <span class="div-wave-tag">${divItem.shortWave}</span>
            `;
            btn.addEventListener('click', () => {
                document.querySelectorAll('.div-select-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderDossier(index);
            });
            divBtnsPanel.appendChild(btn);
        });

        renderDossier(0);
    }

    // Логика для Варианта 2 (Аккордеон)
    const accContainer = document.getElementById('divisions-accordion');
    if (accContainer) {
        divisionsData.forEach((divItem, index) => {
            const itemEl = document.createElement('div');
            itemEl.className = 'acc-item' + (index === 0 ? ' open' : '');
            itemEl.innerHTML = `
                <button class="acc-header">
                    <span>${divItem.name} <em style="font-weight:400; opacity:0.75;">(${divItem.shortWave})</em></span>
                    <span class="acc-icon">${index === 0 ? '−' : '+'}</span>
                </button>
                <div class="acc-body">
                    <p><strong>База формирования:</strong> ${divItem.base}</p>
                    <p><strong>Кадровый номер:</strong> ${divItem.army}</p>
                    <p><strong>Основные рубежи боёв:</strong> ${divItem.battles}</p>
                </div>
            `;
            const headerBtn = itemEl.querySelector('.acc-header');
            headerBtn.addEventListener('click', () => {
                const isOpen = itemEl.classList.contains('open');
                document.querySelectorAll('.acc-item').forEach(el => {
                    el.classList.remove('open');
                    el.querySelector('.acc-icon').textContent = '+';
                });
                if (!isOpen) {
                    itemEl.classList.add('open');
                    headerBtn.querySelector('.acc-icon').textContent = '−';
                }
            });
            accContainer.appendChild(itemEl);
        });
    }
           // Интерактивный переключатель трёх рубежей обороны (для rubezhi.html)
    const defenseLinesData = [
        {
            distance: 'Дистанция: 200–250 км от Москвы',
            dates: 'Строительство: июль — сентябрь 1941 г.',
            title: 'Ржевско-Вяземский оборонительный рубеж',
            image: 'assets/img/rgev.png',
            caption: 'Схема Ржевско-Вяземского оборонительного рубежа.',
            desc1: 'Первый стратегический эшелон защиты столицы на дальних подступах. Проходил по линии Осташков — Селижарово — Ржев — Вязьма — Спас-Деменск — Киров. На его строительстве трудились сотни тысяч москвичей и жителей Смоленской и Калининской областей.',
            desc2: 'В начале октября 1941 года именно на этом рубеже приняли удар танковых клиньев вермахта армии Западного и Резервного фронтов и дивизии Московского народного ополчения первой волны. Упорное сопротивление здесь выиграло две решающие недели для укрепления Можайской линии.'
        },
        {
            distance: 'Дистанция: 100–130 км от Москвы',
            dates: 'Строительство: июль — октябрь 1941 г.',
            title: 'Можайская линия обороны',
            image: 'assets/img/mogaisk.png',
            caption: 'Схема Можайской линии обороны на подступах к Москве (длина около 250 км).',
            desc1: 'Главный оборонительный рубеж на ближних и средних подступах к Москве, состоявший из четырёх укреплённых районов: Волоколамского, Можайского, Малоярославецкого и Калужского. Общая протяжённость линии превышала 220 километров.',
            desc2: 'В октябре 1941 года на Можайском рубеже насмерть встали подольские курсанты под Ильинским, 316-я дивизия генерала Панфилова под Волоколамском и 32-я дивизия полковника Полосухина на Бородинском поле, сорвав план стремительного прорыва к столице.'
        },
        {
            distance: 'Дистанция: от окраин Москвы до 30–40 км',
            dates: 'Строительство: октябрь — ноябрь 1941 г.',
            title: 'Московская зона обороны (МЗО)',
            image: 'assets/img/MZO.png',
            caption: 'Подлинная схема решения Военного совета Московской зоны обороны по директиве Ставки от 2 декабря 1941 г.',
            desc1: 'Непосредственный пояс обороны вокруг самой столицы, созданный по постановлению ГКО от 12 октября 1941 года. Включал внешний оборонительный обвод (Клязьминское водохранилище — Химки — Сходня — Красная Пахра), городской рубеж по окружной железной дороге и внутренние баррикады на улицах Москвы.',
            desc2: 'На возведение укреплений МЗО ежедневно выходили до 250 тысяч жителей города — преимущественно женщины и подростки. Все основные магистрали (Ленинградское, Волоколамское, Можайское, Калужское шоссе) были перекрыты противотанковыми ежами, надолбами и огневыми точками.'
        }
    ];

    const lineTabs = document.querySelectorAll('.line-tab-btn');
    const lineDetailEl = document.getElementById('defense-line-detail');

    if (lineTabs.length > 0 && lineDetailEl) {
               function renderLine(index) {
            const line = defenseLinesData[index];
            lineDetailEl.innerHTML = `
                <div class="line-content-grid">
                    <div class="line-text-col">
                        <div class="line-meta-row">
                            <span>${line.distance}</span>
                            <span>${line.dates}</span>
                        </div>
                        <h3>${line.title}</h3>
                        <p>${line.desc1}</p>
                        <p>${line.desc2}</p>
                    </div>
                    <div class="line-map-col">
                        <img src="${line.image}" alt="${line.title}" class="line-scheme-img">
                        <div class="line-scheme-caption">${line.caption}</div>
                    </div>
                </div>
            `;
        }


        lineTabs.forEach(btn => {
            btn.addEventListener('click', () => {
                lineTabs.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderLine(Number(btn.getAttribute('data-line')));
            });
        });

        renderLine(0);
    }
        // Интерактивный переключатель направлений работы партизан (partizany.html)
    const partisanTabsData = [
        {
            tag: 'Разведывательная сеть Западного фронта',
            title: 'Непрерывная разведка перемещений и штабов вермахта',
            desc1: 'Партизанские связные и разведгруппы регулярно переходили линию фронта и передавали по рации в штаб Западного фронта точные координаты вражеских аэродромов, танковых колонн, складов боеприпасов и штабов дивизий.',
            desc2: 'Именно благодаря разведданным подмосковных партизан советская авиация и артиллерия наносили точечные удары по скоплениям немецких войск перед контрнаступлением 5 декабря 1941 года.'
        },
        {
            tag: 'Рельсовая и дорожная война в Подмосковье',
            title: 'Удары по дорогам подвоза, мостам и линиям связи',
            desc1: 'В условиях суровой зимы немецкая армия критически зависела от подвоза топлива, зимнего обмундирования и снарядов по шоссейным и железным дорогам. Партизаны минировали трассы, взрывали мосты, пускали под откос воинские эшелоны и уничтожали автоколонны.',
            desc2: 'Нарушение телеграфно-телефонной связи вынуждало немецкие штабы переходить на радиопереговоры, которые перехватывались и расшифровывались советской радиоразведкой.'
        },
        {
            tag: 'Взаимодействие с Красной армией и защита населения',
            title: 'Проводка частей в тыл врага и спасение мирных жителей',
            desc1: 'С началом контрнаступления в декабре 1941 года партизаны выступали проводниками для советских лыжных батальонов и кавалерийских корпусов генералов Л.М. Доватора и П.А. Белова, выводя их по лесным тропам во фланги и тыл обороняющегося противника.',
            desc2: 'Также отряды спасали от угона в Германию мирных жителей, выводили из окружения раненых красноармейцев и не давали карателям сжигать подмосковные деревни при отступлении.'
        }
    ];

    const pTabs = document.querySelectorAll('.partisan-tab-btn');
    const pDetailEl = document.getElementById('partisan-detail');

    if (pTabs.length > 0 && pDetailEl) {
        function renderPartisanTab(index) {
            const item = partisanTabsData[index];
            pDetailEl.innerHTML = `
                <div class="line-meta-row">
                    <span>${item.tag}</span>
                </div>
                <h3>${item.title}</h3>
                <p>${item.desc1}</p>
                <p>${item.desc2}</p>
            `;
        }

        pTabs.forEach(btn => {
            btn.addEventListener('click', () => {
                pTabs.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderPartisanTab(Number(btn.getAttribute('data-ptab')));
            });
        });

        renderPartisanTab(0);
    }
        // === ПАРТИЗАНЫ: Формат 1 (Схема тыла) ===
    const opsData = [
        {
            stamp: 'ДОНЕСЕНИЕ № 14 // ДОРОЖНАЯ ВОЙНА',
            title: 'Уничтожение переправ и минирование шоссе',
            text1: 'Немецкие танковые части в Подмосковье были ' +
                   'привязаны к основным шоссе. Подрыв мостов ' +
                   'через Истру, Рузу и Нару останавливал ' +
                   'колонны снабжения на несколько суток.',
            text2: 'За осень и зиму 1941–1942 гг. партизаны ' +
                   'взорвали 35 мостов и уничтожили сотни ' +
                   'вражеских автомашин.'
        },
        {
            stamp: 'ДОНЕСЕНИЕ № 27 // РЕЛЬСОВАЯ ВОЙНА',
            title: 'Крушения эшелонов на железных дорогах',
            text1: 'Диверсионные группы минировали ветки ' +
                   'Вязьма — Можайск и Ржев — Волоколамск, ' +
                   'выводя из строя паровозы и платформы ' +
                   'с вражеской бронетехникой.',
            text2: 'Для охраны путей командованию вермахта ' +
                   'приходилось снимать с передовой целые ' +
                   'батальоны и бронепоезда.'
        },
        {
            stamp: 'ДОНЕСЕНИЕ № 39 // РАЗГРОМ ШТАБОВ И СВЯЗИ',
            title: 'Налёты на штабы и перерезание связи',
            text1: 'Партизаны вырезали сотни метров кабеля, ' +
                   'лишая дивизии вермахта проводной связи ' +
                   'и вынуждая их выходить в открытый радиоэфир.',
            text2: 'В ноябре 1941 г. отряд В.А. Карасёва и ' +
                   'М.А. Гурьянова разгромил штаб 12-го корпуса ' +
                   'вермахта в селе Угодский Завод.'
        },
        {
            stamp: 'ДОНЕСЕНИЕ № 42 // РАЗВЕДКА И ПРОВОДКА',
            title: 'Разведданные и вывод частей в тыл врага',
            text1: 'Связные переходили линию фронта и ' +
                   'передавали штабу Западного фронта точные ' +
                   'координаты складов и аэродромов врага.',
            text2: 'В декабре 1941 г. партизаны провели ' +
                   'кавалеристов генералов Доватора и Белова ' +
                   'во фланги отступающего противника.'
        }
    ];

    const opsTargets = document.querySelectorAll('.ops-target');
    const opsDetailEl = document.getElementById('ops-report-detail');

    if (opsTargets.length > 0 && opsDetailEl) {
        function renderOp(index) {
            const op = opsData[index];
            opsDetailEl.innerHTML =
                '<div class="report-stamp">' + op.stamp + '</div>' +
                '<h3>' + op.title + '</h3>' +
                '<p>' + op.text1 + '</p>' +
                '<p>' + op.text2 + '</p>';
        }

        opsTargets.forEach(target => {
            target.addEventListener('click', () => {
                opsTargets.forEach(t => t.classList.remove('active'));
                target.classList.add('active');
                renderOp(Number(target.getAttribute('data-op')));
            });
        });

        renderOp(0);
    }
    // === ПАРТИЗАНЫ: Формат 2 (Тактика) ===
    const tacticalScenarios = [
        {
            code: 'ВВОДНАЯ № 1 // ВОЛОКОЛАМСК, НОЯБРЬ 1941',
            question: 'По шоссе движется колонна из 15 немецких ' +
                      'бензовозов под охраной. В вашем отряде ' +
                      '35 бойцов. Ваши действия?',
            options: [
                {
                    label: 'А. Принять открытый бой на шоссе',
                    outcomeTitle: 'Высокий риск потерь',
                    outcomeText: 'В лобовом бою против ' +
                        'бронетранспортёров малочисленный отряд ' +
                        'понесёт тяжёлые потери.'
                },
                {
                    label: 'Б. Взорвать мост и ударить из засады',
                    outcomeTitle: 'Верная тактика отряда И. Кузина',
                    outcomeText: 'Подрыв моста останавливал ' +
                        'колонну, а внезапный удар из леса ' +
                        'уничтожал машины за считанные минуты.'
                }
            ]
        },
        {
            code: 'ВВОДНАЯ № 2 // РУЗСКИЙ РАЙОН, НОЯБРЬ 1941',
            question: 'В морозы немцы занимают избы в деревнях ' +
                      'для отдыха и штабов. Как сорвать ' +
                      'управление противника?',
            options: [
                {
                    label: 'А. Ночью уничтожить узлы связи и штабы',
                    outcomeTitle: 'Тактика части № 9903',
                    outcomeText: 'Бойцы части № 9903 (Зоя ' +
                        'Космодемьянская, Вера Волошина) ' +
                        'перерезали связь и лишали врага баз.'
                },
                {
                    label: 'Б. Переждать морозы в глубине леса',
                    outcomeTitle: 'Потеря времени',
                    outcomeText: 'Промедление позволило бы ' +
                        'врагу спокойно подтянуть резервы.'
                }
            ]
        },
        {
            code: 'ВВОДНАЯ № 3 // ДЕКАБРЬ 1941, НАСТУПЛЕНИЕ',
            question: 'Кавалерии и лыжникам нужно выйти в тыл ' +
                      'немецкого гарнизона в обход заминированных ' +
                      'шоссейных дорог.',
            options: [
                {
                    label: 'А. Провести войска лесными просеками',
                    outcomeTitle: 'Реальная операция декабря 1941',
                    outcomeText: 'Партизаны провели кавалеристов ' +
                        'Доватора лесными тропами в тыл врага.'
                },
                {
                    label: 'Б. Наступить прямо по главной трассе',
                    outcomeTitle: 'Угроза минных полей',
                    outcomeText: 'Дороги при отступлении плотно ' +
                        'минировались сапёрами вермахта.'
                }
            ]
        }
    ];

    const tacStepBtns = document.querySelectorAll('.tac-step-btn');
    const tacCodeEl = document.getElementById('tac-code');
    const tacQuestionEl = document.getElementById('tac-question');
    const tacOptionsEl = document.getElementById('tac-options');
    const tacResultEl = document.getElementById('tac-result');

    if (tacStepBtns.length > 0 && tacQuestionEl) {
        function renderScenario(idx) {
            const sc = tacticalScenarios[idx];
            tacCodeEl.textContent = sc.code;
            tacQuestionEl.textContent = sc.question;
            tacResultEl.classList.remove('visible');
            tacResultEl.innerHTML = '';
            tacOptionsEl.innerHTML = '';

            sc.options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'tac-option-btn';
                btn.textContent = opt.label;
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.tac-option-btn')
                        .forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    tacResultEl.innerHTML =
                        '<div class="tactical-result-title">' +
                        opt.outcomeTitle + '</div>' +
                        '<p>' + opt.outcomeText + '</p>';
                    tacResultEl.classList.add('visible');
                });
                tacOptionsEl.appendChild(btn);
            });
        }

        tacStepBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tacStepBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderScenario(Number(btn.getAttribute('data-step')));
            });
        });

        renderScenario(0);
    }
    // === ПАРТИЗАНЫ: Картотека героев ===
    const heroesFilesData = [
        {
            code: 'ЛИЧНОЕ ДЕЛО № 01 // РУЗСКИЙ РАЙОН',
            name: 'Зоя Анатольевна Космодемьянская',
            photo: 'assets/img/zoya.png',
            bio1: 'Разведчица-диверсант части № 9903 штаба ' +
                  'Западного фронта. В ноябре 1941 г. выполняла ' +
                  'боевое задание в районе деревни Петрищево.',
            bio2: 'После жестоких пыток не выдала товарищей. ' +
                  'Первая женщина — Герой Советского Союза в ВОВ.'
        },
        {
            code: 'ЛИЧНОЕ ДЕЛО № 02 // ВОЛОКОЛАМСКИЙ РАЙОН',
            name: 'Илья Никитович Кузин',
            photo: 'assets/img/kuzin.png',
            bio1: 'Командир Волоколамского партизанского отряда. ' +
                  'Провёл серию налётов на гарнизоны и колонны ' +
                  'снабжения на Волоколамском шоссе.',
            bio2: 'Уничтожил крупные склады боеприпасов и ' +
                  'горючего. Герой Советского Союза.'
        },
        {
            code: 'ЛИЧНОЕ ДЕЛО № 03 // РУЗСКИЙ РАЙОН',
            name: 'Сергей Иванович Солнцев',
            photo: 'assets/img/solncev.png',
            bio1: 'Комиссар и начальник разведки Рузского ' +
                  'партизанского отряда. Передавал штабу фронта ' +
                  'данные о расположении частей вермахта.',
            bio2: 'Погиб в плену под пытками, не сказав ни ' +
                  'слова. Герой Советского Союза (посмертно).'
        },
        {
            code: 'ЛИЧНОЕ ДЕЛО № 04 // УГОДСКО-ЗАВОДСКИЙ Р-Н',
            name: 'Михаил Алексеевич Гурьянов',
            photo: 'assets/img/guryanov.png',
            bio1: 'Комиссар объединённого отряда. Участвовал ' +
                  'в разгроме штаба 12-го армейского корпуса ' +
                  'вермахта в селе Угодский Завод в ноябре 1941 г.',
            bio2: 'Погиб в плену, посмертно удостоен звания ' +
                  'Героя Советского Союза.'
        }
    ];

    const heroesGridEl = document.getElementById('partisan-heroes-grid');
    if (heroesGridEl) {
        heroesFilesData.forEach(hero => {
            const card = document.createElement('div');
            card.className = 'secret-file-card';
            card.innerHTML =
                '<button class="secret-file-header">' +
                    '<div>' +
                        '<span class="file-code">' + hero.code + '</span>' +
                        '<span class="file-name">' + hero.name + '</span>' +
                    '</div>' +
                    '<span class="file-toggle-badge">Открыть дело</span>' +
                '</button>' +
                '<div class="secret-file-body">' +
                    '<div class="hero-portrait-frame">' +
                        '<img src="' + hero.photo + '" alt="' + hero.name + '">' +
                    '</div>' +
                    '<div class="hero-bio-text">' +
                        '<p>' + hero.bio1 + '</p>' +
                        '<p>' + hero.bio2 + '</p>' +
                    '</div>' +
                '</div>';

            const headerBtn = card.querySelector('.secret-file-header');
            const badgeEl = card.querySelector('.file-toggle-badge');

            headerBtn.addEventListener('click', () => {
                const isOpen = card.classList.toggle('open');
                badgeEl.textContent = isOpen ? 'Закрыть дело' : 'Открыть дело';
            });

            heroesGridEl.appendChild(card);
        });
    }

    });

