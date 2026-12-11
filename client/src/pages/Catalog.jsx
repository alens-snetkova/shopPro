import React from "react";
import TypeBar from "../components/TypeBar";
import BrandBar from "../components/BrandBar";

const Catalog = () => {
  return (
    <div className="catalog-container">
      <div className="typebar-container">
        <TypeBar />
      </div>
      <div className="rightside-container">
        <div className="brandbar-container">
          <BrandBar />
        </div>
        <div className="devices-container">
          <div className="devices-card"> телефон</div>
          <div className="devices-card"> телефон</div>
          <div className="devices-card"> телефон</div>
          <div className="devices-card"> телефон</div>

          <div className="devices-card"> телефон</div>
          <div className="devices-card"> телефон</div>
          <div className="devices-card"> телефон</div>
          <div className="devices-card"> телефон</div>

          <div className="devices-card"> телефон</div>
          <div className="devices-card"> телефон</div>
          <div className="devices-card"> телефон</div>
          <div className="devices-card"> телефон</div>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
