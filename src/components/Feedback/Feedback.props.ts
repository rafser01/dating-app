export interface TFeedback {
  isVisible: boolean
  close: () => void
  setRating: (value: number) => void
  setFeedback: (value: string) => void
  setVisibleRating: (value: boolean) => void
}
