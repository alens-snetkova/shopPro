import { observer } from "mobx-react-lite";
import React, { useContext } from "react";
import { Context } from "../main";

const TypeBar = observer(() => {
  const { device } = useContext(Context);

  return (
    <ul className="typebar">
      <li
        className={`typebar-item ${!device.selectedType ? "active" : ""}`}
        onClick={() => device.setSelectedType(null)}
      >
        Смотреть всё
      </li>
      {device.types.map((type) => (
        <li
          className={`typebar-item ${
            device.selectedType?.id === type.id ? "active" : ""
          }`}
          onClick={() => device.setSelectedType(type)}
          key={type.id}
        >
          {type.name}
        </li>
      ))}
    </ul>
  );
});

export default TypeBar;
