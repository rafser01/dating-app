/* eslint-disable @typescript-eslint/no-explicit-any */
import { UploadImageType } from '../../types/upload-image'

export type ImageCardProps = {
  order: number
  addNewImage?: boolean
  image?: UploadImageType | null
  onImagePick?: (image: UploadImageType) => void
  onImageRemove?: (image: UploadImageType) => void
  prompt?: string | null
  setCanAddNewImage?: any
}
