import { useState } from "react";
import ProductStory from "./ProductStory";
import DuoShowcase from "./DuoShowcase";

export default function DeviceShowcase({ theme }) {
  const [device, setDevice] = useState("air");
  return (
    <div className="device-showcase">
      <div
        className="showcase-device-picker"
        role="group"
        aria-label="Choose an iPhone model"
      >
        {[
          ["air", "iPhone Air"],
          ["duo", "iPhone Duo"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={device === id}
            aria-controls={`showcase-${id}`}
            onClick={() => setDevice(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div id="showcase-air" hidden={device !== "air"}>
        <ProductStory theme={theme} />
      </div>
      <div id="showcase-duo" hidden={device !== "duo"}>
        <DuoShowcase theme={theme} />
      </div>
    </div>
  );
}
