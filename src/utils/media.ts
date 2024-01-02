/**
 * Problem: React Native accepts either percentages or
 * density-independent pixels (DP) for its styles.
 * Percentages work well on the web,
 * but they don't support all the style properties in React Native.
 * Only padding, margin, width, height, minWidth, minHeight,
 * maxWidth, maxHeight, flexBasis can have percentage values
 * according to this commit.
 * https://github.com/facebook/react-native/commit/3f49e743bea730907066677c7cbfbb1260677d11
 * Density independent pixels (DP) are different than traditional pixels.
 * The bigger the device, the more DP it has. However,
 * density-independent pixels (DP) vary from device to device,
 * so it cannot be directly used for creating a responsive layout.
 *
 * In order to make the app look good on phones, tablets,
 * and a variety of other devices, we need to scale all of our styles.
 */
import { Dimensions, PixelRatio } from 'react-native'
import Config from 'react-native-config'
import { MEDIA_VALUE } from '../constants/breakpoint'
import { TUser } from '../fetchers/users.types'
import { TUserImage } from '../fetchers/user_images.types'

export const { width: screenWidth, height: screenHeight } =
  Dimensions.get('window')

const iphone11Wscale = screenWidth / MEDIA_VALUE.STANDARD_WIDTH
const iphone11Hscale = screenHeight / MEDIA_VALUE.STANDARD_HEIGHT

const CLOUDINARY_BASE = 'http://res.cloudinary.com/comegather/image/upload/v1/'

/**
 * Use iphone11Scale() function to scale your fonts,
 * margins and paddings w.r.t screen width and height
 * @param {number} size
 * pixel value to scale w.r.t screen dpi
 * @param {string} based
 * the value with respect to width or height
 * based = 'width' | 'height' default 'width',
 * https://github.com/NewBieBR/react-native-normalize/blob/master/src/index.ts
 */

export const iphone11Scale = (
  size: number,
  based: 'width' | 'height' = 'width'
) => {
  const newSize =
    based === 'height' ? size * iphone11Hscale : size * iphone11Wscale
  if (screenWidth < MEDIA_VALUE.LARGE_SCREEN_WIDTH) {
    return Math.round(PixelRatio.roundToNearestPixel(newSize))
  }
  return size * MEDIA_VALUE.SCREEN_PIXEL
}

export const scale = iphone11Scale

export interface IImageOptions {
  widthInPixels?: number
  isCircle?: boolean
}

/**
 * Returns the best image url
 * @param image
 * @param widthInPixels Defaults to screen width
 * @param isCircle Should image be cropped to circle
 */
export const getImageUrl = (
  image: TUserImage,
  options?: IImageOptions
): string => {
  let url = image?.url //|| image?.cloudinary_url || image?.s3_url // TODO: cloudinary_url and s3_url deprecated. will be removed December 1

  // If url is not there, then use path
  if (!url) {
    url = `${CLOUDINARY_BASE}${
      Config.TARGET_NAME === 'production' ? 'prod' : Config.TARGET_NAME
    }/${image?.path}`
  }

  if (url.includes('cloudinary')) {
    const width = Math.round(
      options?.widthInPixels ||
        PixelRatio.getPixelSizeForLayoutSize(screenWidth)
    )

    const indexToInsertWidth = url.indexOf('v1')
    url =
      url.substring(0, indexToInsertWidth) +
      `w_${width}${
        options?.isCircle ? `,h_${width},c_fill,g_face,r_max` : ''
      }/` +
      url.substring(indexToInsertWidth, url.length)
  }

  return url
}

export const getAvatarImage = (
  user: TUser | undefined | null
): TUserImage | undefined => {
  const avatarImage = user?.images
    ? user.images.find(
        (image) => image.visible && !image.deleted && image.order_index === 0
      )
    : undefined

  return avatarImage
}

export const getAvatarUrl = (
  image: TUserImage | undefined,
  width: number
): string | undefined => {
  const imageUrl = image
    ? getImageUrl(image, {
        widthInPixels: PixelRatio.getPixelSizeForLayoutSize(width),
        isCircle: true,
      })
    : undefined

  return imageUrl
}
