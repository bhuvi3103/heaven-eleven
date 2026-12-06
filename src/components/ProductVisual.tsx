interface ProductVisualProps {
  image: string;
  alt: string;
  imagePosition?: string;
  imageScaleClass?: string;
  aspectClass?: string;
  className?: string;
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
}: ProductVisualProps) {
  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#EADBD2]/30 ${className}`}>
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover ${imagePosition} ${imageScaleClass} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
      />
    </div>
  );
}
