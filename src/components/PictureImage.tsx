import { getWebpPath } from '../data/products';

interface PictureImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

/**
 * Serves optimized WebP photography with automatic JPEG fallback and async decoding.
 */
export function PictureImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  width,
  height,
}: PictureImageProps) {
  const webpSrc = getWebpPath(src);

  return (
    <picture className="block w-full h-full">
      {webpSrc !== src && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        width={width}
        height={height}
        className={className}
      />
    </picture>
  );
}
