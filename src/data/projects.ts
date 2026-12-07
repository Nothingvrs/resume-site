export type Project = {
	id: string
	title: string
	tagline: string
	problem: string
	solution: string
	result: string
	role: string
	stack: string[]
	demoUrl?: string
	codeUrl?: string
	screenshot?: string
	featured: boolean
}

export const projects: Project[] = [
	{
		id: 'six-cities',
		title: 'Six Cities',
		tagline: 'Поиск жилья в шести городах: карты, фильтры, избранное',
		problem:
			'Учебный проект был привязан к мёртвому учебному API — демо не работало, показывать было нечего.',
		solution:
			'Заменил бэкенд мок-сервером на axios-адаптере (18 объявлений, комментарии, демо-вход), перевёл маршрутизацию на HashRouter, починил карты (OSM вместо CARTO с ключом), подготовил деплой.',
		result: 'Живое демо на GitHub Pages, 30 зелёных тестов (Jest/Enzyme), адаптивный интерфейс.',
		role: 'Весь цикл: архитектура моков, доработки UI, тесты, деплой',
		stack: ['TypeScript', 'React', 'Redux', 'Thunk', 'Reselect', 'Router', 'Leaflet', 'Jest'],
		demoUrl: 'https://nothingvrs.github.io/479791-six-cities-3/',
		codeUrl: 'https://github.com/Nothingvrs/479791-six-cities-3',
		 screenshot: `${import.meta.env.BASE_URL}screenshots/six-cities.png`,
		featured: true,
	},
	{
		id: 'kinoteatr',
		title: 'Кинотеатр',
		tagline: 'Поиск фильмов и сериалов через API «ПоискКино»',
		problem:
			'Проект жил на учебном API и не показывал ничего полезного: ни логотипа, ни данных о съёмочной группе.',
		solution:
			'Перевёл на рабочий API (поиск, карточка фильма, сезоны сериалов), добавил auth-флоу, логотип-словомарк, режиссёра и актёров, для сериалов — сезоны и серии вместо длительности.',
		result: 'Полный пользовательский сценарий: вход → поиск → карточка → выход. Деплой на GitHub Pages.',
		role: 'Фронтенд целиком: API-слой, Redux Toolkit, UI-флоу',
		stack: ['React 18', 'TypeScript', 'Redux Toolkit', 'React Router 6', 'Vite', 'CSS Modules'],
		demoUrl: 'https://nothingvrs.github.io/Kinoteatr/',
		codeUrl: 'https://github.com/Nothingvrs/kinoteatr',
		 screenshot: `${import.meta.env.BASE_URL}screenshots/kinoteatr.png`,
		featured: true,
	},
	{
		id: 'myfonts',
		title: 'MyFonts',
		tagline: 'Определение кириллического шрифта по скриншоту',
		problem:
			'OCR плохо распознаёт кириллицу на разнородных шрифтах — сервисы определения шрифтов для русского текста практически не работают.',
		solution:
			'Спроектировал full-stack-сервис: CNN (EfficientNet-B0) с multi-scale patch extraction и weighted voting, FastAPI-бэкенд, React-фронтенд с drag&drop. Сгенерировал синтетический датасет, обучил модель на 20 шрифтовых семействах.',
		result: '94% val accuracy, 93.4% top-1 на новых фразах. Рабочий сервис: загрузка → топ-5 шрифтов с уверенностью.',
		role: 'Весь проект: ML-пайплайн, бэкенд, фронтенд',
		stack: ['React 19', 'TypeScript', 'Tailwind', 'FastAPI', 'PyTorch', 'EfficientNet'],
		codeUrl: 'https://github.com/Nothingvrs/MyFonts',
		 screenshot: `${import.meta.env.BASE_URL}screenshots/myfonts.png`,
		featured: true,
	},
	{
		id: 'artraskraski',
		title: 'АртРаскраски',
		tagline: 'Каталог детских раскрасок для онлайн-школы',
		problem:
			'Школе нужен личный кабинет с каталогом раскрасок: поиск, категории, избранное, скачивание и печать.',
		solution:
			'Сделал фронтенд кабинета: каталог с фильтрами по категориям, карточки с действиями «Скачать»/«Печать», избранное, авторизация.',
		result: 'Продакшен-интерфейс в рабочем продукте школы (демо закрыто авторизацией).',
		role: 'Фронтенд личного кабинета',
		stack: ['JavaScript', 'SPA', 'REST API'],
		 screenshot: `${import.meta.env.BASE_URL}screenshots/artraskraski.png`,
		featured: true,
	},
	{
		id: 'taskmanager',
		title: 'Task Manager',
		tagline: 'Канбан-доска задач на чистом JS',
		problem:
			'Учебный шаблон без логики: статичная доска, которую нельзя было использовать.',
		solution:
			'Написал MVP на нативных ES-модулях без сборщика: фильтры со счётчиками, сортировка, редактирование карточек, повторы, хештеги, дедлайны, localStorage.',
		result: 'Полностью рабочее приложение с демо-данными, юнит-тесты логики, деплой на GitHub Pages.',
		role: 'Вся логика и UI',
		stack: ['JavaScript', 'ES-модули', 'CSS', 'LocalStorage', 'Node (тесты)'],
		demoUrl: 'https://nothingvrs.github.io/479791-taskmanager-10/',
		codeUrl: 'https://github.com/Nothingvrs/479791-taskmanager-10',
		 screenshot: `${import.meta.env.BASE_URL}screenshots/taskmanager.png`,
		featured: true,
	},
]

