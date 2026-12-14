const rockstarGuideSource = {
  label: 'Справка Rockstar Games — GTA Online',
  url: 'https://support.rockstargames.com/categories/200013306',
}

export const guides = [
  {
    id: 'getting-started',
    title: 'Первые шаги в GTA Online',
    category: 'Начало игры',
    description: 'Освойте базовые подсказки и интерфейс перед выбором активностей.',
    sources: [rockstarGuideSource],
    steps: [
      { id: 'open-online', text: 'Запустите GTA Online и следуйте подсказкам игры.' },
      { id: 'finish-intro', text: 'Завершите или пропустите вступление, если игра предлагает такой выбор.' },
      { id: 'check-controls', text: 'Откройте настройки управления и проверьте подсказки для своей платформы.' },
      { id: 'review-prompts', text: 'Читайте экранные инструкции перед подтверждением действий.' },
    ],
  },
  {
    id: 'map-navigation',
    title: 'Навигация по карте',
    category: 'Основы',
    description: 'Используйте карту и маршрутные отметки, чтобы ориентироваться в Лос-Сантосе.',
    sources: [rockstarGuideSource],
    steps: [
      { id: 'open-map', text: 'Откройте карту через меню паузы.' },
      { id: 'read-map', text: 'Сверьтесь с обозначениями карты и найдите нужную точку.' },
      { id: 'set-waypoint', text: 'Поставьте отметку маршрута, используя подсказку для своей платформы.' },
      { id: 'follow-route', text: 'Закройте карту и следуйте отмеченному маршруту на мини-карте.' },
    ],
  },
  {
    id: 'choose-activity',
    title: 'Как выбрать и запустить задание',
    category: 'Задания',
    description: 'Проверьте описание и условия активности до её запуска.',
    sources: [rockstarGuideSource],
    steps: [
      { id: 'open-jobs', text: 'Откройте меню паузы и найдите раздел заданий в меню GTA Online.' },
      { id: 'select-job', text: 'Выберите доступную активность и прочитайте её описание.' },
      { id: 'check-lobby', text: 'Перед запуском проверьте состав участников и доступные настройки лобби.' },
      { id: 'start-job', text: 'Подтвердите запуск и следуйте целям, отображаемым в игре.' },
    ],
  },
  {
    id: 'vehicle-purchase',
    title: 'Покупка первого транспорта',
    category: 'Транспорт',
    description: 'Сверяйте цену и условия покупки по внутриигровому каталогу.',
    sources: [rockstarGuideSource],
    steps: [
      { id: 'open-browser', text: 'Откройте интернет через телефон персонажа.' },
      { id: 'browse-vehicles', text: 'Перейдите на доступный игровой сайт продажи транспорта.' },
      { id: 'check-details', text: 'Перед покупкой внимательно проверьте карточку, цену и способ получения.' },
      { id: 'confirm-purchase', text: 'Подтвердите покупку только после проверки доступных мест хранения.' },
    ],
  },
  {
    id: 'weapon-preparation',
    title: 'Подготовка оружия к активности',
    category: 'Снаряжение',
    description: 'Проверьте доступное снаряжение и подсказки игры перед заданием.',
    sources: [rockstarGuideSource],
    steps: [
      { id: 'review-loadout', text: 'Откройте колесо оружия и проверьте доступное снаряжение.' },
      { id: 'check-ammo', text: 'Убедитесь, что выбранному оружию хватает боеприпасов.' },
      { id: 'read-briefing', text: 'Перед заданием прочитайте цель и ограничения, показанные в брифинге.' },
      { id: 'adapt-equipment', text: 'При необходимости измените выбор снаряжения до начала активности.' },
    ],
  },
  {
    id: 'heist-preparation',
    title: 'Подготовка к ограблению',
    category: 'Задания',
    description: 'Планируйте ограбление по требованиям и этапам, указанным в игре.',
    sources: [rockstarGuideSource],
    steps: [
      { id: 'check-availability', text: 'Проверьте, какие ограбления доступны вашему персонажу.' },
      { id: 'read-requirements', text: 'Изучите требования и расходы, показанные перед началом.' },
      { id: 'complete-preparations', text: 'Выполните подготовительные этапы, которые требует выбранное ограбление.' },
      { id: 'coordinate-team', text: 'Перед запуском согласуйте роли и план действий с участниками.' },
    ],
  },
]
