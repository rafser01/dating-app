import { Dispatch, SetStateAction } from 'react'
import { TUserImage } from '../../fetchers/user_images.types'

export interface UploadImageProps {
  userImages?: TUserImage[]
  showRequired?: boolean
  showPrompt?: boolean
  loadingCompleted?: boolean
  required?: number
  onLoaded: (images: TUserImage[]) => void
  onRemove?: (images: TUserImage[]) => void
  showMessage?: (show: boolean) => void
  setAlertImagesRequirement?: Dispatch<SetStateAction<boolean>>
  loading?: boolean
  isPostEdit?: boolean
}
