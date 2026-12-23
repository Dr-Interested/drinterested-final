"use client"

import { useState } from "react"
import NextImage, { type ImageLoader, type ImageProps } from "next/image"

/**
 * Our event photos in /public/media are already compressed, with 640 and 1080 pixel copies
 * beside them (public/media/_w640, _w1080). Serving those directly means the photos never
 * depend on Vercel's image optimizer, which can refuse requests once a plan's monthly
 * limit is reached. Every other image goes through next/image as usual.
 */
const mediaLoader: ImageLoader = ({ src, width }) => {
  const rel = src.slice("/media/".length)
  if (width <= 640) return `/media/_w640/${rel}?w=${width}`
  if (width <= 1080) return `/media/_w1080/${rel}?w=${width}`
  return `${src}?w=${width}`
}

export default function Img(props: ImageProps) {
  // If the optimizer refuses an image (plan limit, account issue, outage), load the
  // original file directly instead of showing a broken image.
  const [direct, setDirect] = useState(false)
  const isMedia = typeof props.src === "string" && props.src.startsWith("/media/") && props.src.endsWith(".webp")
  return (
    // eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through in props
    <NextImage
      {...props}
      loader={isMedia ? mediaLoader : props.loader}
      unoptimized={props.unoptimized || direct}
      onError={(e) => {
        if (!direct && !isMedia && !props.unoptimized) setDirect(true)
        props.onError?.(e)
      }}
    />
  )
}
