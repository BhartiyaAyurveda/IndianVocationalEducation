import { getImageProps } from "next/image";

type Src = { src: string; width: number; height: number };

/**
 * Art-directed image: `desktop` from the `breakpoint` up, `mobile` below it.
 * By default the <img> fills its (relatively positioned) parent; pass `fill={false}`
 * to position and size it entirely through `className`.
 */
export function ArtImage({
  desktop,
  mobile,
  alt,
  sizes = "100vw",
  breakpoint = 768,
  desktopMedia,
  eager = false,
  fill = true,
  className = "",
}: {
  desktop: Src;
  mobile: Src;
  alt: string;
  sizes?: string;
  breakpoint?: number;
  /** Full media query for the desktop image, when a single min-width breakpoint isn't enough. */
  desktopMedia?: string;
  /** Load immediately with high priority (use for above-the-fold images). */
  eager?: boolean;
  fill?: boolean;
  className?: string;
}) {
  const common = {
    alt,
    sizes,
    ...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {}),
  };
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, ...desktop });
  const {
    props: { srcSet: mobileSet, ...rest },
  } = getImageProps({ ...common, ...mobile });

  return (
    <picture>
      <source media={desktopMedia ?? `(min-width: ${breakpoint}px)`} srcSet={desktopSet} />
      <source srcSet={mobileSet} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is included in `rest` */}
      <img
        {...rest}
        className={fill ? `absolute inset-0 h-full w-full object-cover ${className}` : className}
      />
    </picture>
  );
}
