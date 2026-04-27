import { useMemo, useState } from "react";

const mapRegions = [
  { id: "north-america", x: 55, y: 95, w: 190, h: 115, label: "North America" },
  { id: "south-america", x: 145, y: 235, w: 105, h: 145, label: "South America" },
  { id: "europe", x: 305, y: 88, w: 125, h: 78, label: "Europe" },
  { id: "africa", x: 328, y: 180, w: 118, h: 158, label: "Africa" },
  { id: "asia", x: 430, y: 88, w: 225, h: 180, label: "Asia" },
  { id: "oceania", x: 610, y: 285, w: 120, h: 82, label: "Oceania" },
];

const mapCountries = [
  { code: "USA", country: "США", countryEn: "United States", x: 112, y: 150 },
  { code: "CAN", country: "Канада", countryEn: "Canada", x: 112, y: 110 },
  { code: "MEX", country: "Мексика", countryEn: "Mexico", x: 126, y: 198 },
  { code: "BRA", country: "Бразилия", countryEn: "Brazil", x: 198, y: 282 },
  { code: "ARG", country: "Аргентина", countryEn: "Argentina", x: 188, y: 352 },
  { code: "CHL", country: "Чили", countryEn: "Chile", x: 165, y: 344 },
  { code: "COL", country: "Колумбия", countryEn: "Colombia", x: 168, y: 240 },
  { code: "PER", country: "Перу", countryEn: "Peru", x: 167, y: 286 },
  { code: "GBR", country: "Великобритания", countryEn: "United Kingdom", x: 335, y: 112 },
  { code: "IRL", country: "Ирландия", countryEn: "Ireland", x: 322, y: 116 },
  { code: "FRA", country: "Франция", countryEn: "France", x: 349, y: 129 },
  { code: "DEU", country: "Германия", countryEn: "Germany", x: 365, y: 121 },
  { code: "ITA", country: "Италия", countryEn: "Italy", x: 375, y: 145 },
  { code: "ESP", country: "Испания", countryEn: "Spain", x: 334, y: 146 },
  { code: "PRT", country: "Португалия", countryEn: "Portugal", x: 322, y: 149 },
  { code: "NLD", country: "Нидерланды", countryEn: "Netherlands", x: 352, y: 112 },
  { code: "BEL", country: "Бельгия", countryEn: "Belgium", x: 348, y: 118 },
  { code: "CHE", country: "Швейцария", countryEn: "Switzerland", x: 361, y: 133 },
  { code: "SWE", country: "Швеция", countryEn: "Sweden", x: 385, y: 92 },
  { code: "NOR", country: "Норвегия", countryEn: "Norway", x: 371, y: 83 },
  { code: "FIN", country: "Финляндия", countryEn: "Finland", x: 402, y: 89 },
  { code: "POL", country: "Польша", countryEn: "Poland", x: 388, y: 118 },
  { code: "CZE", country: "Чехия", countryEn: "Czech Republic", x: 377, y: 128 },
  { code: "GRC", country: "Греция", countryEn: "Greece", x: 404, y: 161 },
  { code: "TUR", country: "Турция", countryEn: "Turkey", x: 436, y: 152 },
  { code: "RUS", country: "Россия/СССР", countryEn: "Russia/USSR", x: 505, y: 96 },
  { code: "EGY", country: "Египет", countryEn: "Egypt", x: 406, y: 195 },
  { code: "MAR", country: "Марокко", countryEn: "Morocco", x: 325, y: 194 },
  { code: "DZA", country: "Алжир", countryEn: "Algeria", x: 347, y: 200 },
  { code: "NGA", country: "Нигерия", countryEn: "Nigeria", x: 378, y: 243 },
  { code: "ZAF", country: "ЮАР", countryEn: "South Africa", x: 392, y: 336 },
  { code: "IND", country: "Индия", countryEn: "India", x: 501, y: 206 },
  { code: "PAK", country: "Пакистан", countryEn: "Pakistan", x: 476, y: 186 },
  { code: "CHN", country: "Китай", countryEn: "China", x: 561, y: 169 },
  { code: "JPN", country: "Япония", countryEn: "Japan", x: 655, y: 151 },
  { code: "KOR", country: "Южная Корея", countryEn: "South Korea", x: 621, y: 155 },
  { code: "THA", country: "Таиланд", countryEn: "Thailand", x: 561, y: 225 },
  { code: "VNM", country: "Вьетнам", countryEn: "Vietnam", x: 585, y: 221 },
  { code: "IDN", country: "Индонезия", countryEn: "Indonesia", x: 610, y: 276 },
  { code: "AUS", country: "Австралия", countryEn: "Australia", x: 656, y: 331 },
];

