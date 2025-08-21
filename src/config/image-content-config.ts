
export type ImageSide = "left" | "right";

export function getImageOrder(side: ImageSide) {
  return {

    imgWrapper: side === "left" ? "md:order-1" : "md:order-2",
    textWrapper: side === "left" ? "md:order-2" : "md:order-1",
  };
}
