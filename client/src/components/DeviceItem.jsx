import React from "react";
import { useNavigate } from "react-router-dom";
import { DEVICE_ROUTE } from "../utilits/consts";

const DeviceItem = ({ device }) => {
  const navigate = useNavigate();
  const imageUrl = `${import.meta.env.VITE_API_URL}/static/${device.image}`;

  return (
    <div
      className="device-card"
      onClick={() => navigate(`${DEVICE_ROUTE}/${device.id}`)}
    >
      <img src={imageUrl} alt={device.name} />

      <div className="device-info">
        <h3 className="device-name">{device.name}</h3>
        <span className="device-rating">Рейтинг: {device.rating}</span>
      </div>
      <p className="device-price">{device.price.toLocaleString()} ₽</p>
      <button
        className="btn-add-to-cart"
        onClick={(e) => {
          e.stopPropagation();
          console.log("добавлено:", device.name);
        }}
      >
        Добавить в корзину
      </button>
    </div>
  );
};

export default DeviceItem;