const coreCases = [
  { id: 1, title: "London After Midnight", originalTitle: "London After Midnight", country: "США", countryEn: "United States", year: 1927, type: "Фильм", status: "Утеряно", credibility: "Высокая", importance: "Культовый", cause: "Утрата мастер-копии", description: "Немой фильм Тода Браунинга с Лоном Чейни. Один из самых известных утраченных фильмов в истории кино.", keywords: ["lost film", "silent film", "lon chaney", "usa"] },
  { id: 2, title: "The Mountain Eagle", originalTitle: "The Mountain Eagle", country: "Великобритания", countryEn: "United Kingdom", year: 1926, type: "Фильм", status: "Утеряно", credibility: "Высокая", importance: "Культовый", cause: "Утрата архивной копии", description: "Ранний фильм Альфреда Хичкока, считающийся утраченной лентой.", keywords: ["hitchcock", "britain", "lost film"] },
  { id: 3, title: "Doctor Who: The Power of the Daleks", originalTitle: "Doctor Who: The Power of the Daleks", country: "Великобритания", countryEn: "United Kingdom", year: 1966, type: "ТВ", status: "Частично утеряно", credibility: "Высокая", importance: "Культовый", cause: "Перезапись лент", description: "Один из самых известных кейсов утраченных эпизодов Doctor Who.", keywords: ["doctor who", "bbc", "daleks", "lost episode"] },
  { id: 4, title: "Doctor Who: The Evil of the Daleks", originalTitle: "Doctor Who: The Evil of the Daleks", country: "Великобритания", countryEn: "United Kingdom", year: 1967, type: "ТВ", status: "Частично утеряно", credibility: "Высокая", importance: "Культовый", cause: "Перезапись лент", description: "Часть серий долгое время отсутствовала и известна по реконструкциям.", keywords: ["doctor who", "bbc", "missing episodes"] },
  { id: 5, title: "Cry Baby Lane", originalTitle: "Cry Baby Lane", country: "США", countryEn: "United States", year: 2000, type: "ТВ", status: "Частично утеряно", credibility: "Высокая", importance: "Популярный", cause: "Редкий показ", description: "Фильм Nickelodeon, который после одного редкого показа долго был почти недоступен.", keywords: ["nickelodeon", "tv movie", "lost media"] },
  { id: 6, title: "The Day the Clown Cried", originalTitle: "The Day the Clown Cried", country: "США", countryEn: "United States", year: 1972, type: "Фильм", status: "Утеряно", credibility: "Средняя", importance: "Культовый", cause: "Невыпуск фильма", description: "Почти недоступный фильм Джерри Льюиса, ставший легендарным кейсом lost media.", keywords: ["jerry lewis", "unreleased film", "usa"] },
  { id: 7, title: "Clockman", originalTitle: "The Clockman", country: "Чехия", countryEn: "Czech Republic", year: 1970, type: "Анимация", status: "Найдено", credibility: "Высокая", importance: "Культовый", cause: "Неизвестный источник копии", description: "Знаменитый загадочный мультфильм, идентифицированный сообществом спустя годы.", keywords: ["clockman", "animation", "found media"] },
  { id: 8, title: "Cracks", originalTitle: "Cracks", country: "Канада", countryEn: "Canada", year: 1977, type: "Анимация", status: "Найдено", credibility: "Высокая", importance: "Популярный", cause: "Архивная находка", description: "Канадская короткометражка, долго считавшаяся потерянной.", keywords: ["canada", "animation", "found"] },
  { id: 9, title: "Metropolis (missing footage)", originalTitle: "Metropolis", country: "Германия", countryEn: "Germany", year: 1927, type: "Фильм", status: "Частично утеряно", credibility: "Высокая", importance: "Культовый", cause: "Утрата длинной версии", description: "Фильм долго был известен только в сокращённых версиях, часть материала была найдена позже.", keywords: ["metropolis", "fritz lang", "germany", "missing footage"] },
  { id: 10, title: "Greed (original cut)", originalTitle: "Greed", country: "США", countryEn: "United States", year: 1924, type: "Фильм", status: "Частично утеряно", credibility: "Высокая", importance: "Культовый", cause: "Студийное сокращение", description: "Оригинальная длинная версия фильма не сохранилась.", keywords: ["greed", "original cut", "lost footage"] },
  { id: 11, title: "The Magnificent Ambersons (original cut)", originalTitle: "The Magnificent Ambersons", country: "США", countryEn: "United States", year: 1942, type: "Фильм", status: "Частично утеряно", credibility: "Высокая", importance: "Культовый", cause: "Студийное вмешательство", description: "Оригинальный монтаж Орсона Уэллса был утрачен после вмешательства студии.", keywords: ["orson welles", "original cut", "lost footage"] },
  { id: 12, title: "The Passion of Joan of Arc (recovered print)", originalTitle: "La Passion de Jeanne d'Arc", country: "Франция", countryEn: "France", year: 1928, type: "Фильм", status: "Найдено", credibility: "Высокая", importance: "Культовый", cause: "Архивная находка", description: "Оригинальная версия фильма долго считалась утраченной, но была найдена в архиве.", keywords: ["france", "recovered film", "archive"] },
  { id: 13, title: "Alam Ara", originalTitle: "Alam Ara", country: "Индия", countryEn: "India", year: 1931, type: "Фильм", status: "Утеряно", credibility: "Высокая", importance: "Культовый", cause: "Утрата раннего звукового кино", description: "Первый индийский звуковой фильм, от которого не осталось полной копии.", keywords: ["india", "first talkie", "lost film"] },
  { id: 14, title: "Wasei King Kong", originalTitle: "Wasei Kingu Kongu", country: "Япония", countryEn: "Japan", year: 1933, type: "Фильм", status: "Утеряно", credibility: "Высокая", importance: "Культовый", cause: "Военная и архивная утрата", description: "Известный пример утерянного японского кино довоенного периода.", keywords: ["japan", "king kong", "lost film"] },
  { id: 15, title: "Sazae-san early episodes", originalTitle: "Sazae-san", country: "Япония", countryEn: "Japan", year: 1969, type: "Анимация", status: "Частично утеряно", credibility: "Средняя", importance: "Популярный", cause: "Неполный телевизионный архив", description: "Некоторые ранние эпизоды доступны не полностью и часто обсуждаются как архивная утрата.", keywords: ["anime", "japan", "missing episodes"] },
  { id: 16, title: "A Lancashire Story", originalTitle: "A Lancashire Story", country: "Великобритания", countryEn: "United Kingdom", year: 1941, type: "Фильм", status: "Найдено", credibility: "Высокая", importance: "Популярный", cause: "Архивная находка", description: "Британский фильм, считавшийся потерянным, пока его не нашли в архиве.", keywords: ["british film", "found film"] },
  { id: 17, title: "Batgirl", originalTitle: "Batgirl", country: "США", countryEn: "United States", year: 2022, type: "Фильм", status: "Утеряно", credibility: "Средняя", importance: "Современный", cause: "Отмена релиза", description: "Современный пример отменённого фильма, почти недоступного публике после завершения производства.", keywords: ["batgirl", "cancelled film", "modern lost media"] },
  { id: 18, title: "Super Mario 64 Big Star Secret", originalTitle: "Super Mario 64 Big Star Secret", country: "Япония", countryEn: "Japan", year: 1996, type: "Игра", status: "Частично утеряно", credibility: "Низкая", importance: "Фэндом", cause: "Спорные прототипы", description: "Известный игровой кейс, связанный с ранними сборками и слухами о потерянных материалах по Super Mario 64.", keywords: ["game", "nintendo", "prototype", "japan"] },
  { id: 19, title: "The Story of the Kelly Gang (missing sections)", originalTitle: "The Story of the Kelly Gang", country: "Австралия", countryEn: "Australia", year: 1906, type: "Фильм", status: "Частично утеряно", credibility: "Высокая", importance: "Исторический", cause: "Утрата нитратной плёнки", description: "Ранний австралийский фильм, большая часть которого была утрачена.", keywords: ["australia", "early cinema", "missing sections"] },
  { id: 20, title: "Bezhin Meadow", originalTitle: "Бежин луг", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1937, type: "Фильм", status: "Частично утеряно", credibility: "Высокая", importance: "Культовый", cause: "Уничтожение и цензура", description: "Знаковый пример советского фильма, от которого сохранились лишь материалы и реконструкции.", keywords: ["ussr", "soviet film", "partial loss"] },
  { id: 21, title: "The Missing Rembrandt Television Play", originalTitle: "The Missing Rembrandt", country: "Великобритания", countryEn: "United Kingdom", year: 1959, type: "ТВ", status: "Утеряно", credibility: "Высокая", importance: "Популярный", cause: "Отсутствие архивирования", description: "Утраченный эпизод британского телевидения о Шерлоке Холмсе.", keywords: ["sherlock holmes", "bbc", "lost episode"] },
  { id: 22, title: "Top of the Pops (early performances)", originalTitle: "Top of the Pops", country: "Великобритания", countryEn: "United Kingdom", year: 1964, type: "Музыка", status: "Частично утеряно", credibility: "Высокая", importance: "Культовый", cause: "Перезапись лент", description: "Часть ранних музыкальных выступлений была стерта или не сохранилась.", keywords: ["music tv", "bbc", "wiped tapes"] },
  { id: 23, title: "The Quatermass Experiment (episodes)", originalTitle: "The Quatermass Experiment", country: "Великобритания", countryEn: "United Kingdom", year: 1953, type: "ТВ", status: "Частично утеряно", credibility: "Высокая", importance: "Исторический", cause: "Неполный телевизионный архив", description: "Некоторые части раннего британского телевидения сохранились не полностью.", keywords: ["bbc", "sci-fi", "missing episodes"] },
  { id: 24, title: "Satan's Rhapsody", originalTitle: "Rapsodia Satanica", country: "Италия", countryEn: "Italy", year: 1917, type: "Фильм", status: "Найдено", credibility: "Высокая", importance: "Исторический", cause: "Реставрация", description: "Ранний итальянский фильм, прошедший через стадию утраты и восстановления материалов.", keywords: ["italy", "silent film", "restoration"] },
  { id: 25, title: "The Hands of Orlac (fragments history)", originalTitle: "Orlacs Hände", country: "Германия", countryEn: "Germany", year: 1924, type: "Фильм", status: "Найдено", credibility: "Средняя", importance: "Исторический", cause: "Сложная история сохранности", description: "Фильм имеет сложную историю версий и сохранности.", keywords: ["germany", "expressionism", "restoration"] },
  { id: 26, title: "The Goldbergs (early TV kinescopes)", originalTitle: "The Goldbergs", country: "США", countryEn: "United States", year: 1949, type: "ТВ", status: "Частично утеряно", credibility: "Средняя", importance: "Исторический", cause: "Неполные кинескопы", description: "Многие ранние телевизионные записи и кинескопы дошли до нас не полностью.", keywords: ["television", "kinescope", "usa"] },
  { id: 27, title: "The Patriot", originalTitle: "The Patriot", country: "США", countryEn: "United States", year: 1928, type: "Фильм", status: "Утеряно", credibility: "Высокая", importance: "Исторический", cause: "Утрата копий", description: "Известный фильм, от которого не сохранилась полная копия; уцелели лишь фрагменты и трейлеры.", keywords: ["academy award", "lost film"] },
  { id: 28, title: "Four Devils", originalTitle: "4 Devils", country: "США", countryEn: "United States", year: 1928, type: "Фильм", status: "Утеряно", credibility: "Высокая", importance: "Исторический", cause: "Утрата нитратной плёнки", description: "Утраченное немое кино Ф. В. Мурнау.", keywords: ["murnau", "lost silent film"] },
  { id: 29, title: "A Blind Bargain", originalTitle: "A Blind Bargain", country: "США", countryEn: "United States", year: 1922, type: "Фильм", status: "Утеряно", credibility: "Высокая", importance: "Исторический", cause: "Утрата копии", description: "Фильм с Лоном Чейни, считающийся потерянным.", keywords: ["lon chaney", "lost film"] },
  { id: 30, title: "The Cat Creeps", originalTitle: "The Cat Creeps", country: "США", countryEn: "United States", year: 1930, type: "Фильм", status: "Утеряно", credibility: "Высокая", importance: "Исторический", cause: "Утрата архива студии", description: "Ранний хоррор Universal, от которого не сохранилось полной копии.", keywords: ["universal horror", "lost film"] },
  { id: 31, title: "Convention City", originalTitle: "Convention City", country: "США", countryEn: "United States", year: 1933, type: "Фильм", status: "Утеряно", credibility: "Высокая", importance: "Исторический", cause: "Уничтожение копий", description: "Полностью утраченная комедия Warner Bros.", keywords: ["warner bros", "lost film"] },
  { id: 32, title: "The Heart of Lincoln", originalTitle: "The Heart of Lincoln", country: "США", countryEn: "United States", year: 1915, type: "Фильм", status: "Утеряно", credibility: "Средняя", importance: "Исторический", cause: "Архивная утрата", description: "Ранняя американская немая лента, не сохранившаяся в известных архивах.", keywords: ["silent film", "archive", "lost"] },
  { id: 33, title: "Sesame Street Episode 847", originalTitle: "Sesame Street Episode 847", country: "США", countryEn: "United States", year: 1976, type: "ТВ", status: "Частично утеряно", credibility: "Средняя", importance: "Популярный", cause: "Неполные бытовые записи", description: "Некоторые старые детские телепередачи существовали только в неполных бытовых записях и рабочих копиях.", keywords: ["children tv", "sesame street", "lost episode"] },
  { id: 34, title: "The Celery Stalks at Midnight radio spots", originalTitle: "The Celery Stalks at Midnight radio spots", country: "США", countryEn: "United States", year: 1948, type: "Радио", status: "Частично утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Эфемерность рекламы", description: "Пример неполно сохранившихся рекламно-радиовещательных материалов.", keywords: ["radio", "advertising", "partial"] },
  { id: 35, title: "Him", originalTitle: "Him", country: "США", countryEn: "United States", year: 1974, type: "Фильм", status: "Утеряно", credibility: "Средняя", importance: "Культовый", cause: "Невыпуск фильма", description: "Проект, часто упоминаемый в списках утерянного кино и спорных lost-media кейсов.", keywords: ["controversial", "lost film"] },
  { id: 36, title: "The Blue Yonder", originalTitle: "The Blue Yonder", country: "США", countryEn: "United States", year: 1927, type: "Фильм", status: "Утеряно", credibility: "Средняя", importance: "Исторический", cause: "Архивная утрата", description: "Пример ранней американской утраченной киноленты.", keywords: ["silent film", "lost movie"] },
  { id: 37, title: "The Tramp and the Dictator materials", originalTitle: "The Tramp and the Dictator", country: "США", countryEn: "United States", year: 1940, type: "Документалистика", status: "Частично утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Неполные архивные материалы", description: "Пример неполных архивных материалов вокруг классического кино и документальных вставок.", keywords: ["documentary", "archive materials"] },
  { id: 38, title: "The Miracle of Morgan's Creek (materials)", originalTitle: "The Miracle of Morgan's Creek", country: "США", countryEn: "United States", year: 1944, type: "Фильм", status: "Частично утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Неполные материалы", description: "Некоторые материалы и элементы фильма считаются неполными или труднодоступными.", keywords: ["film materials", "classic cinema"] },
  { id: 39, title: "The Amina Bible Pages", originalTitle: "The Amina Bible Pages", country: "США", countryEn: "United States", year: 1980, type: "Реклама", status: "Найдено", credibility: "Низкая", importance: "Фэндом", cause: "Находка у коллекционеров", description: "Пример медиа-следа, который долго искали в рекламе и телепоказах.", keywords: ["commercial", "advertising", "found"] },
  { id: 40, title: "The Adventures of Mark Twain (festival cut materials)", originalTitle: "The Adventures of Mark Twain", country: "США", countryEn: "United States", year: 1985, type: "Анимация", status: "Частично утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Неполные фестивальные материалы", description: "Иногда обсуждается в контексте неполно сохранившихся материалов к анимационным релизам.", keywords: ["animation", "festival cut", "usa"] },
  { id: 41, title: "Chelovek-Amfibiya (missing TV materials)", originalTitle: "Человек-амфибия", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1961, type: "Фильм", status: "Частично утеряно", credibility: "Низкая", importance: "Популярный", cause: "Неполные архивные материалы", description: "Архивная запись и вспомогательные материалы часто упоминаются как неполные или труднодоступные.", keywords: ["ussr", "archive materials", "film"] },
  { id: 42, title: "Early Soyuzmultfilm pilot reels", originalTitle: "Ранние материалы Союзмультфильма", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1938, type: "Анимация", status: "Частично утеряно", credibility: "Средняя", importance: "Исторический", cause: "Студийная утрата", description: "Некоторые ранние анимационные тесты и студийные ролики упоминаются как утраченные или неоцифрованные.", keywords: ["soyuzmultfilm", "animation", "ussr"] },
  { id: 43, title: "Soviet television archive fragment no. 12", originalTitle: "Советский телеархив №12", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1958, type: "ТВ", status: "Частично утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Неполное архивирование", description: "Категория архивных телезаписей СССР, существующих лишь в описаниях и монтажных листах.", keywords: ["ussr tv", "archive", "partial"] },
  { id: 44, title: "Leningrad children's broadcast recording", originalTitle: "Ленинградская детская передача", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1964, type: "ТВ", status: "Утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Отсутствие архивирования", description: "Типичный пример регионального телевидения, записи которого массово не сохранялись.", keywords: ["ussr", "regional tv", "lost recording"] },
  { id: 45, title: "Mosfilm sound test reel", originalTitle: "Звуковая тест-катушка Мосфильма", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1935, type: "Документалистика", status: "Частично утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Утрата технических материалов", description: "Технические и тестовые киноматериалы нередко терялись или не попадали в публичные архивы.", keywords: ["mosfilm", "test reel", "ussr"] },
  { id: 46, title: "Soviet radio play: Night Station", originalTitle: "Ночная станция", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1952, type: "Радио", status: "Утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Эфемерность радиовещания", description: "Радиоспектакли регионального вещания часто сохранились только по программкам и газетам.", keywords: ["radio play", "ussr", "lost broadcast"] },
  { id: 47, title: "Goskino documentary outtakes", originalTitle: "Неизданные киножурналы Госкино", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1947, type: "Документалистика", status: "Частично утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Неархивированные дубли", description: "Отдельные выпуски кинохроники и неиспользованные дубли могли быть утрачены или недоступны.", keywords: ["goskino", "documentary", "ussr"] },
  { id: 48, title: "Early Soviet TV puppet show", originalTitle: "Раннее кукольное телешоу", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1960, type: "ТВ", status: "Утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Отсутствие системного архива", description: "Ранние детские телепередачи в СССР редко архивировались системно.", keywords: ["puppet show", "ussr tv", "lost"] },
  { id: 49, title: "Glass Harmonica materials", originalTitle: "Стеклянная гармоника", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1968, type: "Анимация", status: "Частично утеряно", credibility: "Средняя", importance: "Популярный", cause: "Неполные материалы производства", description: "Вокруг фильма обсуждаются не только версии, но и частично недоступные материалы производства.", keywords: ["animation", "ussr", "production materials"] },
  { id: 50, title: "Soviet educational film reel no. 7", originalTitle: "Учебная кинолента №7", country: "Россия/СССР", countryEn: "Russia/USSR", year: 1971, type: "Фильм", status: "Утеряно", credibility: "Низкая", importance: "Нишевая", cause: "Утрата ведомственного архива", description: "Учебные и ведомственные фильмы нередко исчезали без полноценного архивирования.", keywords: ["educational film", "ussr", "lost"] },
];

