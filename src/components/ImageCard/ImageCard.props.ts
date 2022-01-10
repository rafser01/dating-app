import { UploadImageType } from '../../types/upload-image'

export type ImageCardProps = {
  order: number
  image?: UploadImageType | null
  onImagePick?: (image: UploadImageType) => void
  onImageRemove?: (image: UploadImageType) => void
  prompt?: string | null
}
