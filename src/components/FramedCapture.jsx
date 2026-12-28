import { useImageFallback } from "../hooks/useImageFallback";

export default function FramedCapture({
  screenshot,
  priority = false,
  showFullImage = true,
  caption,
  fullImageLabel = "View the device preview at full resolution in a new tab",
}) {
  const [failed, markFailed] = useImageFallback(screenshot.src);
  const image = (
    <img
      src={screenshot.src}
      srcSet={screenshot.srcSet}
      sizes={screenshot.sizes}
      alt={screenshot.alt}
      width={screenshot.width}
      height={screenshot.height}
      loading={priority ? "eager" : "lazy"}
      fetchpriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      onError={markFailed}
    />
  );

  return (
    <figure className="framed-capture">
      {failed ? (
        <p role="status">
          This preview couldn’t load. Refresh the page to try again.
        </p>
      ) : showFullImage ? (
        <a
          className="walkthrough-image__link"
          href={screenshot.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={fullImageLabel}
        >
          {image}
        </a>
      ) : (
        image
      )}
      {caption && <figcaption className="device-caption">{caption}</figcaption>}
    </figure>
  );
}
