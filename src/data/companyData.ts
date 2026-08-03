import { FAQItem, PortfolioProject, ReviewItem } from '../types';

export const COMPANY_INFO = {
  name: 'Миш Строй',
  fullBusinessName: 'Ремонт на Покриви и Безшевни Олуци Стара Загора - Миш Строй',
  city: 'Стара Загора',
  address: 'бул. "Свети Патриарх Евтимий" 128, 6000 Стара Загора Център',
  phone: '088 527 1342',
  phoneHref: '+359885271342',
  phoneFormatted: '+359 88 527 1342',
  hours: 'Денонощно 24/7 (Отворено 24 часа)',
  googleRating: 5.0,
  googleReviewCount: 31,
  guaranteeYears: 'До 30 Години',
  experienceYears: 15,
  completedProjects: 520,
  inspectionCost: '0 лв. (100% Безплатен оглед)',
  areasServed: [
    'Стара Загора Център', 'кв. Железник', 'кв. Казански', 'кв. Самара', 'кв. Аязмото',
    'Казанлък', 'Раднево', 'Гълъбово', 'Чирпан', 'Нова Загора', 'Павел Баня', 'Опан'
  ],
  quoteSnippet: '✔ Ремонт на покриви – пълно възстановяване и поддръжка ✔ Пренареждане на керемиди – подмяна на стари и счупени керемиди ✔ Хидроизолация – защита срещу влага и течове ✔ Откриване и отстраняване на течове – бързи и ефективни решения ✔ Смяна на улуци и водосточни тръби – дълготрайни и устойчиви решения ✔ Смяна на капандури – подмяна и монтаж на нови капандури ✔ Дървени покривни конструкции – здравина и надеждност ✔ Претърсване и препокриване на покрив – качествени покривни решения ✔ Смяна на счупени керемиди – бърза подмяна без компромиси ✔ Покриване с материали по избор на клиента – според вашите нужди и предпочитания'
};

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'google-andon-tonev',
    author: 'Андон Тонев',
    rating: 5,
    date: 'преди месец',
    location: 'Google · 5/5',
    serviceUsed: 'Водосточни тръби',
    text: 'На мен ми трябваше човек, който да направи само водосточните тръби, при положение, че ми бяха изпълнени улуците с казанчетата и хоризонталната канализация за тях. Мишо дойде, направи оглед и изпълни всичко както трябва.',
    verified: true
  },
  {
    id: 'google-zlatomira-terzieva',
    author: 'Zlatomira Terzieva',
    rating: 5,
    date: 'преди 6 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Ремонт на покрив',
    text: 'Страхотна и бърза работа. Много внимателно отношение, момчетата и особено Мишо много държат на чистотата и опазването на чуждото имущество. Наложи се няколко допълнителни дейности и всичко беше изпълнено коректно.',
    verified: true
  },
  {
    id: 'google-tihomir-borisov',
    author: 'tihomir borisov',
    rating: 5,
    date: 'преди 4 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Отстраняване на теч',
    text: 'Веднага дойдоха на оглед, видяха какъв е проблемът и предложиха няколко варианта за отстраняване. След като взех решение веднага започнаха работа и ако не беше дъждът, щяха да приключат още по-бързо.',
    verified: true
  },
  {
    id: 'google-svetlan-stoyanov',
    author: 'Svetlan Stoyanov',
    rating: 5,
    date: 'преди 5 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Ремонт на покрив',
    text: 'Много сме доволни от ремонта на покрива, направен от момчетата от Миш Строй. Свършиха страхотна работа и си личи, че разбират от това, което правят.',
    verified: true
  },
  {
    id: 'google-krastin-life',
    author: 'Krastin Life',
    rating: 5,
    date: 'преди 3 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Ремонт на покрив',
    text: 'Бърза и качествена работа. Покрив от близо 120 кв.м. беше завършен в рамките на 7 дена. Специални благодарности на Мишо и неговите помощници!',
    verified: true
  },
  {
    id: 'google-ahmed-isa',
    author: 'Ахмед Иса',
    rating: 5,
    date: 'преди 4 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Ремонт на покрив',
    text: 'Много съм доволен! Момчетата дойдоха още същия ден и си свършиха работата перфектно. Препоръчвам с две ръце!',
    verified: true
  },
  {
    id: 'google-dimitar-dimitrov',
    author: 'Dimitar Dimitrov',
    rating: 5,
    date: 'преди 9 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Строителни услуги',
    text: 'Изключителна коректност и професионализъм. Първоначално подходих с недоверие към избора на изпълнител на обекта, но в последствие разбрах, че това е бил правилният избор.',
    verified: true
  },
  {
    id: 'google-georgi-georgiev',
    author: 'Georgi Georgiev',
    rating: 5,
    date: 'преди 10 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Ремонт на покрив',
    text: 'Много съм доволен от момчетата. Работят бързо и много качествено. Препоръчвам.',
    verified: true
  },
  {
    id: 'google-rosi-ivanova',
    author: 'Rosi Ivanova',
    rating: 5,
    date: 'преди година',
    location: 'Google · 5/5',
    serviceUsed: 'Пренареждане на покрив',
    text: 'Момчетата са страхотни, пренаредиха старият ми покрив, който течеше, и вече нямам проблеми. Свършиха бързо, а и работят само с качествени материали! Наистина си разбират от работата.',
    verified: true
  },
  {
    id: 'google-stoyan-atanasov',
    author: 'Стоян Атанасов',
    rating: 5,
    date: 'преди година',
    location: 'Google · 5/5',
    serviceUsed: 'Покривна конструкция и отводняване',
    text: 'Перфектно изпълнение на всичко, което бе уговорено, и инженерни решения при изменението на покривната конструкция и отводнителната инсталация.',
    verified: true
  },
  {
    id: 'google-ivan-8liev-iliev',
    author: 'Ivan 8liev Iliev',
    rating: 5,
    date: 'преди година',
    location: 'Google · 5/5',
    serviceUsed: 'Покрив и веранда',
    text: 'Здравейте, препоръчвам тази фирма с две ръце. Първият проект, който им възложих, беше покривът на къщата ми и се справиха отлично. После ми направиха веранда с барбекю.',
    verified: true
  },
  {
    id: 'google-violeta-petar',
    author: 'Violeta Petar',
    rating: 5,
    date: 'преди година',
    location: 'Google · 5/5',
    serviceUsed: 'Отстраняване на теч',
    text: 'Имах проблеми с покрива и течове, но нямах достатъчно средства. Момчетата от Миш Строй отстраниха теча според бюджета ми и сега вече нямам проблеми.',
    verified: true
  },
  {
    id: 'google-maria-nikolova',
    author: 'Maria Nikolova',
    rating: 5,
    date: 'преди 11 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Професионални строителни услуги',
    text: 'Благодарна съм, че познавам Михал Костов, човек с професионални умения и любов към работата си, която върши! Препоръчвам!',
    verified: true
  },
  {
    id: 'google-stanislava-petrova',
    author: 'Stanislava Petrova',
    rating: 5,
    date: 'преди година',
    location: 'Google · 5/5',
    serviceUsed: 'Ремонт на покрив',
    text: 'Препоръчвам момчетата от Миш Строй, много съм доволна от тяхната работа. Работят бързо, качествено и коректно.',
    verified: true
  },
  {
    id: 'google-ivan-ivanov',
    author: 'ivan ivanov',
    rating: 5,
    date: 'преди 10 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Улуци и водосточни тръби',
    text: 'Бързо, качествено и професионално извършена подмяна на улуци и водосточни тръби! Препоръчвам!',
    verified: true
  },
  {
    id: 'google-mitko-iorgov',
    author: 'Mitko Iorgov',
    rating: 5,
    date: 'преди 9 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Ремонти',
    text: 'Бързи, качествени и сръчни ремонти при фирма Миш Строй!',
    verified: true
  },
  {
    id: 'google-georgi-varbanov',
    author: 'Георги Върбанов',
    rating: 5,
    date: 'преди година',
    location: 'Google · 5/5',
    serviceUsed: 'Строителни услуги',
    text: 'Доволен съм от вашата фирма, работите много качествено и бързо. Респект!',
    verified: true
  },
  {
    id: 'google-georgi-ivanov',
    author: 'Georgi Ivanov',
    rating: 5,
    date: 'преди година',
    location: 'Google · 5/5',
    serviceUsed: 'Ремонт на покрив',
    text: 'Браво на момчетата от Миш Строй. Доволен съм, всичко са го направили по мои изисквания. Препоръчвам!',
    verified: true
  },
  {
    id: 'google-kristina-marinova',
    author: 'Kristina Marinova',
    rating: 5,
    date: 'преди година',
    location: 'Google · 5/5',
    serviceUsed: 'Строителни услуги',
    text: 'Доволна съм от работата! Отговорни и добри момчета са.',
    verified: true
  },
  {
    id: 'google-tanya-antonova',
    author: 'Tanya Antonova',
    rating: 5,
    date: 'преди 10 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Строителни услуги',
    text: 'Добре свършена работа, коректност и комуникация. Доволни сме.',
    verified: true
  },
  {
    id: 'google-mitko-tankiya',
    author: 'Митко ТЪНКИЯ',
    rating: 5,
    date: 'преди година',
    location: 'Google · 5/5',
    serviceUsed: 'Строителни услуги',
    text: 'Много съм доволен от работата на Миш Строй. Препоръчвам ви ги!',
    verified: true
  },
  {
    id: 'google-ivan-kalaydzhiev',
    author: 'Иван Калайджиев',
    rating: 5,
    date: 'преди 5 месеца',
    location: 'Google · 5/5',
    serviceUsed: 'Строителни услуги',
    text: 'Бързо и качествено работят.',
    verified: true
  },
  {
    id: 'google-ivanov',
    author: 'Иванов',
    rating: 5,
    date: 'преди година',
    location: 'Google · 5/5',
    serviceUsed: 'Строителни услуги',
    text: 'Коректни, работят бързо и качествено. Препоръчвам!',
    verified: true
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-1',
    title: 'Основен ремонт на фамилна къща 180м²',
    location: 'Стара Загора, кв. Аязмото',
    category: 'Основен Ремонт',
    beforeImg: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800',
    afterImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    duration: '6 дни',
    areaSqM: 180,
    description: 'Пълна подмяна на амортизирана керемидена покривка с керамични керемиди Tondach, полагане на мембрана Bramac Universal и безшевни кафяви улуци.',
    materialsUsed: ['Керемиди Tondach', 'Мембрана Bramac', 'Безшевни улуци 0.5mm', 'Импрегнирани летви']
  },
  {
    id: 'proj-2',
    title: 'Изграждане на нов покрив с капандури Velux',
    location: 'гр. Казанлък',
    category: 'Нова Конструкция',
    beforeImg: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
    afterImg: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    duration: '9 дни',
    areaSqM: 240,
    description: 'Монтаж на масивна дървена конструкция, 2 броя покривни прозорци Velux с оригинална оловна обшивка и бетонни керемиди Bramac.',
    materialsUsed: ['Чамов дървен материал', 'Прозорци Velux GPU', 'Керемиди Bramac Protegon', 'Медни обшивки']
  },
  {
    id: 'proj-3',
    title: 'Двойнослойна хидроизолация на плосък покрив',
    location: 'Стара Загора, бул. Патриарх Евтимий',
    category: 'Хидроизолация',
    beforeImg: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
    afterImg: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=800',
    duration: '3 дни',
    areaSqM: 320,
    description: 'Демонтаж на скомпрометиран стар тоб, почистване с прахосмукачка, битумен грунд, 1-ви слой без посипка 4кг и 2-ри слой с минерална сива посипка 5кг.',
    materialsUsed: ['Битумна мембрана SBS -20°C', 'Битумен грунд', 'Воронки с листоуловител']
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    category: 'Заплащане & Гаранция',
    question: 'Как се извършва плащането за ремонта на покрива?',
    answer: 'При нас НЯМА авансови плащания за труд без започната работа. Заплащането се извършва поетапно според предварително разписан договор и приемо-предавателен протокол за завършени етапи.'
  },
  {
    category: 'Оглед',
    question: 'Плаща ли се огледът в Стара Загора и региона?',
    answer: 'Не! Огледът, вземането на размери и изготвянето на подробна ценова оферта от Миш Строй са 100% БЕЗПЛАТНИ и не Ви обвързват по никакъв начин.'
  },
  {
    category: 'Гаранция',
    question: 'Каква е гаранцията, която предоставяте за извършената работа?',
    answer: 'Издаваме задължителна писмена договорна гаранция с печат на фирмата. В зависимост от избраните материали гаранцията е от 10 до 30 години.'
  },
  {
    category: 'Срокове',
    question: 'Колко време отнема стандартен ремонт на покрив от 150 м²?',
    answer: 'Стандартен ремонт (пренареждане или нова скара с улуци) на такъв покрив отнема между 3 и 5 работни дни, при благоприятни атмосферни условия.'
  },
  {
    category: 'Спешни случаи',
    question: 'Предлагате ли спешни ремонти при аварийни течове?',
    answer: 'Да, нашите мобилни екипи реагират денонощно 24/7 за Стара Загора и околните населени места при ураганни ветрове, отнесени керемиди или силни течове.'
  }
];
