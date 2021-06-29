export interface Photo {
  id: number
  uri: string
}

export interface UploadImageProps {
  qty: number
  onLoaded: (images: Photo[]) => void
}
