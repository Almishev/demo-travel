const photo = (id) => `/pictures/${id}.jpg`;

export const demoGroups = [
  { slug: "pochivki", name: "Почивки", kind: "country", travelType: "vacation" },
  { slug: "ekskurzii", name: "Екскурзии", kind: "country", travelType: "excursion" },
  { slug: "hoteli", name: "Хотели", kind: "children" },
  { slug: "uchenicheski", name: "Ученически екскурзии", kind: "children" },
  { slug: "specialni", name: "Специални оферти", kind: "children" },
];

export const demoCategories = [
  { slug: "more-balgaria", name: "На море в България", parent: "hoteli" },
  { slug: "spa-balgaria", name: "На СПА в България", parent: "hoteli" },
  { slug: "planina-balgaria", name: "На планина в България", parent: "hoteli" },
  { slug: "drugi-gradove", name: "Други градове в България", parent: "hoteli" },
  { slug: "more-gurcia", name: "Море в Гърция", parent: "hoteli" },
  { slug: "more-turcia", name: "Море в Турция", parent: "hoteli" },
  { slug: "ednodnevni", name: "Еднодневни екскурзии", parent: "uchenicheski" },
  { slug: "lageri", name: "Ученически лагери", parent: "uchenicheski" },
  { slug: "obrazovatelni", name: "Проект „Образователни маршрути в България“", parent: "uchenicheski" },
  { slug: "individualni", name: "Индивидуални предложения", parent: "uchenicheski" },
  { slug: "ekzotika", name: "Екзотика", parent: "specialni" },
  { slug: "praznichni", name: "Празнични оферти", parent: "specialni" },
  { slug: "tradicia", name: "Докосни традицията", parent: "specialni" },
];

function trip(data) {
  return {
    maxSeats: 40,
    availableSeats: 18,
    departureCity: "София",
    status: "published",
    isFeatured: false,
    transport: data.destinationCountry === "България" ? "Автобус" : "Самолет",
    ...data,
    currency: "EUR",
    price: typeof data.price === "number" ? Math.round(data.price / 1.95583) : data.price,
    _id: data.slug,
  };
}

