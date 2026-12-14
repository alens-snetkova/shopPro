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
      {
        id: 1,
        name: "Iphone 12 pro",
        price: 200000,
        rating: 5.0,
        image: "iphone12pro.jpg",
      },
      {
        id: 2,
        name: "Iphone 13 pro",
        price: 200000,
        rating: 5.0,
        //image: ,
      },
      {
        id: 3,
        name: "Iphone 14 pro",
        price: 200000,
        rating: 5.0,
        //image: `${import.meta.env.VITE_API_URL}/static/iphone14pro.jpg`,
      },
      {
        id: 4,
        name: "Iphone 15 pro",
        price: 200000,
        rating: 5.0,
        //image: `${import.meta.env.VITE_API_URL}/static/iphone15pro.jpg`,
      },
      {
        id: 5,
        name: "Iphone 16 pro",
        price: 200000,
        rating: 5.0,
        //image: `${import.meta.env.VITE_API_URL}/static/iphone16pro.jpg`,
      },
    ];
    this._selectedType = {};
    this._selectedBrand = {};
    makeAutoObservable(this);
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
}
