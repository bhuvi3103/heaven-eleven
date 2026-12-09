import { getWebpPath } from '../data/products';
import { IMAGE_MANIFEST } from '../data/imageManifest';

interface PictureImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
  sizes?: string;
}

const DEFAULT_SIZES = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px';

/**
 * Serves optimized responsive WebP photography with JPEG fallback, dimensions, and async decoding.
 */
export function PictureImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  width,
  height,
  sizes = DEFAULT_SIZES,
}: PictureImageProps) {
  const webpSrc = getWebpPath(src);
  const meta = IMAGE_MANIFEST[src];
  const imgWidth = width ?? meta?.width;
  const imgHeight = height ?? meta?.height;

  const webpSrcSet =
    meta && webpSrc !== src
      ? meta.widths
          .map((w) =>
            w === meta.width
              ? `${webpSrc} ${w}w`
              : `${webpSrc.replace(/\.webp$/i, `-${w}w.webp`)} ${w}w`
          )
          .join(', ')
      : webpSrc;

  return (
    <picture className="block w-full h-full">
      {webpSrc !== src && <source srcSet={webpSrcSet} sizes={sizes} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        width={imgWidth}
        height={imgHeight}
        className={className}
      />
    </picture>
  );
}
