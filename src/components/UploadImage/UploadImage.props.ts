/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch, SetStateAction } from 'react'
import { TUserImage } from '../../fetchers/user_images.types'
import { UploadImageType } from '../../types/upload-image'

export interface UploadImageProps {
  userImages?: TUserImage[]
  showRequired?: boolean
  showPrompt?: boolean
  loadingCompleted?: boolean
  qty: number
  required?: number
  onLoaded: (images: UploadImageType[]) => void
  onRemove?: (images: UploadImageType[]) => void
  showMessage?: (show: boolean) => void
  setAlertImagesRequirement?: Dispatch<SetStateAction<boolean>>
  loading?: boolean
}
