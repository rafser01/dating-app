/* eslint-disable @typescript-eslint/no-explicit-any */
import { TUserImage } from '../../fetchers/user_images.types'
import { UploadImageType } from '../../types/upload-image'

export interface UploadImageProps {
  userImages?: TUserImage[]
  showRequired?: boolean
  canAddNewImage?: boolean
  showPrompt?: boolean
  qty: number
  required?: number
  onLoaded: (images: UploadImageType[]) => void
  onRemove?: (images: UploadImageType[]) => void
  showMessage?: (show: boolean) => void
  setCanAddNewImage?: any
  loading?: boolean
}
