import React from "react";
import TypeBar from "../components/TypeBar";

const Catalog = () => {
  return (
    <div className="catalog-container">
      <div className="typebar-container">
        <TypeBar />
      </div>
      <div className="catalog-devices-container">
        {/* здесь будет список товаров */}
        Основной контент
      </div>
    </div>
  );
};

export default Catalog;
