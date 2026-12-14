import React from "react";
import TypeBar from "../components/TypeBar";
import BrandBar from "../components/BrandBar";
import DeviceList from "../components/DeviceList";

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

        <DeviceList />
      </div>
    </div>
  );
};

export default Catalog;
