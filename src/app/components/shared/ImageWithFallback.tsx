import React, { useEffect, useRef, useState } from "react";

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

export interface ImageWithFallbackProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  priority?: boolean;
}

export function ImageWithFallback({
  src,
  alt = "",
  style,
  className = "",
  loading,
  decoding,
  fetchPriority,
  priority = false,
  onLoad,
  onError,
  ...rest
}: ImageWithFallbackProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [didError, setDidError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setDidError(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setIsLoaded(true);
    setDidError(false);
    onLoad?.(e);
  };

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setDidError(true);
    setIsLoaded(false);
    onError?.(e);
  };

  if (didError) {
    return (
      <div
        className={`inline-flex items-center justify-center bg-[#FAF6F3] text-center align-middle overflow-hidden ${className}`}
        style={style}
      >
        <img
          src={ERROR_IMG_SRC}
          alt={alt || "Preview unavailable"}
          loading="lazy"
          decoding="async"
          className="w-10 h-10 object-contain opacity-60"
          data-original-url={src}
        />
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={priority ? "eager" : (loading ?? "lazy")}
      decoding={decoding ?? "async"}
      fetchPriority={priority ? "high" : fetchPriority}
      onLoad={handleLoad}
      onError={handleError}
      className={`transition-opacity duration-300 ease-out ${
        isLoaded ? "opacity-100" : "bg-[#FAF6F3]"
      } ${className}`}
      style={style}
      {...rest}
    />
  );
}
