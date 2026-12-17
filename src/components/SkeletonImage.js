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