export const demoTrips = [
  trip({
    slug: "santorini-2027",
    title: "Санторини — бяло и синьо над калдерата",
    description: "Седем дни на Санторини с настаняване в Фира, разходка до Ия и свободно време за плажовете на острова.",
    destinationCountry: "Гърция",
    destinationCity: "Санторини",
    startDate: "2027-06-12",
    endDate: "2027-06-19",
    durationDays: 7,
    price: 1480,
    travelType: "vacation",
    isFeatured: true,
    images: [photo(1010657), photo(1285625)],
  }),
  trip({
    slug: "krit-2027",
    title: "Крит — море и стари градове",
    description: "Почивка в Ретимно с посещение на Ханья и Кносос. Подходяща за семейства.",
    destinationCountry: "Гърция",
    destinationCity: "Крит",
    startDate: "2027-07-03",
    endDate: "2027-07-10",
    durationDays: 7,
    price: 1120,
    travelType: "vacation",
    images: [photo(1450360), photo(189296)],
  }),
  trip({
    slug: "antalya-2027",
    title: "Анталия — all inclusive на средиземно море",
    description: "Хотел на първа линия в Анталия, с басейн, анимация и включени хранения.",
    destinationCountry: "Турция",
    destinationCity: "Анталия",
    startDate: "2027-06-20",
    endDate: "2027-06-27",
    durationDays: 7,
    price: 980,
    travelType: "vacation",
    isFeatured: true,
    images: [photo(258154), photo(261102)],
  }),
  trip({
    slug: "istanbul-pochivka-2027",
    title: "Истанбул — уикенд между два континента",
    description: "Три нощувки в центъра, разходка по Босфора и свободно време за базарите.",
    destinationCountry: "Турция",
    destinationCity: "Истанбул",
    startDate: "2027-04-16",
    endDate: "2027-04-19",
    durationDays: 4,
    price: 640,
    travelType: "vacation",
    images: [photo(1549326)],
  }),
  trip({
    slug: "rim-pochivka-2027",
    title: "Рим — пролетна почивка",
    description: "Четири дни в Рим с настаняване близо до центъра и време за Колизеума и Ватикана.",
    destinationCountry: "Италия",
    destinationCity: "Рим",
    startDate: "2027-04-02",
    endDate: "2027-04-06",
    durationDays: 5,
    price: 890,
    travelType: "vacation",
    isFeatured: true,
    images: [photo(1797158), photo(2064827)],
  }),
  trip({
    slug: "amalfi-2027",
    title: "Амалфи — крайбрежие и лимонови градини",
    description: "Почивка по крайбрежието на Амалфи с ден в Позитано.",
    destinationCountry: "Италия",
    destinationCity: "Амалфи",
    startDate: "2027-09-04",
    endDate: "2027-09-10",
    durationDays: 7,
    price: 1560,
    travelType: "vacation",
    images: [photo(2064827)],
  }),
  trip({
    slug: "atina-ekskurzia-2027",
    title: "Атина и нос Сунион",
    description: "Тридневна екскурзия: Акрополът, Плана и залез на нос Сунион.",
    destinationCountry: "Гърция",
    destinationCity: "Атина",
    startDate: "2027-05-14",
    endDate: "2027-05-16",
    durationDays: 3,
    price: 420,
    travelType: "excursion",
    isFeatured: true,
    images: [photo(1285625)],
  }),
  trip({
    slug: "meteora-2027",
    title: "Метеора — манастири над скалите",
    description: "Екскурзия до Метеора с водач и време за два манастира.",
    destinationCountry: "Гърция",
    destinationCity: "Метеора",
    startDate: "2027-05-28",
    endDate: "2027-05-30",
    durationDays: 3,
    price: 390,
    travelType: "excursion",
    images: [photo(417173)],
  }),
  trip({
    slug: "kapadokia-2027",
    title: "Кападокия — долини и подземни градове",
    description: "Четиридневна екскурзия в Кападокия с нощувки в Гьореме.",
    destinationCountry: "Турция",
    destinationCity: "Кападокия",
    startDate: "2027-09-17",
    endDate: "2027-09-20",
    durationDays: 4,
    price: 720,
    travelType: "excursion",
    images: [photo(2325446)],
  }),
  trip({
    slug: "istanbul-ekskurzia-2027",
    title: "Истанбул с водач",
    description: "Света София, Синята джамия и круиз по Босфора в рамките на три дни.",
    destinationCountry: "Турция",
    destinationCity: "Истанбул",
    startDate: "2027-03-19",
    endDate: "2027-03-21",
    durationDays: 3,
    price: 510,
    travelType: "excursion",
    images: [photo(2044434)],
  }),
  trip({
    slug: "rim-ekskurzia-2027",
    title: "Рим — класически маршрут",
    description: "Екскурзия с водач: Колизеум, Римски форум и фонтаните в центъра.",
    destinationCountry: "Италия",
    destinationCity: "Рим",
    startDate: "2027-10-08",
    endDate: "2027-10-11",
    durationDays: 4,
    price: 760,
    travelType: "excursion",
    images: [photo(2225442)],
  }),
  trip({
    slug: "florencia-2027",
    title: "Флоренция и Пиза",
    description: "Уикенд във Флоренция с кратка спирка в Пиза.",
    destinationCountry: "Италия",
    destinationCity: "Флоренция",
    startDate: "2027-10-22",
    endDate: "2027-10-25",
    durationDays: 4,
    price: 690,
    travelType: "excursion",
    images: [photo(1797161)],
  }),
  trip({
    slug: "slanchev-bryag-2027",
    title: "Слънчев бряг — хотел на морето",
    description: "Седем нощувки в Слънчев бряг, закуска и чадър на плажа.",
    destinationCountry: "България",
    destinationCity: "Слънчев бряг",
    categorySlug: "more-balgaria",
    startDate: "2027-07-11",
    endDate: "2027-07-18",
    durationDays: 7,
    price: 740,
    travelType: "vacation",
    images: [photo(457882)],
  }),
  trip({
    slug: "velingrad-spa-2027",
    title: "Велинград — СПА уикенд",
    description: "Две нощувки със закуска, минерален басейн и една процедура.",
    destinationCountry: "България",
    destinationCity: "Велинград",
    categorySlug: "spa-balgaria",
    startDate: "2027-02-12",
    endDate: "2027-02-14",
    durationDays: 3,
    price: 280,
    travelType: "vacation",
    images: [photo(3757942)],
  }),
  trip({
    slug: "bansko-2027",
    title: "Банско — планина и стария град",
    description: "Четири дни в Банско с възможност за лифт и разходка в стария град.",
    destinationCountry: "България",
    destinationCity: "Банско",
    categorySlug: "planina-balgaria",
    startDate: "2027-01-22",
    endDate: "2027-01-25",
    durationDays: 4,
    price: 360,
    travelType: "vacation",
    images: [photo(753626)],
  }),
  trip({
    slug: "plovdiv-2027",
    title: "Пловдив — капана и старинен театър",
    description: "Уикенд в Пловдив с нощувка в центъра и разходка по Главната.",
    destinationCountry: "България",
    destinationCity: "Пловдив",
    categorySlug: "drugi-gradove",
    startDate: "2027-05-07",
    endDate: "2027-05-09",
    durationDays: 3,
    price: 240,
    travelType: "city-break",
    images: [photo(1534560)],
  }),
  trip({
    slug: "halkidiki-2027",
    title: "Халкидики — море и борови плажове",
    description: "Хотел в Халкидики, на няколко минути от плажа.",
    destinationCountry: "Гърция",
    destinationCity: "Халкидики",
    categorySlug: "more-gurcia",
    startDate: "2027-08-01",
    endDate: "2027-08-08",
    durationDays: 7,
    price: 990,
    travelType: "vacation",
    images: [photo(237272)],
  }),
  trip({
    slug: "bodrum-2027",
    title: "Бодрум — море и марина",
    description: "Почивка в Бодрум с изглед към залива и ден за лодка.",
    destinationCountry: "Турция",
    destinationCity: "Бодрум",
    categorySlug: "more-turcia",
    startDate: "2027-08-15",
    endDate: "2027-08-22",
    durationDays: 7,
    price: 1180,
    travelType: "vacation",
    images: [photo(248797)],
  }),
  trip({
    slug: "rila-eden-den",
    title: "Еднодневна екскурзия до Рилския манастир",
    description: "За училища: транспорт, водач и време в манастира. Тръгване рано сутрин.",
    destinationCountry: "България",
    destinationCity: "Рила",
    categorySlug: "ednodnevni",
    departureCity: "Гоце Делчев",
    startDate: "2027-05-21",
    endDate: "2027-05-21",
    durationDays: 1,
    price: 45,
    travelType: "excursion",
    maxSeats: 50,
    availableSeats: 32,
    images: [photo(417173)],
  }),
  trip({
    slug: "lager-more-2027",
    title: "Ученически лагер на море",
    description: "Седем дни на море за ученици, с аниматори и пълно изхранване.",
    destinationCountry: "България",
    destinationCity: "Слънчев бряг",
    categorySlug: "lageri",
    startDate: "2027-06-28",
    endDate: "2027-07-04",
    durationDays: 7,
    price: 520,
    travelType: "excursion",
    images: [photo(457882)],
  }),
  trip({
    slug: "obrazovatelni-tarnovo",
    title: "Образователен маршрут: Велико Търново и Арбанаси",
    description: "Двудневна програма за училища по проекта „Образователни маршрути в България“.",
    destinationCountry: "България",
    destinationCity: "Велико Търново",
    categorySlug: "obrazovatelni",
    startDate: "2027-04-23",
    endDate: "2027-04-24",
    durationDays: 2,
    price: 160,
    travelType: "excursion",
    images: [photo(2387873)],
  }),
  trip({
    slug: "individualno-pirin",
    title: "Индивидуална програма в Пирин",
    description: "Предложение по заявка за клас или група: маршрут, нощувка и водач.",
    destinationCountry: "България",
    destinationCity: "Пирин",
    categorySlug: "individualni",
    departureCity: "Гоце Делчев",
    startDate: "2027-09-11",
    endDate: "2027-09-12",
    durationDays: 2,
    price: 190,
    travelType: "excursion",
    images: [photo(753626)],
  }),
  trip({
    slug: "maldivi-2027",
    title: "Малдиви — екзотична почивка",
    description: "Десет дни на атола с бунгало над водата. Дълъг преход, спокойно море.",
    destinationCountry: "Малдиви",
    destinationCity: "Мале",
    categorySlug: "ekzotika",
    startDate: "2027-11-05",
    endDate: "2027-11-14",
    durationDays: 10,
    price: 4200,
    travelType: "vacation",
    isFeatured: true,
    images: [photo(1268871)],
  }),
  trip({
    slug: "koleda-viyana",
    title: "Коледни базари във Виена",
    description: "Празничен уикенд с коледните базари и една вечер в центъра.",
    destinationCountry: "Австрия",
    destinationCity: "Виена",
    categorySlug: "praznichni",
    startDate: "2027-12-10",
    endDate: "2027-12-13",
    durationDays: 4,
    price: 680,
    travelType: "excursion",
    images: [photo(1659438)],
  }),
  trip({
    slug: "koprivshtitsa-tradicia",
    title: "Копривщица — докосни традицията",
    description: "Еднодневна програма с възрожденски къщи, разказ за обичаите и обяд.",
    destinationCountry: "България",
    destinationCity: "Копривщица",
    categorySlug: "tradicia",
    startDate: "2027-05-02",
    endDate: "2027-05-02",
    durationDays: 1,
    price: 55,
    travelType: "excursion",
    images: [photo(2356045)],
  }),
];