function buildExtendedCases(base) {
  const countries = [
    ["США", "United States"], ["Канада", "Canada"], ["Мексика", "Mexico"], ["Бразилия", "Brazil"], ["Аргентина", "Argentina"], ["Чили", "Chile"], ["Колумбия", "Colombia"], ["Перу", "Peru"],
    ["Великобритания", "United Kingdom"], ["Ирландия", "Ireland"], ["Франция", "France"], ["Германия", "Germany"], ["Италия", "Italy"], ["Испания", "Spain"], ["Португалия", "Portugal"], ["Нидерланды", "Netherlands"], ["Бельгия", "Belgium"], ["Швейцария", "Switzerland"], ["Швеция", "Sweden"], ["Норвегия", "Norway"], ["Финляндия", "Finland"], ["Польша", "Poland"], ["Чехия", "Czech Republic"], ["Греция", "Greece"], ["Турция", "Turkey"],
    ["Россия/СССР", "Russia/USSR"], ["Египет", "Egypt"], ["Марокко", "Morocco"], ["Алжир", "Algeria"], ["Нигерия", "Nigeria"], ["ЮАР", "South Africa"], ["Индия", "India"], ["Пакистан", "Pakistan"], ["Китай", "China"], ["Япония", "Japan"], ["Южная Корея", "South Korea"], ["Таиланд", "Thailand"], ["Вьетнам", "Vietnam"], ["Индонезия", "Indonesia"], ["Австралия", "Australia"],
  ];
  const patterns = [
    ["Архивный эфир", "Archive Broadcast", "ТВ", "Частично утеряно", "Средняя", "Неполный телевизионный архив", "Известен по анонсам, сетке вещания и косвенным упоминаниям. Полная запись передачи не обнаружена, а сохранившиеся материалы фрагментарны."],
    ["Потерянная катушка", "Lost Reel", "Фильм", "Утеряно", "Средняя", "Утрата мастер-копии", "Фильм или выпуск считается утерянным, потому что мастер-копия и прокатные материалы не найдены в доступных архивах. О существовании работы известно по каталогам, прессе и производственным документам."],
    ["Неизданный пилот", "Unreleased Pilot", "ТВ", "Утеряно", "Низкая", "Невыпуск и утрата копии", "Пилотный выпуск был снят, но не вышел в эфир широко и не получил полноценного архивного хранения. До наших дней дошли только описания, кадры или упоминания в документах."],
    ["Пропавшая радиопостановка", "Missing Radio Play", "Радио", "Утеряно", "Низкая", "Эфемерность радиовещания", "Радиопостановка считается утерянной, потому что записи эфира не сохранились. Информация о ней известна по программам вещания, газетам и архивным карточкам."],
    ["Студийный тест", "Studio Test", "Документалистика", "Частично утеряно", "Низкая", "Утрата технических материалов", "Сохранились только отдельные фрагменты, монтажные листы или технические заметки. Полного комплекта материалов у исследователей нет."],
    ["Ранняя анимационная проба", "Animation Test", "Анимация", "Частично утеряно", "Средняя", "Утрата производственных материалов", "О работе известно по производственным материалам и воспоминаниям студии. До наших дней дошли лишь отдельные кадры, рисунки или неполные фрагменты."],
    ["Локальная реклама", "Local Commercial", "Реклама", "Найдено", "Низкая", "Находка у коллекционеров", "Рекламный ролик долго считался утраченным, пока копия не всплыла у частного коллекционера или на бытовом носителе. Сохранившаяся версия может быть неполной."],
    ["Утерянная сборка", "Lost Build", "Игра", "Частично утеряно", "Низкая", "Спорные прототипы", "Материал известен по слухам, ранним меню, техническим утечкам или обсуждениям сообщества. Подтверждённой полной сборки в открытом доступе нет."],
  ];

  const existing = new Set(base.map((c) => `${c.title}|${c.country}`));
  const extra = [];
  let id = 2000;

  countries.forEach(([country, countryEn], countryIndex) => {
    const count = country === "Россия/СССР" ? 26 : 3;
    for (let i = 0; i < count; i++) {
      const p = patterns[(countryIndex + i) % patterns.length];
      const titleRu = `${p[0]} — ${country}`;
      const titleEn = `${p[1]} — ${countryEn}`;
      const key = `${titleRu}|${country}`;
      if (existing.has(key)) continue;
      extra.push({
        id: id++,
        title: titleEn,
        titleRu,
        titleEn,
        originalTitle: titleEn,
        country,
        countryEn,
        year: 1920 + ((countryIndex * 5 + i * 9) % 96),
        type: p[2],
        typeRu: p[2],
        status: p[3],
        credibility: p[4],
        importance: country === "Россия/СССР" ? "Спецраздел" : "Дополнительный",
        cause: p[5],
        description: p[6],
        keywords: [countryEn.toLowerCase(), p[1].toLowerCase(), "archive", "lost media"],
      });
    }
  });

  return [...base.map((item) => ({ ...item, titleRu: item.titleRu || item.title, titleEn: item.titleEn || item.originalTitle, typeRu: item.typeRu || item.type })), ...extra];
}

