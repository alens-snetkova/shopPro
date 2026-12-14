import React from "react";

const DevicePage = () => {
  const device = {
    id: 1,
    name: "Iphone 12 pro",
    price: 200000,
    rating: 5.0,
    image: "iphone12pro.jpg",
  };
  const imageUrl = `${import.meta.env.VITE_API_URL}/static/${device.image}`;

  return (
    <div className="device-page">
      <div className="device-page-container">
        <img className="device-page-image" src={imageUrl} alt={device.name} />

        <div className="device-page-info">
          <h1 className="device-page-title">{device.name}</h1>
          <p className="device-page-price">
            Цена: {device.price.toLocaleString()} ₽
          </p>
          <p className="device-page-rating">
            Рейтинг: {device.rating.toFixed(1)}
          </p>
          <div className="device-page-btn-container">
            <button
              className="device-page-btn-add-to-cart"
              onClick={() => {
                console.log("добавлено:", device.name);
              }}
            >
              Добавить в корзину
            </button>
            <button
              className="device-page-btn-secondary"
              onClick={() => {
                console.log("добавлено в избранное:", device.name);
              }}
            >
              Добавить в избранное
            </button>
          </div>
        </div>
      </div>
      <div className="device-page-description">
        <h2 className="device-page-description-title">Описание</h2>
        <p className="device-page-description-text">
          Это описание устройства Iphone 12 pro.
        </p>
      </div>
    </div>
  );
};

export default DevicePage;
