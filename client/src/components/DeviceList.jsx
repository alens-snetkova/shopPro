import React from "react";
import { observer } from "mobx-react-lite";
import { useContext } from "react";
import { Context } from "../main";
import DeviceItem from "./DeviceItem";

const DeviceList = observer(() => {
  const { device } = useContext(Context);
  return (
    <div className="device-list-container">
      {device.filteredDevices.map((dev) => (
        <DeviceItem key={dev.id} device={dev} />
      ))}
    </div>
  );
});

export default DeviceList;