export function categoryBySlug(slug) {
  const child = demoCategories.find((category) => category.slug === slug);
  if (child) {
    const parent = demoGroups.find((group) => group.slug === child.parent) || null;
    return { ...child, parent };
  }
  const group = demoGroups.find((item) => item.slug === slug);
  return group ? { ...group, parent: null } : null;
}

export function tripsForCategory(slug) {
  const category = categoryBySlug(slug);
  if (!category) return [];
  if (category.kind === "country") {
    return demoTrips.filter((item) => item.travelType === category.travelType && !item.categorySlug);
  }
  if (category.parent) {
    return demoTrips.filter((item) => item.categorySlug === slug);
  }
  return demoTrips.filter((item) => {
    const child = demoCategories.find((entry) => entry.slug === item.categorySlug);
    return child?.parent === slug || item.travelType === category.travelType;
  });
}

export function tripsForCountry(country, travelType) {
  return demoTrips.filter((item) => {
    if (item.destinationCountry !== country) return false;
    if (travelType && item.travelType !== travelType) return false;
    return true;
  });
}

export function tripsForDestinationName(name, travelType) {
  const byCountry = tripsForCountry(name, travelType);
  if (byCountry.length) return byCountry;
  return demoTrips.filter((item) => {
    const combined = `${item.destinationCountry} ${item.destinationCity || ""}`.replace(/\s+/g, " ").trim();
    if (combined !== name) return false;
    if (travelType && item.travelType !== travelType) return false;
    return true;
  });
}

