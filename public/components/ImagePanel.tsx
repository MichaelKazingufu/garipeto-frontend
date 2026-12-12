type ImagePanelProps = {
  src: string;
  alt: string;
  className?: string;
};

export default function ImagePanel({ src, alt, className = "" }: ImagePanelProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`image-panel ${className}`}
      style={{ backgroundImage: `url(${src})` }}
    />
  );
}