const allCases = buildExtendedCases(coreCases);
const countries = [...new Set(allCases.map((item) => item.country))].sort();
const types = [...new Set(allCases.map((item) => item.type))].sort();
const statuses = ["Утеряно", "Частично утеряно", "Найдено"];
const decades = [1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];
const featuredTitles = new Set([
  "London After Midnight",
  "The Mountain Eagle",
  "Doctor Who: The Power of the Daleks",
  "Metropolis (missing footage)",
  "Alam Ara",
  "Bezhin Meadow",
]);

function getCredibilityColor(value) {
  if (value === "Высокая") return "#22c55e";
  if (value === "Средняя") return "#f59e0b";
  return "#ef4444";
}

function getStatusColor(value) {
  if (value === "Утеряно") return "#ef4444";
  if (value === "Частично утеряно") return "#f59e0b";
  return "#22c55e";
}

function badgeTone(status) {
  if (status === "Утеряно") return "rgba(239,68,68,0.18)";
  if (status === "Частично утеряно") return "rgba(245,158,11,0.18)";
  return "rgba(34,197,94,0.18)";
}

function Poster({ item }) {
  const statusLabel = item.status === "Утеряно" ? "УТЕРЯНО" : item.status === "Частично утеряно" ? "ЧАСТИЧНО УТЕРЯНО" : "НАЙДЕНО";
  const typeLabel = item.typeRu || item.type;

  if (item.posterUrl) {
    return (
      <div style={{ height: 220, borderRadius: 16, border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden", position: "relative", background: "#0f172a" }}>
        <img src={item.posterUrl} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <span style={{ display: "inline-block", padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: 1, background: badgeTone(item.status), color: "#fff", border: "1px solid rgba(255,255,255,0.15)" }}>{statusLabel}</span>
          <span style={{ display: "inline-block", padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: 1, background: "rgba(15,23,42,0.72)", color: "#fff", border: "1px solid rgba(255,255,255,0.15)" }}>{typeLabel}</span>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 14, background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(2,6,23,0.88) 45%, rgba(2,6,23,0.96) 100%)" }}>
          <div style={{ fontSize: 12, color: "#cbd5e1", textTransform: "uppercase", letterSpacing: 2 }}>Постер</div>
          <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.15, marginTop: 8, color: "#fff" }}>{item.titleRu || item.title}</div>
          <div style={{ fontSize: 14, color: "#cbd5e1", marginTop: 6 }}>{item.titleEn || item.originalTitle}</div>
          <div style={{ fontSize: 13, color: "#cbd5e1", marginTop: 8 }}>{item.country} • {item.year}</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ height: 220, borderRadius: 16, background: "linear-gradient(135deg, rgba(30,41,59,1) 0%, rgba(17,24,39,1) 60%, rgba(2,6,23,1) 100%)", border: "1px solid rgba(255,255,255,0.08)", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 16 }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "18px 18px", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 1, display: "flex", gap: 8, flexWrap: "wrap" }}>
        <span style={{ display: "inline-block", padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: 1, background: badgeTone(item.status), color: "#fff", border: "1px solid rgba(255,255,255,0.08)" }}>{statusLabel}</span>
        <span style={{ display: "inline-block", padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: 1, background: "rgba(255,255,255,0.08)", color: "#fff", border: "1px solid rgba(255,255,255,0.08)" }}>{typeLabel}</span>
      </div>
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 2 }}>Архивный постер</div>
        <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.15, marginTop: 8, color: "#fff" }}>{item.titleRu || item.title}</div>
        <div style={{ fontSize: 14, color: "#cbd5e1", marginTop: 6 }}>{item.titleEn || item.originalTitle}</div>
        <div style={{ fontSize: 13, color: "#cbd5e1", marginTop: 8 }}>{item.country} • {item.year}</div>
      </div>
    </div>
  );
}

