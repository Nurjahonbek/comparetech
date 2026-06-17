const ru = {
  translation: {
    appName: "CompareTech",
    header: {
      selected: "{{count}} / 3 выбрано",
      clear: "Очистить всё",
    },
    catalog: {
      title: "Каталог товаров",
      subtitle: "Выберите до 3 моделей для сравнения характеристик.",
    },
    comparison: {
      title: "Сравнение бок о бок",
      emptySlot: "Пустой слот",
      addProduct: "Добавьте товар из каталога ниже",
    },
    card: {
      compare: "Сравнить",
      remove: "Убрать",
      outOfStock: "Нет в наличии",
      inStock: "В наличии",
    },
    table: {
      feature: "Характеристика",
      removeAriaLabel: "Убрать {{name}}",
      inStock: "В наличии",
      outOfStock: "Нет в наличии",
      ratingFormat: "{{value}} / 5.0",
      diffTooltip: "Значения различаются",
    },
    characteristics: {
      price: "Цена",
      rating: "Рейтинг",
      display: "Дисплей",
      processor: "Процессор",
      ram: "Оперативная память",
      storage: "Хранилище",
      battery: "Батарея",
      weight: "Вес",
      inStock: "Наличие",
    },
    toast: {
      maxTitle: "Максимум 3 товара",
      maxDesc: "Удалите один товар, чтобы добавить другой.",
    },
    lang: {
      en: "English",
      uz: "O'zbek",
      ru: "Русский",
    },
  },
} as const;

export default ru;