export function findDemoTrip(slug) {
  return demoTrips.find((item) => item.slug === slug || item._id === slug) || null;
}

const monthNames = ["януари", "февруари", "март", "април", "май", "юни", "юли", "август", "септември", "октомври", "ноември", "декември"];

export function monthLabel(value) {
  const [year, month] = String(value || "").split("-");
  const index = Number(month) - 1;
  if (!year || index < 0 || index > 11) return value;
  return `${monthNames[index]} ${year}`;
}

function monthKey(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value).slice(0, 7);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function searchOptionsFromTrips(trips) {
  const places = trips
    .filter((item) => item.destinationCountry)
    .map((item) => ({ country: item.destinationCountry, city: item.destinationCity || "" }));
  return {
    places,
    transports: [...new Set(trips.map((item) => item.transport).filter(Boolean))],
    months: [...new Set(trips.map((item) => monthKey(item.startDate)).filter((value) => value.length === 7))].sort(),
  };
}

export function filterDemoTrips({ search = "", destinationCountry = "", destinationCity = "", travelType = "", dateFrom = "", dateTo = "", transport = "", month = "" } = {}) {
  const needle = search.trim().toLowerCase();
  return demoTrips.filter((item) => {
    if (needle) {
      const haystack = [item.title, item.destinationCountry, item.destinationCity, item.departureCity, item.description]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    if (destinationCountry && item.destinationCountry !== destinationCountry) return false;
    if (destinationCity && item.destinationCity !== destinationCity) return false;
    if (travelType && item.travelType !== travelType) return false;
    if (transport && item.transport !== transport) return false;
    if (month && !String(item.startDate || "").startsWith(month)) return false;
    if (dateFrom && item.startDate < dateFrom) return false;
    if (dateTo && item.endDate > dateTo) return false;
    return true;
  });
}

export function demoDestinations() {
  const map = new Map();
  demoTrips.forEach((item) => {
    const name = `${item.destinationCountry} ${item.destinationCity || ""}`.replace(/\s+/g, " ").trim();
    const current = map.get(name) || { name, count: 0, sample: null };
    current.count += 1;
    if (!current.sample) {
      current.sample = { title: item.title, image: item.images[0] };
    }
    map.set(name, current);
  });
  return Array.from(map.values());
}

export function buildDemoNav() {
  return demoGroups.map((group) => {
    if (group.kind === "country") {
      const countries = [];
      demoTrips.forEach((item) => {
        if (item.travelType === group.travelType && !item.categorySlug && !countries.includes(item.destinationCountry)) {
          countries.push(item.destinationCountry);
        }
      });
      return {
        name: group.name,
        href: `/category/${group.slug}`,
        items: countries.map((country) => ({
          name: `${group.name} в ${country}`,
          href: `/destination/${encodeURIComponent(country)}?type=${group.travelType}`,
        })),
      };
    }
    return {
      name: group.name,
      href: `/category/${group.slug}`,
      items: demoCategories
        .filter((category) => category.parent === group.slug)
        .map((category) => ({
          name: category.name,
          href: `/category/${category.slug}`,
        })),
    };
  });
}

export function demoCategoryCards() {
  const groups = demoGroups.map((group) => ({
    _id: group.slug,
    slug: group.slug,
    name: group.name,
    parent: null,
    productCount: tripsForCategory(group.slug).length,
  }));
  const children = demoCategories.map((category) => ({
    _id: category.slug,
    slug: category.slug,
    name: category.name,
    parent: { name: demoGroups.find((group) => group.slug === category.parent)?.name || "" },
    productCount: tripsForCategory(category.slug).length,
  }));
  return [...groups, ...children];
}

export function demoHome() {
  const sliderTrips = demoTrips.filter((item) => item.isFeatured);
  const popularMap = new Map();
  demoTrips.forEach((item) => {
    const name = `${item.destinationCountry} ${item.destinationCity || ""}`.replace(/\s+/g, " ").trim();
    const current = popularMap.get(name) || { name, count: 0, sample: null };
    current.count += 1;
    if (!current.sample) current.sample = { title: item.title, image: item.images[0] };
    popularMap.set(name, current);
  });
  return {
    sliderTrips,
    newProducts: demoTrips.filter((item) => item.isFeatured).slice(0, 8),
    popularDestinations: Array.from(popularMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 6),
  };
}