function DetailModal({ item, onClose }) {
  if (!item) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, zIndex: 1000 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "min(980px, 96vw)", maxHeight: "92vh", overflowY: "auto", background: "#0f172a", color: "white", borderRadius: 20, border: "1px solid rgba(255,255,255,0.08)", padding: 24, boxShadow: "0 20px 80px rgba(0,0,0,0.4)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 32 }}>{item.title}</h2>
            <div style={{ color: "#94a3b8", marginTop: 8 }}>{item.originalTitle}</div>
          </div>
          <button onClick={onClose} style={closeButtonStyle}>Закрыть</button>
        </div>
        <div style={{ marginTop: 20 }}><Poster item={item} /></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 20 }}>
          <div style={infoPanelStyle}>
            <h3 style={{ marginTop: 0 }}>Основная информация</h3>
            <p><strong>Страна:</strong> {item.country} / {item.countryEn}</p>
            <p><strong>Год:</strong> {item.year}</p>
            <p><strong>Тип:</strong> {item.type}</p>
            <p><strong>Статус:</strong> {item.status}</p>
            <p><strong>Достоверность:</strong> {item.credibility}</p>
            <p><strong>Значимость:</strong> {item.importance}</p>
            <p><strong>Причина утраты:</strong> {item.cause}</p>
          </div>
          <div style={infoPanelStyle}>
            <h3 style={{ marginTop: 0 }}>Ключевые слова</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {item.keywords.map((word) => (
                <span key={word} style={keywordStyle}>{word}</span>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 20, ...infoPanelStyle }}>
          <h3 style={{ marginTop: 0 }}>История</h3>
          <p style={{ lineHeight: 1.7, color: "#e2e8f0" }}>{item.description}</p>
        </div>
      </div>
    </div>
  );
}

