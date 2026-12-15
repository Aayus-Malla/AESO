import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export default function SkeletonImage({
    fill,
    style,
    className = '',
    onLoad,
    onError,
    ...props
}) {
    const [loaded, setLoaded] = useState(false);
    const imgRef = useRef(null);

    // Handle images that are already cached before React hydrates
    useEffect(() => {
        if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
            setLoaded(true);
        }
    }, [props.src]);

    return (
        <div
            style={
                fill
                    ? { position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: 'inherit' }
                    : { position: 'relative', display: 'inline-block', overflow: 'hidden' }
            }
        >
            {!loaded && <div className="image-skeleton" />}

            <Image
                ref={imgRef}
                {...props}
                fill={fill}
                className={className}
                style={{
                    ...style,
                    opacity: loaded ? 1 : 0,
                    transition: 'opacity 0.4s ease-in-out',
                }}
                onLoad={(e) => {
                    setLoaded(true);
                    if (onLoad) onLoad(e);
                }}
                onError={(e) => {
                    setLoaded(true);
                    if (onError) onError(e);
                }}
            />
        </div>
    );
}


// import Image from 'next/image';

// export default function OptimizedImage({ src, alt = '', className = '', priority = false, sizes = '(max-width: 768px) 100vw, 50vw', width, height, fill = false }) {
//   if (fill) {
//     return (
//       <div className={className} style={{ position: 'relative', width: '100%', height: '100%' }}>
//         <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />
//       </div>
//     );
//   }

//   return (
//     <Image
//       src={src}
//       alt={alt}
//       width={width || 800}
//       height={height || 600}
//       sizes={sizes}
//       priority={priority}
//       className={className}
//     />
//   );
// }
