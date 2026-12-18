import ProductStory from "./ProductStory";
import DuoShowcase from "./DuoShowcase";

export default function DeviceShowcase({ theme, device }) {
  return (
    <div
      id="device-showcase"
      className="device-showcase"
      hidden={device === "ipad"}
    >
      <div id="showcase-air" hidden={device !== "air"}>
        <ProductStory theme={theme} />
      </div>
      <div id="showcase-duo" hidden={device !== "duo"}>
        <DuoShowcase theme={theme} />
      </div>
    </div>
  );
}
