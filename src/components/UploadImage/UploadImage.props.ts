import { UserImage } from '../../models'
import { UploadImageType } from '../../types/upload-image'

export interface UploadImageProps {
  userImages?: UserImage[]
  showRequired?: boolean
  showPrompt?: boolean
  qty: number
  required?: number
  onLoaded: (images: UploadImageType[]) => void
  onRemove?: (images: UploadImageType[]) => void
  showMessage?: (show: boolean) => void
  loading?: boolean
}
