import { UploadImageType } from "../../types/upload-image";


export interface UploadImageProps {
  showRequired?: boolean
  showPrompt?: boolean
  qty: number
  onLoaded: (images: UploadImageType[]) => void
}
