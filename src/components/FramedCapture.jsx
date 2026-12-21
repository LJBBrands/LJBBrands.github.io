import { useState } from "react";

export default function FramedCapture({
  screenshot,
  priority = false,
  showFullImage = true,
  caption = true,
  fullImageLabel = "View the current device preview at full resolution in a new tab",
}) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="framed-capture">
      <div className="framed-capture__stage">
        {failed ? (
          <p role="status">
            This preview couldn’t load. Choose another view or refresh the page.
          </p>
        ) : (
          <img
            src={screenshot.src}
            srcSet={screenshot.srcSet}
            sizes={screenshot.sizes}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      {caption ? (
        <figcaption className="device-caption">{screenshot.label}</figcaption>
      ) : null}
      {showFullImage && !failed ? (
        <a
          className="framed-capture__full"
          href={screenshot.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={fullImageLabel}
        >
          View Full Image <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </figure>
  );
}