export const compactProjects: Project[] = [
	{
		id: 'keksobooking',
		title: 'Keksobooking',
		tagline: 'Карта объявлений с фильтрами и формой (JS, Leaflet)',
		problem: 'Учебный API недоступен.',
		solution: 'Мок-данные, фильтры, валидация формы, загрузка фото.',
		result: 'Рабочее демо на GitHub Pages.',
		role: 'JS-логика, карта, формы',
		stack: ['JavaScript', 'Leaflet'],
		demoUrl: 'https://nothingvrs.github.io/479791-keksobooking-18/',
		codeUrl: 'https://github.com/Nothingvrs/479791-keksobooking-18',
		featured: false,
	},
	{
		id: 'pink',
		title: 'Pink',
		tagline: 'Адаптивный мультистраничник (HTML, LESS, Gulp)',
		problem: 'Битые ссылки, не работало меню.',
		solution: 'Починил бургер-меню и редиректы, собрал деплой из docs/.',
		result: 'Демо с 3 адаптивными брейкпоинтами.',
		role: 'Вёрстка, сборка',
		stack: ['HTML', 'LESS', 'БЭМ', 'Gulp'],
		demoUrl: 'https://nothingvrs.github.io/Pink/',
		codeUrl: 'https://github.com/Nothingvrs/Pink',
		featured: false,
	},
	{
		id: 'sedona',
		title: 'Sedona',
		tagline: 'Многостраничный сайт туристического города (HTML/CSS)',
		problem: 'Битые ссылки, статичное меню.',
		solution: 'Якорная навигация, страницы отелей, рабочие CTA.',
		result: 'Базовый HTML/CSS в портфолио.',
		role: 'Вёрстка',
		stack: ['HTML', 'CSS', 'БЭМ'],
		demoUrl: 'https://nothingvrs.github.io/Sedona/',
		codeUrl: 'https://github.com/Nothingvrs/Sedona',
		featured: false,
	},
	{
		id: 'bigsmak',
		title: 'Big Smak',
		tagline: 'Сайт доставки пиццерии (коммерческий проект)',
		problem: 'Пиццерии в маленьком городе нужен рабочий сайт доставки без лишнего.',
		solution: 'WordPress/WooCommerce: каталог, корзина, акции, доставка. Оплата по факту — как просил бизнес.',
		result: 'Живой действующий сайт.',
		role: 'Разработка под ключ',
		stack: ['WordPress', 'WooCommerce'],
		demoUrl: 'https://бигсмакпицца.рф/',
		featured: false,
	},
]
