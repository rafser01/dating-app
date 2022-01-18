import { TUserImage } from '../../fetchers/user_images.types'
import { UserImage } from '../../models'
import { UploadImageType } from '../../types/upload-image'

export interface UploadImageProps {
  userImages?: TUserImage[]
  showRequired?: boolean
  showPrompt?: boolean
  qty: number
  required?: number
  onLoaded: (images: UploadImageType[]) => void
  onRemove?: (images: UploadImageType[]) => void
  showMessage?: (show: boolean) => void
  loading?: boolean
}
