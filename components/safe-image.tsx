"use client"

import { useState } from "react"
import Image, { type ImageProps } from "next/image"

/**
 * next/image wrapper that never shows a broken image. If the optimized copy fails (for
 * example the image optimizer refuses the request), it first loads the original file
 * directly; if that fails too (e.g. a deleted Supabase Storage object), it shows a
 * known-good local image.
 */
export default function SafeImage({
  src,
  fallbackSrc = "/circle-logo.png",
  alt,
  unoptimized,
  ...props
}: ImageProps & { fallbackSrc?: string }) {
  const [imgSrc, setImgSrc] = useState(src)
  const [direct, setDirect] = useState(false)

  return (
    <Image
      {...props}
      src={imgSrc || fallbackSrc}
      alt={alt}
      unoptimized={unoptimized || direct}
      onError={() => {
        if (!direct && !unoptimized && imgSrc === src) setDirect(true)
        else setImgSrc(fallbackSrc)
      }}
    />
  )
}
