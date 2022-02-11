/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch, SetStateAction } from 'react'
import { TUserImage } from '../../fetchers/user_images.types'
import { UploadImageType } from '../../types/upload-image'

export type ImageCardProps = {
  userImages?: TUserImage[]
  order: number
  image?: UploadImageType | null
  onImagePick?: (image: UploadImageType) => void
  onImageRemove?: (image: UploadImageType) => void
  prompt?: string | null
  setAlertImagesRequirement?: Dispatch<SetStateAction<boolean>>
  loadingCompleted?: boolean
}
