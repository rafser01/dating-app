import { Dispatch, SetStateAction } from 'react'
import { TUserImage } from '../../fetchers/user_images.types'

export type ImageCardProps = {
  order: number
  image?: TUserImage
  onImagePick: (image: TUserImage) => void
  onImageRemove: (image: TUserImage) => void
  prompt?: string | null
  setAlertImagesRequirement?: Dispatch<SetStateAction<boolean>>
  loadingCompleted?: boolean
  testID: string
}
