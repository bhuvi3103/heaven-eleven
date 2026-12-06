import { PictureImage } from './PictureImage';

interface ProductVisualProps {
  image: string;
  alt: string;
  imagePosition?: string;
  imageScaleClass?: string;
  aspectClass?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Displays product photography with clean editorial cropping and subtle hover zoom.
 */
export function ProductVisual({
  image,
  alt,
  imagePosition = 'object-center',
  imageScaleClass = '',
  aspectClass = 'aspect-[4/5]',
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}: ProductVisualProps) {
  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#EADBD2]/30 ${className}`}>
      <PictureImage
        src={image}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        className={`w-full h-full object-cover ${imagePosition} ${imageScaleClass} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
      />
    </div>
  );
}
