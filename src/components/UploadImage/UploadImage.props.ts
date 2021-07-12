import { UploadImageType } from "../../types/upload-image";

export interface UploadImageProps {
  qty: number
  onLoaded: (images: UploadImageType[]) => void
}
