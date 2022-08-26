export interface UploadImageType {
  id: string
  uri: string
  orderIndex: number
  visible: boolean
  remote?: boolean
  sourceURL?: string
  base64?: string
  type: string
  path?: string
}
