import Image from 'next/image';

export default function OptimizedImage({ src, alt = '', className = '', priority = false, sizes = '(max-width: 768px) 100vw, 50vw', width, height, fill = false }) {
  if (fill) {
    return (
      <div className={className} style={{ position: 'relative', width: '100%', height: '100%' }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 800}
      height={height || 600}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
