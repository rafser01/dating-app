export interface UploadImagePhoto {
  id: number
  uri: string
}

export interface UploadImageProps {
  qty: number
  onLoaded: (images: UploadImagePhoto[]) => void
}
