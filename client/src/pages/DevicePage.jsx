import React from "react";

const DevicePage = () => {
  const device = {
    id: 1,
    name: "Iphone 12 pro",
    price: 200000,
    rating: 5.0,
    image: "iphone12pro.jpg",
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
    desc: "Iphone 12 pro — это смартфон с передовыми технологиями, обеспечивающий высокую производительность и отличное качество фотографий.",
  };

  const imageUrl = `${import.meta.env.VITE_API_URL}/static/${device.image}`;

  return (
    <div className="device-page">
      {/* Название товара */}
      <header className="device-page-header">
        <h1 className="device-page-title">{device.name}</h1>
        <span
          className="device-page-brand"
          onClick={() =>
            window.open(`/catalog?brand=${device.brand}`, "_blank")
          }
        >
          {device.brand}
        </span>
      </header>

      {/* Фото */}
      <div className="device-page-image-wrapper">
        <img className="device-page-image" src={imageUrl} alt={device.name} />
      </div>

      {/* Кнопки */}
      <div className="device-page-btn-container">
        <button
          className="device-page-btn-add-to-cart"
          onClick={() => console.log("добавлено:", device.name)}
        >
          Добавить в корзину
        </button>
        {/*<button
          className="device-page-btn-secondary"
          onClick={() => console.log("в избранное:", device.name)}
        >
          Добавить в избранное
        </button>*/}
      </div>

      {/* Блоки с border */}
      <div className="device-page-blocks">
        <div className="device-page-blocks-row">
          <section className="device-page-block device-page-block-price">
            <h2 className="device-page-block-title">Цена и рейтинг</h2>
            <p className="device-page-price">
              {device.price.toLocaleString()} ₽
            </p>
            <p className="device-page-rating">★ {device.rating.toFixed(1)}</p>
          </section>

          <section className="device-page-block device-page-block-availability">
            <h2 className="device-page-block-title">Наличие</h2>
            <p className="device-page-status">В наличии</p>
            <p className="device-page-delivery">Доставка 1-2 дня</p>
          </section>
        </div>
      </div>

      <section className="device-page-block device-page-block-specs">
        <h2 className="device-page-block-title">Характеристики</h2>
        <ul className="device-page-specs">
          <li>
            <span>Артикул</span>
            <span>{device.sku}</span>
          </li>
          {Object.entries(device.specs).map(([key, value]) => (
            <li key={key}>
              <span>{key}</span>
              <span>{value}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Описание */}
      <section className="device-page-block device-page-block-description">
        <h2 className="device-page-block-title">Описание</h2>
        <p className="device-page-description-text">{device.desc}</p>
      </section>
    </div>
  );
};

export default DevicePage;
