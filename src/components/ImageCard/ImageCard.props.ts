import { TUserImage } from '../../fetchers/user_images.types'

export type ImageCardProps = {
  order: number
  image?: TUserImage
  onImagePicked: (image: TUserImage) => void
  onImageRemove: (image: TUserImage) => void
  prompt?: string | null
  loadingCompleted?: boolean
  testID: string
  shouldOpenImagePicker: boolean
}
