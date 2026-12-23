import { shareImage, shareImageAlt, shareImageSize, shareImageType } from '@/lib/share-image';

export const alt = shareImageAlt;
export const size = shareImageSize;
export const contentType = shareImageType;

export default async function Image() {
  return shareImage();
}