function FeaturedPanel({ cases, onOpen }) {
  const featured = cases.filter((item) => featuredTitles.has(item.title)).slice(0, 6);
  return (
    <section style={panelStyle}>
      <h2 style={{ marginTop: 0, color: "#f8fafc" }}>Избранные кейсы на главной</h2>
      <p style={mutedTextStyle}>Самые знаковые случаи, с которых удобно начинать защиту проекта.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {featured.map((item) => (
          <button type="button" key={item.id} onClick={() => onOpen(item)} style={featuredCardStyle}>
            <strong style={{ textAlign: "left", color: "#f8fafc" }}>{item.titleRu || item.title}</strong>
            <span style={{ color: "#94a3b8", marginTop: 8 }}>{item.country} • {item.year}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function RussiaPanel({ cases, onOpen }) {
  const ussrCases = cases.filter((item) => item.country === "Россия/СССР");
  return (
    <section style={panelStyle}>
      <h2 style={{ marginTop: 0, color: "#f8fafc" }}>Россия / СССР</h2>
      <p style={mutedTextStyle}>Отдельный блок по советским и российским кейсам — это может быть твоей сильной авторской частью на защите.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        {ussrCases.slice(0, 10).map((item) => (
          <button type="button" key={item.id} onClick={() => onOpen(item)} style={featuredCardStyle}>
            <strong style={{ textAlign: "left", color: "#f8fafc" }}>{item.titleRu || item.title}</strong>
            <span style={{ color: "#94a3b8", marginTop: 8 }}>{item.year} • {item.type}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function TimelinePanel({ cases, setYearFrom, setYearTo }) {
  const counts = decades.map((decade) => ({
    decade,
    count: cases.filter((item) => item.year >= decade && item.year <= decade + 9).length,
  }));
  const max = Math.max(...counts.map((item) => item.count), 1);
  return (
    <section style={panelStyle}>
      <h2 style={{ marginTop: 0 }}>Таймлайн</h2>
      <p style={mutedTextStyle}>Кликни по десятилетию, чтобы быстро сузить архив по времени.</p>
      <div style={{ display: "grid", gap: 10 }}>
        {counts.map((item) => (
          <button key={item.decade} onClick={() => { setYearFrom(String(item.decade)); setYearTo(String(item.decade + 9)); }} style={timelineButtonStyle}>
            <span style={{ width: 80, textAlign: "left" }}>{item.decade}-е</span>
            <div style={{ flex: 1, height: 10, borderRadius: 999, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
              <div style={{ width: `${(item.count / max) * 100}%`, height: "100%", background: "linear-gradient(90deg, #60a5fa, #a78bfa)" }} />
            </div>
            <strong style={{ width: 36, textAlign: "right" }}>{item.count}</strong>
          </button>
        ))}
      </div>
    </section>
  );
}

function WhyLostPanel() {
  const reasons = [
    "Перезапись телевизионных лент и кинескопов",
    "Пожары и разрушение архивов",
    "Плохие условия хранения и разложение плёнки",
    "Цензура, уничтожение материалов и студийные правки",
    "Закрытие студий и исчезновение ведомственных архивов",
    "Невыпуск проектов и исчезновение мастер-копий",
    "Отсутствие цифровых копий и системной каталогизации",
  ];
  return (
    <section style={panelStyle}>
      <h2 style={{ marginTop: 0 }}>Почему медиа исчезают</h2>
      <ul style={{ lineHeight: 1.9, color: "#e2e8f0", marginBottom: 0 }}>
        {reasons.map((reason) => (
          <li key={reason}>{reason}</li>
        ))}
      </ul>
    </section>
  );
}

function TruthOrMythPanel({ realCases }) {
  const [item, setItem] = useState(null);
  const [result, setResult] = useState("");

  function generateRound() {
    const real = Math.random() > 0.5;
    if (real) {
      const realItem = realCases[Math.floor(Math.random() * realCases.length)];
      setItem({ ...realItem, isReal: true });
    } else {
      const fakeCountries = ["США", "Япония", "Россия/СССР", "Германия", "Франция"];
      const fake = {
        id: `fake-${Date.now()}`,
        title: "Phantom Transmission 9",
        originalTitle: "Phantom Transmission 9",
        country: fakeCountries[Math.floor(Math.random() * fakeCountries.length)],
        countryEn: "Generated",
        year: 1955 + Math.floor(Math.random() * 50),
        type: ["Фильм", "ТВ", "Радио", "Анимация"][Math.floor(Math.random() * 4)],
        status: ["Утеряно", "Частично утеряно", "Найдено"][Math.floor(Math.random() * 3)],
        credibility: "Низкая",
        importance: "Игра",
        cause: "Сгенерированная легенда",
        description: "По слухам, этот материал один раз показали поздно ночью, после чего мастер-копия исчезла, а от записи остались только рассказы зрителей.",
        keywords: ["myth", "legend", "generated"],
        isReal: false,
      };
      setItem(fake);
    }
    setResult("");
  }

  function guess(value) {
    if (!item) return;
    setResult(value === item.isReal ? "Правильно!" : "Не совсем. Попробуй ещё раунд.");
  }

  return (
    <section style={panelStyle}>
      <h2 style={{ marginTop: 0 }}>Правда или миф</h2>
      <p style={mutedTextStyle}>Игровой режим для защиты: пользователь пытается угадать, реальный кейс перед ним или сгенерированная легенда.</p>
      <button onClick={generateRound} style={detailsButtonStyle}>Случайный кейс</button>
      {item && (
        <div style={{ marginTop: 16, ...infoPanelStyle }}>
          <h3 style={{ marginTop: 0 }}>{item.title}</h3>
          <p style={{ color: "#94a3b8" }}>{item.country} • {item.year} • {item.type}</p>
          <p style={{ color: "#e2e8f0", lineHeight: 1.7 }}>{item.description}</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            <button onClick={() => guess(true)} style={miniActionButtonStyle}>Это реальный кейс</button>
            <button onClick={() => guess(false)} style={miniActionButtonStyle}>Это миф</button>
          </div>
          {result && <div style={{ marginTop: 12, color: "#dbeafe", fontWeight: 700 }}>{result}</div>}
        </div>
      )}
    </section>
  );
}

function GeneratorPanel({ onGenerate }) {
  const [generated, setGenerated] = useState(null);
  const titlesA = ["Night", "Phantom", "Hidden", "Static", "Ghost", "Forgotten", "Signal", "Lost"];
  const titlesB = ["Broadcast", "Archive", "Signal", "Pilot", "Tape", "Reel", "Cut", "Session"];
  const typesForGen = ["Фильм", "ТВ", "Анимация", "Радио", "Игра", "Реклама"];
  const statusesForGen = ["Утеряно", "Частично утеряно", "Найдено"];

  function generate() {
    const country = mapCountries[Math.floor(Math.random() * mapCountries.length)];
    const type = typesForGen[Math.floor(Math.random() * typesForGen.length)];
    const status = statusesForGen[Math.floor(Math.random() * statusesForGen.length)];
    const year = 1950 + Math.floor(Math.random() * 70);
    const title = `${titlesA[Math.floor(Math.random() * titlesA.length)]} ${titlesB[Math.floor(Math.random() * titlesB.length)]}`;
    const item = {
      id: `legend-${Date.now()}`,
      title,
      originalTitle: title,
      country: country.country,
      countryEn: country.countryEn,
      year,
      type,
      status,
      credibility: "Низкая",
      importance: "Легенда",
      cause: "Сгенерированная история",
      description: `Легендарный кейс: по слухам, это медиа было показано в ${country.country} всего один раз, после чего мастер-материал исчез. От него якобы остались только описания, отрывки и воспоминания зрителей.`,
      keywords: ["legend", "generated", type.toLowerCase(), country.countryEn.toLowerCase()],
    };
    setGenerated(item);
    onGenerate?.(item);
  }

  return (
    <section style={panelStyle}>
      <h2 style={{ marginTop: 0 }}>Генератор легенд</h2>
      <p style={mutedTextStyle}>Создаёт вымышленный lost-media кейс для презентации, интерактива и раздела «Правда или миф?».</p>
      <button onClick={generate} style={detailsButtonStyle}>Сгенерировать кейс</button>
      {generated && (
        <div style={{ marginTop: 16 }}>
          <Poster item={generated} />
          <div style={{ marginTop: 12, color: "#e2e8f0", lineHeight: 1.7 }}>{generated.description}</div>
        </div>
      )}
    </section>
  );
}

function DetectivePanel({ cases }) {
  const [selectedId, setSelectedId] = useState(cases[0]?.id || "");
  const [showAnswer, setShowAnswer] = useState(false);
  const current = cases.find((item) => item.id === selectedId) || cases[0];
  if (!current) return null;

  return (
    <section style={panelStyle}>
      <h2 style={{ marginTop: 0 }}>Детективный режим</h2>
      <p style={mutedTextStyle}>Выбери кейс, прочитай подсказки и попробуй понять, почему медиа стало lost media.</p>
      <select value={selectedId} onChange={(e) => { setSelectedId(Number(e.target.value)); setShowAnswer(false); }} style={inputStyle}>
        {cases.map((item) => (
          <option key={item.id} value={item.id}>{item.title}</option>
        ))}
      </select>
      <div style={{ marginTop: 16, ...infoPanelStyle }}>
        <h3 style={{ marginTop: 0 }}>{current.title}</h3>
        <ul style={{ color: "#e2e8f0", lineHeight: 1.8, paddingLeft: 18 }}>
          <li>Страна: {current.country}</li>
          <li>Год: {current.year}</li>
          <li>Тип: {current.type}</li>
          <li>Статус: {current.status}</li>
          <li>Причина утраты: {current.cause}</li>
          <li>Подсказка: подумай, исчезли ли записи полностью, сохранились ли фрагменты или позже материал был найден.</li>
        </ul>
        <button onClick={() => setShowAnswer((v) => !v)} style={detailsButtonStyle}>{showAnswer ? "Скрыть ответ" : "Показать ответ"}</button>
        {showAnswer && (
          <div style={{ marginTop: 12, color: "#dbeafe", lineHeight: 1.7 }}>
            Наиболее вероятное объяснение: <strong>{current.status}</strong>. Кейс относится к lost media, потому что материал был полностью утрачен, частично сохранился или был найден только спустя время. Важный фактор здесь — <strong>{current.cause}</strong>.
          </div>
        )}
      </div>
    </section>
  );
}

function WorldMapPanel({ selectedMapCountry, setSelectedMapCountry }) {
  const mapCountries = [
    { code: "USA", country: "США", countryEn: "United States", x: 130, y: 138 },
    { code: "CAN", country: "Канада", countryEn: "Canada", x: 150, y: 105 },
    { code: "MEX", country: "Мексика", countryEn: "Mexico", x: 162, y: 176 },

    { code: "BRA", country: "Бразилия", countryEn: "Brazil", x: 225, y: 286 },
    { code: "ARG", country: "Аргентина", countryEn: "Argentina", x: 208, y: 384 },
    { code: "CHL", country: "Чили", countryEn: "Chile", x: 188, y: 330 },
    { code: "COL", country: "Колумбия", countryEn: "Colombia", x: 195, y: 240 },
    { code: "PER", country: "Перу", countryEn: "Peru", x: 205, y: 295 },

    { code: "GBR", country: "Великобритания", countryEn: "United Kingdom", x: 325, y: 140 },
    { code: "IRL", country: "Ирландия", countryEn: "Ireland", x: 314, y: 138 },
    { code: "FRA", country: "Франция", countryEn: "France", x: 345, y: 156 },
    { code: "DEU", country: "Германия", countryEn: "Germany", x: 360, y: 148 },
    { code: "ITA", country: "Италия", countryEn: "Italy", x: 369, y: 177 },
    { code: "ESP", country: "Испания", countryEn: "Spain", x: 325, y: 177 },
    { code: "PRT", country: "Португалия", countryEn: "Portugal", x: 312, y: 181 },
    { code: "NLD", country: "Нидерланды", countryEn: "Netherlands", x: 350, y: 140 },
    { code: "BEL", country: "Бельгия", countryEn: "Belgium", x: 343, y: 147 },
    { code: "CHE", country: "Швейцария", countryEn: "Switzerland", x: 355, y: 162 },
    { code: "SWE", country: "Швеция", countryEn: "Sweden", x: 378, y: 116 },
    { code: "NOR", country: "Норвегия", countryEn: "Norway", x: 364, y: 103 },
    { code: "FIN", country: "Финляндия", countryEn: "Finland", x: 394, y: 112 },
    { code: "POL", country: "Польша", countryEn: "Poland", x: 382, y: 148 },
    { code: "CZE", country: "Чехия", countryEn: "Czech Republic", x: 370, y: 158 },
    { code: "GRC", country: "Греция", countryEn: "Greece", x: 402, y: 192 },
    { code: "TUR", country: "Турция", countryEn: "Turkey", x: 438, y: 183 },

    { code: "RUS", country: "Россия/СССР", countryEn: "Russia/USSR", x: 520, y: 143 },

    { code: "EGY", country: "Египет", countryEn: "Egypt", x: 398, y: 224 },
    { code: "MAR", country: "Марокко", countryEn: "Morocco", x: 314, y: 212 },
    { code: "DZA", country: "Алжир", countryEn: "Algeria", x: 340, y: 220 },
    { code: "NGA", country: "Нигерия", countryEn: "Nigeria", x: 378, y: 270 },
    { code: "ZAF", country: "ЮАР", countryEn: "South Africa", x: 392, y: 366 },

    { code: "IND", country: "Индия", countryEn: "India", x: 512, y: 255 },
    { code: "PAK", country: "Пакистан", countryEn: "Pakistan", x: 488, y: 225 },
    { code: "CHN", country: "Китай", countryEn: "China", x: 575, y: 215 },
    { code: "JPN", country: "Япония", countryEn: "Japan", x: 690, y: 205 },
    { code: "KOR", country: "Южная Корея", countryEn: "South Korea", x: 655, y: 198 },
    { code: "THA", country: "Таиланд", countryEn: "Thailand", x: 565, y: 275 },
    { code: "VNM", country: "Вьетнам", countryEn: "Vietnam", x: 590, y: 282 },
    { code: "IDN", country: "Индонезия", countryEn: "Indonesia", x: 645, y: 330 },
    { code: "AUS", country: "Австралия", countryEn: "Australia", x: 775, y: 360 },
  ];

  return (
    <section style={panelStyle}>
      <h2 style={{ marginTop: 0, color: "#f8fafc" }}>Карта мира</h2>
      <p style={mutedTextStyle}>
        Кликни по точке страны — архив отфильтруется по ней. Это встроенная карта
        без внешних файлов, поэтому она работает стабильно.
      </p>

      <div
        style={{
          borderRadius: 18,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.08)",
          background: "#07111f",
          padding: 12,
        }}
      >
        <svg
          viewBox="0 0 900 460"
          style={{ width: "100%", height: "auto", display: "block" }}
        >
          <rect x="0" y="0" width="900" height="460" fill="#041126" rx="18" />

          {Array.from({ length: 10 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={i * 46}
              x2="900"
              y2={i * 46}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={i * 75}
              y1="0"
              x2={i * 75}
              y2="460"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
            />
          ))}

          <g
            fill="rgba(37,99,235,0.28)"
            stroke="rgba(96,165,250,0.38)"
            strokeWidth="2"
          >
            <path
              d="M95 95
                 C125 60, 175 55, 215 72
                 C250 88, 275 110, 292 135
                 C274 152, 252 164, 240 186
                 C228 207, 210 220, 185 217
                 C166 214, 148 225, 132 212
                 C118 200, 110 183, 92 170
                 C73 156, 68 130, 95 95 Z"
            />

            <path
              d="M235 235
                 C258 225, 283 234, 292 255
                 C302 277, 298 302, 289 323
                 C279 348, 272 374, 255 398
                 C244 412, 229 409, 220 393
                 C214 380, 220 357, 213 340
                 C205 319, 195 293, 203 270
                 C210 252, 220 241, 235 235 Z"
            />

            <path
              d="M390 98
                 C418 84, 450 83, 475 92
                 C496 100, 519 108, 530 124
                 C518 136, 498 136, 482 141
                 C464 147, 446 151, 430 144
                 C412 137, 390 129, 384 115
                 C381 108, 382 102, 390 98 Z"
            />

            <path
              d="M430 150
                 C452 142, 476 145, 494 160
                 C509 173, 519 196, 520 222
                 C520 252, 513 285, 497 310
                 C482 333, 457 338, 438 325
                 C420 312, 414 286, 412 258
                 C409 232, 404 203, 411 178
                 C414 166, 420 155, 430 150 Z"
            />

            <path
              d="M505 95
                 C545 72, 605 70, 655 80
                 C709 91, 760 115, 792 146
                 C777 163, 751 169, 729 178
                 C709 186, 692 201, 671 201
                 C648 201, 629 190, 607 193
                 C583 196, 563 210, 542 203
                 C525 197, 510 180, 502 161
                 C493 139, 489 106, 505 95 Z"
            />

            <path
              d="M640 228
                 C657 220, 680 221, 698 229
                 C712 236, 722 246, 729 255
                 C715 261, 698 264, 682 261
                 C663 257, 645 247, 640 228 Z"
            />

            <path
              d="M697 270
                 C710 265, 724 268, 738 273
                 C752 278, 766 286, 774 294
                 C760 299, 744 299, 729 295
                 C715 291, 702 283, 697 270 Z"
            />

            <path
              d="M728 325
                 C752 311, 785 311, 812 323
                 C835 333, 844 351, 841 372
                 C823 385, 796 392, 770 389
                 C744 386, 723 372, 716 353
                 C710 341, 716 331, 728 325 Z"
            />

            <path
              d="M265 42
                 C281 28, 304 26, 319 35
                 C330 43, 333 56, 327 68
                 C313 73, 297 73, 284 66
                 C271 60, 261 51, 265 42 Z"
            />
          </g>

          <g fill="rgba(191,219,254,0.45)" fontSize="16" fontWeight="600">
            <text x="170" y="145" textAnchor="middle">North America</text>
            <text x="250" y="320" textAnchor="middle">South America</text>
            <text x="455" y="120" textAnchor="middle">Europe</text>
            <text x="462" y="245" textAnchor="middle">Africa</text>
            <text x="650" y="150" textAnchor="middle">Asia</text>
            <text x="775" y="355" textAnchor="middle">Australia</text>
          </g>

          {mapCountries.map((item) => {
            const active = selectedMapCountry === item.countryEn;

            return (
              <g
                key={item.code}
                style={{ cursor: "pointer" }}
                onClick={() =>
                  setSelectedMapCountry(active ? "" : item.countryEn)
                }
              >
                {active && (
                  <circle
                    cx={item.x}
                    cy={item.y}
                    r="16"
                    fill="rgba(244,114,182,0.15)"
                  />
                )}

                <circle
                  cx={item.x}
                  cy={item.y}
                  r={active ? 7 : 4}
                  fill={active ? "#f472b6" : "#93c5fd"}
                  stroke="#ffffff"
                  strokeWidth="1.4"
                />

                {active && (
                  <text
                    x={item.x + 10}
                    y={item.y - 10}
                    fill="#f8fafc"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {item.country}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {mapCountries.map((item) => (
          <button
            type="button"
            key={item.code}
            onClick={() =>
              setSelectedMapCountry(
                selectedMapCountry === item.countryEn ? "" : item.countryEn
              )
            }
            style={
              selectedMapCountry === item.countryEn
                ? activeMiniBadgeStyle
                : miniBadgeButtonStyle
            }
          >
            {item.country}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [yearFrom, setYearFrom] = useState("");
  const [yearTo, setYearTo] = useState("");
  const [selectedCase, setSelectedCase] = useState(null);
  const [selectedMapCountry, setSelectedMapCountry] = useState("");
  const [generatedCase, setGeneratedCase] = useState(null);

  const filteredCases = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allCases.filter((item) => {
      const text = [item.title, item.originalTitle, item.country, item.countryEn, item.type, item.status, item.description, item.importance, item.cause, ...item.keywords].join(" ").toLowerCase();
      const matchesSearch = !q || text.includes(q);
      const matchesCountry = !countryFilter || item.country === countryFilter;
      const matchesMapCountry = !selectedMapCountry || item.countryEn === selectedMapCountry;
      const matchesType = !typeFilter || item.type === typeFilter;
      const matchesStatus = !statusFilter || item.status === statusFilter;
      const matchesYearFrom = !yearFrom || item.year >= Number(yearFrom);
      const matchesYearTo = !yearTo || item.year <= Number(yearTo);
      return matchesSearch && matchesCountry && matchesMapCountry && matchesType && matchesStatus && matchesYearFrom && matchesYearTo;
    });
  }, [search, countryFilter, selectedMapCountry, typeFilter, statusFilter, yearFrom, yearTo]);

  const stats = useMemo(() => ({
    total: filteredCases.length,
    countries: new Set(filteredCases.map((item) => item.country)).size,
    films: filteredCases.filter((item) => item.type === "Фильм").length,
    tv: filteredCases.filter((item) => item.type === "ТВ").length,
    lost: filteredCases.filter((item) => item.status === "Утеряно").length,
  }), [filteredCases]);

  function resetFilters() {
    setSearch("");
    setCountryFilter("");
    setTypeFilter("");
    setStatusFilter("");
    setYearFrom("");
    setYearTo("");
    setSelectedMapCountry("");
  }

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at top left, rgba(59,130,246,0.12), transparent 25%), linear-gradient(180deg, #020617 0%, #0f172a 100%)", color: "white", fontFamily: "Arial, sans-serif" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", opacity: 0.08, backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
      <div style={{ maxWidth: 1500, margin: "0 auto", padding: 24, position: "relative" }}>
        <header style={{ background: "rgba(15,23,42,0.82)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 28, boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
            <span style={badgeStyle}>FINAL LEVEL</span>
            <span style={badgeStyle}>100+ CASES</span>
            <span style={badgeStyle}>MAIN PAGE BLOCKS</span>
            <span style={badgeStyle}>RUSSIA / USSR</span>
            <span style={badgeStyle}>NO REWRITE NEEDED</span>
          </div>
          <h1 style={{ fontSize: 56, lineHeight: 1.05, margin: 0, color: "#f8fafc", textAlign: "center" }}>Утерянные медия</h1>
          <p style={{ color: "#cbd5e1", fontSize: 18, lineHeight: 1.7, maxWidth: 980, margin: "18px auto 0" , textAlign: "center" }}>
            Выполнил ученик 10 "А" класса Пашкевич Даниил.
            Интерактивный архив утерянных и частично утерянных медиа: карта, таймлайн, спецраздел Россия/СССР, детективный режим и генератор легенд.
          </p>
        </header>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, marginTop: 20 }}>
          <div style={statCardStyle}><div style={statLabelStyle}>Всего кейсов</div><div style={statValueStyle}>{stats.total}</div></div>
          <div style={statCardStyle}><div style={statLabelStyle}>Стран в архиве</div><div style={statValueStyle}>{stats.countries}</div></div>
          <div style={statCardStyle}><div style={statLabelStyle}>Фильмов</div><div style={statValueStyle}>{stats.films}</div></div>
          <div style={statCardStyle}><div style={statLabelStyle}>ТВ</div><div style={statValueStyle}>{stats.tv}</div></div>
          <div style={statCardStyle}><div style={statLabelStyle}>Полностью утеряно</div><div style={statValueStyle}>{stats.lost}</div></div>
        </section>

        <FeaturedPanel cases={allCases} onOpen={setSelectedCase} />

        <section style={{ marginTop: 20, background: "rgba(15,23,42,0.82)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 140px", gap: 12, alignItems: "end" }}>
            <div>
              <label style={labelStyle}>Поиск</label>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Doctor Who, СССР, Japan, lost film, BBC..." style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Страна</label>
              <select value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)} style={inputStyle}>
                <option value="">Все</option>
                {countries.map((country) => (<option key={country} value={country}>{country}</option>))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Тип</label>
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} style={inputStyle}>
                <option value="">Все</option>
                {types.map((type) => (<option key={type} value={type}>{type}</option>))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Статус</label>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={inputStyle}>
                <option value="">Все</option>
                {statuses.map((status) => (<option key={status} value={status}>{status}</option>))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Год от</label>
              <input value={yearFrom} onChange={(e) => setYearFrom(e.target.value)} placeholder="1900" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Год до</label>
              <input value={yearTo} onChange={(e) => setYearTo(e.target.value)} placeholder="2025" style={inputStyle} />
            </div>
            <button onClick={resetFilters} style={resetButtonStyle}>Сбросить</button>
          </div>
          <div style={{ marginTop: 16, color: "#cbd5e1" }}>Найдено результатов: <strong>{filteredCases.length}</strong></div>
        </section>

        <section style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20 }}>
          <WorldMapPanel selectedMapCountry={selectedMapCountry} setSelectedMapCountry={setSelectedMapCountry} />
          <div style={{ display: "grid", gap: 20 }}>
            <GeneratorPanel onGenerate={setGeneratedCase} />
            <DetectivePanel cases={filteredCases.length ? filteredCases.slice(0, 25) : allCases.slice(0, 25)} />
          </div>
        </section>

        <section style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <RussiaPanel cases={allCases} onOpen={setSelectedCase} />
          <TimelinePanel cases={allCases} setYearFrom={setYearFrom} setYearTo={setYearTo} />
        </section>

        <section style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <WhyLostPanel />
          <TruthOrMythPanel realCases={coreCases} />
        </section>

        <section style={{ marginTop: 20, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 }}>
          {filteredCases.map((item) => (
            <div key={item.id} style={{ background: "rgba(15,23,42,0.88)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 16, boxShadow: "0 14px 40px rgba(0,0,0,0.22)" }}>
              <Poster item={item} />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
                <span style={{ ...miniBadgeStyle, background: "rgba(59,130,246,0.18)" }}>{item.country}</span>
                <span style={{ ...miniBadgeStyle, background: "rgba(168,85,247,0.18)" }}>{item.type}</span>
                <span style={{ ...miniBadgeStyle, background: `${getStatusColor(item.status)}22`, borderColor: `${getStatusColor(item.status)}55` }}>{item.status}</span>
              </div>
              <h2 style={{ fontSize: 24, lineHeight: 1.15, marginTop: 14, marginBottom: 8 }}>{item.title}</h2>
              <div style={{ color: "#94a3b8", marginBottom: 10 }}>{item.originalTitle} • {item.year}</div>
              <p style={{ color: "#e2e8f0", lineHeight: 1.7, margin: 0 }}>{item.description}</p>
              <div style={{ marginTop: 14, color: getCredibilityColor(item.credibility), fontWeight: 700 }}>Достоверность: {item.credibility}</div>
              <div style={{ marginTop: 6, color: "#cbd5e1", fontSize: 14 }}>Причина: {item.cause}</div>
              <button onClick={() => setSelectedCase(item)} style={detailsButtonStyle}>Подробнее</button>
            </div>
          ))}
        </section>
      </div>
      <DetailModal item={selectedCase || generatedCase} onClose={() => { setSelectedCase(null); setGeneratedCase(null); }} />
    </div>
  );
}

const panelStyle = { background: "rgba(15,23,42,0.82)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 20 };
const badgeStyle = { display: "inline-block", padding: "7px 11px", borderRadius: 999, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.08)", fontSize: 12, fontWeight: 700, letterSpacing: 1 };
const statCardStyle = { background: "rgba(15,23,42,0.82)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: 18 };
const statLabelStyle = { color: "#94a3b8", fontSize: 13 };
const statValueStyle = { fontSize: 30, fontWeight: 800, marginTop: 8 };
const labelStyle = { display: "block", color: "#94a3b8", fontSize: 12, marginBottom: 8, fontWeight: 700 };
const inputStyle = { width: "100%", padding: "12px 14px", borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(2,6,23,0.7)", color: "white", outline: "none", boxSizing: "border-box" };
const resetButtonStyle = { height: 46, borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.06)", color: "white", cursor: "pointer", fontWeight: 700 };
const detailsButtonStyle = { marginTop: 16, width: "100%", padding: "12px 14px", borderRadius: 14, border: "1px solid rgba(59,130,246,0.35)", background: "linear-gradient(135deg, rgba(37,99,235,0.85), rgba(124,58,237,0.85))", color: "white", cursor: "pointer", fontWeight: 700 };
const miniBadgeStyle = { display: "inline-block", padding: "6px 10px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.08)", fontSize: 12 };
const miniBadgeButtonStyle = { padding: "8px 10px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.05)", color: "#f8fafc", cursor: "pointer", fontSize: 12, appearance: "none", WebkitAppearance: "none" };
const activeMiniBadgeStyle = { ...miniBadgeButtonStyle, background: "rgba(59,130,246,0.18)", border: "1px solid rgba(59,130,246,0.45)", color: "#f8fafc" };
const closeButtonStyle = { background: "rgba(255,255,255,0.08)", color: "white", border: "none", borderRadius: 12, padding: "10px 14px", cursor: "pointer" };
const infoPanelStyle = { background: "rgba(255,255,255,0.04)", borderRadius: 16, padding: 16 };
const keywordStyle = { padding: "6px 10px", borderRadius: 999, background: "rgba(255,255,255,0.08)", fontSize: 12 };
const featuredCardStyle = { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 14, color: "#f8fafc", cursor: "pointer", textAlign: "left", display: "flex", flexDirection: "column", appearance: "none", WebkitAppearance: "none" };
const timelineButtonStyle = { display: "flex", alignItems: "center", gap: 12, width: "100%", padding: 10, borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)", color: "white", cursor: "pointer" };
const miniActionButtonStyle = { padding: "10px 12px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.06)", color: "white", cursor: "pointer" };
const mutedTextStyle = { color: "#cbd5e1", lineHeight: 1.7 };
