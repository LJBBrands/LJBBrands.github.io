import { useEffect, useRef, useState } from "react";
import { deviceChapters } from "../data/awyWalkthrough";

export default function DevicePicker() {
  const bar = useRef(null);
  const [active, setActive] = useState(deviceChapters[0].id);

  useEffect(() => {
    const sections = deviceChapters
      .map(({ id }) => document.getElementById(id))
      .reverse();
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = (bar.current?.getBoundingClientRect().bottom ?? 0) + 28;
      const current = sections.find(
        (section) => section && section.getBoundingClientRect().top <= line,
      );
      setActive(current?.id ?? deviceChapters[0].id);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      ref={bar}
      className="device-picker glass-panel"
      aria-label="Explore by device"
    >
      {deviceChapters.map(({ id, name }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
        >
          {name}
        </a>
      ))}
    </nav>
  );
}
