import React, { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Context } from "../main";
import TypeBar from "../components/TypeBar";
import BrandBar from "../components/BrandBar";
import DeviceList from "../components/DeviceList";

const Catalog = () => {
  const { device } = useContext(Context);
  const location = useLocation();

  useEffect(() => {
    return () => {
      device.setSelectedBrand(null);
      device.setSelectedType(null);
    };
  }, []);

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
