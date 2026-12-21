const devices = [
  { id: "air", label: "iPhone Air" },
  { id: "duo", label: "iPhone Duo" },
  { id: "ipad", label: "iPad Pro" },
  { id: "watch", label: "Apple Watch" },
];

export default function DevicePicker({ device, onSelect }) {
  return (
    <div id="top" className="device-picker mx-auto max-w-6xl">
      <div
        className="device-picker__options"
        role="group"
        aria-label="Choose a device"
      >
        {devices.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={device === id}
            aria-controls="hero-screen device-showcase"
            onClick={() => onSelect(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
