import Image, { type ImageProps } from "next/image";

type Props = Omit<ImageProps, "src" | "alt"> & {
  src: string | null | undefined;
  alt: string;
};

/**
 * next/image wrapper: SVG placeholders skip optimisation, uploaded photos are
 * resized to WebP/AVIF automatically. Renders a soft block when there's no image.
 */
export function Media({ src, alt, className = "", ...rest }: Props) {
  if (!src) {
    return (
      <div
        aria-hidden
        className={`paper flex items-center justify-center bg-surface ${className}`}
        style={rest.fill ? { position: "absolute", inset: 0 } : undefined}
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      unoptimized={src.endsWith(".svg")}
      className={className}
      {...rest}
    />
  );
}
