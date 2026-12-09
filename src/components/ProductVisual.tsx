import { PictureImage } from './PictureImage';

interface ProductVisualProps {
  image: string;
  alt: string;
  imagePosition?: string;
  imageScaleClass?: string;
  imageFitClass?: string;
  aspectClass?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
}

/**
 * Displays product photography with clean editorial cropping and subtle hover zoom.
 */
export function ProductVisual({
  image,
  alt,
  imagePosition = 'object-center',
  imageScaleClass = '',
  imageFitClass = 'object-cover',
  aspectClass = 'aspect-[4/5]',
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  sizes,
}: ProductVisualProps) {
  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#EADBD2]/30 ${className}`}>
      <PictureImage
        src={image}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        sizes={sizes}
        className={`w-full h-full ${imageFitClass} ${imagePosition} ${imageScaleClass} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
      />
    </div>
  );
}
