import { getImageProps } from "next/image";

// CSS background-image for a picture in public/, served by the next/image optimizer: an
// image-set() of the optimized versions (1x / 2x, modern format), so the browser downloads the
// one for the screen's pixel density. width / height: the size the picture is shown at (about),
// at 1x.
export function bgImage(src: string, width: number, height: number) {
  const srcSet = getImageProps({ alt: "", src: src, width: width, height: height }).props.srcSet || "";
  const imageSet = srcSet
    .split(", ")
    .map((entry) => {
      const parts = entry.split(" ");
      return 'url("' + parts[0] + '") ' + parts[1];
    })
    .join(", ");
  return "image-set(" + imageSet + ")";
}
