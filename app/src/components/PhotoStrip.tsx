import { ImageAutoSlider } from "@/components/ui/image-auto-slider";

const photos = [
  "/edafe/IMG_5731.jpg",
  "/edafe/IMG_5265.jpg",
  "/edafe/IMG_9115.jpg",
  "/edafe/ac73f946-f7fb-4192-b07d-43d68e78605f.jpg",
  "/edafe/IMG_4251.jpg",
];

export default function PhotoStrip() {
  return <ImageAutoSlider images={photos} duration={28} gap={12} />;
}
