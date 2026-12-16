import { makeAutoObservable } from "mobx";

export default class DeviceStore {
  constructor() {
    this._types = [
      { id: 1, name: "Холодильники" },
      { id: 2, name: "Смартфоны" },
      { id: 3, name: "Ноутбуки" },
      { id: 4, name: "Телевизоры" },
      { id: 5, name: "Сушильные машины" },
      { id: 6, name: "Стиральные машины" },
    ];
    this._brands = [
      { id: 1, name: "Samsung" },
      { id: 2, name: "Apple" },
      { id: 3, name: "Xiaomi" },
      { id: 4, name: "Huawei" },
      { id: 5, name: "Sony" },
    ];

    this._devices = [
      // ===== СМАРТФОНЫ =====
      {
        id: 1,
        name: "Iphone 12 pro",
        price: 200000,
        rating: 5.0,
        image: "iphone12pro.jpg",
        // image: `${import.meta.env.VITE_API_URL}/static/iphone12pro.jpg`,
        brand: "Apple",
        typeId: 2,
        sku: "GL-AP-001",
        specs: {
          Память: "128 ГБ",
          Цвет: "Серебристый",
          Диагональ: '6.1"',
          Процессор: "A14 Bionic",
          Камера: "12 МП (тройная)",
          Батарея: "2815 мАч",
          ОС: "iOS 14",
        },
      },
      {
        id: 2,
        name: "Samsung Galaxy S21",
        price: 85000,
        rating: 4.5,
        // image: `${import.meta.env.VITE_API_URL}/static/galaxy-s21.jpg`,
        brand: "Samsung",
        typeId: 2,
        sku: "GL-SM-002",
        specs: {
          Память: "128 ГБ",
          Цвет: "Фиолетовый",
          Диагональ: '6.2"',
          Процессор: "Exynos 2100",
          Камера: "64 МП (тройная)",
          Батарея: "4000 мАч",
          ОС: "Android 11",
        },
      },
      {
        id: 3,
        name: "Xiaomi Mi 11",
        price: 55000,
        rating: 4.3,
        // image: `${import.meta.env.VITE_API_URL}/static/mi-11.jpg`,
        brand: "Xiaomi",
        typeId: 2,
        sku: "GL-XM-003",
        specs: {
          Память: "256 ГБ",
          Цвет: "Синий",
          Диагональ: '6.81"',
          Процессор: "Snapdragon 888",
          Камера: "108 МП (тройная)",
          Батарея: "4600 мАч",
          ОС: "Android 11",
        },
      },
      {
        id: 4,
        name: "Huawei P40 Pro",
        price: 72000,
        rating: 4.4,
        // image: `${import.meta.env.VITE_API_URL}/static/p40-pro.jpg`,
        brand: "Huawei",
        typeId: 2,
        sku: "GL-HW-004",
        specs: {
          Память: "256 ГБ",
          Цвет: "Чёрный",
          Диагональ: '6.58"',
          Процессор: "Kirin 990",
          Камера: "50 МП (четверная)",
          Батарея: "4200 мАч",
          ОС: "EMUI 10.1",
        },
      },
      {
        id: 5,
        name: "Sony Xperia 1 III",
        price: 95000,
        rating: 4.6,
        // image: `${import.meta.env.VITE_API_URL}/static/xperia-1-iii.jpg`,
        brand: "Sony",
        typeId: 2,
        sku: "GL-SN-005",
        specs: {
          Память: "256 ГБ",
          Цвет: "Чёрный",
          Диагональ: '6.5"',
          Процессор: "Snapdragon 888",
          Камера: "12 МП (тройная)",
          Батарея: "4500 мАч",
          ОС: "Android 11",
        },
      },

      // ===== НОУТБУКИ =====
      {
        id: 6,
        name: 'MacBook Pro 14"',
        price: 250000,
        rating: 4.9,
        // image: `${import.meta.env.VITE_API_URL}/static/macbook-pro-14.jpg`,
        brand: "Apple",
        typeId: 3,
        sku: "GL-AP-006",
        specs: {
          Процессор: "Apple M1 Pro",
          "Оперативная память": "16 ГБ",
          Накопитель: "512 ГБ SSD",
          Диагональ: '14.2"',
          Видеокарта: "16-ядерный GPU",
          Вес: "1.6 кг",
          ОС: "macOS Monterey",
        },
      },
      {
        id: 7,
        name: "Samsung Galaxy Book Pro",
        price: 120000,
        rating: 4.4,
        // image: `${import.meta.env.VITE_API_URL}/static/galaxy-book-pro.jpg`,
        brand: "Samsung",
        typeId: 3,
        sku: "GL-SM-007",
        specs: {
          Процессор: "Intel Core i7-1165G7",
          "Оперативная память": "16 ГБ",
          Накопитель: "512 ГБ SSD",
          Диагональ: '15.6"',
          Видеокарта: "Intel Iris Xe",
          Вес: "1.05 кг",
          ОС: "Windows 11",
        },
      },
      {
        id: 8,
        name: "Xiaomi RedmiBook Pro 15",
        price: 65000,
        rating: 4.2,
        // image: `${import.meta.env.VITE_API_URL}/static/redmibook-pro-15.jpg`,
        brand: "Xiaomi",
        typeId: 3,
        sku: "GL-XM-008",
        specs: {
          Процессор: "Intel Core i5-11300H",
          "Оперативная память": "16 ГБ",
          Накопитель: "512 ГБ SSD",
          Диагональ: '15.6"',
          Видеокарта: "Intel Iris Xe",
          Вес: "1.8 кг",
          ОС: "Windows 11",
        },
      },
      {
        id: 9,
        name: "Huawei MateBook 14",
        price: 85000,
        rating: 4.5,
        // image: `${import.meta.env.VITE_API_URL}/static/matebook-14.jpg`,
        brand: "Huawei",
        typeId: 3,
        sku: "GL-HW-009",
        specs: {
          Процессор: "Intel Core i7-1165G7",
          "Оперативная память": "16 ГБ",
          Накопитель: "512 ГБ SSD",
          Диагональ: '14"',
          Видеокарта: "Intel Iris Xe",
          Вес: "1.49 кг",
          ОС: "Windows 11",
        },
      },
      {
        id: 10,
        name: "Sony VAIO SX14",
        price: 140000,
        rating: 4.3,
        // image: `${import.meta.env.VITE_API_URL}/static/vaio-sx14.jpg`,
        brand: "Sony",
        typeId: 3,
        sku: "GL-SN-010",
        specs: {
          Процессор: "Intel Core i7-1165G7",
          "Оперативная память": "16 ГБ",
          Накопитель: "1 ТБ SSD",
          Диагональ: '14"',
          Видеокарта: "Intel Iris Xe",
          Вес: "0.97 кг",
          ОС: "Windows 11",
        },
      },

      // ===== ТЕЛЕВИЗОРЫ =====
      {
        id: 11,
        name: 'Samsung QLED 55" Q80A',
        price: 95000,
        rating: 4.7,
        // image: `${import.meta.env.VITE_API_URL}/static/samsung-q80a.jpg`,
        brand: "Samsung",
        typeId: 4,
        sku: "GL-SM-011",
        specs: {
          Диагональ: '55"',
          Разрешение: "4K UHD",
          "Тип матрицы": "QLED",
          "Частота обновления": "120 Гц",
          HDR: "HDR10+, HLG",
          "Smart TV": "Tizen",
          Звук: "60 Вт, Dolby Atmos",
        },
      },
      {
        id: 12,
        name: "Sony Bravia XR A80J",
        price: 130000,
        rating: 4.8,
        // image: `${import.meta.env.VITE_API_URL}/static/bravia-a80j.jpg`,
        brand: "Sony",
        typeId: 4,
        sku: "GL-SN-012",
        specs: {
          Диагональ: '55"',
          Разрешение: "4K UHD",
          "Тип матрицы": "OLED",
          "Частота обновления": "120 Гц",
          HDR: "Dolby Vision, HDR10",
          "Smart TV": "Google TV",
          Звук: "50 Вт, Acoustic Surface",
        },
      },
      {
        id: 13,
        name: 'Xiaomi Mi TV Q2 55"',
        price: 45000,
        rating: 4.1,
        // image: `${import.meta.env.VITE_API_URL}/static/mi-tv-q2.jpg`,
        brand: "Xiaomi",
        typeId: 4,
        sku: "GL-XM-013",
        specs: {
          Диагональ: '55"',
          Разрешение: "4K UHD",
          "Тип матрицы": "QLED",
          "Частота обновления": "60 Гц",
          HDR: "HDR10, HLG",
          "Smart TV": "Android TV",
          Звук: "30 Вт, Dolby Audio",
        },
      },

      // ===== ХОЛОДИЛЬНИКИ =====
      {
        id: 14,
        name: "Samsung Bespoke RB38",
        price: 180000,
        rating: 4.6,
        // image: `${import.meta.env.VITE_API_URL}/static/samsung-bespoke-rb38.jpg`,
        brand: "Samsung",
        typeId: 1,
        sku: "GL-SM-014",
        specs: {
          "Общий объём": "385 л",
          Высота: "201 см",
          Тип: "Двухкамерный",
          "No Frost": "Да (полный)",
          "Класс энергопотребления": "A++",
          "Уровень шума": "36 дБ",
          Цвет: "Серебристый",
        },
      },

      // ===== СУШИЛЬНЫЕ МАШИНЫ =====
      {
        id: 15,
        name: "Samsung DV5000T",
        price: 75000,
        rating: 4.4,
        // image: `${import.meta.env.VITE_API_URL}/static/samsung-dv5000t.jpg`,
        brand: "Samsung",
        typeId: 5,
        sku: "GL-SM-015",
        specs: {
          Загрузка: "9 кг",
          "Тип сушки": "Конденсационная",
          "Класс энергопотребления": "A++",
          "Уровень шума": "65 дБ",
          Программы: "14",
          "Тепловой насос": "Да",
          Цвет: "Белый",
        },
      },

      // ===== СТИРАЛЬНЫЕ МАШИНЫ =====
      {
        id: 16,
        name: "Samsung WW90T",
        price: 65000,
        rating: 4.5,
        // image: `${import.meta.env.VITE_API_URL}/static/samsung-ww90t.jpg`,
        brand: "Samsung",
        typeId: 6,
        sku: "GL-SM-016",
        specs: {
          Загрузка: "9 кг",
          Тип: "Фронтальная",
          Отжим: "1400 об/мин",
          "Класс энергопотребления": "A+++",
          "Уровень шума": "72 дБ",
          Программы: "16",
          Цвет: "Белый",
        },
      },
      {
        id: 17,
        name: "Xiaomi Mi Washer 10kg",
        price: 42000,
        rating: 4.2,
        // image: `${import.meta.env.VITE_API_URL}/static/mi-washer-10kg.jpg`,
        brand: "Xiaomi",
        typeId: 6,
        sku: "GL-XM-017",
        specs: {
          Загрузка: "10 кг",
          Тип: "Фронтальная",
          Отжим: "1400 об/мин",
          "Класс энергопотребления": "A+++",
          "Уровень шума": "70 дБ",
          Программы: "22",
          Цвет: "Белый",
        },
      },
    ];
    this._selectedType = null;
    this._selectedBrand = null;
    makeAutoObservable(this);

    // Читаем бренд из URL
    const params = new URLSearchParams(window.location.search);
    const brandParam = params.get("brand");
    if (brandParam) {
      const brand = this._brands.find((b) => b.name === brandParam);
      if (brand) this._selectedBrand = brand;
    }
  }

  setTypes(types) {
    this._types = types;
  }
  setBrands(brands) {
    this._brands = brands;
  }
  setDevices(devices) {
    this._devices = devices;
  }

  setSelectedType(type) {
    this._selectedType = type;
  }

  setSelectedBrand(brand) {
    this._selectedBrand = brand;
  }

  get types() {
    return this._types;
  }

  get brands() {
    return this._brands;
  }

  get devices() {
    return this._devices;
  }

  get selectedType() {
    return this._selectedType;
  }

  get selectedBrand() {
    return this._selectedBrand;
  }

  get filteredDevices() {
    let result = this._devices;

    if (this._selectedType) {
      result = result.filter((d) => d.typeId === this._selectedType.id);
    }

    if (this._selectedBrand) {
      result = result.filter((d) => d.brand === this._selectedBrand.name);
    }

    return result;
  }
}
