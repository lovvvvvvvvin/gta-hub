const characterSource = (slug) => ({
  label: 'GTA Wiki',
  url: `https://gta.fandom.com/wiki/${slug}`,
})

export const characters = [
  {
    id: 'franklin-clinton',
    name: 'Франклин Клинтон',
    category: 'Главные герои',
    description: 'Один из трёх главных героев GTA V.',
    sources: [characterSource('Franklin_Clinton')],
  },
  {
    id: 'michael-de-santa',
    name: 'Майкл Де Санта',
    category: 'Главные герои',
    description: 'Один из трёх главных героев GTA V.',
    sources: [characterSource('Michael_De_Santa')],
  },
  {
    id: 'trevor-philips',
    name: 'Тревор Филипс',
    category: 'Главные герои',
    description: 'Один из трёх главных героев GTA V.',
    sources: [characterSource('Trevor_Philips')],
  },
  {
    id: 'lester-crest',
    name: 'Лестер Крест',
    category: 'Союзники',
    description: 'Союзник главных героев, участвующий в подготовке ограблений.',
    sources: [characterSource('Lester_Crest')],
  },
  {
    id: 'lamar-davis',
    name: 'Ламар Дэвис',
    category: 'Союзники',
    description: 'Друг и деловой партнёр Франклина.',
    sources: [characterSource('Lamar_Davis')],
  },
  {
    id: 'amanda-de-santa',
    name: 'Аманда Де Санта',
    category: 'Семья Де Санта',
    description: 'Жена Майкла Де Санты.',
    sources: [characterSource('Amanda_De_Santa')],
  },
  {
    id: 'jimmy-de-santa',
    name: 'Джимми Де Санта',
    category: 'Семья Де Санта',
    description: 'Сын Майкла и Аманды Де Санта.',
    sources: [characterSource('Jimmy_De_Santa')],
  },
  {
    id: 'tracey-de-santa',
    name: 'Трейси Де Санта',
    category: 'Семья Де Санта',
    description: 'Дочь Майкла и Аманды Де Санта.',
    sources: [characterSource('Tracey_De_Santa')],
  },
  {
    id: 'ron-jakowski',
    name: 'Рон Джаковски',
    category: 'Союзники',
    description: 'Друг и деловой партнёр Тревора.',
    sources: [characterSource('Ron_Jakowski')],
  },
  {
    id: 'wade-hebert',
    name: 'Уэйд Хеберт',
    category: 'Союзники',
    description: 'Знакомый Тревора, сопровождающий его в Лос-Сантосе.',
    sources: [characterSource('Wade_Hebert')],
  },
]
