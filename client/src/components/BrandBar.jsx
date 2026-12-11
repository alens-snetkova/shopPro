import { observer } from "mobx-react-lite";
import React, { useContext } from "react";
import { Context } from "../main";

const BrandBar = observer(() => {
  const { device } = useContext(Context);

  return (
    <ul className="brandbar">
      <li
        className={`brandbar-item ${!device.selectedBrand ? "active" : ""}`}
        onClick={() => device.setSelectedBrand(null)}
      >
        Все бренды
      </li>
      {device.brands.map((brand) => (
        <li
          className={`brandbar-item ${
            device.selectedBrand?.id === brand.id ? "active" : ""
          }`}
          onClick={() => device.setSelectedBrand(brand)}
          key={brand.id}
        >
          {brand.name}
        </li>
      ))}
    </ul>
  );
});

export default BrandBar;
