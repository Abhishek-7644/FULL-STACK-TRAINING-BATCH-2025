export default function ImagePlaceholder({ className = '' }) {
  return (
    <div
      className={`fiama-image-placeholder ${className}`}
      aria-label="Image placeholder"
    />
  );
}
