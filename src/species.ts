const trees = 'https://www.woodlandtrust.org.uk/trees-woods-and-wildlife/british-trees/a-z-of-british-trees/'
const wildlife = 'https://pushkin.spb.ru/news/pushkin-news/givotnie.html'
const feeders = 'https://www.tzar.ru/news/1795454782'

export const sheets = {
  'animals-1': [1536, 1024],
  'animals-2': [1312, 1199],
  'plants-1': [1254, 1254],
  'plants-2': [1237, 1272],
} as const

export type Species = {
  id: string
  name: string
  latin: string
  group: 'Растения' | 'Звери' | 'Птицы'
  clue: string
  source: string
  sheet: keyof typeof sheets
  // Each rectangle follows the actual drawing, including tails and ear tips.
  bounds: [left: number, top: number, width: number, height: number]
}

export const species: Species[] = [
  {
    id: 'squirrel', name: 'Белка', latin: 'Sciurus vulgaris', group: 'Звери',
    clue: 'Что мелькнуло за стволом? Ищи пушистый хвост и маленькие цепкие лапки. В Екатерининском парке белки запасают семена хвойных деревьев на зиму.',
    source: wildlife, sheet: 'animals-1', bounds: [0, 0, 742, 475],
  },
  {
    id: 'oak', name: 'Дуб черешчатый', latin: 'Quercus robur', group: 'Растения',
    clue: 'У лестницы Камероновой галереи садовники посадили сразу несколько дубков «букетом». Узнаешь их по округлым выступам на краях листьев?',
    source: 'https://tzar.ru/node/3019?special_version=Y', sheet: 'plants-1', bounds: [0, 0, 636, 596],
  },
  {
    id: 'tit', name: 'Большая синица', latin: 'Parus major', group: 'Птицы',
    clue: 'Ищи белые щёчки и чёрный галстук на жёлтой грудке. Зимой понаблюдай за птицами у главного входа. Там ставят двухэтажную кормушку с крылечком.',
    source: feeders, sheet: 'animals-1', bounds: [810, 0, 726, 482],
  },
  {
    id: 'linden', name: 'Липа мелколистная', latin: 'Tilia cordata', group: 'Растения',
    clue: 'Лист липы похож на сердечко с острым кончиком. У самых ценных старых деревьев Царского Села есть свои паспорта. Туда записывают, как дерево себя чувствует.',
    source: 'https://www.tzar.ru/news/1698134760?special_version=N', sheet: 'plants-1', bounds: [652, 0, 602, 596],
  },
  {
    id: 'woodpecker', name: 'Большой пёстрый дятел', latin: 'Dendrocopos major', group: 'Птицы',
    clue: 'Прислушайся к стуку на дереве. Ищи чёрно-белую птицу с красным пятном под хвостом. У взрослого самца есть ещё одно красное пятнышко на затылке.',
    source: 'https://www.ebirds.ru/vid/246.htm', sheet: 'animals-1', bounds: [0, 475, 695, 549],
  },
  {
    id: 'pine', name: 'Сосна обыкновенная', latin: 'Pinus sylvestris', group: 'Растения',
    clue: 'Посмотри на ствол взрослой сосны. Внизу кора коричневая, а ближе к верхушке рыжая. На упавшей веточке поищи длинные хвоинки, которые растут парами.',
    source: trees + 'scots-pine', sheet: 'plants-1', bounds: [0, 597, 638, 657],
  },
  {
    id: 'fox', name: 'Лисица', latin: 'Vulpes vulpes', group: 'Звери',
    clue: 'Однажды у пруда в Екатерининском парке заметили лисицу, которая следила за утятами. У неё острые уши и пышный хвост со светлым кончиком. Наблюдай только издалека.',
    source: 'https://spbdnevnik.ru/news/2025-08-26/video-v-ekaterininskom-parke-lisa-schitala-utyat', sheet: 'animals-2', bounds: [0, 556, 627, 643],
  },
  {
    id: 'birch', name: 'Берёза повислая', latin: 'Betula pendula', group: 'Растения',
    clue: 'Как узнать берёзу, если ствол спрятан за кустами? Посмотри, как свисают тонкие веточки. Листья похожи на маленькие треугольники с зубчиками по краю.',
    source: trees + 'silver-birch', sheet: 'plants-1', bounds: [640, 597, 614, 657],
  },
  {
    id: 'spruce', name: 'Ель обыкновенная', latin: 'Picea abies', group: 'Растения',
    clue: 'Видишь дерево с острой макушкой? У ели короткие иголки растут по одной. Длинные шишки свисают с ветвей, как игрушки на ёлке.',
    source: trees + 'norway-spruce', sheet: 'plants-2', bounds: [0, 0, 594, 631],
  },
  {
    id: 'mallard', name: 'Кряква', latin: 'Anas platyrhynchos', group: 'Птицы',
    clue: 'Понаблюдай за утками на Большом пруду. Весной у селезня зелёная голова и белый ошейник. У пёстрой самки тоже есть сине-фиолетовое «зеркальце» на крыле.',
    source: 'https://www.ebirds.ru/vid/45.htm', sheet: 'animals-1', bounds: [796, 480, 740, 544],
  },
  {
    id: 'maple', name: 'Клён остролистный', latin: 'Acer platanoides', group: 'Растения',
    clue: 'Раскрой ладонь и сравни её с кленовым листом. Сколько у него острых «пальцев»? Осенью поищи на дорожке крылатки. В полёте они кружатся, как винт вертолёта.',
    source: trees + 'norway-maple', sheet: 'plants-2', bounds: [595, 0, 642, 631],
  },
  {
    id: 'hedgehog', name: 'Ёж', latin: 'Erinaceus europaeus', group: 'Звери',
    clue: 'Под вечер из травы может показаться острая мордочка с тёмным носом. За ней покажется колючая спинка. В высокой траве могут прятаться ежата, дай им отдохнуть.',
    source: wildlife, sheet: 'animals-2', bounds: [619, 36, 693, 527],
  },
  {
    id: 'rowan', name: 'Рябина обыкновенная', latin: 'Sorbus aucuparia', group: 'Растения',
    clue: 'Посчитай, сколько маленьких листочков в одном большом листе рябины. Осенью на дереве краснеют гроздья плодов. В Царском Селе рябину сажают для птиц.',
    source: feeders, sheet: 'plants-2', bounds: [0, 632, 608, 640],
  },
  {
    id: 'chaffinch', name: 'Зяблик', latin: 'Fringilla coelebs', group: 'Птицы',
    clue: 'Узнаешь птицу в полёте? На каждом тёмном крыле мелькают две белые полоски. Весной у самца розоватая грудка и серо-голубая шапочка.',
    source: 'https://www.ebirds.ru/vid/392.htm', sheet: 'animals-2', bounds: [33, 18, 586, 539],
  },
  {
    id: 'willow', name: 'Ива белая', latin: 'Salix alba', group: 'Растения',
    clue: 'На берегу пруда поищи дерево с длинными узкими листьями. Дождись порыва ветра. Заметишь серебристый блеск? Снизу листья покрыты светлыми волосками.',
    source: trees + 'white-willow', sheet: 'plants-2', bounds: [610, 632, 627, 640],
  },
  {
    id: 'mole', name: 'Крот', latin: 'Talpa europaea', group: 'Звери',
    clue: 'Крот почти всю жизнь проводит под землёй. Передними лапами, похожими на лопатки, он выталкивает землю наверх. Если заметишь цепочку таких холмиков, засчитай находку!',
    source: 'https://www.wildlifetrusts.org/wildlife-explorer/mammals/mole', sheet: 'animals-2', bounds: [627, 657, 685, 529],
  },
]
