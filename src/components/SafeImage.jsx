import { useState } from 'react';
import { PLACEHOLDER } from '../data/images';

export default function SafeImage({ src, alt, className, ...props }) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading={props.loading ?? 'lazy'}
      decoding="async"
      onError={() => {
        if (imgSrc !== PLACEHOLDER) setImgSrc(PLACEHOLDER);
      }}
      {...props}
    />
  );
}
